#!/usr/bin/env python3
"""PU-I chapter kit: figures for the diagram-based KCET questions, from the chapter's NCERT crops
(pu1-chNN-assets/ncert-fig-NN-*.jpg) with the answer label hidden under a red "?".
Spec: scripts/pu1-chNN/kcet-figs-spec.json  {question start: [fig, [[x0,y0,x1,y1], ...], crop or null, caption]}
(label boxes in figure pixels, e.g. from tesseract). Writes diagram-q-assets/pu1-chNN-*.jpg and
scripts/pu1-chNN/kcet-figs.json, which build.js attaches to KCET_QUESTIONS.
Run from the repo root: python3 scripts/pu1-bio-kit/kcet-figs.py 14"""
import json, os, sys, hashlib
from PIL import Image, ImageDraw, ImageFont
KIT = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(KIT))
N = ''.join(c for c in sys.argv[1] if c.isdigit()); HERE = os.path.join(ROOT, 'scripts', 'pu1-ch' + N); ASSETS = os.path.join(ROOT, 'pu1-ch%s-assets' % N)
OUT = os.path.join(ROOT, 'diagram-q-assets'); FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

def bg(im, box):
    """most common colour just outside the box = the label's background"""
    x0, y0, x1, y1 = box; px = []
    for x in range(max(0, x0 - 6), min(im.width, x1 + 6), 3):
        for y in (max(0, y0 - 5), min(im.height - 1, y1 + 4)): px.append(im.getpixel((x, y)))
    return max(set(px), key=px.count)

def mask(im, boxes, mark=True, off=(0, 0)):
    d = ImageDraw.Draw(im); X0 = min(b[0] for b in boxes); Y0 = min(b[1] for b in boxes); X1 = max(b[2] for b in boxes); Y1 = max(b[3] for b in boxes)
    for b in boxes: d.rectangle([b[0] - 4, b[1] - 3, b[2] + 4, b[3] + 3], fill=bg(im, b))
    if mark:
        h = Y1 - Y0; r = max(28, min(h, X1 - X0) * .62); cx, cy = (X0 + X1) / 2 + off[0], (Y0 + Y1) / 2 + off[1]
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#ffffff', outline='#d0342c', width=max(3, int(r / 8)))
        f = ImageFont.truetype(FONT, int(r * 1.45)); d.text((cx, cy + r * .04), '?', font=f, fill='#d0342c', anchor='mm')

F = json.load(open(os.path.join(HERE, 'kcet-figs-spec.json')))
os.makedirs(OUT, exist_ok=True); meta = {}
for q, (n, boxes, crop, cap, *rest) in F.items():   # optional 5th item: [dx, dy] shift of the red ? mark
    im = Image.open(os.path.join(ASSETS, 'ncert-fig-%s-%s.jpg' % (N, n))).convert('RGB')
    if boxes: mask(im, [tuple(b) for b in boxes], off=tuple(rest[0]) if rest else (0, 0))
    if crop: im = im.crop(tuple(crop))
    if im.width > 1000: im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
    name = 'pu1-ch%s-xi-%s-%s-%s.jpg' % (N, N, n, hashlib.md5(q.encode()).hexdigest()[:6])
    im.save(os.path.join(OUT, name), quality=86, optimize=True)
    meta[q] = {'img': 'diagram-q-assets/' + name, 'imgCap': cap, 'imgW': im.width, 'imgH': im.height}
json.dump(meta, open(os.path.join(HERE, 'kcet-figs.json'), 'w'), ensure_ascii=False, indent=1)
print(len(meta), 'NCERT figures')
