# Figures for diagram-based questions in the revision tests: an NCERT crop (watermark layer emptied) with chosen labels
# painted over in the background colour and replaced by letters (A, B, C ...), plus the clean crop for the solutions.
# The spec (which label becomes which letter) is part of the answer, so it lives in the sealed test file, never here.
# Run by session-test.js: python3 qfig.py <spec.json> <ncert folder> <out folder>
#   spec: { name, pdf: 'kebo113.pdf', page, clip: [x0, y0, x1, y1],
#           hide: [ { text: 'Plasmatic growth' | texts: ['Reaction', 'centre'] | rect: [x0, y0, x1, y1],
#                     as: 'A' (or '' to blank it), at: 'l' | 'c' | 'r' (letter position, default 'c') } ] }
#   text: every occurrence inside the clip gets the letter; texts: the first occurrence of each, joined into one box.
import io, json, os, statistics, sys, pymupdf as fitz
from PIL import Image, ImageDraw, ImageFont
spec, NC, OUT = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]
DPI = 220; S = DPI / 72
d = fitz.open(os.path.join(NC, spec['pdf']))
wm = [x for x, o in d.get_ocgs().items() if o['name'] == 'Watermark']
oc = set(wm) | {x for x in range(1, d.xref_length()) if d.xref_get_key(x, 'Type') == ('name', '/OCMD') and any('%d 0 R' % w in d.xref_get_key(x, 'OCGs')[1] for w in wm)}
for x in range(1, d.xref_length()):
    t, v = d.xref_get_key(x, 'OC')
    if t == 'xref' and int(v.split()[0]) in oc: d.update_stream(x, b'')
pg = d[spec['page']]; clip = fitz.Rect(spec['clip'])
im = Image.open(io.BytesIO(pg.get_pixmap(dpi=DPI, clip=clip).tobytes('png'))).convert('RGB')
os.makedirs(OUT, exist_ok=True)
im.save(os.path.join(OUT, spec['name'] + '.jpg'), quality=88)

def find(t):
    r = [q for q in pg.search_for(t, clip=clip)]
    if not r: raise SystemExit('label not found: ' + t)
    return r
boxes = []
for h in spec.get('hide', []):
    if 'rect' in h: boxes.append((fitz.Rect(h['rect']), h))
    elif 'texts' in h:
        u = fitz.Rect(find(h['texts'][0])[0])
        for t in h['texts'][1:]: u |= find(t)[0]
        boxes.append((u, h))
    else:
        for r in find(h['text']): boxes.append((fitz.Rect(r), h))
dr = ImageDraw.Draw(im); px = im.load()
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(10.5 * S))
for r, h in boxes:
    r = fitz.Rect(r.x0 - 1.2, r.y0 - 0.8, r.x1 + 1.2, r.y1 + 0.8)
    x0, y0, x1, y1 = [int(round(v)) for v in ((r.x0 - clip.x0) * S, (r.y0 - clip.y0) * S, (r.x1 - clip.x0) * S, (r.y1 - clip.y0) * S)]
    x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, im.width - 1), min(y1, im.height - 1)
    ring = [px[x, y] for x in range(x0, x1 + 1) for y in (max(y0 - 3, 0), min(y1 + 3, im.height - 1))] + \
           [px[x, y] for y in range(y0, y1 + 1) for x in (max(x0 - 3, 0), min(x1 + 3, im.width - 1))]
    bg = tuple(int(statistics.median(c[i] for c in ring)) for i in range(3))
    dr.rectangle([x0, y0, x1, y1], fill=bg)
    if h.get('as'):
        tw, th = dr.textbbox((0, 0), h['as'], font=font)[2:]
        at = h.get('at', 'c'); cy = (y0 + y1) / 2
        cx = x0 + tw / 2 + 2 if at == 'l' else x1 - tw / 2 - 2 if at == 'r' else (x0 + x1) / 2
        dr.text((cx, cy), h['as'], font=font, fill=(0, 0, 0), anchor='mm')
im.save(os.path.join(OUT, spec['name'] + '-q.jpg'), quality=90)
print(spec['name'], len(boxes), 'labels')
