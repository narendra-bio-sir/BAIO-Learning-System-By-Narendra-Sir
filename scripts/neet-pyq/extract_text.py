"""Draft typed questions from text-layer PDFs.
usage: extract_text.py <pdf> <key> <page0> <ol: 1234|abcd>
reads out/<key>/qs.json (segments in PDF points, page index relative to page0), writes text/<key>.json and fig/<key>/qNNN-k.png"""
import sys, os, json, re, io
import pymupdf
from PIL import Image

pdf, key, p0, ol = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4]
HERE = os.path.dirname(os.path.abspath(__file__))
d = pymupdf.open(pdf)
qs = json.load(open(os.path.join(HERE, 'out', key, 'qs.json')))
os.makedirs(os.path.join(HERE, 'text'), exist_ok=True)
os.makedirs(os.path.join(HERE, 'fig', key), exist_ok=True)
esc = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
PUA = re.compile('[-]')


_g = 'αβχδεφγηιϕκλμνοπθρστυϖωξψζ'
SYM = {0x61 + i: _g[i] for i in range(26)}
_G = {'A': 'Α', 'B': 'Β', 'C': 'Χ', 'D': 'Δ', 'E': 'Ε', 'F': 'Φ', 'G': 'Γ', 'H': 'Η', 'I': 'Ι', 'K': 'Κ', 'L': 'Λ', 'M': 'Μ', 'N': 'Ν', 'O': 'Ο', 'P': 'Π', 'Q': 'Θ', 'R': 'Ρ', 'S': 'Σ', 'T': 'Τ', 'U': 'Υ', 'W': 'Ω', 'X': 'Ξ', 'Y': 'Ψ', 'Z': 'Ζ'}
SYM.update({ord(k): v for k, v in _G.items()})
SYM.update({0x20: ' ', 0x28: '(', 0x29: ')', 0x2b: '+', 0x2c: ',', 0x2d: '−', 0x2e: '.', 0x2f: '/', 0x3c: '<', 0x3d: '=', 0x3e: '>', 0x5b: '[', 0x5d: ']', 0x7c: '|',
            0xa3: '≤', 0xa5: '∞', 0xab: '↔', 0xac: '←', 0xad: '↑', 0xae: '→', 0xaf: '↓', 0xb0: '°', 0xb1: '±', 0xb3: '≥', 0xb4: '×', 0xb5: '∝', 0xb6: '∂', 0xb7: '•',
            0xb8: '÷', 0xb9: '≠', 0xba: '≡', 0xbb: '≈', 0xc4: '⊗', 0xc5: '⊕', 0xce: '∈', 0xd1: '∇', 0xd6: '√', 0xd7: '·', 0xdb: '⇔', 0xde: '⇒'})
SYM.update({0x30 + i: str(i) for i in range(10)})
MTX = {0x6c: 'l', 0x83: '⇌'}


def fixglyph(c, font):
    o = ord(c)
    if not (0xE000 <= o <= 0xF8FF): return c
    if 'Symbol' in font: return SYM.get(o - 0xF000, '')
    if 'Extra' in font: return MTX.get(o - 0xF000, '')
    return c


def runs_html(chars):
    """chars: [(x0, c, fmt, ital)] -> html with sub/sup/italic runs"""
    out = ''; cur = None; buf = ''
    def flush():
        nonlocal out, buf
        if not buf: return
        f, it = cur
        t = esc(buf)
        if f: t = '<%s>%s</%s>' % (f, t.strip(), f) if t.strip() else t
        elif it and t.strip(): t = '<i>' + t + '</i>'
        out += t; buf = ''
    for x, c, f, it in chars:
        k = (f, it if c.strip() else (cur[1] if cur else False))
        if cur is not None and k != cur: flush()
        cur = k; buf += c
    flush()
    out = re.sub(r'\s+', ' ', out).replace('</i> <i>', ' ').replace('</i><i>', '')
    out = re.sub(r'\s+<(sub|sup)>', r'<\1>', out)
    return out.strip()


def lines_in(page, r):
    out = []
    for b in page.get_text('rawdict', clip=r)['blocks']:
        for l in b.get('lines', []):
            sp = [s for s in l['spans'] if ''.join(c['c'] for c in s['chars']).strip()]
            if not sp: continue
            main = max(sp, key=lambda s: (s['size'], len(s['chars'])))
            msz, mbl = main['size'], main['origin'][1]
            chars = []
            for s in sp:
                fmt = ''
                if s['size'] < msz * 0.85:
                    if s['origin'][1] < mbl - 1.2: fmt = 'sup'
                    elif s['origin'][1] > mbl + 0.6: fmt = 'sub'
                ital = bool(s['flags'] & 2)
                if chars and s['chars'] and s['chars'][0]['bbox'][0] - chars[-1][0] > 2 and chars[-1][1] != ' ' and s['chars'][0]['c'] != ' ':
                    chars.append((s['chars'][0]['bbox'][0] - 0.1, ' ', '', ital))
                for c in s['chars']:
                    ch = fixglyph(c['c'], s['font'])
                    if ch: chars.append((c['bbox'][0], ch, fmt, ital))
            bb = l['bbox']
            if chars and ''.join(c[1] for c in chars).strip(): out.append([bb[0], bb[1], bb[2], bb[3], None, chars])
    out.sort(key=lambda x: (round((x[1] + x[3]) / 2 / 3), x[0]))
    M = []
    for x in out:
        if M and abs((M[-1][1] + M[-1][3]) / 2 - (x[1] + x[3]) / 2) < 3.5:
            M[-1][2] = max(M[-1][2], x[2]); M[-1][5] = M[-1][5] + [(x[5][0][0] - 0.1, ' ', '', False)] + x[5]
        else: M.append(x)
    for m in M: m[4] = runs_html(m[5])
    for m in M: m[4] = re.sub(r'\s+<(sub|sup)>', r'<\1>', m[4])
    return M


def figures(page, r):
    boxes = []
    colw = r.width
    for dr in page.get_drawings():
        b = dr['rect']
        if not r.intersects(b): continue
        if b.height < 2.5 and b.width > colw * 0.7: continue  # rules
        if dr.get('fill') is not None and b.width > 200 and b.height < 24: continue  # heading bars
        if b.width < 3 and b.height > r.height * 0.5: continue  # column rules
        curvy = any(it[0] in ('c', 'qu') for it in dr['items'])
        diag = any(it[0] == 'l' and abs(it[1].x - it[2].x) > 1 and abs(it[1].y - it[2].y) > 1 for it in dr['items'])
        thin = (b.height < 1.6 or b.width < 1.6) and not curvy and not diag
        boxes.append([b.x0, b.y0, b.x1, b.y1, curvy or diag, thin])
    for img in page.get_images(full=True):
        for b in page.get_image_rects(img[0]):
            if r.intersects(b) and b.width > 8 and b.height > 8: boxes.append([b.x0, b.y0, b.x1, b.y1, True, False])
    # cluster
    boxes.sort(key=lambda b: b[1]); cl = []
    for b in boxes:
        for c in cl:
            if b[0] < c[2] + 30 and b[2] > c[0] - 30 and b[1] < c[3] + 14 and b[3] > c[1] - 14:
                c[0], c[1], c[2], c[3] = min(c[0], b[0]), min(c[1], b[1]), max(c[2], b[2]), max(c[3], b[3]); c[4] = c[4] or b[4]; c[5] = c[5] and b[5]; break
        else: cl.append(list(b))
    # merge again (transitive)
    changed = True
    while changed:
        changed = False
        for i in range(len(cl)):
            for j in range(i + 1, len(cl)):
                a, b = cl[i], cl[j]
                if b[0] < a[2] + 30 and b[2] > a[0] - 30 and b[1] < a[3] + 14 and b[3] > a[1] - 14:
                    a[0], a[1], a[2], a[3] = min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3]); a[4] = a[4] or b[4]; a[5] = a[5] and b[5]
                    del cl[j]; changed = True; break
            if changed: break
    return [c for c in cl if not c[5] and (c[2] - c[0]) * (c[3] - c[1]) > 150 and not ((c[3] - c[1]) < 20 and (c[2] - c[0]) < 70)]


OPT_N = re.compile(r'\(([1-4])\)')
OPT_L = re.compile(r'(?:^|(?<=\s))([a-d])\.\s')
BREAK = re.compile(r'^(\(?[A-E]\)?[.)]\s|\(?[ivx]{1,4}\)?[.)]\s|[IV]{1,3}\.\s|Statement[\s-]*I|Assertion\s*\(?A\)?\s*:|Reason\s*\(?R\)?\s*:|Choose|In the light|Given below)')


PLAIN = lambda t: re.sub('<[^>]+>', '', t).strip()
LM = re.compile(r'^\(?([A-F])\)?[.)]?\s')
RM = re.compile(r'^\(?(I{1,3}|IV|V|VI|i{1,3}|iv|v|vi)\)?[.)]?\s')


def table(lines):
    """find a two-column match list; return (start, end, html) or None"""
    hs = [i for i, l in enumerate(lines) if l[5] and re.match(r'^(List|Column)[\s-]*(I|1)\b', PLAIN(l[4])) and re.search(r'(List|Column)[\s-]*(II|2)\b', PLAIN(l[4]))]
    if not hs: return None
    h = hs[0]
    # rows until the "Choose ..." line or the options
    stop = len(lines)
    for i in range(h + 1, len(lines)):
        p = PLAIN(lines[i][4] or '')
        if re.match(r'^(Choose|Select|In the light|Identify|Match)', p) or re.match(r'^\(?[1-4]\)\s|^[a-d]\.\s', p): stop = i; break
    body = lines[h + 1:stop]
    # column 2 starts where the roman numerals start
    xs = []
    for l in body:
        cs = l[5]; txt = ''.join(c[1] for c in cs)
        for m in re.finditer(r'(?<=\s)\(?(I{1,3}|IV|V|VI)\)?[.)]?(?=\s)', txt):
            if cs[m.start()][0] > l[0] + 25: xs.append(cs[m.start()][0]); break
    hx = [c[0] for c in lines[h][5]]
    htxt = ''.join(c[1] for c in lines[h][5])
    m2 = re.search(r'(List|Column)[\s-]*(II|2)\b', htxt)
    if xs: xc = min(xs) - 1.5
    elif m2: xc = lines[h][5][m2.start()][0] - 1.5
    else: return None
    split = lambda cs: (runs_html([c for c in cs if c[0] < xc]), runs_html([c for c in cs if c[0] >= xc]))
    head = list(split(lines[h][5])); rows = []
    for l in body:
        if not l[5]: continue
        a, b = split(l[5])
        if LM.match(PLAIN(a) + ' ') or not rows: rows.append([a, b])
        else: rows[-1][0] = (rows[-1][0] + ' ' + a).strip(); rows[-1][1] = (rows[-1][1] + ' ' + b).strip()
    sub = [r for r in rows if not LM.match(PLAIN(r[0]) + ' ')]
    rows = [r for r in rows if LM.match(PLAIN(r[0]) + ' ')]
    for r in sub: head = [(head[0] + ' ' + r[0]).strip(), (head[1] + ' ' + r[1]).strip()]
    if len(rows) < 2: return None
    html = '<table class="ml"><tr><th>' + head[0] + '</th><th>' + head[1] + '</th></tr>' + ''.join('<tr><td>' + a + '</td><td>' + b + '</td></tr>' for a, b in rows) + '</table>'
    return h, stop, html


def parse(lines, n):
    # drop the question number from the first line
    if lines: lines[0][4] = re.sub(r'^\s*(<[^>]+>)*\s*%d\s*\.\s*' % n, '', lines[0][4])
    tb = table(lines)
    if tb: lines = lines[:tb[0]] + [[0, 0, 0, 0, '[TABLE]', []]] + lines[tb[1]:]
    txt = ''
    for l in lines:
        t = (l[4] or '').strip()
        if not t: continue
        if t == '[TABLE]': txt += t; continue
        if txt and (BREAK.match(re.sub('<[^>]+>', '', t)) or txt.endswith('[TABLE]')): txt += '<br>' + t
        else: txt += (' ' if txt else '') + t
    txt = re.sub(r'\s+', ' ', txt)
    plain = txt
    rx = OPT_N if ol == '1234' else OPT_L
    ms = [m for m in rx.finditer(plain)]
    # pick the first increasing run 1..4
    want = '1234' if ol == '1234' else 'abcd'; pos = []; k = 0
    for m in ms:
        if k < 4 and m.group(1) == want[k] and (not pos or m.start() > pos[-1][1]):
            pos.append((m.start(), m.end())); k += 1
    if len(pos) < 4: return txt, None
    stem = plain[:pos[0][0]]
    opts = [plain[pos[i][1]:(pos[i + 1][0] if i < 3 else len(plain))] for i in range(4)]
    clean = lambda t: re.sub(r'(<br>\s*)+$', '', re.sub(r'^\s*(<br>\s*)+', '', t)).strip()
    stem = clean(stem)
    if tb: stem = stem.replace('[TABLE]', tb[2]).replace('<br>' + tb[2], tb[2])
    return stem, [clean(o) for o in opts]


res = []
for q in qs:
    lines = []; figs = []
    for si, (pi, x0, y0, x1, y1) in enumerate(q['segs']):
        page = d[p0 + pi]
        r = pymupdf.Rect(x0 + 2, y0, x1 - 1, y1)
        fs = figures(page, r)
        ls = lines_in(page, r)
        for fi, f in enumerate(fs):
            fr = pymupdf.Rect(f[0] - 3, f[1] - 3, f[2] + 3, f[3] + 3)
            inside = [l for l in ls if fr.contains(pymupdf.Rect(l[:4]))]
            words = sum(len(re.sub('<[^>]+>', '', l[4]).split()) for l in inside)
            if not f[4] and words >= 6: continue  # a ruled table: keep as text
            # extend the figure box over the labels it contains
            for l in inside: fr |= pymupdf.Rect(l[:4])
            ls = [l for l in ls if not fr.contains(pymupdf.Rect(l[:4]))]
            fn = 'q%03d-%d%d.png' % (q['n'], si, fi)
            pix = page.get_pixmap(matrix=pymupdf.Matrix(3, 3), clip=fr & r, colorspace=pymupdf.csGRAY)
            pix.save(os.path.join(HERE, 'fig', key, fn))
            figs.append({'f': fn, 'y': fr.y0, 'seg': si})
            ls.append([fr.x0, fr.y0, fr.x1, fr.y1, '[FIG:%s]' % fn, []])
        ls.sort(key=lambda x: (round((x[1] + x[3]) / 2 / 3), x[0]))
        lines += ls
    stem, opts = parse(lines, q['n'])
    flags = []
    if opts is None: flags.append('noopts')
    if PUA.search(stem + ''.join(opts or [])): flags.append('glyph')
    if figs: flags.append('fig')
    res.append({'n': q['n'], 'q': stem, 'o': opts, 'figs': [f['f'] for f in figs], 'flags': flags})
json.dump(res, open(os.path.join(HERE, 'text', key + '.json'), 'w'), ensure_ascii=False, indent=0)
import collections
print(key, len(res), collections.Counter(f for r in res for f in r['flags']))
