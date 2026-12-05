#!/usr/bin/env python3
"""Figures for the Ch13 diagram-based KCET questions: NCERT Class XI Fig. 13.1-13.11 (ncert-figs/) with the
answer label hidden under a red "?" (like the Ch11 diagram questions). Writes diagram-q-assets/pu1-ch13-*.jpg and
kcet-figs.json (question start -> img, caption, size), which build.js attaches to KCET_QUESTIONS.
Needs Pillow. Run from the repo root: python3 scripts/pu1-ch13/kcet-figs.py  (then node scripts/pu1-ch13/kcet-figs.js
for the two drawn figures, then node scripts/pu1-ch13/build.js)."""
import json, os, hashlib
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'diagram-q-assets'); FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

def bg(im, box):
    """most common colour just outside the box = the label's background"""
    x0, y0, x1, y1 = box; px = []
    for x in range(max(0, x0 - 6), min(im.width, x1 + 6), 3):
        for y in (max(0, y0 - 5), min(im.height - 1, y1 + 4)): px.append(im.getpixel((x, y)))
    return max(set(px), key=px.count)

def mask(im, boxes, mark=True):
    d = ImageDraw.Draw(im); X0 = min(b[0] for b in boxes); Y0 = min(b[1] for b in boxes); X1 = max(b[2] for b in boxes); Y1 = max(b[3] for b in boxes)
    for b in boxes: d.rectangle([b[0] - 4, b[1] - 3, b[2] + 4, b[3] + 3], fill=bg(im, b))
    if mark:
        h = Y1 - Y0; r = max(22, min(h, X1 - X0) * .62); cx, cy = (X0 + X1) / 2, (Y0 + Y1) / 2
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#ffffff', outline='#d0342c', width=max(3, int(r / 8)))
        f = ImageFont.truetype(FONT, int(r * 1.45)); d.text((cx, cy + r * .04), '?', font=f, fill='#d0342c', anchor='mm')

# question start -> (figure, boxes to hide, crop (x0,y0,x1,y1) or None, caption)
F = {
 'In NCERT Fig. 13.2, the lateral meristem marked ?': ('2', [(378, 371, 560, 411), (378, 418, 560, 457)], None, 'NCERT Class XI Fig. 13.2 · Locations of apical meristems and vascular cambium'),
 'In NCERT Fig. 13.1 (germination in bean), the part': ('1', [(853, 460, 991, 489)], None, 'NCERT Class XI Fig. 13.1 · Germination and seedling development in bean'),
 'In NCERT Fig. 13.3 (parallel line technique), the zones A': ('3', [(656, 418, 690, 452)], None, 'NCERT Class XI Fig. 13.3 · Parallel line technique'),
 'In NCERT Fig. 13.6 (sigmoid growth curve), the phase marked ?': ('6', [(274, 699, 345, 740), (359, 699, 479, 740)], None, 'NCERT Class XI Fig. 13.6 · Idealised sigmoid growth curve'),
 'In NCERT Fig. 13.6, growth levels off': ('6', [(518, 60, 729, 102), (743, 60, 863, 102)], None, 'NCERT Class XI Fig. 13.6 · Idealised sigmoid growth curve'),
 'In NCERT Fig. 13.8 (sequence of development': ('8', [(751, 253, 966, 283)], None, 'NCERT Class XI Fig. 13.8 · Sequence of the developmental process in a plant cell'),
 'In NCERT Fig. 13.9 (b), buttercup': ('9', [(985, 885, 1295, 945)], None, 'NCERT Class XI Fig. 13.9 · Heterophylly in (a) larkspur and (b) buttercup'),
 'In NCERT Fig. 13.10, the coleoptile marked ?': ('10', [(342, 393, 367, 433)], None, 'NCERT Class XI Fig. 13.10 · Experiment showing the coleoptile tip is the source of auxin'),
 'In NCERT Fig. 13.11, the plant marked ?': ('11', [(854, 714, 904, 754)], None, 'NCERT Class XI Fig. 13.11 · Apical dominance'),
}
# labels hidden without a ? mark
EXTRA = {'In NCERT Fig. 13.1 (germination in bean), the part': [(260, 485, 398, 513)], 'In NCERT Fig. 13.9 (b), buttercup': [(60, 963, 410, 1008)]}
os.makedirs(OUT, exist_ok=True); meta = {}
for q, (n, boxes, crop, cap) in F.items():
    im = Image.open(os.path.join(HERE, 'ncert-figs', 'fig-13-%s.jpg' % n)).convert('RGB')
    for b in EXTRA.get(q, []): mask(im, [tuple(b)], mark=False)
    mask(im, boxes)
    if crop: im = im.crop(crop)
    if im.width > 1000: im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
    name = 'pu1-ch13-xi-13-%s-%s.jpg' % (n, hashlib.md5(q.encode()).hexdigest()[:6])
    im.save(os.path.join(OUT, name), quality=86, optimize=True)
    meta[q] = {'img': 'diagram-q-assets/' + name, 'imgCap': cap, 'imgW': im.width, 'imgH': im.height}
jp = os.path.join(HERE, 'kcet-figs.json')
old = json.load(open(jp)) if os.path.exists(jp) else {}
old.update(meta); json.dump(old, open(jp, 'w'), ensure_ascii=False, indent=1)
print(len(meta), 'NCERT figures')
