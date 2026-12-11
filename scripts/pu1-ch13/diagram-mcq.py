#!/usr/bin/env python3
"""Adds PU-I Ch13 to NCERT Diagram MCQs (diagram-mcq.html): NCERT Class XI Fig. 13.2 (meristems) and
Fig. 13.8 (development) with four labels replaced by A-D badges (diagram-mcq-assets/1-13-2.jpg, 1-13-8.jpg) and two questions
on each figure. Idempotent. Run from the repo root: python3 scripts/pu1-ch13/diagram-mcq.py"""
import json, os, re
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); os.chdir(ROOT)
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

def bg(im, b):
    px = [im.getpixel((x, y)) for x in range(max(0, b[0] - 6), min(im.width, b[2] + 6), 3) for y in (max(0, b[1] - 5), min(im.height - 1, b[3] + 4))]
    return max(set(px), key=px.count)

def label(im, boxes, letter, at=None):
    d = ImageDraw.Draw(im)
    for b in boxes: d.rectangle([b[0] - 4, b[1] - 3, b[2] + 4, b[3] + 3], fill=bg(im, b))
    b = boxes[0]; cx, cy = at or ((b[0] + b[2]) / 2, (b[1] + b[3]) / 2); r = max(20, im.width / 42)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#111111')
    d.text((cx, cy + 1), letter, font=ImageFont.truetype(FONT, int(r * 1.15)), fill='#ffffff', anchor='mm')

FIGS = {
 '1-13-2': (2, 'Locations of apical meristems and vascular cambium', [('A', [(391, 52, 630, 92), (391, 99, 571, 139)], 'Shoot apical meristem'), ('B', [(378, 371, 547, 411), (378, 418, 560, 457)], 'Vascular cambium (shoot)'),
            ('C', [(393, 727, 561, 767), (393, 774, 574, 814)], 'Vascular cambium (root)'), ('D', [(378, 1061, 593, 1100), (396, 1107, 576, 1147)], 'Root apical meristem')]),
 '1-13-8': (8, 'Sequence of the developmental process in a plant cell', [('A', [(384, 256, 640, 287)], 'Plasmatic growth'), ('B', [(751, 253, 966, 283)], 'Differentiation'),
            ('C', [(577, 400, 735, 430), (567, 435, 745, 466)], 'Expansion (elongation)'), ('D', [(1077, 117, 1294, 147)], 'Senescence')]),
}
# badge centres on the end of each leader line (in source pixels); without one the badge sits on the erased label
AT = {('1-13-2', 'A'): (395, 80.5), ('1-13-2', 'B'): (395, 404), ('1-13-2', 'C'): (393, 757.5), ('1-13-2', 'D'): (393, 1083.5)}
for key, (n, title, labs) in FIGS.items():
    im = Image.open(os.path.join(HERE, 'ncert-figs', 'fig-13-%d.jpg' % n)).convert('RGB')
    for L, boxes, _ in labs: label(im, boxes, L, AT.get((key, L)))
    if im.width > 820: im = im.resize((820, round(im.height * 820 / im.width)), Image.LANCZOS)
    im.save('diagram-mcq-assets/%s.jpg' % key, quality=86, optimize=True)

D = ' &middot; '
def ex(labs): return D.join('<b>%s</b> &ndash; %s' % (L, t) for L, _, t in labs)
def base(key, n, title): return {'cls': 1, 'ch': 13, 'chTitle': 'Plant Growth and Development', 'fig': '13.%d' % n, 'img': key + '.jpg', 'src': 'NCERT Class XI Fig. 13.%d &middot; %s' % (n, title)}
def match_opts(labs, perms):
    names = [t for _, _, t in labs]
    return [', '.join('%s &ndash; %s' % ('ABCD'[i], names[j]) for i, j in enumerate(p)) for p in perms]
Q = []
k2 = FIGS['1-13-2']; labs2 = k2[2]
Q.append(dict(id='1-13-2-m', type='match', q='Identify the parts labelled A, B, C and D in this NCERT diagram (Locations of meristems).',
  opts=match_opts(labs2, [(0, 2, 1, 3), (3, 1, 2, 0), (0, 1, 2, 3), (1, 0, 3, 2)]), ans=2, explain=ex(labs2), **base('1-13-2', 2, k2[1])))
Q.append(dict(id='1-13-2-f', type='func', q='In this NCERT diagram (Locations of meristems), identify the part labelled <b>B</b> and its function.',
  opts=['<b>Vascular cambium</b> &ndash; lateral meristem that increases the girth of the shoot (secondary growth)', '<b>Shoot apical meristem</b> &ndash; increases the length of the shoot (primary growth)',
        '<b>Vascular cambium</b> &ndash; increases the length of the shoot (primary growth)', '<b>Cork cambium</b> &ndash; forms the root cap'],
  ans=0, explain=ex(labs2) + '<br><b>B &ndash; Vascular cambium</b>: a lateral meristem of dicots and gymnosperms; it adds secondary tissues and increases girth.', **base('1-13-2', 2, k2[1])))
k8 = FIGS['1-13-8']; labs8 = k8[2]
Q.append(dict(id='1-13-8-m', type='match', q='Identify the parts labelled A, B, C and D in this NCERT diagram (Sequence of development in a plant cell).',
  opts=match_opts(labs8, [(1, 0, 2, 3), (0, 1, 2, 3), (0, 2, 1, 3), (3, 1, 2, 0)]), ans=1, explain=ex(labs8), **base('1-13-8', 8, k8[1])))
Q.append(dict(id='1-13-8-f', type='func', q='In this NCERT diagram (Sequence of development in a plant cell), identify the process labelled <b>D</b>.',
  opts=['<b>Differentiation</b> &ndash; the cell matures to do a specific job', '<b>Senescence</b> &ndash; the ageing phase of the mature cell that ends in death',
        '<b>Plasmatic growth</b> &ndash; increase in protoplasm after division', '<b>Senescence</b> &ndash; the dividing phase of the meristematic cell'],
  ans=1, explain=ex(labs8) + '<br><b>D &ndash; Senescence</b>: development runs from germination to senescence; the mature cell ages and dies.', **base('1-13-8', 8, k8[1])))

p = 'diagram-mcq.html'; s = open(p, encoding='utf-8').read()
if '"id":"1-13-2-m"' in s: print('diagram-mcq: already has Ch13'); raise SystemExit
js = ','.join(json.dumps(q, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') for q in Q) + ','
i = s.index('{"id":"1-14-1-m"'); s = s[:i] + js + s[i:]
open(p, 'w', encoding='utf-8').write(s); print('diagram-mcq: +', len(Q))
