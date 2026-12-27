# NCERT figures for PYQ diagram questions that still showed a redrawn figure, cropped from the NCERT
# Class XI / XII Biology chapter PDFs without the NCERT watermark (same method as scripts/guess/ncert-figs.py:
# the Watermark layer is emptied before rendering, and labels that would give the answer away are painted over
# with the background colour and replaced by the letter the question uses).
# Run: python3 scripts/neet-pyq/ncert-figs.py <folder with kebo1NN.pdf / lebo1NN.pdf>
import io, os, sys
import pymupdf as fitz
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(H))
NC = sys.argv[1] if len(sys.argv) > 1 else 'nc'
G = os.path.join(R, 'scripts', 'guess', 'ncert-figs.py')
src = open(G).read(); src = src[:src.index('os.makedirs(OUT')]
g = {'__file__': G}; exec(src.replace("sys.argv[1] if len(sys.argv) > 1 else 'nc'", repr(NC)), g)
doc, bg = g['doc'], g['bg']
DPI = 260; S = DPI / 72
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(17 * S))
SERIF = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf', int(15 * S))
RED = (200, 0, 0)


def render(f, p, clip):
    pg = doc(f)[p]
    return Image.open(io.BytesIO(pg.get_pixmap(dpi=DPI, clip=fitz.Rect(clip)).tobytes('png'))).convert('RGB')


def paint(im, clip, marks):
    dr = ImageDraw.Draw(im)
    for (a, b, c, d), letter in marks:
        box = [int((a - clip[0]) * S), int((b - clip[1]) * S), int((c - clip[0]) * S), int((d - clip[1]) * S)]
        col = bg(im, box)
        if col is None:
            for y in range(box[1], box[3] + 1): dr.line([(box[0], y), (box[2], y)], fill=im.getpixel((max(box[0] - 3, 0), y)))
        else: dr.rectangle(box, fill=col)
        if letter == '' : continue
        if letter.startswith('^'): dr.text(((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), letter[1:], font=FONT, fill=RED, anchor='mm')
        else: dr.text((box[0] + 4, (box[1] + box[3]) / 2), letter, font=FONT, fill=RED, anchor='lm')
    return im


def row(parts, labels, gap, pad, fill, font, lab_col=(30, 30, 30), lab_h=None):
    """Place figure parts side by side, bottom-aligned, with a label centred under each."""
    lab_h = lab_h or int(22 * S)
    h = max(p.height for p in parts)
    W = sum(p.width for p in parts) + gap * (len(parts) - 1) + 2 * pad
    out = Image.new('RGB', (W, h + lab_h + 2 * pad), fill); d = ImageDraw.Draw(out); x = pad
    for p, l in zip(parts, labels):
        out.paste(p, (x, pad + h - p.height))
        d.text((x + p.width / 2, pad + h + lab_h / 2 + 4), l, font=font, fill=lab_col, anchor='mm'); x += p.width + gap
    return out


def save(im, rel, width):
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(os.path.join(R, rel), quality=88); print(rel, im.size)


# NEET 2019 (Odisha) Q166: Figure 19.5 (a) protein hormone; i = hormone, ii = receptor, iii = second messenger
clip = (100, 374, 527, 622)
save(paint(render('kebo119', 9, clip), clip,
           [((268, 378, 376, 394), 'i'), ((349, 404, 402, 421), 'ii'), ((203, 491, 378, 527), '^iii')]),
     'pyq-assets/ncert-fig/n2019o-b166.webp', 760)

# KCET 2025 Q25: Figure 5.11 top row, in the paper's order a = vexillary, b = imbricate, c = twisted, d = valvate
AE = {'valvate': (132, 108, 213, 183), 'twisted': (219, 108, 300, 183), 'imbricate': (307, 108, 386, 183), 'vexillary': (394, 103, 461, 183)}
parts = [render('kebo105', 9, AE[k]) for k in ('vexillary', 'imbricate', 'twisted', 'valvate')]
save(row(parts, 'abcd', int(14 * S), int(6 * S), (255, 255, 255), SERIF), 'pyq-assets/kcet/bio_2025-q25-f1.webp', 720)
# (KCET 2026 Q46 age pyramids: already NCERT Fig 11.1, made by scripts/non-ncert/make-figs.py)
