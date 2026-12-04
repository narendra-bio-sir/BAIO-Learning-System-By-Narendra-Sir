"""Extract KCET question papers (DR Academy typed papers with answers and solutions) into
per-question crops. Usage: python extract.py <pdf-dir> <out-dir> [PAPER ...]
For each paper writes <out-dir>/<paper>.json and question / solution images in <out-dir>/img/.
Layout: two columns per page; a question starts with "N." at the column margin; then the options;
then an "Ans" line (ANS : 3 / Ans. d / Ans. B) and sometimes "Sol." with a worked solution."""
import json, os, re, sys
import pymupdf
from PIL import Image, ImageOps

SRC, OUT = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]
os.makedirs(os.path.join(OUT, 'img'), exist_ok=True)
QRE = re.compile(r'^\s*(\d{1,2})(?:\s*\.|\s+(?=[A-Za-z(])|\s*$)\s*(.*)$')
ARE = re.compile(r'^\s*(?:ANS|Ans|ans|Answer)\s*[\.:\-]*\s*:?\s*(.*)$')
SRE = re.compile(r'^\s*(?:Sol|SOL|Solution)\b')
DPI = 150


def lines_of(page):
    out = []
    for b in page.get_text('dict')['blocks']:
        if b['type'] != 0: continue
        for l in b['lines']:
            t = ''.join(s['text'] for s in l['spans'])
            if t.strip(): out.append((l['bbox'], t))
    return out


def paper(name):
    doc = pymupdf.open(os.path.join(SRC, name + '.pdf'))
    W = doc[0].rect.width; mid = W / 2
    # column margins: "Ans" lines always start at the column margin, so take their median x per column
    ax = {0: [], 1: []}
    for p in doc:
        for bb, t in lines_of(p):
            if ARE.match(t): ax[0 if bb[0] < mid - 20 else 1].append(bb[0])
    MARG = {c: (sorted(v)[len(v) // 2] if v else (30 if c == 0 else mid + 8)) for c, v in ax.items()}
    events = []          # (page, col, y, kind, value, x)
    cols = {}            # page -> [(x0,x1,top,bottom)] for col 0/1
    texts = []           # (page, col, y, text) for text dumps
    for pi, p in enumerate(doc):
        L = lines_of(p); H = p.rect.height
        body = [(bb, t) for bb, t in L if 40 < bb[1] < H - 22]
        top = min([bb[1] for bb, t in body] or [50]) - 3
        bottom = max([bb[3] for bb, t in body] or [H - 30]) + 3
        lm = MARG
        cols[pi] = [(max(lm[0] - 6, 0), mid - 2, top, bottom), (lm[1] - 6, W - 14, top, bottom)]
        for bb, t in body:
            c = 0 if bb[0] < mid - 20 else 1
            texts.append((pi, c, bb[1], bb[0], t))
            if abs(bb[0] - lm[c]) > 8: continue        # not at the column margin
            m = QRE.match(t)
            if m: events.append((pi, c, bb[1], 'q', int(m.group(1)), bb[0])); continue
            m = ARE.match(t)
            if m: events.append((pi, c, bb[1], 'a', m.group(1), bb[0])); continue
            if SRE.match(t): events.append((pi, c, bb[1], 's', '', bb[0]))
    events.sort(key=lambda e: (e[0], e[1], e[2]))
    texts.sort(key=lambda e: (e[0], e[1], e[2], e[3]))
    # keep question numbers in sequence 1, 2, 3 ... (option lines like "1." inside a question are skipped)
    seq = []; want = 1; last_kind = None
    for e in events:
        if e[3] == 'q':
            if e[4] in (want, want + 1) and last_kind in (None, 'a', 's') and not (e[4] == want + 1 and last_kind is None):
                if e[4] == want + 1: print('   %s: no Q%d in the paper' % (name, want))
                seq.append(e); want = e[4] + 1; last_kind = 'q'
        else:
            if last_kind is None: continue
            if e[3] == 'a' and last_kind == 'q': seq.append(e); last_kind = 'a'
            elif e[3] == 's' and last_kind == 'a': seq.append(e); last_kind = 's'
    pages = len(doc)
    stream = [(pi, c) for pi in range(pages) for c in (0, 1)]
    sidx = {k: i for i, k in enumerate(stream)}

    def crop(a, b, fname):
        """a, b = (page, col, y). Crop from a to b across columns/pages; stack the pieces vertically."""
        pieces = []
        i, j = sidx[(a[0], a[1])], sidx[(b[0], b[1])]
        if j - i > 2: print('   long crop', fname, i, j); j = i + 2; b = (stream[j][0], stream[j][1], cols[stream[j][0]][stream[j][1]][3] + 1)
        for k in range(i, j + 1):
            pi, c = stream[k]; x0, x1, top, bot = cols[pi][c]
            y0 = a[2] - 2 if k == i else top
            y1 = b[2] - 1 if k == j else bot
            if y1 - y0 < 4: continue
            pm = doc[pi].get_pixmap(dpi=DPI, clip=pymupdf.Rect(x0, y0, x1, y1))
            im = Image.frombytes('RGB', [pm.width, pm.height], pm.samples).convert('L')
            im = im.point(lambda v: 255 if v > 200 else v)          # drop the light watermark
            inv = ImageOps.invert(im); bb = inv.point(lambda v: 255 if v > 40 else 0).getbbox()
            if not bb: continue
            im = im.crop((0, max(bb[1] - 4, 0), min(bb[2] + 8, im.width), min(bb[3] + 4, im.height)))
            pieces.append(im)
        if not pieces: return None
        w = max(p.width for p in pieces); h = sum(p.height for p in pieces) + 6 * (len(pieces) - 1)
        out = Image.new('L', (w, h), 255); y = 0
        for p in pieces: out.paste(p, (0, y)); y += p.height + 6
        out.quantize(4).save(os.path.join(OUT, 'img', fname), 'WEBP', lossless=True, method=6)   # 4 grey levels: crisp text, small file
        return [out.width, out.height]

    def text_between(a, b):
        ia, ib = (sidx[(a[0], a[1])], a[2] - 1), (sidx[(b[0], b[1])], b[2] - 1)
        return ' '.join(t.strip() for (pi, c, y, x, t) in texts if ia <= (sidx[(pi, c)], y) < ib)

    qs = []
    end = (pages - 1, 1, cols[pages - 1][1][3] + 1)
    for k, e in enumerate(seq):
        if e[3] != 'q': continue
        nxt = [x for x in seq[k + 1:]]
        ans = next((x for x in nxt[:2] if x[3] == 'a'), None)
        nq = next((x for x in nxt if x[3] == 'q'), None)
        stop = (nq[0], nq[1], nq[2]) if nq else end
        sol = next((x for x in nxt[:3] if x[3] == 's' and (not nq or (sidx[(x[0], x[1])], x[2]) < (sidx[(nq[0], nq[1])], nq[2]))), None)
        n = e[4]; base = '%s-q%02d' % (name.lower(), n)
        qa = (e[0], e[1], e[2]); qb = (ans[0], ans[1], ans[2]) if ans else stop
        qsize = crop(qa, qb, base + '.webp')
        ssize = None
        if sol:
            ssize = crop((sol[0], sol[1], sol[2]), stop, base + '-s.webp')
        qs.append({'n': n, 'ans': ans[4].strip() if ans else None, 'q': text_between(qa, qb), 'sol': text_between((sol[0], sol[1], sol[2]), stop) if sol else '',
                   'qimg': base + '.webp' if qsize else None, 'qsize': qsize, 'simg': base + '-s.webp' if ssize else None, 'ssize': ssize})
    json.dump(qs, open(os.path.join(OUT, name + '.json'), 'w'), indent=0, ensure_ascii=False)
    return qs


names = ONLY or sorted(f[:-4] for f in os.listdir(SRC) if f.endswith('.pdf'))
for nm in names:
    qs = paper(nm)
    noans = [q['n'] for q in qs if not q['ans']]
    print('%-10s %2d questions  last=%s  no-answer=%s' % (nm, len(qs), qs[-1]['n'] if qs else '-', noans[:8]))
