#!/usr/bin/env python3
"""Figures for the Ch19 diagram-based KCET questions: NCERT Class XI Fig. 19.1-19.5 (ncert-figs/) with the
answer label hidden under a red "?" (like the Ch11 diagram questions). Writes diagram-q-assets/pu1-ch19-*.jpg and
kcet-figs.json (question start -> img, caption, size), which build.js attaches to KCET_QUESTIONS.
Needs Pillow. Run from the repo root: python3 scripts/pu1-ch19/kcet-figs.py  (then node scripts/pu1-ch19/build.js)."""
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
C1 = 'NCERT Class XI Fig. 19.1 · Location of endocrine glands in the human body'; C2 = 'NCERT Class XI Fig. 19.2 · Pituitary and its relationship with the hypothalamus'
C3 = 'NCERT Class XI Fig. 19.3 · Thyroid (a) ventral view, parathyroid (b) dorsal view'; C4 = 'NCERT Class XI Fig. 19.4 · (a) Adrenal gland above the kidney (b) section of the adrenal gland'
C5A = 'NCERT Class XI Fig. 19.5 (a) · Action of a protein hormone'; C5B = 'NCERT Class XI Fig. 19.5 (b) · Action of a steroid hormone'
F = {
 'In NCERT Fig. 19.1 (location of endocrine glands), the gland marked ? lying in the chest': ('1', [(602, 390, 703, 414)], None, C1),
 'In NCERT Fig. 19.1, the gland marked ? on the dorsal side of the forebrain': ('1', [(508, 134, 583, 152)], None, C1),
 'In NCERT Fig. 19.1, the composite gland marked ? that has both exocrine and endocrine parts': ('1', [(632, 531, 743, 548)], None, C1),
 'In NCERT Fig. 19.1, the gonad marked ? (in male)': ('1', [(608, 783, 681, 800), (610, 811, 714, 833)], None, C1),
 'In NCERT Fig. 19.2, the route marked ? that carries hypothalamic hormones to the anterior pituitary': ('2', [(340, 446, 562, 465)], None, C2),
 'In NCERT Fig. 19.2, the lobe marked ? that is under direct neural regulation of the hypothalamus': ('2', [(388, 563, 502, 618)], None, C2),
 'In NCERT Fig. 19.3 (b) (dorsal view), the glands marked ?': ('3', [(47, 1058, 197, 1114)], None, C3),
 'In NCERT Fig. 19.4 (b), the centrally located tissue marked ?': ('4', [(588, 572, 813, 591)], None, C4),
 'In NCERT Fig. 19.4, the outer part of the adrenal gland marked ?': ('4', [(430, 18, 631, 37)], None, C4),
 'In NCERT Fig. 19.5 (a) (protein hormone), the step marked ?': ('5a', [(337, 370, 809, 435)], None, C5A),
 'In NCERT Fig. 19.5 (b) (steroid hormone), the structure marked ? formed inside the cell': ('5b', [(315, 614, 562, 673)], None, C5B),
}
EXTRA = {}
os.makedirs(OUT, exist_ok=True); meta = {}
for q, (n, boxes, crop, cap) in F.items():
    im = Image.open(os.path.join(HERE, 'ncert-figs', 'fig-19-%s.jpg' % n)).convert('RGB')
    for b in EXTRA.get(q, []): mask(im, [tuple(b)], mark=False)
    if boxes: mask(im, boxes)
    if crop: im = im.crop(crop)
    if im.width > 1000: im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
    name = 'pu1-ch19-xi-19-%s-%s.jpg' % (n, hashlib.md5(q.encode()).hexdigest()[:6])
    im.save(os.path.join(OUT, name), quality=86, optimize=True)
    meta[q] = {'img': 'diagram-q-assets/' + name, 'imgCap': cap, 'imgW': im.width, 'imgH': im.height}
jp = os.path.join(HERE, 'kcet-figs.json')
old = {}
old.update(meta); json.dump(old, open(jp, 'w'), ensure_ascii=False, indent=1)
print(len(meta), 'NCERT figures')
