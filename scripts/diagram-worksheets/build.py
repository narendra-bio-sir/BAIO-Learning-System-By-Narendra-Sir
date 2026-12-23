"""Build the Diagram Labelling Worksheets (diagram-worksheets.html).

For each chosen NCERT figure: crop it from the chapter PDF (watermark removed), blank out its labels and
record where each label was, so the page can draw an empty box there and list the label in the Word Bank.
I PUC books keep labels as PDF text (removed with redaction); II PUC books draw labels as outlines, so
those are found with Tesseract OCR and painted out.

Usage: DWS_AUTO=<auto-dir> python3 scripts/diagram-worksheets/build.py /path/to/ncert-pdfs
(needs kebo1NN.pdf / lebo1NN.pdf, PyMuPDF, Pillow, numpy, scipy, tesseract). The PDFs are not kept in the repo.
<auto-dir> is made by extract_auto.py for the I PUC figures picked from it.
"""
import fitz, re, json, os, sys, subprocess, io, csv
from PIL import Image, ImageDraw, ImageOps
import numpy as np
from scipy import ndimage
fitz.TOOLS.mupdf_display_errors(False)
NC = sys.argv[1].rstrip('/') + '/'
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'diagram-worksheets')
os.makedirs(OUT + '/img', exist_ok=True)
Z = 3
SKIP = re.compile(r"^(\(?[a-zA-Z]\)|\(?[ivx]+\)|\d+(\.\d+)?|[A-Z]\d?|[35]['’′]?|\d['’′]|N|C)$")

def page_clean(pdf, pno):
    d = fitz.open(NC + pdf); dd = fitz.open(); dd.insert_pdf(d, from_page=pno, to_page=pno); p = dd[0]
    W, H = p.rect.width, p.rect.height
    # the book's watermark is a big square image; figure strips are wide but short, so keep those
    for x in [i[0] for i in p.get_images(full=True) if any(r.width > W * .7 and r.height > H * .4 for r in p.get_image_rects(i[0]))]:
        try: p.delete_image(x)
        except Exception: pass
    return dd, p

def group(rows):
    """rows: [{'t','r'}] text pieces on one line -> labels (join continuation lines)."""
    rows = [x for x in rows if not SKIP.match(x['t'].strip()) and len(x['t']) <= 60]
    rows.sort(key=lambda x: (x['r'].y0, x['r'].x0))
    labels = []
    for x in rows:
        for lb in labels:
            lr = lb['last']; r = x['r']
            ov = min(r.x1, lr.x1) - max(r.x0, lr.x0)
            cont = x['t'][:1].islower() or x['t'][:1] in '(-' or lb['t'].endswith('-')
            if cont and 0 <= r.y0 - lr.y1 < r.height * .8 and ov > .3 * min(r.width, lr.width) and lb['n'] < 3:
                lb['t'] = (lb['t'][:-1] if lb['t'].endswith('-') and x['t'][:1].islower() else lb['t'] + ' ') + x['t']
                lb['r'] |= r; lb['last'] = r; lb['n'] += 1; break
        else: labels.append({'t': x['t'], 'r': fitz.Rect(x['r']), 'last': x['r'], 'n': 1})
    return labels

def rows_from_words(words, gapk=.9):
    words = sorted(words, key=lambda w: (round((w['r'].y0 + w['r'].y1) / 2), w['r'].x0))
    rows = []
    for w in words:
        r = w['r']; h = r.height
        for row in rows:
            lr = row['r']
            if abs((lr.y0 + lr.y1) / 2 - (r.y0 + r.y1) / 2) < h * .45 and 0 <= r.x0 - lr.x1 < h * gapk:
                row['t'] += ' ' + w['t']; row['r'] |= r; break
        else: rows.append({'t': w['t'], 'r': fitz.Rect(r)})
    return rows

def text_fig(pdf, pno, rect):
    dd, p = page_clean(pdf, pno); rect = fitz.Rect(rect)
    words = [{'t': w[4], 'r': fitz.Rect(w[:4])} for w in p.get_text('words') if rect.contains(fitz.Rect(w[:4]))]
    labels = group(rows_from_words(words))
    for lb in labels: p.add_redact_annot(lb['r'] + (-.6, -.6, .6, .6), fill=False)
    p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE, text=fitz.PDF_REDACT_TEXT_REMOVE)
    im = Image.open(io.BytesIO(p.get_pixmap(matrix=fitz.Matrix(Z, Z), clip=rect, alpha=False).tobytes('png'))).convert('RGB')
    return im, rect, labels

def render(pdf, pno, rect, z):
    dd, p = page_clean(pdf, pno)
    return Image.open(io.BytesIO(p.get_pixmap(matrix=fitz.Matrix(z, z), clip=fitz.Rect(rect), alpha=False).tobytes('png'))).convert('RGB')

def ocr_line(crop):
    crop = ImageOps.expand(crop, 20, fill='white'); crop = crop.resize((crop.width * 2, crop.height * 2))
    crop.save('/tmp/dws_c.png')
    tsv = subprocess.run(['tesseract', '/tmp/dws_c.png', '-', '--psm', '7', 'tsv'], capture_output=True, text=True).stdout
    ws = [(r['text'].strip(), float(r['conf'])) for r in csv.DictReader(io.StringIO(tsv), delimiter='\t', quoting=csv.QUOTE_NONE) if (r.get('text') or '').strip()]
    if not ws: return '', 0
    return ' '.join(w for w, _ in ws), sum(c for _, c in ws) / len(ws)

def ink(im):
    a = np.asarray(im).astype(int)
    return (a.max(2) - a.min(2) < 70) & (a.mean(2) < 150)

def text_blobs(im, OZ):
    """Find printed words in a flat figure image: dark grey glyph-sized blobs, joined along the line, read with OCR."""
    M = ink(im)
    lab, n = ndimage.label(M, structure=np.ones((3, 3)))
    keep = np.zeros_like(M)
    for k, sl in enumerate(ndimage.find_objects(lab), 1):
        h = sl[0].stop - sl[0].start; w = sl[1].stop - sl[1].start
        if h < OZ * 1.6 or h > OZ * 9.5 or w > OZ * 16 or (w > 5 * h and h < OZ * 3): continue
        if (lab[sl] == k).sum() < OZ * OZ * .6: continue
        keep[sl] |= (lab[sl] == k)
    D = ndimage.binary_dilation(keep, structure=np.ones((int(OZ * .6), int(OZ * 4.5))))
    out = []
    for sl in ndimage.find_objects(ndimage.label(D)[0]):
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        if y1 - y0 < OZ * 3 or x1 - x0 < OZ * 5: continue
        sub = keep[y0:y1, x0:x1]; ys = np.where(sub.any(1))[0]; xs = np.where(sub.any(0))[0]
        b = [x0 + xs[0], y0 + ys[0], x0 + xs[-1] + 1, y0 + ys[-1] + 1]
        t, c = ocr_line(im.crop((b[0] - 3, b[1] - 3, b[2] + 3, b[3] + 3)))
        if c < 55 or not re.search(r'[A-Za-z]{2}', t): continue
        out.append({'t': t, 'b': [int(v) for v in b]})
    out.sort(key=lambda o: (o['b'][1], o['b'][0]))
    return out

def ocr_fig(pdf, pno, rect, spec):
    """spec: list of [indices, text] picking/merging OCR'd words, or ['add', text, [pt rect]] for words OCR missed."""
    OZ = 4; rect = fitz.Rect(rect)
    im = render(pdf, pno, rect, OZ)
    words = text_blobs(im, OZ)
    if os.environ.get('DWS_DEBUG'): print(' | '.join(f"{i}:{w['t']}" for i, w in enumerate(words)))
    M = ink(im); labels = []
    for it in spec:
        if it[0] == 'add':
            r = fitz.Rect(it[2]); x0, y0, x1, y1 = [int(v) for v in ((r.x0 - rect.x0) * OZ, (r.y0 - rect.y0) * OZ, (r.x1 - rect.x0) * OZ, (r.y1 - rect.y0) * OZ)]
            sub = M[y0:y1, x0:x1]; ys = np.where(sub.any(1))[0]; xs = np.where(sub.any(0))[0]
            b = [x0 + xs[0], y0 + ys[0], x0 + xs[-1] + 1, y0 + ys[-1] + 1]; t = it[1]
        else:
            idx, t = it
            bs = [words[i]['b'] for i in idx]
            b = [min(q[0] for q in bs), min(q[1] for q in bs), max(q[2] for q in bs), max(q[3] for q in bs)]
            if os.environ.get('DWS_DEBUG'): print('   ', t, '<=', ' + '.join(words[i]['t'] for i in idx))
        labels.append({'t': t, 'r': fitz.Rect(rect.x0 + b[0] / OZ, rect.y0 + b[1] / OZ, rect.x0 + b[2] / OZ, rect.y0 + b[3] / OZ), 'px': b})
    dr = ImageDraw.Draw(im)
    for lb in labels:
        b = lb['px']; dr.rectangle([b[0] - 5, b[1] - 5, b[2] + 5, b[3] + 5], fill='white')
    return im, rect, labels

def auto_fig(fid, auto):
    """I PUC figure already cut by the auto extractor (lw/c2): reuse its image and labels."""
    r = auto[fid]
    im = Image.open(os.path.join(AUTO_DIR, fid + '.png')).convert('RGB')
    rect = fitz.Rect(r['reg'])
    labels = [{'t': l['t'], 'r': fitz.Rect(rect.x0 + l['x'] * rect.width, rect.y0 + l['y'] * rect.height,
                                        rect.x0 + (l['x'] + l['w']) * rect.width, rect.y0 + (l['y'] + l['h']) * rect.height)} for l in r['labels']]
    return im, rect, labels

def writing_boxes(im, px):
    """Grow each blank label box into empty white space only, so a box never covers the drawing or another box.

    Target size is about 15 x 4.6 mm when the sheet is printed (figure width ~57 mm, or less for tall figures).
    The image gets a white margin first, so labels at the edge can grow outwards; it is trimmed again at the end.
    """
    W, H = im.size
    mx, my = round(W * .07), round(H * .03)
    big = Image.new('RGB', (W + 2 * mx, H + 2 * my), 'white'); big.paste(im, (mx, my)); im = big
    px = [[q[0] + mx, q[1] + my, q[2] + mx, q[3] + my] for q in px]
    W, H = im.size
    a = np.asarray(im).astype(int)
    ink = (a.min(2) < 222) | (a.max(2) - a.min(2) > 40)
    for q in px:  # the erased label area itself is free
        ink[max(0, int(q[1])):int(q[3]) + 1, max(0, int(q[0])):int(q[2]) + 1] = False
    ink = ndimage.binary_dilation(ink, iterations=2)
    S = np.zeros((H + 1, W + 1), int); S[1:, 1:] = ink.cumsum(0).cumsum(1)
    def free(x0, y0, x1, y1):
        x0, y0, x1, y1 = max(0, int(x0)), max(0, int(y0)), min(W, int(np.ceil(x1))), min(H, int(np.ceil(y1)))
        if x1 <= x0 or y1 <= y0: return False
        return S[y1, x1] - S[y0, x1] - S[y1, x0] + S[y0, x0] == 0
    figw = min(57.0, 54.0 * (W / H))           # printed figure width in mm (compact sheet)
    tw, th = 15 * W / figw, min(4.6 * W / figw, .14 * H)
    B = [list(q) for q in px]; G = 3; st = 2
    def clear(i, r):
        if r[0] < 0 or r[1] < 0 or r[2] > W or r[3] > H: return False
        for j, o in enumerate(B):
            if j != i and r[0] < o[2] + G and r[2] > o[0] - G and r[1] < o[3] + G and r[3] > o[1] - G: return False
        return True
    moved = True
    while moved:
        moved = False
        for i, r in enumerate(B):
            w, h = r[2] - r[0], r[3] - r[1]
            if h < th:
                for d in ((0, -st, 0, 0), (0, 0, 0, st)):
                    n = [r[0] + d[0], r[1] + d[1], r[2] + d[2], r[3] + d[3]]
                    strip = (n[0], n[1], n[2], r[1]) if d[1] else (n[0], r[3], n[2], n[3])
                    if clear(i, n) and free(*strip): r[:] = n; moved = True
            w = r[2] - r[0]
            if w < tw:
                for d in ((-st, 0, 0, 0), (0, 0, st, 0)):
                    n = [r[0] + d[0], r[1] + d[1], r[2] + d[2], r[3] + d[3]]
                    strip = (n[0], n[1], r[0], n[3]) if d[0] else (r[2], n[1], n[2], n[3])
                    if clear(i, n) and free(*strip): r[:] = n; moved = True
    # trim the margin back to the drawing plus the boxes
    ys, xs = np.where(ink.any(1))[0], np.where(ink.any(0))[0]
    x0 = min([xs[0]] + [r[0] for r in B]); x1 = max([xs[-1]] + [r[2] for r in B])
    y0 = min([ys[0]] + [r[1] for r in B]); y1 = max([ys[-1]] + [r[3] for r in B])
    pad = round(.01 * W); x0, y0 = max(0, int(x0) - pad), max(0, int(y0) - pad); x1, y1 = min(W, int(x1) + pad), min(H, int(y1) + pad)
    im = im.crop((x0, y0, x1, y1))
    return im, [[r[0] - x0, r[1] - y0, r[2] - x0, r[3] - y0] for r in B]

def fix(labels, merge=(), drop=(), rename=None, setbox=None):
    rename = rename or {}
    out = []
    used = set()
    for grp in merge:
        r = fitz.Rect(labels[grp[0]]['r'])
        for i in grp: r |= labels[i]['r']; used.add(i)
        out.append((grp[0], {'t': ' '.join(labels[i]['t'] for i in grp), 'r': r}))
    for i, l in enumerate(labels):
        if i in used or i in drop: continue
        out.append((i, dict(l)))
    out.sort(key=lambda x: x[0])
    res = [l for _, l in out]
    for l in res:
        if l['t'] in rename: l['t'] = rename[l['t']]
    if setbox:
        for t, box in setbox.items():
            res = [l for l in res if l['t'] != t] + [{'t': t, 'r': fitz.Rect(box)}]
    return res

AUTO_DIR = os.environ.get('DWS_AUTO') or sys.exit('Set DWS_AUTO to the folder made by extract_auto.py (see its header).')
_aj = os.path.join(AUTO_DIR, 'all.json')
auto = {r['id']: r for r in json.load(open(_aj if os.path.exists(_aj) else os.path.join(os.path.dirname(AUTO_DIR), 'c2all.json')))}

# id, title, source (auto id | ('text'|'ocr', pdf, page, rect)), fixes
I1 = [
 ('1-2-2_6', 'Bacteriophage', '1-2-2_6', {'white': [[0, .95, 1, 1], [.4, .8, .56, .885]]}),
 ('1-3-3_2', 'Bryophytes: Marchantia & Moss', '1-3-3_2', {'white': [[.40, .415, .49, .465]]}),
 ('1-5-5_1', 'Parts of a Flowering Plant', '1-5-5_1', {'fn': '551', 'white': [[0, .97, 1, 1]]}),
 ('1-5-5_14', 'Dicotyledonous Seed', '1-5-5_14', {'white': [[.955, 0, 1, 1]]}),
 ('1-6-6_1', 'Stomata', '1-6-6_1', {}),
 ('1-8-8_7', 'Mitochondrion (L.S.)', '1-8-8_7', {'white': [[0, .95, 1, 1]]}),
 ('1-8-8_10', 'Cilium / Flagellum (T.S.)', '1-8-8_10', {'merge': [(0, 1), (2, 3, 4), (5, 6), (7, 8), (9, 10)], 'rename': {'Central microtuble': 'Central microtubule'}, 'white': [[.38, .8, .5, .885]]}),
 ('1-11-11_2', 'Chloroplast (EM view)', '1-11-11_2', {'drop': [0]}),
 ('1-11-11_4', 'Light Harvesting Complex', '1-11-11_4', {}),
]
I2 = [
 ('1-7-7_1', 'Frog: External Features', '1-7-7_1', {}),
 ('1-7-7_3', 'Frog: Male Reproductive System', '1-7-7_3', {'white': [[0, 0, 1, .025], [0, .965, 1, 1]]}),
 ('1-14-14_1', 'Human Respiratory System', '1-14-14_1', {'rename': {'heart': 'Heart'}}),
 ('1-15-15_1', 'Formed Elements of Blood', '1-15-15_1', {'rename': {'R B C': 'RBC'}}),
 ('1-16-16_4', 'Malpighian Body', '1-16-16_4', {}),
 ('1-17-17_1', 'Skeletal Muscle (T.S.)', '1-17-17_1', {'white': [[0, .955, 1, 1]]}),
 ('1-17-17_6', 'Human Skull', '1-17-17_6', {}),
 ('1-19-19_1', 'Human Endocrine Glands', '1-19-19_1', {'merge': [(3, 4)]}),
 ('1-19-19_2', 'Hypothalamus & Pituitary', '1-19-19_2', {'white': [[0, 0, .03, 1]]}),
]
I3 = [
 ('1-18-18_1', 'Structure of a Neuron', ('ocr', 'kebo118.pdf', 2, (78, 96, 272, 456), [
   [[0], 'Dendrites'], [[1], "Nissl's granules"], [[2], 'Cell body'], [[3], 'Nucleus'], [[4], 'Schwann cell'], [[5], 'Axon'],
   [[6, 7], 'Myelin sheath'], [[8, 9], 'Node of Ranvier'], [[10, 11], 'Axon terminal'], [[12, 13], 'Synaptic knob']]), {}),
 ('1-5-5_10', 'Parts of a Flower', ('text', 'kebo105.pdf', 8, (38, 572, 214, 690)), {}),
 ('1-4-4_16', 'Chordate Characters', '1-4-4_16', {}),
 ('1-4-4_2', 'Germ Layers', '1-4-4_2', {}),
 ('1-4-4_15', 'Balanoglossus', '1-4-4_15', {}),
 ('1-7-7_4', 'Frog: Female Reproductive System', '1-7-7_4', {'post': [('white', 4, 172, 18, 186), ('white', 4, 285, 18, 299), ('white', 4, 436, 18, 450)]}),
 ('1-17-17_7', 'Vertebral Column', '1-17-17_7', {}),
 ('1-19-19_4', 'Adrenal Gland', '1-19-19_4', {}),
 ('1-9-9_4', 'Activation Energy (Graph)', '1-9-9_4', {'crop': [.045, 0, 0, 0], 'white': [[0, 0, .028, 1], [0, .955, 1, 1]]}),
]
II1 = [
 ('2-1-1_1', 'L.S. of a Flower', ('ocr', 'lebo101.pdf', 3, (155, 75, 515, 385), [
   ['add', 'Stigma', (250, 78, 292, 92)], [[0], 'Anther'], [[1], 'Petal'], ['add', 'Style', (158, 158, 188, 172)],
   [[9], 'Filament'], [[11], 'Sepal'], ['add', 'Ovary', (327, 366, 362, 382)]]), {}),
 ('2-1-1_3', 'T.S. of a Young Anther', ('ocr', 'lebo101.pdf', 5, (50, 78, 336, 252), [
   [[0], 'Connective'], [[1], 'Epidermis'], [[2], 'Endothecium'], [[3, 4], 'Sporogenous tissue'], [[5], 'Middle layers'], [[6], 'Tapetum']]), {}),
 ('2-1-1_7', 'Anatropous Ovule', ('ocr', 'lebo101.pdf', 8, (295, 140, 515, 345), [
   [[0], 'Hilum'], [[1], 'Funicle'], [[2], 'Micropyle'], [[3], 'Micropylar pole'], [[4], 'Outer integument'], [[5], 'Inner integument'],
   [[6], 'Nucellus'], [[7], 'Embryo sac'], [[8], 'Chalazal pole']]), {}),
 ('2-1-1_8', 'Mature Embryo Sac', ('ocr', 'lebo101.pdf', 9, (352, 244, 542, 470), [
   [[0], 'Chalazal end'], [[1], 'Antipodals'], [[3], 'Polar nuclei'], [[4], 'Central cell'], [[5], 'Egg'], [[6], 'Synergids'],
   [[7, 8], 'Filiform apparatus'], [[9], 'Micropylar end']]), {}),
 ('2-1-1_14', 'Dicot Embryo', ('ocr', 'lebo101.pdf', 18, (360, 78, 518, 266), [
   [[0], 'Plumule'], [[1], 'Cotyledons'], [[2], 'Hypocotyl'], [[3], 'Radicle'], [[4], 'Root cap']]), {}),
 ('2-2-2_1', 'Male Reproductive System', ('ocr', 'lebo102.pdf', 1, (212, 312, 503, 510), [
   [[0], 'Ureter'], [[1, 2], 'Urinary bladder'], [[3], 'Vas deferens'], [[4, 5], 'Seminal vesicle'], [[6], 'Prostate'],
   [[7, 8], 'Bulbourethral gland'], [[9], 'Epididymis'], [[10], 'Urethra'], [[11], 'Vasa efferentia'], [[12], 'Rete testis'],
   [[13], 'Testicular lobules'], [[14], 'Testis'], [[15], 'Foreskin'], [[16], 'Glans penis']]), {}),
 ('2-2-2_3', 'Female Reproductive System', ('ocr', 'lebo102.pdf', 3, (38, 480, 400, 672), [
   [[0], 'Uterine fundus'], [[1], 'Uterine cavity'], [[2], 'Isthmus'], [[3, 5], 'Fallopian tube'], [[4], 'Ampulla'], [[6], 'Infundibulum'],
   [[7], 'Endometrium'], [[8], 'Ovary'], [[9], 'Myometrium'], [[10], 'Fimbriae'], [[11], 'Perimetrium'], [[12], 'Cervix'],
   [[13], 'Cervical canal'], [[14], 'Vagina']]), {}),
 ('2-2-2_6', 'Structure of a Sperm', ('ocr', 'lebo102.pdf', 6, (45, 78, 290, 350), [
   [[0, 1], 'Plasma membrane'], [[2], 'Acrosome'], [[3, 5], 'Nucleus containing chromosomal material'], [[4], 'Head'], [[6], 'Neck'],
   [[7], 'Middle piece'], [[8, 9], 'Mitochondria (energy source for swimming)'], [[10], 'Tail']]), {}),
 ('2-2-2_7', 'Section of Ovary', ('ocr', 'lebo102.pdf', 7, (248, 77, 514, 273), [
   [[0, 2], 'Tertiary follicle showing antrum'], [[1, 3], 'Primary follicle'], [[4, 6], 'Blood vessels'], [[5, 7], 'Graafian follicle'],
   [[8, 9], 'Secondary oocyte'], [[10, 11], 'Corpus luteum']]), {}),
]
II2 = [
 ('2-2-2_4', 'Mammary Gland', ('ocr', 'lebo102.pdf', 4, (180, 440, 515, 682), [
   [[0], 'Fat'], [[1], 'Mammary lobe'], [[2], 'Mammary alveolus'], [[3], 'Mammary duct'], [[4], 'Ampulla'], [[5], 'Rib'],
   [[6], 'Lactiferous duct'], [[7, 8], 'Muscles between ribs'], [[9], 'Nipple'], [[10, 12], 'Pectoralis major muscle'], [[11], 'Areola']]), {}),
 ('2-2-2_5', 'Seminiferous Tubule (Section)', ('ocr', 'lebo102.pdf', 5, (274, 365, 512, 548), [
   [[0], 'Spermatozoa'], [[1], 'Spermatid'], [[2, 3], 'Secondary spermatocyte'], [[4, 5], 'Primary spermatocyte'], [[6], 'Sertoli cell'],
   [[7], 'Spermatogonium']]), {}),
 ('2-5-5_4', 'Nucleosome', ('ocr', 'lebo105.pdf', 4, (310, 150, 515, 310), [
   [[1], 'DNA'], ['add', 'H1 histone', (400, 155, 466, 170)], [[2, 3], 'Histone octamer'], [[4], 'Core of histone molecules']]), {}),
 ('2-5-5_9', 'Transcription Unit', ('ocr', 'lebo105.pdf', 13, (66, 305, 504, 431), [
   [[0], 'Transcription start site'], [[1], 'Promoter'], [[2], 'Terminator'], [[3], 'Structural gene'], [[4], 'Template strand'],
   [[5], 'Coding strand']]), {}),
 ('2-5-5_12', 'tRNA: the Adapter Molecule', ('ocr', 'lebo105.pdf', 19, (80, 294, 430, 444), [
   [[2], 'tRNA'], [[4], 'Anticodon'], [[5], 'Codon'], [[6], 'mRNA'], [[3], 'tRNA']]), {}),
 ('2-7-7_4', 'Antibody Molecule', ('ocr', 'lebo107.pdf', 8, (214, 290, 516, 527), [
   [[0], 'Antigen binding site'], [[4, 5], 'Light chain'], [[6], 'Heavy chain'], [[1], 'Antigen binding site']]),
  {'post': [('heal', 643, 451, 651, 594, 10)]}),
 ('2-9-9_4', 'Cloning Vector pBR322', ('ocr', 'lebo109.pdf', 8, (310, 330, 500, 500), [
   [[2], 'EcoR I'], [[0], 'Cla I'], [[1], 'Hind III'], [[3], 'Pvu I'], [[4], 'BamH I'], [[5], 'Pst I'], [[6], 'ampR'],
   ['add', 'tetR', (412, 386, 436, 400)], [[8], 'Sal I'], [[9], 'ori'], [[10], 'rop'], ['add', 'Pvu II', (406, 484, 440, 499)]]), {}),
 ('2-8-8_8', 'Biogas Plant', ('ocr', 'lebo108.pdf', 7, (55, 82, 365, 350), [
   [[0], 'Gas'], [[1, 2], 'Gas-holder'], [[4], 'Dung'], [[5], 'Water'], [[6], 'Sludge'], [[7], 'Digester']]), {}),
 ('2-9-9_7', 'Stirred-tank Bioreactor', ('ocr', 'lebo109.pdf', 13, (58, 285, 250, 460), [
   [[0], 'Motor'], [[1, 2, 4], 'Acid/Base for pH control'], [[3, 5], 'Foam braker'], [[6, 8], 'Flat bladed impeller'],
   [[7, 9], 'Steam for sterilisation'], [[10, 11], 'Culture broth'], [[12], 'Sterile Air']]), {}),
]
SHEETS = [
 ('pu1-s1', 1, 'Plants, Microbes & the Cell', I1),
 ('pu1-s2', 1, 'Frog & Human Body Systems', I2),
 ('pu1-s3', 1, 'Animals, Neuron & Graphs', I3),
 ('pu2-s1', 2, 'Reproduction in Plants & Humans', II1),
 ('pu2-s2', 2, 'Human Reproduction, Genetics & Biotech', II2),
]
FIX_OVR = {}

data = []
only = set(sys.argv[2:])
for sid, puc, stitle, figs in SHEETS:
    items = []
    for fid, title, src, fx in figs:
        if isinstance(src, str): im, rect, labels = auto_fig(src, auto)
        elif src[0] == 'text': im, rect, labels = text_fig(src[1], src[2], src[3])
        else: im, rect, labels = ocr_fig(src[1], src[2], src[3], src[4])
        if fx.get('fn') == '551':
            L = {l['t']: l for l in labels}
            sec = L.pop('Secondary system root'); rt = L.pop('Root')
            labels = [l for l in labels if l['t'] not in ('Secondary system root', 'Root')]
            labels.append({'t': 'Root system', 'r': fitz.Rect(rt['r'].x0, rt['r'].y0, rt['r'].x0 + .1363 * rect.width, rt['r'].y0 + .0653 * rect.height)})
            labels.append({'t': 'Secondary root', 'r': fitz.Rect(sec['r'].x0, sec['r'].y0, sec['r'].x0 + .1538 * rect.width, sec['r'].y1)})
        if fx.get('crop'):  # trim [left, top, right, bottom] fractions off an auto figure
            cl, ct, cr, cb = fx['crop']; W0, H0 = im.size
            im = im.crop((round(cl * W0), round(ct * H0), round((1 - cr) * W0), round((1 - cb) * H0)))
            rect = fitz.Rect(rect.x0 + cl * rect.width, rect.y0 + ct * rect.height, rect.x1 - cr * rect.width, rect.y1 - cb * rect.height)
        for wx0, wy0, wx1, wy1 in fx.get('white', []):  # paint out clipped stray text (fractions of the image)
            W0, H0 = im.size; ImageDraw.Draw(im).rectangle([wx0 * W0, wy0 * H0, wx1 * W0, wy1 * H0], fill='white')
        o = FIX_OVR.get(fid, {})
        labels = fix(labels, fx.get('merge', []) + [tuple(m) for m in o.get('merge', [])], fx.get('drop', []) + o.get('drop', []), {**fx.get('rename', {}), **o.get('rename', {})})
        # trim empty white margins (keeping every label box inside)
        W0, H0 = im.size; a = np.asarray(im.convert('L')) < 238
        ys, xs = np.where(a.any(1))[0], np.where(a.any(0))[0]
        bx0, by0, bx1, by1 = xs[0], ys[0], xs[-1] + 1, ys[-1] + 1
        for l in labels:
            bx0 = min(bx0, (l['r'].x0 - rect.x0) / rect.width * W0); bx1 = max(bx1, (l['r'].x1 - rect.x0) / rect.width * W0)
            by0 = min(by0, (l['r'].y0 - rect.y0) / rect.height * H0); by1 = max(by1, (l['r'].y1 - rect.y0) / rect.height * H0)
        pad = round(.012 * max(W0, H0))
        bx0, by0, bx1, by1 = max(0, int(bx0) - pad), max(0, int(by0) - pad), min(W0, int(bx1) + pad), min(H0, int(by1) + pad)
        im = im.crop((bx0, by0, bx1, by1))
        rect = fitz.Rect(rect.x0 + bx0 / W0 * rect.width, rect.y0 + by0 / H0 * rect.height, rect.x0 + bx1 / W0 * rect.width, rect.y0 + by1 / H0 * rect.height)
        # image: max 1000 px wide; label boxes in pixels from here on
        W0, H0 = im.size
        px = [[(l['r'].x0 - rect.x0) / rect.width * W0, (l['r'].y0 - rect.y0) / rect.height * H0,
               (l['r'].x1 - rect.x0) / rect.width * W0, (l['r'].y1 - rect.y0) / rect.height * H0] for l in labels]
        if W0 > 1000:
            k = 1000 / W0; im = im.resize((1000, round(H0 * k)), Image.LANCZOS); px = [[v * k for v in q] for q in px]
        im, px = writing_boxes(im, px)
        for op in fx.get('post', []):  # final clean-up in output pixels: stray leader lines NCERT left without a label
            kind, x0, y0, x1, y1 = op[:5]
            if kind == 'white': ImageDraw.Draw(im).rectangle([x0, y0, x1, y1], fill='white')
            else: dx = op[5]; im.paste(im.crop((x0 - dx, y0, x1 - dx, y1)), (x0, y0))  # 'heal': copy the background beside it
        im.save(f'{OUT}/img/{fid}.jpg', quality=84, optimize=True, progressive=True)
        W1, H1 = im.size
        items.append({'id': fid, 'title': title, 'w': W1, 'h': H1,
                      'labels': [{'t': l['t'], 'b': [round(q[0] / W1, 4), round(q[1] / H1, 4), round((q[2] - q[0]) / W1, 4), round((q[3] - q[1]) / H1, 4)]}
                                 for l, q in zip(labels, px)]})
        print(sid, fid, len(labels), ' ; '.join(l['t'] for l in labels))
    data.append({'id': sid, 'puc': puc, 'title': stitle, 'figs': items})
with open(f'{OUT}/sheets.js', 'w') as f:
    f.write('/* generated by scripts/diagram-worksheets/build.py */\nwindow.DWS = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
