# NCERT Class XI Biology Chapter 8 figures for the Ch8 revision-class deck (scripts/pu1-ch8-revision/figs/*.jpg),
# cropped from the chapter PDF (kebo108.pdf) with the NCERT watermark layer emptied first.
# Run: python3 scripts/pu1-ch8-revision/ncert-figs.py <folder with kebo108.pdf>
import io, os, sys, pymupdf as fitz
from PIL import Image
NC = sys.argv[1] if len(sys.argv) > 1 else 'nc'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'figs')
DPI = 220
# name: (page index, clip in points)
F = {
 'fig-8-1': (4, (30, 95, 520, 445)),     # shapes of cells
 'fig-8-2': (5, (55, 95, 290, 305)),     # eukaryotic cell vs bacteria, PPLO, viruses
 'fig-8-3a': (7, (100, 95, 490, 423)),   # plant cell
 'fig-8-3b': (7, (100, 425, 490, 690)),  # animal cell
 'fig-8-4': (8, (70, 450, 485, 695)),    # fluid mosaic model
 'fig-8-5': (10, (290, 95, 522, 445)),   # endoplasmic reticulum
 'fig-8-6': (10, (290, 465, 490, 695)),  # Golgi apparatus
 'fig-8-7': (12, (55, 98, 385, 290)),    # mitochondrion
 'fig-8-8': (13, (55, 98, 325, 240)),    # chloroplast
 'fig-8-9': (13, (52, 504, 250, 612)),   # ribosome
 'fig-8-10': (14, (50, 95, 495, 300)),   # cilia / flagella 9+2
 'fig-8-11': (15, (57, 298, 320, 462)),  # nucleus
 'fig-8-12': (16, (375, 105, 522, 365)), # chromosome with kinetochore
 'fig-8-13': (16, (40, 456, 475, 690)),  # types of chromosomes
}
d = fitz.open(os.path.join(NC, 'kebo108.pdf'))
wm = [x for x, o in d.get_ocgs().items() if o['name'] == 'Watermark']
oc = set(wm) | {x for x in range(1, d.xref_length()) if d.xref_get_key(x, 'Type') == ('name', '/OCMD') and any('%d 0 R' % w in d.xref_get_key(x, 'OCGs')[1] for w in wm)}
for x in range(1, d.xref_length()):
    t, v = d.xref_get_key(x, 'OC')
    if t == 'xref' and int(v.split()[0]) in oc: d.update_stream(x, b'')
os.makedirs(OUT, exist_ok=True)
for name, (p, clip) in F.items():
    im = Image.open(io.BytesIO(d[p].get_pixmap(dpi=DPI, clip=fitz.Rect(clip)).tobytes('png'))).convert('RGB')
    im.save(os.path.join(OUT, name + '.jpg'), quality=88)
    print(name, im.size)
