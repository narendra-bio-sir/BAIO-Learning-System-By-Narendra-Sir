# NCERT Class XI figures for the study carousels (scripts/carousel/ncert/fig-<n>.webp), cropped from the
# 2026-27 NCERT Biology chapter PDFs (kebo1NN.pdf) without the NCERT watermark, labels kept.
# A slide uses one with  fig: 'nc:5.2'  (see carousel.html). Figures that NCERT prints as a tall column
# (several small parts one below the other) are set side by side so they fit a slide.
# Run: python3 scripts/carousel/ncert-figs.py <folder with the NCERT chapter PDFs> [figure numbers]
import io, os, sys
import pymupdf as fitz
from PIL import Image
NC = sys.argv[1] if len(sys.argv) > 1 else 'nc'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ncert')
DPI = 200; MAXW = 1120; GAP = 14   # GAP: points between parts set side by side
# figure: (pdf, page index, [clip in points, ...]); a clip written (page index, clip) comes from another page.
# Two figures shown together are named '5.7-5.8' (file fig-5-7-5-8.webp, caption 'NCERT Figures 5.7 and 5.8').
F = {
 '1.1': ('kebo101', 7, [(58, 146, 207, 392)]),
 '2.1': ('kebo102', 2, [(68, 553, 544, 693)]),
 '2.2': ('kebo102', 3, [(327, 456, 503, 664)]),
 '2.5': ('kebo102', 7, [(330, 233, 490, 368), (330, 372, 490, 494), (330, 497, 490, 670)]),
 '2.6': ('kebo102', 10, [(55, 100, 550, 342)]),
 '3.1': ('kebo103', 2, [(66, 262, 498, 675)]),   # (b) brown and (c) red algae
 '3.2': ('kebo103', 5, [(67, 228, 550, 650)]),
 '3.4': ('kebo103', 10, [(316, 102, 518, 267), (334, 270, 500, 499), (318, 502, 516, 665)]),
 '4.1': ('kebo104', 1, [(118, 108, 230, 256), (55, 290, 290, 487)]),
 '4.2': ('kebo104', 1, [(62, 525, 300, 672)]),
 '4.3': ('kebo104', 2, [(289, 162, 518, 402)]),
 '4.5': ('kebo104', 3, [(55, 425, 292, 680)]),
 '4.6-4.7': ('kebo104', 4, [(98, 205, 430, 438), (425, 475, 500, 615)]),
 '4.16': ('kebo104', 9, [(57, 105, 288, 212)]),
 '5.2': ('kebo105', 3, [(58, 448, 537, 660)]),
 '5.3': ('kebo105', 4, [(288, 119, 519, 333)]),
 '5.4': ('kebo105', 5, [(56, 102, 261, 454)]),
 '5.5': ('kebo105', 5, [(59, 504, 274, 675)]),
 '5.6': ('kebo105', 6, [(296, 88, 506, 330)]),
 '5.7': ('kebo105', 6, [(286, 426, 490, 672)]),
 '5.8': ('kebo105', 7, [(58, 98, 276, 230)]),
 '5.7-5.8': ('kebo105', 6, [(286, 426, 490, 672), (7, (58, 98, 276, 230))]),
 '5.9': ('kebo105', 7, [(78, 485, 516, 668)]),
 '5.11': ('kebo105', 9, [(130, 100, 465, 298)]),
 '5.12': ('kebo105', 10, [(398, 100, 490, 194), (398, 198, 490, 308), (398, 311, 490, 420), (398, 423, 490, 532), (398, 540, 490, 624)]),
 '5.14': ('kebo105', 11, [(51, 483, 290, 607)]),
 '5.15': ('kebo105', 12, [(71, 91, 465, 310)]),
 '5.14-5.15': ('kebo105', 11, [(51, 483, 290, 607), (12, (71, 91, 465, 310))]),
 '5.17': ('kebo105', 13, [(118, 465, 461, 681)]),
 '6.1': ('kebo106', 1, [(57, 337, 533, 447)]),
 '6.2': ('kebo106', 2, [(326, 100, 478, 198), (326, 214, 478, 344), (326, 360, 478, 486)]),
 '6.3': ('kebo106', 3, [(75, 90, 318, 322), (75, 328, 318, 552)]),
 '6.4': ('kebo106', 4, [(51, 242, 498, 694)]),
 '6.5': ('kebo106', 5, [(58, 288, 315, 500)]),   # (a) dicot
 '11.1': ('kebo111', 3, [(58, 100, 272, 450)]),
 '11.2': ('kebo111', 5, [(90, 494, 511, 685)]),
 '11.3': ('kebo111', 6, [(296, 145, 517, 582)]),
 '11.4': ('kebo111', 7, [(64, 294, 287, 488)]),
 '11.5': ('kebo111', 8, [(275, 115, 519, 315)]),
 '11.6': ('kebo111', 9, [(57, 117, 270, 302)]),
 '11.7': ('kebo111', 10, [(74, 102, 459, 399)]),
 '11.8': ('kebo111', 13, [(119, 118, 464, 512)]),
 '11.9': ('kebo111', 15, [(190, 327, 490, 699)]),
 '11.10': ('kebo111', 18, [(290, 470, 525, 668)]),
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
os.makedirs(OUT, exist_ok=True)
ONLY = sys.argv[2:]; D = {}
for num, (f, p, clips) in F.items():
    if ONLY and num not in ONLY: continue
    if f not in D: D[f] = doc(f)
    pg = D[f][p]
    parts = [Image.open(io.BytesIO((D[f][c[0]] if len(c) == 2 else pg).get_pixmap(dpi=DPI, clip=fitz.Rect(c[1] if len(c) == 2 else c)).tobytes('png'))).convert('RGB') for c in clips]
    gap = int(GAP * DPI / 72)
    W = sum(i.width for i in parts) + gap * (len(parts) - 1); H = max(i.height for i in parts)
    im = Image.new('RGB', (W, H), 'white'); x = 0
    for i in parts: im.paste(i, (x, (H - i.height) // 2)); x += i.width + gap
    if im.width > MAXW: im = im.resize((MAXW, round(im.height * MAXW / im.width)), Image.LANCZOS)
    im.save(os.path.join(OUT, 'fig-' + num.replace('.', '-') + '.webp'), quality=86, method=6)
    print(num, im.size)
