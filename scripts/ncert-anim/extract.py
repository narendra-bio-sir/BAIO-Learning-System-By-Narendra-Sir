"""Crop NCERT figures for the Animated NCERT Diagrams page and find every label in them.

Usage: python3 scripts/ncert-anim/extract.py <ncert-pdf-dir> [id ...]
Reads scripts/ncert-anim/figs.json ({id, ch, fig, page, rect[pt], title}). For each figure it writes
games/ncert-figs/<id>.webp (the NCERT figure, watermark removed, labels kept) and scripts/ncert-anim/out/<id>.json
with the label boxes (fractions of the image) and the colour behind each label (the app covers a label with a patch
of that colour and fades the patch away to reveal it). Labels come from the PDF text; when a figure's labels are part
of the picture, tesseract finds them instead. NCERT PDFs are never committed (they stay in the scratchpad).
"""
import fitz, json, os, re, subprocess, sys, tempfile
from PIL import Image
fitz.TOOLS.mupdf_display_errors(False)
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
NC = sys.argv[1].rstrip('/') + '/'; ONLY = set(sys.argv[2:])
OUTI = os.path.join(ROOT, 'games', 'ncert-figs'); OUTJ = os.path.join(HERE, 'out')
os.makedirs(OUTI, exist_ok=True); os.makedirs(OUTJ, exist_ok=True)
CAP = re.compile(r'^\s*Fig(?:ure)?\.?\s*\d+\s*\.\s*\d+')
JUNK = re.compile(r'^(Reprint.*|\d{1,3}|[-–—·•.,:;]+)$')
TARGET_W = 1100

def rows_from_words(words):
    """words: [(x0,y0,x1,y1,text)] in px. Join words on one line, then lines that continue a label."""
    words = sorted(words, key=lambda w: (round((w[1] + w[3]) / 2), w[0]))
    rows = []
    for w in words:
        x0, y0, x1, y1, t = w; h = y1 - y0
        for r in rows:
            if abs((r[1] + r[3]) / 2 - (y0 + y1) / 2) < h * .45 and 0 <= x0 - r[2] < h * .95:
                r[2] = max(r[2], x1); r[1] = min(r[1], y0); r[3] = max(r[3], y1); r[4] += ' ' + t; break
        else: rows.append([x0, y0, x1, y1, t])
    rows.sort(key=lambda r: (r[1], r[0]))
    labs = []
    for r in rows:
        for L in labs:
            lr = L['last']; h = r[3] - r[1]
            ov = min(r[2], lr[2]) - max(r[0], lr[0])
            cont = r[4][:1].islower() or r[4][:1] in '(-' or L['t'].endswith('-') or (L['t'].endswith(('of', 'and', 'the')))
            if cont and 0 <= r[1] - lr[3] < h * .75 and ov > .25 * min(r[2] - r[0], lr[2] - lr[0]) and L['n'] < 3:
                L['t'] = (L['t'][:-1] if L['t'].endswith('-') and r[4][:1].islower() else L['t'] + ' ') + r[4]
                L['b'] = [min(L['b'][0], r[0]), min(L['b'][1], r[1]), max(L['b'][2], r[2]), max(L['b'][3], r[3])]
                L['last'] = r; L['n'] += 1; break
        else: labs.append({'t': r[4], 'b': r[:4], 'last': r, 'n': 1})
    return [L for L in labs if not JUNK.match(L['t'].strip())]

def ocr_words(img, scale):
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, 'f.png'); img.save(p)
        tsv = subprocess.run(['tesseract', p, '-', '--psm', '11', 'tsv'], capture_output=True, text=True).stdout
    out = []
    for line in tsv.splitlines()[1:]:
        c = line.split('\t')
        if len(c) < 12 or not c[11].strip(): continue
        conf = float(c[10]); t = c[11].strip()
        if conf < 55 or not re.search(r'[A-Za-z0-9]', t): continue
        x, y, w, h = map(int, c[6:10])
        if h > 60 * scale / 3: continue
        out.append((x, y, x + w, y + h, t))
    return out

def bg_colour(im, b):
    x0, y0, x1, y1 = [int(v) for v in b]; W, H = im.size; px = []
    for x in range(max(0, x0 - 3), min(W, x1 + 3)):
        for y in (max(0, y0 - 3), min(H - 1, y1 + 2)): px.append(im.getpixel((x, y)))
    for y in range(max(0, y0 - 3), min(H, y1 + 3)):
        for x in (max(0, x0 - 3), min(W - 1, x1 + 2)): px.append(im.getpixel((x, y)))
    px.sort(key=lambda p: sum(p)); m = px[len(px) * 3 // 4] if px else (255, 255, 255)   # lighter side: the paper behind the text
    return '#%02x%02x%02x' % m[:3]

for F in json.load(open(os.path.join(HERE, 'figs.json'))):
    if ONLY and F['id'] not in ONLY: continue
    d = fitz.open(NC + 'kebo1%02d.pdf' % F['ch']); src = d[F['page']]; W = src.rect.width
    dd = fitz.open(); dd.insert_pdf(d, from_page=F['page'], to_page=F['page']); pg = dd[0]
    # the NCERT watermark is a large square image plus a full-page background; figure pictures are never that big
    for x in [i[0] for i in pg.get_images(full=True) if (i[2] == i[3] and i[2] >= 1500) or i[2] >= 2400 or any(r.width > W * .9 for r in pg.get_image_rects(i[0]))]:
        try: pg.delete_image(x)          # the full-page NCERT watermark
        except Exception: pass
    R = fitz.Rect(F['rect']); sc = min(3.2, TARGET_W / R.width)
    pix = pg.get_pixmap(matrix=fitz.Matrix(sc, sc), clip=R, alpha=False)
    im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    caps = [fitz.Rect(l['bbox']) for b in src.get_text('dict')['blocks'] for l in b.get('lines', [])
            if CAP.match(''.join(s['text'] for s in l['spans']))]
    words = [(*[(w[0] - R.x0) * sc, (w[1] - R.y0) * sc, (w[2] - R.x0) * sc, (w[3] - R.y0) * sc], w[4]) for w in src.get_text('words')
             if R.contains(fitz.Rect(w[:4])) and not any(fitz.Rect(w[:4]).intersects(c) for c in caps) and (w[3] - w[1]) < 11.5]
    how = 'pdf'
    if len(words) < 3:
        big = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
        words = [(a / 2, b / 2, c / 2, e / 2, t) for a, b, c, e, t in ocr_words(big, sc * 2)]; how = 'ocr'
    labs = rows_from_words(words)
    out = {'id': F['id'], 'ch': F['ch'], 'fig': F['fig'], 'title': F['title'], 'w': im.width, 'h': im.height, 'src': how,
           'labels': [{'t': L['t'], 'x': round(L['b'][0] / im.width, 4), 'y': round(L['b'][1] / im.height, 4),
                       'w': round((L['b'][2] - L['b'][0]) / im.width, 4), 'h': round((L['b'][3] - L['b'][1]) / im.height, 4),
                       'bg': bg_colour(im, L['b'])} for L in labs]}
    im.save(os.path.join(OUTI, F['id'] + '.webp'), 'WEBP', quality=80, method=6)
    json.dump(out, open(os.path.join(OUTJ, F['id'] + '.json'), 'w'), ensure_ascii=False, indent=0)
    print(F['id'], how, im.size, len(out['labels']), '|', ' / '.join(L['t'] for L in out['labels'])[:260])
