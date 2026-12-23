"""Auto-extract labelled figures from an I PUC NCERT chapter PDF (labels are real PDF text there).

Usage: python3 scripts/diagram-worksheets/extract_auto.py <ncert-pdf-dir> <out-dir> kebo1NN.pdf
Writes <out-dir>/<id>.png (labels removed) and <out-dir>/kebo1NN.pdf.json (label boxes).
Then merge: python3 -c "import json,glob; json.dump(sum((json.load(open(f)) for f in glob.glob('<out-dir>/*.json') if not f.endswith('all.json')), []), open('<out-dir>/all.json','w'))"
build.py reads <out-dir> from the DWS_AUTO environment variable.
"""
# v2: per PDF. Figure = connected component of artwork + small label text (rasterised mask), linked to its caption.
import fitz, re, json, sys, os
import numpy as np
from scipy import ndimage
fitz.TOOLS.mupdf_display_errors(False)
NC = sys.argv[1].rstrip('/') + '/'
OUT = sys.argv[2].rstrip('/') + '/'
os.makedirs(OUT, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
CAP = re.compile(r'^\s*Fig(?:ure)?\.?\s*(\d+)\s*\.\s*(\d+)')
SKIP = re.compile(r'^(\(?[a-zA-Z]\)|\(?[ivx]+\)|\d+(\.\d+)?|[A-Z]\d?|Reprint.*|IOLOGY|BIOLOGY|[×x]\s*\d.*|\d+\s*[µu]m)$')
f = sys.argv[3]
puc = 1 if f[0] == 'k' else 2; ch = int(f[5:7])
d = fitz.open(NC + f)
res = []
def lines_of(pg):
    out = []
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            sp = [s for s in l['spans'] if s['text'].strip()]
            if not sp: continue
            t = ''.join(s['text'] for s in l['spans']).strip()
            out.append({'t': t, 'size': max(s['size'] for s in sp), 'r': fitz.Rect(l['bbox'])})
    return out
for pno in range(len(d)):
    pg = d[pno]; W, H = pg.rect.width, pg.rect.height
    L = lines_of(pg)
    caps = [l for l in L if CAP.match(l['t']) and l['size'] < 10.6]
    if not caps: continue
    wm = [i[0] for i in pg.get_images(full=True) if any(r.width > W * .7 for r in pg.get_image_rects(i[0]))]
    S = 2  # mask px per pt
    M = np.zeros((int(H * S) + 2, int(W * S) + 2), bool)
    def paint(r, pad):
        x0, y0, x1, y1 = [int(v * S) for v in (max(0, r.x0 - pad), max(0, r.y0 - pad), min(W, r.x1 + pad), min(H, r.y1 + pad))]
        if x1 > x0 and y1 > y0: M[y0:y1, x0:x1] = True
    TOPZ, BOTZ = 62, H - 50
    for x in pg.get_drawings():
        r = x['rect']
        if r.width > W * .8 or r.height > H * .7 or r.y1 < TOPZ or r.y0 > BOTZ: continue
        if r.width * r.height > 0.2 * W * H: continue
        paint(r, 3)
    for i in pg.get_images(full=True):
        if i[0] in wm: continue
        for r in pg.get_image_rects(i[0]):
            if r.y1 < TOPZ or r.y0 > BOTZ or r.width > W * .8: continue
            paint(r, 3)
    small = [l for l in L if l['size'] < 10.3 and not CAP.match(l['t']) and TOPZ < l['r'].y0 < BOTZ]
    for l in small: paint(l['r'], 4)
    lab, n = ndimage.label(M)
    objs = ndimage.find_objects(lab)
    comps = []
    for k, sl in enumerate(objs):
        if sl is None: continue
        r = fitz.Rect(sl[1].start / S, sl[0].start / S, sl[1].stop / S, sl[0].stop / S)
        if r.width < 60 or r.height < 40: continue
        inside = [l for l in small if r.contains(l['r'] + (-1, -1, 1, 1)) or (l['r'] & r).get_area() > .7 * l['r'].get_area()]
        comps.append({'r': r, 'labs': inside})
    used = set()
    for c in caps:
        m = CAP.match(c['t']); fig = f"{m.group(1)}.{m.group(2)}"
        capt = c['t']
        for l in L:
            if l is not c and abs(l['r'].x0 - c['r'].x0) < 30 and 0 < l['r'].y0 - c['r'].y1 < 4 and l['size'] < 10.6: capt += ' ' + l['t']
        best = None; bd = 1e9
        for i, cp in enumerate(comps):
            if i in used: continue
            r = cp['r']
            hov = min(r.x1, c['r'].x1) - max(r.x0, c['r'].x0)
            if r.y1 <= c['r'].y0 + 6 and hov > -20: dist = c['r'].y0 - r.y1
            elif min(r.y1, c['r'].y1) - max(r.y0, c['r'].y0) > -10: dist = 40 + min(abs(c['r'].x0 - r.x1), abs(r.x0 - c['r'].x1))  # caption beside
            else: continue
            if dist < bd: bd, best = dist, i
        if best is None or bd > 70: continue
        used.add(best)
        cp = comps[best]; reg = cp['r'] + (-3, -3, 3, 3)
        # word-level: split lines at wide gaps, then join continuation lines
        WD = [w for w in pg.get_text('words') if reg.contains(fitz.Rect(w[:4])) and not CAP.match(w[4])]
        capr = c['r']
        WD = [w for w in WD if not fitz.Rect(w[:4]).intersects(capr)]
        WD.sort(key=lambda w: (round((w[1] + w[3]) / 2), w[0]))
        rows = []
        for w in WD:
            r = fitz.Rect(w[:4]); hgt = r.height
            if hgt > 11.5: continue
            for row in rows:
                lr = row['r']
                if abs((lr.y0 + lr.y1) / 2 - (r.y0 + r.y1) / 2) < hgt * .45 and 0 <= r.x0 - lr.x1 < hgt * .9:
                    row['t'] += ' ' + w[4]; row['r'] |= r; break
            else: rows.append({'t': w[4], 'r': r})
        rows = [x for x in rows if not SKIP.match(x['t'].strip()) and len(x['t']) <= 60]
        rows.sort(key=lambda x: (x['r'].y0, x['r'].x0))
        labels = []
        for x in rows:
            for lb in labels:
                lr = lb['last']; r = x['r']
                ov = min(r.x1, lr.x1) - max(r.x0, lr.x0)
                cont = x['t'][:1].islower() or x['t'][:1] in '(-' or lb['t'].endswith('-')
                if cont and 0 <= r.y0 - lr.y1 < r.height * .7 and ov > .3 * min(r.width, lr.width) and lb['n'] < 3:
                    lb['t'] = (lb['t'][:-1] if lb['t'].endswith('-') and x['t'][:1].islower() else lb['t'] + ' ') + x['t']
                    lb['r'] |= r; lb['last'] = r; lb['n'] += 1; break
            else: labels.append({'t': x['t'], 'r': fitz.Rect(x['r']), 'last': x['r'], 'n': 1})
        if len(labels) < 3: continue
        dd = fitz.open(); dd.insert_pdf(d, from_page=pno, to_page=pno); p2 = dd[0]
        for x in [i[0] for i in p2.get_images(full=True) if any(r.width > W * .7 for r in p2.get_image_rects(i[0]))]:
            try: p2.delete_image(x)
            except Exception: pass
        for lb in labels: p2.add_redact_annot(lb['r'] + (-.6, -.6, .6, .6), fill=False)
        p2.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE, text=fitz.PDF_REDACT_TEXT_REMOVE)
        fid = f"{puc}-{ch}-{fig}".replace('.', '_')
        p2.get_pixmap(matrix=fitz.Matrix(3, 3), clip=reg, alpha=False).save(OUT + fid + '.png')
        res.append({'id': fid, 'puc': puc, 'ch': ch, 'fig': fig, 'page': pno, 'cap': capt[:200], 'reg': [round(x, 1) for x in reg],
                    'labels': [{'t': lb['t'], 'x': round((lb['r'].x0 - reg.x0) / reg.width, 4), 'y': round((lb['r'].y0 - reg.y0) / reg.height, 4),
                                'w': round(lb['r'].width / reg.width, 4), 'h': round(lb['r'].height / reg.height, 4)} for lb in labels]})
json.dump(res, open(OUT + f + '.json', 'w'), ensure_ascii=False)
print(f, len(res))
