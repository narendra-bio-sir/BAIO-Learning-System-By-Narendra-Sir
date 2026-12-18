#!/usr/bin/env python3
"""Figures for the Ch18 diagram-based KCET questions: NCERT Class XI Fig. 18.1-18.4 (ncert-figs/) with the
answer label hidden under a red "?" (like the Ch11 diagram questions). Writes diagram-q-assets/pu1-ch18-*.jpg and
kcet-figs.json (question start -> img, caption, size), which build.js attaches to KCET_QUESTIONS.
Needs Pillow. Run from the repo root: python3 scripts/pu1-ch18/kcet-figs.py  (then node scripts/pu1-ch18/kcet-figs.js
for the two drawn figures, then node scripts/pu1-ch18/build.js)."""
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
        h = Y1 - Y0; r = max(28, min(h, X1 - X0) * .62); cx, cy = (X0 + X1) / 2, (Y0 + Y1) / 2
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#ffffff', outline='#d0342c', width=max(3, int(r / 8)))
        f = ImageFont.truetype(FONT, int(r * 1.45)); d.text((cx, cy + r * .04), '?', font=f, fill='#d0342c', anchor='mm')

# question start -> (figure, boxes to hide, crop (x0,y0,x1,y1) or None, caption)
C1 = 'NCERT Class XI Fig. 18.1 · Structure of a neuron'; C2 = 'NCERT Class XI Fig. 18.2 · Impulse conduction through an axon (at points A and B)'
C3 = 'NCERT Class XI Fig. 18.3 · Axon terminal and synapse'; C4 = 'NCERT Class XI Fig. 18.4 · Sagittal section of the human brain'
F = {
 'In NCERT Fig. 18.1 (structure of a neuron), the gap marked ?': ('1', [(174, 1112, 322, 1141), (174, 1160, 322, 1187)], None, C1),
 'In NCERT Fig. 18.1, the granular bodies marked ?': ('1', [(19, 213, 140, 241), (155, 213, 320, 251)], None, C1),
 'In NCERT Fig. 18.2, the ion marked ?': ('2', [(166, 65, 224, 96)], None, C2),
 'In NCERT Fig. 18.2, the impulse generated at site A': ('2', [], None, C2),
 'In NCERT Fig. 18.3, the fluid-filled space marked ?': ('3', [(1039, 631, 1300, 670)], None, C3),
 'In NCERT Fig. 18.3, the structures marked ?': ('3', [(1057, 896, 1244, 933)], None, C3),
 'In NCERT Fig. 18.4 (sagittal section of brain), the band of fibres marked ?': ('4', [(1171, 155, 1496, 193)], None, C4),
 'In NCERT Fig. 18.4, the part marked ? at the base of the thalamus': ('4', [(398, 641, 663, 677)], None, C4),
 'In NCERT Fig. 18.4, the convoluted part of the hindbrain marked ?': ('4', [(572, 818, 790, 848)], None, C4),
 'In NCERT Fig. 18.4, the part of the hindbrain marked ? that is continuous': ('4', [(590, 877, 778, 911)], None, C4),
}
# labels hidden without a ? mark
EXTRA = {'In NCERT Fig. 18.2, the ion marked ?': [(166, 381, 224, 412)]}
os.makedirs(OUT, exist_ok=True); meta = {}
for q, (n, boxes, crop, cap) in F.items():
    im = Image.open(os.path.join(HERE, 'ncert-figs', 'fig-18-%s.jpg' % n)).convert('RGB')
    for b in EXTRA.get(q, []): mask(im, [tuple(b)], mark=False)
    if boxes: mask(im, boxes)
    if crop: im = im.crop(crop)
    if im.width > 1000: im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
    name = 'pu1-ch18-xi-18-%s-%s.jpg' % (n, hashlib.md5(q.encode()).hexdigest()[:6])
    im.save(os.path.join(OUT, name), quality=86, optimize=True)
    meta[q] = {'img': 'diagram-q-assets/' + name, 'imgCap': cap, 'imgW': im.width, 'imgH': im.height}
jp = os.path.join(HERE, 'kcet-figs.json')
old = {}
old.update(meta); json.dump(old, open(jp, 'w'), ensure_ascii=False, indent=1)
print(len(meta), 'NCERT figures')
