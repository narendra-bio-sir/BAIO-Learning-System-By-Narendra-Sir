"""Crop the NCERT Class XII Biology figures (lebo101-113.pdf, kept outside the repo) by their "Figure N.M" captions.
Pixel method: render the page with the watermark removed, blank every text block and the page furniture, find the ink blobs,
give each blob to its nearest caption (above it, or beside it for side captions), then add back the short label text touching
the figure. FIX holds hand-set boxes for figures the rule gets wrong.
Writes <out>/<ch>/fig-N-M.png and figs.json { "N.M": {cap, file, page, box} }.
Usage: python3 scripts/pu2-extras/figs.py <ncert dir> <out dir> [chapter ...]"""
import sys, os, re, json, io
import numpy as np
from scipy import ndimage
import pymupdf as fitz
from PIL import Image
fitz.TOOLS.mupdf_display_errors(False)
NC, OUT = sys.argv[1], sys.argv[2]
CHS = [int(x) for x in sys.argv[3:]] or list(range(1, 14))
Z = 3.2
FIX = {}  # 'N.M': (x0, y0, x1, y1) in PDF points, for figures the automatic rule crops badly
try:
    from figfix import FIX
except Exception: pass

def touch(a, b, g):
    return not (a.x1 + g < b.x0 or b.x1 + g < a.x0 or a.y1 + g < b.y0 or b.y1 + g < a.y0)

for ch in CHS:
    src = fitz.open(os.path.join(NC, 'lebo1%02d.pdf' % ch)); od = os.path.join(OUT, str(ch)); os.makedirs(od, exist_ok=True)
    meta = {}
    for pno in range(len(src)):
        dd = fitz.open(); dd.insert_pdf(src, from_page=pno, to_page=pno); p = dd[0]; W, H = p.rect.width, p.rect.height
        for x in [i[0] for i in p.get_images(full=True) if any(r.width > W * .7 and r.height > H * .4 for r in p.get_image_rects(i[0]))]:
            try: p.delete_image(x)
            except Exception: pass
        blocks = [b for b in p.get_text('blocks') if b[6] == 0 and b[4].strip()]
        caps = [b for b in blocks if re.match(r'^\s*Figure\s+%d\.\d+[a-z]?\.?\s*(?:\(|[A-Z]|$)' % ch, b[4]) and not re.search(r'\bshows\b', b[4][:60])]
        if not caps: continue
        # body text: long lines; a figure's labels can come as one long block, but its lines are short
        isbody = lambda b: len(b[4]) > 90 and len(b[4]) / max(1, b[4].strip().count('\n') + 1) > 38 and (b[2] - b[0]) > 120
        body = [fitz.Rect(b[:4]) for b in blocks if isbody(b) and b not in caps]
        labels = [b for b in blocks if not isbody(b) and b not in caps and b[1] > 72 and b[3] < H - 45]
        # page image at 1 px per point, text and furniture blanked
        pix = p.get_pixmap(matrix=fitz.Matrix(1, 1), alpha=False)
        a = np.frombuffer(pix.samples, np.uint8).reshape(pix.h, pix.w, 3).copy()
        def blank(r, g=0):
            x0, y0, x1, y1 = max(0, int(r[0] - g)), max(0, int(r[1] - g)), min(pix.w, int(r[2] + g) + 1), min(pix.h, int(r[3] + g) + 1)
            a[y0:y1, x0:x1] = 255
        for b in blocks: blank(b[:4], 1)
        blank((0, 0, 130, 100)); blank((W - 130, 0, W, 100))  # header leaf art in the corners
        for c in caps: blank(c[:4], 9)
        blank((0, 0, W, 72)); blank((0, H - 45, W, H))
        # caption tint boxes: drawings that overlap a caption
        for d in p.get_drawings():
            if any(touch(d['rect'], fitz.Rect(c[:4]), 1) for c in caps) and d['rect'].height < 120: blank(d['rect'], 2)
        org = (a[:, :, 0] > 200) & (a[:, :, 1] > 100) & (a[:, :, 1] < 185) & (a[:, :, 2] < 90)  # orange page-number boxes
        ys, xs = np.nonzero(org)
        if len(ys):
            ol, on = ndimage.label(ndimage.binary_dilation(org, iterations=2))
            for sl in ndimage.find_objects(ol):
                if sl[0].start > H * .7 and (sl[1].stop - sl[1].start) > 30: blank((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop), 3)
        ink = a.min(axis=2) < 228
        lab, n = ndimage.label(ndimage.binary_dilation(ink, iterations=7))
        comps = []
        for k, sl in enumerate(ndimage.find_objects(lab)):
            r = fitz.Rect(sl[1].start + 7, sl[0].start + 7, sl[1].stop - 7, sl[0].stop - 7)
            if r.width < 18 or r.height < 14: continue
            if (r.x0 < 30 or r.x1 > W - 30) and r.width < 70: continue  # side tabs / page-number boxes
            comps.append(r)
        def score(c, cr):
            if c.y1 <= cr.y0 + 4:
                if any(b.y0 >= c.y1 - 2 and b.y1 <= cr.y0 + 2 and touch(b, fitz.Rect(min(c.x0, cr.x0), 0, max(c.x1, cr.x1), H), -1) for b in body): return 1e9  # body text in between
                return (cr.y0 - c.y1) + 2 * max(0, c.x0 - cr.x1, cr.x0 - c.x1)
            if c.y0 < cr.y1 + 4 and c.y1 > cr.y0 - 4:
                return 8 + max(0, c.x0 - cr.x1, cr.x0 - c.x1)
            if c.y0 >= cr.y1 - 2 and c.y0 - cr.y1 < 40:  # caption above the figure (rare)
                return 60 + (c.y0 - cr.y1)
            return 1e9
        CR = [fitz.Rect(c[:4]) for c in caps]
        owner = {}
        for i, c in enumerate(comps):
            sc = [score(c, cr) for cr in CR]; j = int(np.argmin(sc))
            if sc[j] < 300: owner.setdefault(j, []).append(c)
        for j, cb in enumerate(caps):
            cr = CR[j]; fid = re.match(r'\s*Figure\s+(\d+\.\d+[a-z]?)', cb[4]).group(1)
            if fid in meta: continue
            if fid in FIX: f = fitz.Rect(FIX[fid][1:]) if len(FIX[fid]) == 5 else fitz.Rect(FIX[fid])
            else:
                if j not in owner: print('  no figure for', fid, 'p', pno); continue
                f = fitz.Rect(owner[j][0])
                for c in owner[j][1:]: f |= c
                for _ in range(2):
                    for b in labels:
                        br = fitz.Rect(b[:4])
                        if touch(br, f, 7) and br.height < 160 and not touch(br, cr, 0): f |= br
                for t in [cr] + body:  # keep the caption and body text out
                    if not touch(t, f, -1): continue
                    if t.y0 >= f.y0 + f.height * .6: f.y1 = min(f.y1, t.y0 - 1)
                    elif t.y1 <= f.y0 + f.height * .4: f.y0 = max(f.y0, t.y1 + 1)
                    elif t.x0 >= f.x0 + f.width * .5: f.x1 = min(f.x1, t.x0 - 1)
                    elif t.x1 <= f.x0 + f.width * .5: f.x0 = max(f.x0, t.x1 + 1)
            fp = pno if not (fid in FIX and len(FIX[fid]) == 5) else FIX[fid][0]
            if fp != pno:
                dd2 = fitz.open(); dd2.insert_pdf(src, from_page=fp, to_page=fp); pg = dd2[0]
                for x in [i[0] for i in pg.get_images(full=True) if any(r.width > W * .7 and r.height > H * .4 for r in pg.get_image_rects(i[0]))]:
                    try: pg.delete_image(x)
                    except Exception: pass
            else: pg = p
            f = (f + (-5, -5, 5, 5)) & pg.rect
            im = pg.get_pixmap(matrix=fitz.Matrix(Z, Z), clip=f, alpha=False)
            fn = 'fig-%s.png' % fid.replace('.', '-')
            if fid in FIX: print('  fixed box', fid)
            Image.open(io.BytesIO(im.tobytes('png'))).save(os.path.join(od, fn))
            meta[fid] = {'cap': re.sub(r'\s+', ' ', cb[4]).strip(), 'file': fn, 'page': fp, 'box': [round(v) for v in f]}
    json.dump(meta, open(os.path.join(od, 'figs.json'), 'w'), indent=1, ensure_ascii=False)
    print('ch', ch, len(meta), 'figures')
