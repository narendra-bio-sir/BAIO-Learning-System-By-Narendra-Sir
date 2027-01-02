# NCERT Class XI Biology figures for the revision-class decks (scripts/revision-class/figs/<chap>/*.jpg),
# cropped from the chapter PDF with the NCERT watermark layer emptied first.
# Run: python3 scripts/revision-class/ncert-figs.py <folder with keboNNN.pdf> <chap, e.g. pu1-ch13>
import io, os, sys, pymupdf as fitz
from PIL import Image, ImageDraw
NC, CHAP = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'figs', CHAP)
DPI = 220
# chap: (pdf, {name: (page index, clip in points[, rects in points painted white, e.g. a neighbouring figure])})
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
 'pu1-ch2': ('kebo102.pdf', {
   'fig-2-1': (2, (58, 565, 556, 684)),      # bacteria of different shapes
   'fig-2-2': (3, (325, 450, 505, 662)),     # Nostoc
   'fig-2-4': (5, [(340, 98, 520, 280), (340, 282, 525, 393), (340, 395, 520, 522), (340, 535, 530, 650)]),   # protists
   'fig-2-5': (7, [(330, 236, 490, 368), (330, 372, 490, 492), (330, 495, 490, 671)]),   # fungi: Mucor, Aspergillus, Agaricus
   'fig-2-6': (10, (60, 100, 540, 340)),     # TMV and bacteriophage
 }),
 'pu1-ch3': ('kebo103.pdf', {
   'fig-3-1a': (2, (115, 100, 400, 285)),     # green algae: Volvox, Ulothrix
   'fig-3-1b': (2, (60, 271, 495, 494), [(340, 266, 400, 287), (285, 465.5, 396, 499)]),     # brown algae: Laminaria, Fucus, Dictyota
   'fig-3-1c': (2, (110, 464, 448, 674), [(105, 460, 165, 487), (245, 460, 285, 491), (395, 460, 450, 491)]),     # red algae: Porphyra, Polysiphonia
   'fig-3-2ab': (5, (105, 222, 525, 425)),   # Marchantia female and male thalli
   'fig-3-2c': (5, (68, 425, 285, 668)),     # Funaria gametophyte and sporophyte
   'fig-3-2d': (5, (295, 425, 545, 668)),    # Sphagnum gametophyte
   'fig-3-3a': (8, (40, 105, 300, 345)),     # Selaginella
   'fig-3-3b': (8, (315, 108, 502, 432)),    # Equisetum
   'fig-3-3c': (8, (68, 445, 230, 656)),     # fern
   'fig-3-3d': (8, (325, 433, 475, 682)),    # Salvinia
   'fig-3-4': (10, (312, 100, 520, 664)),    # Cycas, Pinus, Ginkgo
   'fig-3-5': (11, (215, 265, 502, 469)),    # dicot and monocot angiosperms
 }),
 'pu1-ch5': ('kebo105.pdf', {
   'fig-5-3': (4, (288, 135, 520, 330)),     # regions of the root tip
   'fig-5-9': (7, (76, 482, 518, 676)),      # hypogynous, perigynous, epigynous
   'fig-5-14': (11, (58, 480, 285, 610)),    # dicot seed
   'fig-5-1': (3, (30, 85, 325, 402)),       # parts of a flowering plant
   'fig-5-4': (5, (40, 88, 280, 458)),       # structure of a leaf
   'fig-5-6': (6, (290, 90, 540, 332)),      # phyllotaxy
   'fig-5-11': (9, (100, 95, 520, 310)),     # aestivation
   'fig-5-12': (10, [(398, 97, 494, 203), (398, 203, 492, 314), (398, 315, 492, 424), (398, 424, 492, 536), (398, 536, 492, 626)]),    # placentation
   'fig-5-15': (12, (160, 103, 520, 302), [(150, 192, 280, 310)]),   # monocot seed
   'fig-5-16': (12, (335, 440, 520, 684)),   # floral diagram, mustard
   'fig-5-17': (13, (100, 465, 525, 688)),   # Solanum nigrum
 }),
 'pu1-ch6': ('kebo106.pdf', {
   'fig-6-1': (1, (55, 335, 535, 452)),      # stomata
   'fig-6-2': (2, [(318, 100, 472, 198), (318, 210, 472, 350), (318, 358, 472, 490)]),   # radial, conjoint closed, conjoint open
   'fig-6-3': (3, (55, 80, 313, 556)),       # T.S. dicot and monocot root
   'fig-6-4': (4, (48, 231, 500, 698)),      # T.S. dicot and monocot stem
   'fig-6-5': (5, (55, 286, 321, 692)),      # T.S. dicot and monocot leaf
 }),
 'pu1-ch9': ('kebo109.pdf', {
   'fig-9-1': (3, (40, 86, 545, 450)),      # small molecular weight compounds: sugars, amino acids, lipids (nucleic acid part is fig-9-1n)
  'fig-9-1n': (3, (40, 453, 545, 674)),     # nitrogen bases, nucleosides, nucleotide
  'fig-9-2': (6, (48, 392, 566, 680)),      # portion of glycogen
  'fig-9-3': (8, (52, 98, 321, 416)),       # protein structure
   'fig-9-4': (11, (280, 95, 520, 314)),     # activation energy
   'fig-9-5': (12, (52, 522, 538, 682)),     # pH, temperature, substrate concentration
 }),
 'pu1-ch10': ('kebo110.pdf', {
   'fig-10-1': (1, (298, 118, 502, 320)),    # cell cycle
   'fig-10-2a': (3, [(345, 106, 505, 236), (345, 238, 505, 362), (345, 379, 505, 522), (345, 523, 505, 650)]),   # mitosis: prophase to metaphase
   'fig-10-2b': (4, [(62, 105, 222, 270), (62, 286, 222, 460), (62, 474.5, 222, 645)]),   # mitosis: anaphase, telophase, daughter cells
   'fig-10-3': (7, (40, 102, 535, 322)),     # stages of meiosis I
   'fig-10-4': (8, (50, 100, 540, 361)),     # stages of meiosis II
 }),
 'pu1-ch11': ('kebo111.pdf', {
   'fig-11-1': (3, (60, 98, 272, 456)),      # Priestley's experiment
   'fig-11-2': (5, (88, 493.6, 510, 686)),     # chloroplast
   'fig-11-3': (6, (300, 105, 540, 582)),    # absorption and action spectra
   'fig-11-4': (7, (62, 292, 292, 486)),     # light harvesting complex
   'fig-11-6': (9, (62, 110, 292, 312)),     # cyclic photophosphorylation
   'fig-11-5': (8, (280, 110, 520, 320)),    # Z scheme
   'fig-11-7': (10, (72, 100, 462, 400)),    # ATP synthesis through chemiosmosis
   'fig-11-8': (13, (116, 103, 466, 512)),   # Calvin cycle
   'fig-11-9': (15, (188, 325, 492, 698)),   # Hatch and Slack pathway
   'fig-11-10': (18, (290, 470, 522, 672)),  # light intensity graph
 }),
 'pu1-ch12': ('kebo112.pdf', {
   'fig-12-1': (3, (56, 150, 298, 582)),     # glycolysis
   'fig-12-2': (4, (282, 398, 512, 642)),    # anaerobic respiration
   'fig-12-3': (6, (272, 98, 514, 324)),    # Krebs cycle
   'fig-12-4': (7, (52, 98, 326, 542)),      # electron transport system
   'fig-12-5': (8, (284, 126, 514, 300)),    # ATP synthesis in mitochondria
 }),
 'pu1-ch18': ('kebo118.pdf', {
   'fig-18-1': (2, (55, 101, 270, 456)),     # neuron
   'fig-18-2': (3, (78, 104, 411, 310)),     # impulse conduction through an axon
   'fig-18-3': (4, (152, 444, 486, 686)),    # axon terminal and synapse
   'fig-18-4': (5, (60, 444, 448, 690)),     # sagittal section of the human brain
 }),
 'pu1-ch19': ('kebo119.pdf', {
   'fig-19-2': (2, (282, 98, 512, 365)),     # pituitary and hypothalamus
   'fig-19-4': (5, (150, 244, 494, 508)),    # adrenal gland
   'fig-19-1': (1, (40, 95, 322, 446)),      # location of endocrine glands
   'fig-19-3': (3, (55, 195, 255, 645)),     # thyroid and parathyroid
   'fig-19-5a': (9, (64, 366, 536, 653)),    # protein hormone action
   'fig-19-5b': (10, (36, 76, 520, 442)),    # steroid hormone action
 }),
 'pu1-ch15': ('kebo115.pdf', {
   'fig-15-1': (1, (58, 584, 534, 688)),     # formed elements in blood
   'fig-15-3': (8, (283, 104, 516, 208)),    # standard ECG
   'fig-15-4': (9, (130, 172, 470, 410)),    # schematic plan of blood circulation
 }),
 'pu1-ch16': ('kebo116.pdf', {
   'fig-16-2': (2, (272, 98, 522, 316)),     # L.S. of kidney
   'fig-16-3': (2, (54, 398, 440, 660)),     # nephron with blood vessels, duct and tubule
   'fig-16-4': (3, (84, 95, 314, 332)),      # Malpighian body
   'fig-16-6': (6, (48, 282, 520, 688)),     # nephron and vasa recta: counter current mechanism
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
def crop(p, clip):
    return Image.open(io.BytesIO(d[p].get_pixmap(dpi=DPI, clip=fitz.Rect(clip)).tobytes('png'))).convert('RGB')
for name, (p, clip, *blank) in F.items():
    if isinstance(clip[0], tuple):   # a list of clips (a tall figure) laid side by side in one row
        parts = [crop(p, c) for c in clip]
        im = Image.new('RGB', (sum(x.width for x in parts) + 40 * (len(parts) - 1), max(x.height for x in parts)), 'white')
        x0 = 0
        for x in parts: im.paste(x, (x0, (im.height - x.height) // 2)); x0 += x.width + 40
        im.save(os.path.join(OUT, name + '.jpg'), quality=88); print(name, im.size); continue
    im = crop(p, clip)
    for r in (blank[0] if blank else []):
        k = DPI / 72
        ImageDraw.Draw(im).rectangle([(r[0] - clip[0]) * k, (r[1] - clip[1]) * k, (r[2] - clip[0]) * k, (r[3] - clip[1]) * k], fill='white')
    im.save(os.path.join(OUT, name + '.jpg'), quality=88)
    print(name, im.size)
