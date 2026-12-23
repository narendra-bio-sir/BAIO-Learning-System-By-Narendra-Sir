# NCERT figures for the diagram questions of the guess papers (guess/fig/*.webp), cropped from the NCERT
# Class XI / XII Biology chapter PDFs (kebo1NN.pdf, lebo1NN.pdf) without the NCERT watermark.
# The figure labels are drawn as outlines, not text, so a label that would give the answer away is
# painted over with the background colour after rendering and, where the question needs it, replaced by a letter.
# Run: python3 scripts/guess/ncert-figs.py <folder with the NCERT chapter PDFs>
import math, pymupdf as fitz, io, os, sys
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
     ((148, 211, 290, 238), ''), ((118, 212, 148, 226), ''), ((149, 252, 172, 267), 'D'),
     ('line', (106.5, 213, 119, 216.6), 1.1), ('line', (110.5, 224.6, 119, 224.6), 1.1)]),   # mitochondria pointers
 'calvin': ('kebo111', 13, (118, 92, 470, 512),                                # Fig 11.8
    [((344, 191, 413, 202), 'X'), ((347, 377, 403, 388), 'Y'), ((131, 277, 197, 289), 'Z')]),
 'o2-curve': ('kebo114', 8, (276, 338, 512, 574), []),                         # Fig 14.5
 'ecg': ('kebo115', 8, (276, 100, 512, 206),                                   # Fig 15.3
    [((295, 165, 305, 175.5), 'A'), ((346, 170, 355.3, 179.5), ''), ((359, 110, 370, 122), 'B'),
     ((372, 170, 382, 179.5), ''), ((435, 161, 446, 170.5), 'C')]),
 # more diagram questions
 'embryo-sac': ('lebo101', 9, (352, 247, 530, 470),                            # Fig 1.8 (c)
    [((467, 264, 520, 276), 'A'), ((467, 355, 526, 366), 'B'), ((469, 367, 525, 379), ''), ((469, 379, 489, 393), 'C'),
     ((469, 411, 518, 424), 'D'), ((465, 438, 516, 462), ''),
     ('line', (425, 372.6, 468.5, 372.6), 1.2), ('line', (421, 440.1, 466, 443.8), 1.3), ('line', (425, 444.2, 466, 443.9), 1.3), ((441, 440.3, 457, 445.8), '')]),
 'placentation': ('kebo105', 10, (400, 312, 496, 409), []),                    # Fig 5.12 (c)
 'monocot-stem': ('kebo106', 4, (50, 514, 278, 690), [((257, 676, 278, 690), '')]),   # Fig 6.4 (b)
 'mitochondrion': ('kebo108', 12, (50, 100, 392, 290),                         # Fig 8.7
    [((157, 103, 213, 124), 'A'), ((219, 118, 273, 139), 'B'), ((264, 111, 347, 133), ''), ((240, 150, 273, 163), 'C'), ((301, 149, 333, 161), 'D'),
     ('line', (296, 135.3, 271.4, 190.8), 1.6)]),
 'metaphase': ('kebo110', 3, (368, 524, 480, 636), []),                        # Fig 10.2 (b)
 'nephron': ('kebo116', 2, (50, 398, 455, 663),                                # Fig 16.3
    [((148, 457, 198, 481), 'A', 'r'), ((357, 470, 411, 504), 'B'), ((59, 573, 118, 585), 'C', 'r'),
     ((349, 519, 402, 553), 'D')]),
 'sarcomere': ('kebo117', 3, (165, 503, 455, 660),                             # Fig 17.2 (b)
    [((199, 505, 226, 517), 'P'), ((290, 514, 325, 526), 'Q'), ((392, 514, 423, 526), 'R'), ((294, 631, 328, 643), 'S')]),
 'neuron': ('kebo118', 2, (45, 103, 250, 455),                                 # Fig 18.1
    [((59, 146, 135, 159), ''), ('line', (134, 153.6, 158, 153.6), 1.2), ((89, 179, 135, 191), 'A', 'r'), ((108, 301, 134, 313), 'B', 'r'), ((96, 362, 135, 385), 'C', 'r'), ((90, 430, 134, 453), 'D', 'r')]),
 'seminiferous': ('lebo102', 2, (155, 85, 520, 345),                           # Fig 2.2
    [((183, 161, 234, 184), 'A', 'r'), ((162, 220, 235, 233), 'B', 'r'), ((172, 256, 235, 269), 'C', 'r'), ((343, 327, 399, 340), 'D')]),
 'pedigree': ('lebo104', 22, (33, 410, 262, 556), [((115, 541, 134, 556), '')]),   # Fig 4.14 (a)
 'lac-operon': ('lebo105', 22, (62, 82, 465, 352),                             # Fig 5.14
    [((147, 94, 156, 105), 'X'), ((147, 215, 156, 226), ''), ((77, 313, 114, 325), 'Y', 'r')]),
 'antibody': ('lebo107', 8, (215, 290, 520, 528), [((244, 403, 272, 426), 'X', 'r'), ((257, 466, 317, 479), 'Y', 'r'),
    ('line', (408.2, 422.5, 408.2, 468), 1.2)]),   # unlabelled pointer to the other light chain   # Fig 7.4
 'biogas': ('lebo108', 7, (52, 77, 368, 345),                                  # Fig 8.8
    [((341, 87, 362, 98), ''), ((164, 179, 239, 190), '', 'v'), ((256, 153, 310, 164), 'X')]),
 'pbr322': ('lebo109', 8, (300, 330, 518, 498), []),                           # Fig 9.4
 'proinsulin': ('lebo110', 5, (50, 78, 240, 232), [((105, 213, 176, 228), 'X')]),   # Fig 10.3
 'species-area': ('lebo113', 4, (52, 225, 328, 456), []),                      # Fig 13.2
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
    # the background behind the label: the most common colour on the box edge, or their average on a shaded background
    x0, y0, x1, y1 = b; px = [im.getpixel((x, y)) for x in range(x0, x1, 2) for y in (y0, y1 - 1)] + [im.getpixel((x, y)) for y in range(y0, y1, 2) for x in (x0, x1 - 1)]
    top = max(set(px), key=px.count)
    return top if px.count(top) >= len(px) * 0.6 else None
def erase_line(im, src, p0, p1, hw):
    (x0, y0), (x1, y1) = p0, p1
    L = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L, (y1 - y0) / L; nx, ny = -uy, ux
    W, H = im.size; off = hw + 2.5
    for y in range(int(min(y0, y1) - hw - 1), int(max(y0, y1) + hw + 2)):
        for x in range(int(min(x0, x1) - hw - 1), int(max(x0, x1) + hw + 2)):
            if not (0 <= x < W and 0 <= y < H): continue
            t = (x - x0) * ux + (y - y0) * uy; dn = (x - x0) * nx + (y - y0) * ny
            if t < -hw or t > L + hw or abs(dn) > hw: continue
            px, py = x - dn * nx, y - dn * ny   # point on the line, then sample just outside it on both sides
            a = src.getpixel((min(W - 1, max(0, int(px + nx * off))), min(H - 1, max(0, int(py + ny * off)))))
            b = src.getpixel((min(W - 1, max(0, int(px - nx * off))), min(H - 1, max(0, int(py - ny * off)))))
            k = (dn + hw) / (2 * hw)   # blend by side, so edges crossed by the line stay put
            im.putpixel((x, y), tuple(int(b[i] * (1 - k) + a[i] * k) for i in range(3)))
os.makedirs(OUT, exist_ok=True)
ONLY = sys.argv[2:]
for name, (f, p, clip, marks) in F.items():
    if ONLY and name not in ONLY: continue
    pg = doc(f)[p]
    im = Image.open(io.BytesIO(pg.get_pixmap(dpi=DPI, clip=fitz.Rect(clip)).tobytes('png'))).convert('RGB')
    dr = ImageDraw.Draw(im)
    src = im.copy()
    for m in marks:
        if m[0] == 'line':   # erase a leader line whose label is hidden: refill it from the colours on both sides
            (a, b, c, d), w = m[1], m[2]
            erase_line(im, src, ((a - clip[0]) * S, (b - clip[1]) * S), ((c - clip[0]) * S, (d - clip[1]) * S), w * S / 2 + 1.5)
            continue
        (a, b, c, d), letter = m[0], m[1]
        box = [int((a - clip[0]) * S), int((b - clip[1]) * S), int((c - clip[0]) * S), int((d - clip[1]) * S)]
        col = None if len(m) > 2 and m[2] == 'v' else bg(im, box)
        if len(m) > 2 and m[2] == 'v':   # shaded across (a cylinder): carry each column's colour from just above the box
            for x in range(box[0], box[2] + 1): dr.line([(x, box[1]), (x, box[3])], fill=im.getpixel((x, max(box[1] - 3, 0))))
        elif col is None:   # shaded or striped background: carry each row's colour from just left of the box
            for y in range(box[1], box[3] + 1): dr.line([(box[0], y), (box[2], y)], fill=im.getpixel((max(box[0] - 3, 0), y)))
        else: dr.rectangle(box, fill=col)
        if letter and len(m) > 2 and m[2] == 'r': dr.text((box[2] - 4, (box[1] + box[3]) / 2), letter, font=FONT, fill=(200, 0, 0), anchor='rm')
        elif letter: dr.text((box[0] + 4, (box[1] + box[3]) / 2), letter, font=FONT, fill=(200, 0, 0), anchor='lm')
    im.save(os.path.join(OUT, name + '.webp'), quality=86)
    print(name, im.size)
