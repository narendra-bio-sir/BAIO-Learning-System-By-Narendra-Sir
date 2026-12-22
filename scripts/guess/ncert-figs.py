# NCERT figures for the diagram questions of the guess papers (guess/fig/*.webp), cropped from the NCERT
# Class XI / XII Biology chapter PDFs (kebo1NN.pdf, lebo1NN.pdf) without the NCERT watermark.
# The figure labels are drawn as outlines, not text, so a label that would give the answer away is
# painted over with the background colour after rendering and, where the question needs it, replaced by a letter.
# Run: python3 scripts/guess/ncert-figs.py <folder with the NCERT chapter PDFs>
import pymupdf as fitz, io, os, sys
from PIL import Image, ImageDraw, ImageFont
NC = sys.argv[1] if len(sys.argv) > 1 else 'nc'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'guess', 'fig')
DPI = 260; S = DPI / 72
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(11 * S))
# name: (pdf, page index, clip in points, [(box in page points to paint over, letter or '')])
F = {
 'growth-curve': ('lebo111', 6, (52, 362, 278, 514), []),                      # Fig 11.3
 'pyramid-inverted': ('lebo112', 7, (225, 602, 405, 656), []),                 # Fig 12.4 (c)
 'pyramid-energy': ('lebo112', 8, (110, 80, 385, 245),                         # Fig 12.4 (d)
    [((341, 182, 374, 194), 'X'), ((343, 156, 372, 168), 'Y')]),
 'gel': ('lebo109', 7, (78, 305, 300, 420),                                    # Fig 9.3
    [((136, 333, 174, 346.5), 'X'), ((221, 333, 267, 346.5), 'Y')]),
 'sperm': ('lebo102', 6, (45, 85, 292, 350),                                   # Fig 2.6
    [((149, 113, 200, 128), 'A'), ((149, 128, 260, 157), 'B'), ((148, 198, 210, 211), 'C'),
     ((148, 211, 290, 238), ''), ((118, 212, 148, 226), ''), ((149, 252, 172, 267), 'D')]),
 'calvin': ('kebo111', 13, (118, 92, 470, 512),                                # Fig 11.8
    [((344, 191, 413, 202), 'X'), ((347, 377, 403, 388), 'Y'), ((131, 277, 197, 289), 'Z')]),
 'o2-curve': ('kebo114', 8, (276, 338, 512, 574), []),                         # Fig 14.5
 'ecg': ('kebo115', 8, (276, 100, 512, 206),                                   # Fig 15.3
    [((295, 165, 305, 175.5), 'A'), ((346, 170, 357.5, 179.5), ''), ((359, 110, 370, 122), 'B'),
     ((372, 170, 382, 179.5), ''), ((435, 161, 446, 170.5), 'C')]),
}
def doc(f):
    d = fitz.open(os.path.join(NC, f + '.pdf'))
    # MuPDF draws the "Watermark" layer even when it is off, so empty every object drawn in it
    wm = [x for x, o in d.get_ocgs().items() if o['name'] == 'Watermark']
    oc = set(wm) | {x for x in range(1, d.xref_length()) if d.xref_get_key(x, 'Type') == ('name', '/OCMD') and any('%d 0 R' % w in d.xref_get_key(x, 'OCGs')[1] for w in wm)}
    for x in range(1, d.xref_length()):
        t, v = d.xref_get_key(x, 'OC')
        if t == 'xref' and int(v.split()[0]) in oc: d.update_stream(x, b'')
    return d
def bg(im, b):
    # most common colour on the edge of the box = the background behind the label
    x0, y0, x1, y1 = b; px = [im.getpixel((x, y)) for x in range(x0, x1, 2) for y in (y0, y1 - 1)] + [im.getpixel((x, y)) for y in range(y0, y1, 2) for x in (x0, x1 - 1)]
    return max(set(px), key=px.count)
os.makedirs(OUT, exist_ok=True)
for name, (f, p, clip, marks) in F.items():
    pg = doc(f)[p]
    im = Image.open(io.BytesIO(pg.get_pixmap(dpi=DPI, clip=fitz.Rect(clip)).tobytes('png'))).convert('RGB')
    dr = ImageDraw.Draw(im)
    for (a, b, c, d), letter in marks:
        box = [int((a - clip[0]) * S), int((b - clip[1]) * S), int((c - clip[0]) * S), int((d - clip[1]) * S)]
        dr.rectangle(box, fill=bg(im, box))
        if letter: dr.text((box[0] + 4, (box[1] + box[3]) / 2), letter, font=FONT, fill=(200, 0, 0), anchor='lm')
    im.save(os.path.join(OUT, name + '.webp'), quality=86)
    print(name, im.size)
