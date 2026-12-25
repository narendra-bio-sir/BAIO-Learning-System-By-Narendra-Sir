# NCERT Class XI Biology figures for the revision-class decks (scripts/revision-class/figs/<chap>/*.jpg),
# cropped from the chapter PDF with the NCERT watermark layer emptied first.
# Run: python3 scripts/revision-class/ncert-figs.py <folder with keboNNN.pdf> <chap, e.g. pu1-ch13>
import io, os, sys, pymupdf as fitz
from PIL import Image
NC, CHAP = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'figs', CHAP)
DPI = 220
# chap: (pdf, {name: (page index, clip in points)})
FIGS = {
 'pu1-ch13': ('kebo113.pdf', {
   'fig-13-1': (1, (50, 100, 508, 376)),    # germination and seedling development in bean
   'fig-13-2': (2, (88, 100, 247, 368)),    # root and shoot apical meristems, vascular cambium
   'fig-13-3': (2, (84, 525, 242, 662)),    # parallel line technique
   'fig-13-4': (3, (95, 315, 388, 660)),    # arithmetic, geometric, embryo phases
   'fig-13-5': (4, (60, 104, 266, 358)),    # constant linear growth
   'fig-13-6': (4, (64, 462, 268, 656)),    # sigmoid growth curve
   'fig-13-7': (5, (124, 104, 440, 302)),   # absolute and relative growth rates
   'fig-13-8': (7, (54, 104, 503, 282)),    # sequence of the developmental process
   'fig-13-9': (7, (108, 424, 476, 690)),   # heterophylly in larkspur and buttercup
   'fig-13-10': (8, (60, 544, 302, 656)),   # coleoptile experiment
   'fig-13-11': (10, (60, 104, 296, 282)),  # apical dominance
 }),
}
pdf, F = FIGS[CHAP]
d = fitz.open(os.path.join(NC, pdf))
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
