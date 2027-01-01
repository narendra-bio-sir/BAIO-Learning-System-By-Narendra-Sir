#!/usr/bin/env python3
"""NCERT Diagram MCQs (diagram-mcq.html): centre the A-D badges on the bracket, brace or line they name.

* 1-17-2b (sarcomere, NCERT XI Fig. 17.2 b) is rebuilt from the clean NCERT crop
  (pu1-unittest-prep-assets/fig-17-2b.jpg): B on the top of the Z-line leader, D in the middle of the
  A-band bracket, A in the middle of the I-band bracket, C in the middle of the H-zone bracket.
* 1-17-8 (rib cage): D moves to the middle of its bracket (ribs 8-10).
* 1-5-3 (regions of the root tip): D, A and C move level with the tips of their braces.
Measured in source pixels. Idempotent. Run from anywhere: python3 scripts/diagram-mcq/centre-badges.py"""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(ROOT)
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
A = 'diagram-mcq-assets/'

def badge(d, cx, cy, r, letter):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#111111')
    d.text((cx, cy + 1), letter, font=ImageFont.truetype(FONT, int(r * 1.15)), fill='#ffffff', anchor='mm')

# 1. sarcomere: erase the four NCERT labels, then one badge per label, centred on what it names
im = Image.open('pu1-unittest-prep-assets/fig-17-2b.jpg').convert('RGB'); d = ImageDraw.Draw(im)
for box in [(86, 0, 170, 35), (350, 34, 470, 66), (652, 34, 752, 66), (362, 380, 474, 410)]:   # Z line, A band, I band, H zone
    d.rectangle(box, fill='#ffffff')
d.line([(123, 30), (123, 86)], fill='#555555', width=2)      # Z-line leader, rejoined under the badge
r = 20
badge(d, 123.5, 22, r, 'B')                                   # Z line: top of its leader
badge(d, (198 + 620) / 2, 47, r, 'D')                         # A band: bracket x 198-620 at y 70
badge(d, (635 + 762) / 2, 47, r, 'A')                         # I band: bracket x 635-762
badge(d, (343 + 491) / 2, 396, r, 'C')                        # H zone: bracket x 343-491 at y 376
im.save(A + '1-17-2b.jpg', quality=88, optimize=True)

# 2. move a badge already drawn on a figure: white out the old disc, redraw line pieces it hid, draw the new one
def move(key, moves, lines=()):
    im = Image.open(A + key + '.jpg').convert('RGB'); d = ImageDraw.Draw(im)
    for (ox, oy, r, _, _, _) in moves: d.ellipse([ox - r - 2, oy - r - 2, ox + r + 2, oy + r + 2], fill='#ffffff')
    for seg, col, w in lines: d.line(seg, fill=col, width=w)
    for (_, _, r, nx, ny, L) in moves: badge(d, nx, ny, r, L)
    im.save(A + key + '.jpg', quality=88, optimize=True)

# idempotent: only move when the badge is still at its old place (dark pixel at the old centre, white at the new)
def still_old(key, ox, oy, nx, ny):
    px = Image.open(A + key + '.jpg').convert('L')
    return px.getpixel((int(ox), int(oy - 14))) < 80 and px.getpixel((int(nx), int(ny + 16))) > 150

if still_old('1-17-8', 40.5, 446.5, 40.5, 469.5):
    # bracket line x 41-42 from y 386 to 553; the old badge sat in a gap at y 425-494
    move('1-17-8', [(40.5, 446.5, 18.5, 41.5, 469.5, 'D')], [([(41.5, 424), (41.5, 496)], '#2b2b2b', 2)])
if still_old('1-5-3', 560, 145, 560, 158):
    # brace tips: D y 157, A y 378, C y 509.5 (badges keep their x)
    move('1-5-3', [(560, 145, 24, 560, 158, 'D'), (462.5, 358.5, 24.5, 462.5, 378, 'A'), (424.5, 499.5, 24.5, 424.5, 509.5, 'C')])
print('badges centred: 1-17-2b, 1-17-8, 1-5-3')
