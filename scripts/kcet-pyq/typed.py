"""Typed KCET questions: turn the solved DR Academy papers into question text + four option strings
(the NEET paper format), in place of the question crops.

usage: python typed.py <pdf-dir> <out-dir> [PAPER ...]
Writes <out-dir>/<PAPER>.json  ([{n, q, o:[4], imgs:[...], st}])  and images in <out-dir>/img/:
  <paper>-qNN-fK.webp   figures (diagrams, graphs, structures)   shown as <img class="qf">
  <paper>-qNN-mK.webp   a line of maths this script cannot type (matrices, long arrows ...)  <img class="qm">
The papers are typeset with MathType, so maths is positioned glyphs (Symbol / MT Extra fonts) plus drawn
fraction bars and radicals. Rows of glyphs become text with <sup>/<sub>, fraction bars become
<span class="fr">, radicals <span class="rt">, arrow / hat accents <span class="vec"> / combining hats.
st: 'typed' (all text), 'mixed' (some maths kept as small images), 'fail' (left as the crop)."""
import json, os, re, sys, html, collections
import pymupdf
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]
IMG = os.path.join(OUT, 'img')
os.makedirs(IMG, exist_ok=True)
QRE = re.compile(r'^\s*(\d{1,2})(?:\s*\.|\s+(?=[A-Za-z(])|\s*$)\s*(.*)$')
ARE = re.compile(r'^\s*(?:ANS|Ans|ans|Answer)\s*[\.:\-]*\s*:?\s*(.*)$')
SRE = re.compile(r'^\s*(?:Sol|SOL|Solution)\b')
DPI = 200                       # image renders: 200 dpi = 2.78 px per pt
SC = DPI / 72.0

# ---------------------------------------------------------------- glyph maps
SYM = dict(zip(range(0x41, 0x5B), 'ΑΒΧΔΕΦΓΗΙϑΚΛΜΝΟΠΘΡΣΤΥςΩΞΨΖ'))
SYM.update(zip(range(0x61, 0x7B), 'αβχδεφγηιϕκλμνοπθρστυϖωξψζ'))
SYM.update({0x20: ' ', 0x21: '!', 0x22: '∀', 0x23: '#', 0x24: '∃', 0x25: '%', 0x26: '&', 0x27: '∋', 0x28: '(', 0x29: ')',
            0x2A: '∗', 0x2B: '+', 0x2C: ',', 0x2D: '−', 0x2E: '.', 0x2F: '/', 0x3A: ':', 0x3B: ';', 0x3C: '<', 0x3D: '=',
            0x3E: '>', 0x3F: '?', 0x40: '≅', 0x5B: '[', 0x5C: '∴', 0x5D: ']', 0x5E: '⊥', 0x5F: '_', 0x60: '‾', 0x7B: '{',
            0x7C: '|', 0x7D: '}', 0x7E: '∼', 0xA1: 'ϒ', 0xA2: '′', 0xA3: '≤', 0xA4: '/', 0xA5: '∞', 0xA6: 'ƒ', 0xAB: '↔',
            0xAC: '←', 0xAD: '↑', 0xAE: '→', 0xAF: '↓', 0xB0: '°', 0xB1: '±', 0xB2: '″', 0xB3: '≥', 0xB4: '×', 0xB5: '∝',
            0xB6: '∂', 0xB7: '•', 0xB8: '÷', 0xB9: '≠', 0xBA: '≡', 0xBB: '≈', 0xBC: '…', 0xBD: '|', 0xBF: '↵', 0xC0: 'ℵ',
            0xC4: '⊗', 0xC5: '⊕', 0xC6: '∅', 0xC7: '∩', 0xC8: '∪', 0xC9: '⊃', 0xCA: '⊇', 0xCB: '⊄', 0xCC: '⊂', 0xCD: '⊆',
            0xCE: '∈', 0xCF: '∉', 0xD0: '∠', 0xD1: '∇', 0xD5: '∏', 0xD6: '√', 0xD7: '·', 0xD8: '¬', 0xD9: 'Λ', 0xDA: '∨',
            0xDB: '⇔', 0xDC: '⇐', 0xDD: '⇑', 0xDE: '⇒', 0xDF: '⇓', 0xE0: '◊', 0xE1: '〈', 0xE5: '∑', 0xF1: '〉', 0xF2: '∫'})
for k in range(0x30, 0x3A): SYM[k] = chr(k)
BRK = set(range(0xE6, 0xF0)) | set(range(0xF3, 0xFF)) | {0xBE}        # bracket / brace / arrow pieces -> not typeable
MTX = {0x6C: 'ℓ', 0x6F: '°', 0x83: '⇌', 0x24: '̂', 0x72: 'VEC', 0x75: 'VEC', 0x71: 'VEC', 0x5E: '̂', 0x26: '…',
       0x4C: '…', 0x22: '̂'}
ACC = {'VEC', '̂'}


def glyph(font, ch):
    o = ord(ch)
    f = font.lower()
    if 0xF000 <= o <= 0xF0FF:
        c = o & 0xFF
        if 'symbol' in f:
            if c in BRK: return 'BRK'
            return SYM.get(c, '')
        if 'extra' in f:
            return MTX.get(c, 'BRK')
        if 'math' in f:
            return SYM.get(c, 'BRK')
        if 'wingding' in f: return '✓'
        return ''
    if 0xE000 <= o <= 0xF8FF or o < 32: return ''
    return ch


# ---------------------------------------------------------------- page model
class E:
    """one element: char (k='c'), accent ('acc'), fraction bar ('bar'), radical ('rad'), figure ('fig'),
    table ('tab'), unreadable glyph ('cx'), blank line ('blank'), composite ('cmp')"""
    __slots__ = ('k', 't', 'x0', 'x1', 'y0', 'y1', 'by', 'sz', 'st', 'h', 'extra')

    def __init__(s, k, x0, y0, x1, y1, t='', by=None, sz=10.0, st='', h='', extra=None):
        s.k, s.t, s.x0, s.x1, s.y0, s.y1 = k, t, x0, x1, y0, y1
        s.by = by if by is not None else (y0 + y1) / 2
        s.sz, s.st, s.h, s.extra = sz, st, h, extra

    @property
    def xc(s): return (s.x0 + s.x1) / 2

    @property
    def yc(s): return (s.y0 + s.y1) / 2

    def __repr__(s): return '%s(%r %.0f,%.0f)' % (s.k, s.t, s.x0, s.by)


def join_rules(sg):
    """table rules are often drawn one cell edge at a time (with tiny squares at the joints):
    join collinear thin segments that touch, so a row / column rule is one long segment"""
    out = []
    for horiz in (True, False):
        a, b = (1, 0) if horiz else (0, 1)      # a: the thin axis, b: the long axis
        thin = [g for g in sg if g[a + 2] - g[a] < 1.6 and (g[b + 2] - g[b] >= g[a + 2] - g[a])]
        thin.sort(key=lambda g: (round(g[a] * 2), g[b]))
        cur = None
        for g in thin:
            if cur and abs(g[a] - cur[a]) < 0.6 and g[b] <= cur[b + 2] + 1.5:
                cur[b + 2] = max(cur[b + 2], g[b + 2]); cur[a + 2] = max(cur[a + 2], g[a + 2])
            else:
                if cur: out.append(tuple(cur))
                cur = list(g[:4])
        if cur: out.append(tuple(cur))
    return out


def page_model(page):
    """chars and graphics of a page"""
    chars = []
    for b in page.get_text('rawdict')['blocks']:
        if b['type'] != 0: continue
        for l in b['lines']:
            for sp in l['spans']:
                fn = sp['font']; st = ('b' if 'Bold' in fn or sp['flags'] & 16 else '') + ('i' if 'Italic' in fn or sp['flags'] & 2 else '')
                for c in sp['chars']:
                    g = glyph(fn, c['c'])
                    if g == '': continue
                    x0, _, x1, _ = c['bbox']; ox, oy = c['origin']; sz = sp['size']
                    if g == ' ':
                        chars.append(E('sp', x0, oy - 0.7 * sz, x1, oy + 0.2 * sz, ' ', oy, sz)); continue
                    if g == 'BRK':
                        chars.append(E('cx', x0, c['bbox'][1], x1, c['bbox'][3], g, oy, sz, st)); continue
                    k = 'acc' if g in ACC else 'c'
                    chars.append(E(k, x0, oy - 0.7 * sz, x1, oy + 0.2 * sz, g, oy, sz, st))
    segs, polys, curves = [], [], []
    for d in page.get_drawings():
        r = d['rect']
        its = d['items']
        if d['type'] == 'f' and len(its) >= 6 and all(i[0] == 'l' for i in its) and 4 < r.width < 400 and 5 < r.height < 60:
            polys.append(r); continue
        for it in its:
            if it[0] == 'l':
                p, q = it[1], it[2]
                segs.append((min(p.x, q.x), min(p.y, q.y), max(p.x, q.x), max(p.y, q.y)))
            elif it[0] == 're':
                rr = it[1]
                if rr.height < 1.6 or rr.width < 1.6: segs.append((rr.x0, rr.y0, rr.x1, rr.y1))
                elif d['type'] == 'f' and d.get('fill') and min(d['fill']) > 0.85: continue      # white box
                else:
                    for s in ((rr.x0, rr.y0, rr.x1, rr.y0), (rr.x0, rr.y1, rr.x1, rr.y1), (rr.x0, rr.y0, rr.x0, rr.y1), (rr.x1, rr.y0, rr.x1, rr.y1)):
                        segs.append(s)
            elif it[0] == 'qu':
                qd = it[1].rect; curves.append((qd.x0, qd.y0, qd.x1, qd.y1))
            else:
                pts = [x for x in it[1:] if hasattr(x, 'x')]
                if pts: curves.append((min(p.x for p in pts), min(p.y for p in pts), max(p.x for p in pts), max(p.y for p in pts)))
    return chars, segs, polys, curves


def faint(doc, xref):
    """a pale image (no dark ink at all): the tilted watermark of the older papers"""
    try:
        pm = pymupdf.Pixmap(doc, xref)
        if pm.alpha or pm.n not in (1, 3): pm = pymupdf.Pixmap(pymupdf.csRGB, pm, 0)
        im = Image.frombytes('L' if pm.n == 1 else 'RGB', [pm.width, pm.height], pm.samples).convert('L')
        h = im.histogram(); tot = sum(h); acc = 0
        for v in range(256):
            acc += h[v]
            if acc > tot * 0.003: return v > 150
    except Exception:
        return False
    return False


def watermark_off(doc):
    """blank the DR logo / watermark images (same image on most pages, or the header logo)"""
    cnt = collections.Counter(); where = {}
    for p in doc:
        for im in p.get_image_info(xrefs=True):
            cnt[im['xref']] += 1; where.setdefault(im['xref'], []).append(im['bbox'])
    wm = set()
    for x, n in cnt.items():
        bbs = where[x]
        if n >= max(2, len(doc) * 0.5) or all(b[3] < 52 for b in bbs) or all(b[1] > doc[0].rect.height - 40 for b in bbs): wm.add(x)
        elif all(abs((b[0] + b[2]) / 2 - doc[0].rect.width / 2) < 12 and (b[2] - b[0]) > 150 for b in bbs): wm.add(x)
        elif faint(doc, x): wm.add(x)
    # the older papers spell the watermark with letter stencils: same boxes on every page
    bc = collections.Counter()
    for p in doc:
        for k in set(tuple(round(v) for v in im['bbox']) for im in p.get_image_info(xrefs=True)): bc[k] += 1
    for p in doc:
        for im in p.get_image_info(xrefs=True):
            if len(doc) > 2 and bc[tuple(round(v) for v in im['bbox'])] >= 2: wm.add(im['xref'])
    boxes = set()
    for pi, p in enumerate(doc):
        for im in p.get_image_info(xrefs=True):
            if im['xref'] in wm: boxes.add((pi,) + tuple(round(v) for v in im['bbox']))
    clear = pymupdf.Pixmap(pymupdf.csRGB, pymupdf.IRect(0, 0, 1, 1), 0); clear.clear_with(255)
    for x in wm:
        try: doc[0].replace_image(x, pixmap=clear)
        except Exception: pass
    return boxes


# ---------------------------------------------------------------- question regions (as extract.py)
def lines_of(page):
    out = []
    for b in page.get_text('dict')['blocks']:
        if b['type'] != 0: continue
        for l in b['lines']:
            t = ''.join(s['text'] for s in l['spans'])
            if t.strip(): out.append((l['bbox'], t))
    return out


def regions(doc, name):
    W = doc[0].rect.width; mid = W / 2
    ax = {0: [], 1: []}
    for p in doc:
        for bb, t in lines_of(p):
            if ARE.match(t): ax[0 if bb[0] < mid - 20 else 1].append(bb[0])
    MARG = {c: (sorted(v)[len(v) // 2] if v else (30 if c == 0 else mid + 8)) for c, v in ax.items()}
    events, cols, alll = [], {}, {}
    for pi, p in enumerate(doc):
        L = lines_of(p); H = p.rect.height
        alll[pi] = L
        body = [(bb, t) for bb, t in L if 40 < bb[1] < H - 22]
        top = min([bb[1] for bb, t in body] or [50]) - 3
        bottom = max([bb[3] for bb, t in body] or [H - 30]) + 3
        cols[pi] = [(max(MARG[0] - 6, 0), mid - 2, top, bottom), (MARG[1] - 6, W - 14, top, bottom)]
        for bb, t in body:
            c = 0 if bb[0] < mid - 20 else 1
            if abs(bb[0] - MARG[c]) > 8: continue
            m = QRE.match(t)
            if m: events.append((pi, c, bb[1], 'q', int(m.group(1)), bb[0])); continue
            m = ARE.match(t)
            if m: events.append((pi, c, bb[1], 'a', m.group(1), bb[0])); continue
            if SRE.match(t): events.append((pi, c, bb[1], 's', '', bb[0]))
    events.sort(key=lambda e: (e[0], e[1], e[2]))
    seq = []; want = 1; last_kind = None
    for e in events:
        if e[3] == 'q':
            if e[4] in (want, want + 1) and last_kind in (None, 'a', 's') and not (e[4] == want + 1 and last_kind is None):
                seq.append(e); want = e[4] + 1; last_kind = 'q'
        else:
            if last_kind is None: continue
            if e[3] == 'a' and last_kind == 'q': seq.append(e); last_kind = 'a'
            elif e[3] == 's' and last_kind == 'a': seq.append(e); last_kind = 's'
    pages = len(doc)
    stream = [(pi, c) for pi in range(pages) for c in (0, 1)]
    sidx = {k: i for i, k in enumerate(stream)}
    end = (pages - 1, 1, cols[pages - 1][1][3] + 1)
    out = []
    for k, e in enumerate(seq):
        if e[3] != 'q': continue
        nxt = seq[k + 1:]
        ans = next((x for x in nxt[:2] if x[3] == 'a'), None)
        nq = next((x for x in nxt if x[3] == 'q'), None)
        stop = (nq[0], nq[1], nq[2]) if nq else end
        a = (e[0], e[1], e[2]); b = (ans[0], ans[1], ans[2]) if ans else stop
        i, j = sidx[(a[0], a[1])], sidx[(b[0], b[1])]
        pieces = []
        for kk in range(i, min(j, i + 2) + 1):
            pi, c = stream[kk]; x0, x1, top, bot = cols[pi][c]
            if kk == i:
                above = [bb[3] for bb, t in alll[pi] if (0 if bb[0] < mid - 20 else 1) == c and bb[3] < a[2] - 5 and bb[1] > top - 2]
                y0 = max(a[2] - 18, (max(above) + 0.5) if above else top)
            else: y0 = top
            y1 = b[2] - 1 if kk == j else bot
            if y1 - y0 > 3: pieces.append((pi, x0, y0, x1, y1))
        out.append({'n': e[4], 'pieces': pieces, 'indent': MARG[e[1]] + 18})
    return out


# ---------------------------------------------------------------- layout helpers
def esc(t): return html.escape(t, quote=False)


def is_delim(e): return e.k == 'c' and e.t in '()[]{}|'


def bands_of(els, key=lambda e: (e.y0, e.y1)):
    """group elements into horizontal bands of overlapping vertical extent"""
    accs = [e for e in els if e.k == 'acc']
    ivs = sorted([e for e in els if e.k != 'acc'], key=lambda e: key(e)[0])
    bands = []
    for e in ivs:
        a, b = key(e)
        if bands and a < bands[-1][1] - 0.3:
            bands[-1][1] = max(bands[-1][1], b); bands[-1][2].append(e)
        else:
            bands.append([a, b, [e]])
    k = 0
    while k < len(bands):
        bd = bands[k]
        if len(bands) > 1 and all(e.k == 'c' and e.sz < 7.6 for e in bd[2] if e.k != 'sp'):
            nb = [j for j in (k - 1, k + 1) if 0 <= j < len(bands) and min(abs(bands[j][1] - bd[0]), abs(bd[1] - bands[j][0])) < 5]
            if nb:
                j = min(nb, key=lambda j: min(abs(bands[j][1] - bd[0]), abs(bd[1] - bands[j][0])))
                bands[j][2] += bd[2]; bands[j][0] = min(bands[j][0], bd[0]); bands[j][1] = max(bands[j][1], bd[1]); bands.pop(k); continue
        k += 1
    # accents (arrows, hats) sit above a glyph: give each to the band of the glyph under it
    for a in accs:
        best = None
        for bd in bands:
            for e in bd[2]:
                if e.k in ('c', 'cmp', 'cx') and min(e.x1, a.x1 + 1) - max(e.x0, a.x0 - 1) > 0 and 0 < e.by - a.by < 2.2 * a.sz:
                    d = e.by - a.by
                    if best is None or d < best[0]: best = (d, bd)
        if best: best[1][2].append(a)
        elif bands: min(bands, key=lambda bd: abs((bd[0] + bd[1]) / 2 - a.by))[2].append(a)
        else: bands.append([a.y0, a.y1, [a]])
    return [bd[2] for bd in bands]


def vext(e):
    if e.k in ('c', 'cmp', 'sp'): return (e.by - 0.62 * e.sz, e.by + 0.12 * e.sz) if e.k != 'cmp' else (e.y0, e.y1)
    return (e.y0, e.y1)


class Complex(Exception): pass


BIGOP = '∫∑∏∮'


def emit(els):
    """lay out one line of elements (no figures / tables) as HTML; raise Complex if it can't be typed"""
    els = [e for e in els if e.k != 'sp'] + [e for e in els if e.k == 'sp']
    if any(e.k == 'cx' for e in els): raise Complex('glyph')
    # outermost fraction bars first
    bars = sorted([e for e in els if e.k == 'bar'], key=lambda e: -(e.x1 - e.x0))
    used = set()
    for b in bars:
        if id(b) in used: continue
        inside = [e for e in els if e is not b and id(e) not in used and b.x0 - 1.5 <= e.xc <= b.x1 + 1.5 and e.k != 'sp']
        num = [e for e in inside if vext(e)[1] <= b.by + 1.2 and vext(e)[1] > b.by - 26]
        den = [e for e in inside if vext(e)[0] >= b.by - 1.2 and vext(e)[0] < b.by + 26]
        num = [e for e in num if e not in den]
        if not num or not den: raise Complex('bar')
        sps = [e for e in els if e.k == 'sp' and b.x0 <= e.xc <= b.x1]
        for e in num + den + sps + [b]: used.add(id(e))
        h = '<span class="fr"><span>%s</span><span>%s</span></span>' % (emit(num), emit(den))
        szs = [e.sz for e in num + den if e.k == 'c'] or [10]
        els.append(E('cmp', b.x0, min(vext(e)[0] for e in num), b.x1, max(vext(e)[1] for e in den), '', b.by + 0.3 * max(szs), max(szs), h=h))
    els = [e for e in els if id(e) not in used]
    for r in [e for e in els if e.k == 'rad']:
        vx = r.extra or r.x0 + 5
        inside = [e for e in els if e is not r and vx - 1 <= e.xc <= r.x1 + 1 and r.y0 - 1 <= e.yc <= r.y1 + 1 and e.k != 'sp']
        if not inside: raise Complex('rad')
        idx = [e for e in els if e is not r and r.x0 - 4 <= e.xc < vx and e.by < r.y0 + (r.y1 - r.y0) * 0.6 and e.k == 'c' and e.sz < 8]
        for e in inside + idx: used.add(id(e))
        used.add(id(r))
        mb = max(e.by for e in inside if e.k in ('c', 'cmp')) if any(e.k in ('c', 'cmp') for e in inside) else r.y1 - 2
        h = ('<sup>%s</sup>' % emit(idx) if idx else '') + '√<span class="rt">%s</span>' % emit(inside)
        els.append(E('cmp', r.x0, r.y0, r.x1, r.y1, '', mb, max([e.sz for e in inside] + [9]), h=h))
    els = [e for e in els if id(e) not in used]
    # accents -> attach to the glyphs under them
    accs = [e for e in els if e.k == 'acc']
    els = [e for e in els if e.k != 'acc']
    for a in accs:
        under = [e for e in els if e.k in ('c', 'cmp') and min(e.x1, a.x1 + 1) - max(e.x0, a.x0 - 1) > 0.4 * min(e.x1 - e.x0, a.x1 - a.x0 + 0.1) and e.by > a.by + 0.2 * a.sz]
        if not under:
            if a.t == '̂': continue
            raise Complex('acc')
        if a.t == '̂':
            u = min(under, key=lambda e: abs(e.xc - a.xc))
            if u.t in ('î', 'ĵ') or u.t.endswith('̂') or (u.k == 'cmp' and u.h.endswith('̂')): continue
            u.t = {'i': 'î', 'j': 'ĵ'}.get(u.t, u.t + '̂')
            if u.k == 'cmp': u.h += '̂'
        else:
            for u in under: u.extra = ('vec', id(a))
    real = [e for e in els if e.k in ('c', 'cmp', 'blank')]
    if not real: return ''
    # main baseline: the baseline carrying most normal-size glyph width
    # body size: the size carrying most glyph width (big delimiters and the integral sign would otherwise
    # push ordinary words into sub/sup)
    sw = collections.Counter()
    for e in real:
        if e.k == 'c' and not is_delim(e) and e.t not in BIGOP: sw[round(e.sz * 2) / 2] += max(e.x1 - e.x0, 1)
    msz = next(z for z in sorted(sw, reverse=True) if sw[z] >= 0.25 * sum(sw.values())) if sw else (max(e.sz for e in real if e.k != 'blank') if any(e.k != 'blank' for e in real) else 10)
    w = collections.Counter()
    for e in real:
        if e.sz >= 0.78 * msz and not is_delim(e) and e.t not in BIGOP:
            w[round(e.by * 2) / 2] += max(e.x1 - e.x0, 1) * (0.3 if e.k == 'cmp' else 1)
    if not w: w[round(real[0].by)] = 1
    bl = max(w, key=w.get)
    cand = [b for b in w if abs(b - bl) <= 1.0]
    B = sum(b * w[b] for b in cand) / sum(w[b] for b in cand)
    Bsz = max([e.sz for e in real if abs(e.by - B) < 1.3] + [msz * 0.8])
    order = sorted(els, key=lambda e: (e.x0, e.by))
    out = []; i = 0; prev = None
    while i < len(order):
        e = order[i]
        if e.k == 'sp':
            out.append(('sp', ' ')); i += 1; continue
        d = e.by - B
        if (abs(d) <= max(1.3, 0.13 * Bsz) and not (e.k == 'c' and e.sz < 0.8 * Bsz and abs(d) > 0.45)) or (is_delim(e) and e.sz > Bsz * 1.15) or (e.k == 'c' and e.t in BIGOP) or e.k == 'blank' or (e.k == 'cmp' and e.y0 - 1 <= B <= e.y1 + 1):
            if prev is not None and e.x0 - prev.x1 > 0.3 * Bsz: out.append(('sp', ' '))
            out.append(('m', e)); prev = e; i += 1; continue
        if abs(d) > 0.75 * Bsz and e.sz >= 0.9 * Bsz:
            raise Complex('rows')
        # run of script glyphs
        run = []
        while i < len(order):
            f = order[i]
            if f.k == 'sp': break
            fd = f.by - B
            if (abs(fd) <= max(1.3, 0.13 * Bsz) and not (f.k == 'c' and f.sz < 0.8 * Bsz and abs(fd) > 0.45)) or (is_delim(f) and f.sz > Bsz * 1.15) or (f.k == 'c' and f.t in BIGOP) or f.k == 'blank' or f.k == 'cmp': break
            if abs(fd) > 0.75 * Bsz and f.sz >= 0.9 * Bsz: raise Complex('rows')
            run.append(f); i += 1
        if not run:
            out.append(('m', e)); prev = e; i += 1; continue
        ups = [f for f in run if f.by < B]; dns = [f for f in run if f.by > B]
        if out and out[-1][0] == 'sp' and prev is not None and run and run[0].x0 - prev.x1 < 0.3 * Bsz: out.pop()
        if dns: out.append(('h', '<sub>%s</sub>' % emit(dns)))
        if ups: out.append(('h', '<sup>%s</sup>' % emit(ups)))
        prev = run[-1]
    # build html: vec groups, styles
    h = []; cur_st = ''; vec = None
    def close_vec():
        nonlocal vec
        if vec is not None: h.append('</span>'); vec = None
    for kind, v in out:
        if kind == 'sp':
            close_vec(); h.append(' '); continue
        if kind == 'h':
            h.append(v); continue
        e = v
        vg = e.extra[1] if isinstance(e.extra, tuple) and e.extra[0] == 'vec' else None
        if vg != vec:
            close_vec()
            if vg is not None: h.append('<span class="vec">'); vec = vg
        if e.k == 'cmp': h.append(e.h)
        elif e.k == 'blank': h.append('______')
        else:
            t = esc(e.t)
            if 'i' in e.st and t.strip(): t = '<i>%s</i>' % t
            if 'b' in e.st and t.strip(): t = '<b>%s</b>' % t
            h.append(t)
    close_vec()
    s = ''.join(h)
    s = re.sub(r'</i><i>', '', s); s = re.sub(r'</b><b>', '', s); s = re.sub(r'</i>(\s+)<i>', r'\1', s); s = re.sub(r'</b>(\s+)<b>', r'\1', s)
    s = re.sub(r'</sup><sup>', '', s); s = re.sub(r'</sub><sub>', '', s)
    s = re.sub(r'</i><i>', '', s)  # again: bold runs merged above can leave italic runs side by side
    s = re.sub(r'  +', ' ', s)
    return fix_lim(s).strip()


_S = r'(?:<sub>((?:(?!</?sub>).)*)</sub>)?'
_LIM = re.compile(_S + r'([lL])' + _S + r'i' + _S + r'm' + _S)


def fix_lim(s):
    """'x→0' set under 'lim' comes out interleaved with its letters (<sub>x</sub>li<sub>→</sub>m<sub>0</sub>)"""
    def rep(m):
        subs = [m.group(i) for i in (1, 3, 4, 5)]
        if not any(subs): return m.group(0)
        return m.group(2) + 'im<sub>' + ''.join(x or '' for x in subs).strip() + '</sub>'
    # lim with x→π/4 underneath: the small fraction's bar also takes the 'm'
    s = re.sub(r'(?:<sub>([^<]*)</sub>)?li<sub>([^<]*)</sub><span class="fr"><span>m<sub>([^<]*)</sub></span><span>([^<]*)</span></span>',
               lambda m: 'lim<sub>%s%s%s/%s</sub>' % (m.group(1) or '', m.group(2), m.group(3), m.group(4)), s)
    s = _LIM.sub(rep, s)
    # limits like a−6 / b−6 typeset as two stacks after the integral sign
    s = re.sub(r'∫<sub>([^<]*)</sub><sup>([^<]*)</sup> ?<sub>([^<]*)</sub><sup>([^<]*)</sup>',
               r'∫<sub>\1\3</sub><sup>\2\4</sup>', s)
    # unit-vector hats come out as a raised ˆ before i / j and after k: make them î ĵ k̂
    return re.sub(r'<sup>ˆ</sup>([ij])', '\\1\u0302', s).replace('k<sup>ˆ</sup>', 'k\u0302')


# ---------------------------------------------------------------- per question
MARK = {'ABCD': [r'\(([A-D])\)', r'(?<![\w(])([A-D])\)'], 'abcd': [r'\(([a-d])\)', r'(?<![\w(])([a-d])\)'],
        '1234': [r'\(([1-4])\)', r'(?<![\w(.])([1-4])\)']}


def find_markers(bands, style, indent):
    """option markers: (band index, list position) of the four labels, taken as the last full sequence"""
    labs = style
    found = []
    for bi, bd in enumerate(bands):
        line = sorted([e for e in bd if e.k in ('c', 'sp') and e.sz > 7], key=lambda e: e.x0)
        if not line: continue
        cs = [e for e in line if e.k == 'c']
        if not cs: continue
        groups = []
        for e in sorted(line, key=lambda e: e.by):
            if groups and e.by - groups[-1][-1].by < 2.5: groups[-1].append(e)
            else: groups.append([e])
        for g in groups:
            if any(e.k == 'c' for e in g): found.extend(_marks(bi, sorted(g, key=lambda e: e.x0), style))
    return _seq(found, labs)


def _marks(bi, line, style):
    found = []
    if True:
        s = ''; pos = []
        for e in line:
            s += e.t; pos.append(e)
        for pat in MARK[style]:
            for m in re.finditer(pat, s):
                a, b = m.start(), m.end()
                pe = pos[a - 1] if a > 0 else None
                gap = (pos[a].x0 - pe.x1) if pe is not None and pe.k != 'sp' else 99
                prevtxt = s[:a].rstrip()
                if prevtxt and not (gap > 3 or (a > 0 and s[a - 1] == ' ' and (len(s[:a]) - len(prevtxt) >= 2 or pos[a].x0 - max([q.x1 for q in pos[:a] if q.k == 'c'] or [0]) > 6))):
                    continue
                found.append((bi, pos[a].x0, pos[b - 1].x1, m.group(1), pos[a:b]))
    return found


def _seq(found, labs):
    found.sort(key=lambda f: (f[0], f[1]))
    seq = []
    want = 3
    for f in reversed(found):
        if f[3] == labs[want] and (not seq or (f[0], f[1]) < (seq[-1][0], seq[-1][1])):
            seq.append(f); want -= 1
            if want < 0: break
    if len(seq) != 4: return None
    return list(reversed(seq))


def merge_floating(bands, indent):
    """a short run of glyphs floating over (or under) the middle of a line - the O of a C=O, the || of a double
    bond, labels over an arrow - belongs to that line (which then becomes an image)"""
    def ext(bd):
        v = [vext(e) for e in bd if e.k != 'sp']
        return (min(a for a, b in v), max(b for a, b in v)) if v else (0, 0)

    def short(bd):
        real = [e for e in bd if e.k not in ('sp', 'acc')]
        return real and len(real) <= 4 and all(e.k in ('c', 'cx') for e in real) and min(e.x0 for e in real) > indent + 25
    # stacked floating runs (an O over a ||) first join each other
    k = 0
    while k + 1 < len(bands):
        a, b = bands[k], bands[k + 1]
        if short(a) and short(b):
            ra = [e for e in a if e.k != 'sp']; rb = [e for e in b if e.k != 'sp']
            if min(e.x1 for e in ra) > max(e.x0 for e in rb) - 3 and min(e.x1 for e in rb) > max(e.x0 for e in ra) - 3 and ext(b)[0] - ext(a)[1] < 4:
                bands[k] = a + b; bands.pop(k + 1); continue
        k += 1
    k = 0
    while k < len(bands):
        bd = bands[k]
        real = [e for e in bd if e.k not in ('sp', 'acc')]
        if real and len(bands) > 1 and len(real) <= 6 and all(e.k in ('c', 'cx') for e in real) and min(e.x0 for e in real) > indent + 25:
            y0, y1 = ext(bd)
            nb = []
            for j in (k - 1, k + 1):
                if 0 <= j < len(bands):
                    a, b = ext(bands[j])
                    gap = y0 - b if j < k else a - y1
                    xs = [e for e in bands[j] if e.k != 'sp']
                    if gap < 5 and xs and min(e.x0 for e in xs) < min(e.x0 for e in real) and max(e.x1 for e in xs) > max(e.x1 for e in real):
                        rx0, rx1 = min(e.x0 for e in real), max(e.x1 for e in real)
                        ov = [vext(e) for e in xs if e.x1 > rx0 - 1 and e.x0 < rx1 + 1]
                        d = min([(y0 - b2) if j < k else (a2 - y1) for a2, b2 in ov] or [gap + 10])
                        nb.append((d, j))
            if nb:
                j = min(nb)[1]
                bands[j] = bands[j] + bd; bands.pop(k); k = max(0, k - 1); continue
        k += 1
    return bands


def whole_words(lab, els):
    """grow a set of glyphs to whole words (a label half inside a figure takes the rest of its word)"""
    lab = list(lab); ids = set(map(id, lab))
    grow = True
    while grow:
        grow = False
        for e in els:
            if id(e) in ids or e.k not in ('c', 'cx'): continue
            for l in lab:
                if l.k in ('c', 'cx') and abs(e.by - l.by) < 1.2 and (0 <= e.x0 - l.x1 < 1.5 or 0 <= l.x0 - e.x1 < 1.5):
                    lab.append(e); ids.add(id(e)); grow = True; break
    return lab


class Q:
    def __init__(s, doc, name, reg, wm):
        s.doc, s.name, s.reg = doc, name, reg
        s.base = '%s-q%02d' % (name.lower(), reg['n'])
        s.imgs = []; s.nimg = collections.Counter()

    def render(s, pi, rect, kind, pad=2.0):
        r = pymupdf.Rect(rect[0] - pad, rect[1] - pad, rect[2] + pad, rect[3] + pad)
        pm = s.doc[pi].get_pixmap(dpi=DPI, clip=r)
        im = Image.frombytes('RGB', [pm.width, pm.height], pm.samples)
        if kind == 'm':
            # black ink on transparent (alpha = darkness), so the page can invert it for its dark theme
            a = Image.eval(im.convert('L'), lambda v: 0 if v > 235 else min(255, (255 - v) * 255 // 200))
            im = Image.new('RGBA', im.size, (0, 0, 0, 0)); im.putalpha(a)
            bb = a.getbbox()
            if bb: im = im.crop((max(bb[0] - 2, 0), max(bb[1] - 2, 0), min(bb[2] + 2, im.width), min(bb[3] + 2, im.height)))
        else:
            inv = Image.eval(im.convert('L'), lambda v: 255 - v).point(lambda v: 255 if v > 30 else 0)
            bb = inv.getbbox()
            if bb: im = im.crop((max(bb[0] - 6, 0), max(bb[1] - 6, 0), min(bb[2] + 6, im.width), min(bb[3] + 6, im.height)))
        s.nimg[kind] += 1
        fn = '%s-%s%d.webp' % (s.base, kind, s.nimg[kind])
        im.save(os.path.join(IMG, fn), 'WEBP', lossless=True, method=6)
        s.imgs.append(fn)
        # display size: 1.45 css px per pt (text in the papers is 10 pt, the site's question text 14.5 px)
        k = 1.45 / SC
        return fn, round(im.width * k), round(im.height * k)

    def piece_elements(s, pi, rect, model):
        x0, y0, x1, y1 = rect
        chars, segs, polys, curves = model
        inr = lambda a, b, c, d: a >= x0 - 1 and c <= x1 + 1 and b >= y0 - 1 and d <= y1 + 1
        cs = [e for e in chars if x0 - 1 <= e.xc <= x1 + 1 and (y0 <= e.by - 0.3 * e.sz or (e.k == 'acc' and e.by > y0 - 2)) and e.by <= y1 + 2]
        sg = [g for g in segs if inr(*g) and not (g[2] - g[0] < 1.5 and g[3] - g[1] > 300)]
        pl = [p for p in polys if inr(p.x0, p.y0, p.x1, p.y1)]
        cv = [c for c in curves if inr(*c)]
        return cs, sg, pl, cv

    def build(s, models):
        reg = s.reg
        allbands = []           # list of (pi, [elements])
        for (pi, x0, y0, x1, y1) in reg['pieces']:
            cs, sg, pl, cv = s.piece_elements(pi, (x0, y0, x1, y1), models[pi])
            els = list(cs)
            # radicals: filled polygon with a vinculum along its top
            rads = []
            for p in pl:
                vin = [g for g in sg if g[3] - g[1] < 0.8 and abs(g[1] - p.y0) < 1.2 and g[2] >= p.x1 - 1.5 and g[0] > p.x0]
                inner = [g for g in sg if g[0] >= p.x0 - 0.5 and g[2] <= p.x1 + 0.5 and g[1] >= p.y0 - 0.5 and g[3] <= p.y1 + 0.5]
                vx = min([g[0] for g in vin] or [p.x0 + min(6, p.width / 2)])
                rads.append(E('rad', p.x0, p.y0, p.x1, p.y1, extra=vx))
                for g in inner:
                    if g in sg: sg.remove(g)
            els += rads
            # tables: long rules forming a grid
            rl = join_rules(sg)
            hs = [g for g in rl if g[3] - g[1] < 1.6 and g[2] - g[0] > 50]
            vs = [g for g in rl if g[2] - g[0] < 1.6 and g[3] - g[1] > 8]
            tabs = []
            if len(hs) >= 3 and len(vs) >= 2:
                tx0 = min(g[0] for g in hs); tx1 = max(g[2] for g in hs); ty0 = min(g[1] for g in hs); ty1 = max(g[3] for g in hs)
                tv = [g for g in vs if tx0 - 2 <= g[0] <= tx1 + 2 and g[1] >= ty0 - 2 and g[3] <= ty1 + 2]
                if len(tv) >= 2:
                    tabs.append((tx0, ty0, tx1, ty1, hs, tv))
            for t in tabs:
                tx0, ty0, tx1, ty1, th, tv = t
                rows = sorted(set(round(g[1], 0) for g in th if g[2] - g[0] > 0.8 * (tx1 - tx0)))
                rws = []
                for y in rows:
                    if not rws or y - rws[-1] > 3: rws.append(y)
                vl = collections.Counter()
                for g in tv: vl[round(g[0])] += g[3] - g[1]
                for x in list(vl):
                    for d in (-1, 1):
                        if x + d in vl and x in vl and vl[x + d] >= vl[x]: vl[x + d] += vl.pop(x); break
                colx = sorted(x for x, L in vl.items() if L > 0.6 * (ty1 - ty0))
                cx_ = []
                for x in colx:
                    if not cx_ or x - cx_[-1] > 3: cx_.append(x)
                if not cx_ or cx_[0] - tx0 > 3: cx_.insert(0, tx0)
                if tx1 - cx_[-1] > 3: cx_.append(tx1)
                inside = [e for e in els if tx0 - 1 <= e.xc <= tx1 + 1 and ty0 - 1 <= e.yc <= ty1 + 1]
                cells = []
                for r0, r1 in zip(rws, rws[1:]):
                    row = []
                    for c0, c1 in zip(cx_, cx_[1:]):
                        ce = [e for e in inside if c0 <= e.xc <= c1 and r0 <= e.by - 0.3 * e.sz <= r1]
                        txt = []
                        ix0, iy0, ix1, iy1 = c0 + 1.2, r0 + 1.2, c1 - 1.2, r1 - 1.2
                        hit = lambda a, b, c, d: a < ix1 and c > ix0 and b < iy1 and d > iy0
                        # fraction bars, radicals, arrows, drawn structures: their rules were taken as table
                        # lines or have no text, so such a cell is shown as an image of itself
                        ink = any(hit(*g[:4]) for g in sg) or any(hit(q.x0, q.y0, q.x1, q.y1) for q in pl) or \
                            any(hit(*c[:4]) for c in cv)
                        try:
                            if ink: raise Complex('cell graphics')
                            for bd in bands_of(ce, key=vext): txt.append(emit(bd))
                        except Complex:
                            # a cell this script cannot type (a structure, odd glyph): that cell alone as an image
                            fn, w, h = s.render(pi, (c0 + 0.8, r0 + 0.8, c1 - 0.8, r1 - 0.8), 'm', pad=0)
                            txt = [] if w * h == 0 else ['<img class="qm" src="pyq-assets/kcet/%s" width="%d" height="%d" alt="" loading="lazy">' % (fn, w, h)]
                        row.append((' '.join(t_ for t_ in txt if t_), all('b' in e.st for e in ce if e.k == 'c' and e.t.strip()) and ce))
                    cells.append(row)
                for e in inside:
                    if e in els: els.remove(e)
                sg = [g for g in sg if not (tx0 - 2 <= g[0] and g[2] <= tx1 + 2 and ty0 - 2 <= g[1] and g[3] <= ty1 + 2)]
                hh = '<table class="ml">'
                for ri, row in enumerate(cells):
                    hd = ri == 0 and all(b for _, b in row)
                    tg = 'th' if hd else 'td'
                    hh += '<tr>' + ''.join('<%s>%s</%s>' % (tg, re.sub(r'^<b>(.*)</b>$', r'\1', c) if hd else c, tg) for c, _ in row) + '</tr>'
                hh += '</table>'
                els.append(E('tab', tx0, ty0, tx1, ty1, h=hh))
            # fraction bars vs. figure graphics
            cands, other = [], []
            for g in sg:
                if g[3] - g[1] < 0.9 and 2.5 < g[2] - g[0] < 200:
                    y = (g[1] + g[3]) / 2
                    over = [e for e in cs if e.k in ('c', 'cx') and g[0] - 1 <= e.xc <= g[2] + 1 and y - 22 < e.by < y - 0.5]
                    under = [e for e in cs if e.k in ('c', 'cx') and g[0] - 1 <= e.xc <= g[2] + 1 and y + 2 < e.by < y + 24]
                    near_over = [e for e in over if e.by > y - 12]
                    near_under = [e for e in under if e.by - 0.7 * e.sz < y + 6]
                    if near_over and near_under:
                        cands.append(('bar', g, min(vext(e)[0] for e in near_over), max(vext(e)[1] for e in near_under))); continue
                    if near_under and not near_over and g[2] - g[0] < 30: cands.append(('ovl', g)); continue
                    if not near_under and not near_over and g[2] - g[0] > 12: cands.append(('blank', g)); continue
                    if near_over and not near_under: cands.append(('und', g)); continue
                other.append(g)
            # graphics clusters
            boxes = [list(g) + ['l'] for g in other] + [list(c) + ['c'] for c in cv]
            for im in s.doc[pi].get_image_info(xrefs=True):
                b = im['bbox']
                if (pi,) + tuple(round(v) for v in b) in WM: continue
                if x0 - 2 <= (b[0] + b[2]) / 2 <= x1 + 2 and y0 - 2 <= (b[1] + b[3]) / 2 <= y1 + 2 and (b[2] - b[0]) > 4 and (b[3] - b[1]) > 4:
                    boxes.append(list(b) + ['i'])
            clusters = []
            for b in boxes:
                tags = {b[4]}; parts = [b[:4]]
                b = [b[0] - 4, b[1] - 4, b[2] + 4, b[3] + 4]
                merged = True
                while merged:
                    merged = False
                    for c in clusters:
                        if b[0] <= c[2] and c[0] <= b[2] and b[1] <= c[3] and c[1] <= b[3]:
                            clusters.remove(c); b = [min(b[0], c[0]), min(b[1], c[1]), max(b[2], c[2]), max(b[3], c[3])]
                            tags |= c[4]; parts += c[5]; merged = True; break
                clusters.append(b + [tags, parts])
            figs = []
            for c in clusters:
                tags, parts = c[4], c[5]
                c = [c[0] + 4, c[1] + 4, c[2] - 4, c[3] - 4]
                w_, h_ = c[2] - c[0], c[3] - c[1]
                if not ('i' in tags or (w_ >= 40 and h_ >= 22) or ('c' in tags and h_ >= 15 and w_ >= 15)):
                    # small marks inside maths: |x| bars become "|", anything else makes the line an image
                    for g in parts:
                        gw, gh = g[2] - g[0], g[3] - g[1]
                        if gw < 1.6 and 7 <= gh <= 16 and len(parts) <= 2:
                            els.append(E('c', g[0] - 0.8, g[3] - 9.5, g[0] + 2.2, g[3], '|', g[3] - 2.4, 10.0))
                        else:
                            els.append(E('cx', g[0], g[1], g[2], max(g[3], g[1] + 0.5), 'gfx'))
                    continue
                # bars touching a figure belong to it
                for cd in list(cands):
                    g = cd[1]
                    if g[0] <= c[2] + 3 and c[0] - 3 <= g[2] and g[1] <= c[3] + 3 and c[1] - 3 <= g[3]:
                        cands.remove(cd); c = [min(c[0], g[0]), min(c[1], g[1]), max(c[2], g[2]), max(c[3], g[3])]
                # labels in and right around the figure
                for _ in range(2):
                    lab = [e for e in els if e.k in ('c', 'cx', 'acc', 'sp') and c[0] - 5 <= e.xc <= c[2] + 5 and c[1] - 5 <= e.yc <= c[3] + 5]
                    lab = whole_words(lab, els)
                    if lab: c = [min([c[0]] + [e.x0 for e in lab]), min([c[1]] + [vext(e)[0] for e in lab]), max([c[2]] + [e.x1 for e in lab]), max([c[3]] + [vext(e)[1] for e in lab])]
                side = [e for e in els if e.k == 'c' and c[1] - 2 <= e.yc <= c[3] + 2 and (0 < c[0] - e.x1 < 14 or 0 < e.x0 - c[2] < 14)]
                side = [e for e in side if len(whole_words([e], els)) <= 2]
                for e in side: c = [min(c[0], e.x0), min(c[1], vext(e)[0]), max(c[2], e.x1), max(c[3], vext(e)[1])]
                lab = [e for e in els if e.k in ('c', 'cx', 'acc', 'sp') and c[0] - 1 <= e.xc <= c[2] + 1 and c[1] - 1 <= e.yc <= c[3] + 1]
                # a "figure" that is just a long line under / over text (e.g. an arrow with conditions) is maths
                for e in lab: els.remove(e)
                figs.append(E('fig', c[0], c[1], c[2], c[3], extra=pi))
            els += figs
            for cd in cands:
                kind, g = cd[0], cd[1]
                y = (g[1] + g[3]) / 2
                if kind == 'bar': els.append(E('bar', g[0], cd[2], g[2], cd[3], by=y))
                elif kind == 'ovl':
                    for e in els:
                        if e.k == 'c' and g[0] - 1 <= e.xc <= g[2] + 1 and y < e.by < y + 14: e.extra = ('vec', ('ovl', g))
                elif kind == 'blank':
                    els.append(E('blank', g[0], y - 7, g[2], y + 1, '', by=y - 1, sz=10))
            # drop the question number
            fl = [e for e in els if e.k in ('c', 'sp') and e.x0 < reg['indent'] + 3 and (e.t.isdigit() or e.t in '. ')]
            if [e for e in fl if e.t.isdigit()] and not allbands:
                top = min(e.by for e in fl if e.t.isdigit())
                for e in fl:
                    if abs(e.by - top) < 2 and (e.t.isdigit() or e.t in '. '): els.remove(e)
            for bd in merge_floating(bands_of([e for e in els], key=vext), reg['indent']):
                allbands.append((pi, bd))
        return allbands

    @staticmethod
    def cells(ln):
        """split a line at wide gaps (a borderless two-column list)"""
        real = sorted([e for e in ln if e.k != 'sp'], key=lambda e: e.x0)
        out = [[real[0]]]
        for e in real[1:]:
            if e.x0 - max(f.x1 for f in out[-1]) > 18: out.append([e])
            else: out[-1].append(e)
        sp = [e for e in ln if e.k == 'sp']
        res = []
        for c in out:
            x0, x1 = min(e.x0 for e in c), max(e.x1 for e in c)
            res.append((x0, c + [e for e in sp if x0 <= e.xc <= x1]))
        return res

    def columns(s, lines, k):
        """rows of a List-I / List-II layout from line k on -> (table html, lines used) or None"""
        first = s.cells(lines[k])
        if len(first) < 2 or len(first) > 4: return None
        cols = [x for x, _ in first]
        rows = [[c for _, c in first]]
        n = 1
        while k + n < len(lines):
            cs = s.cells(lines[k + n])
            idx = [min(range(len(cols)), key=lambda i: abs(cols[i] - x)) for x, _ in cs]
            if any(abs(cols[i] - x) > 10 for i, (x, _) in zip(idx, cs)) or len(set(idx)) != len(idx): break
            if len(cs) >= 2 or (len(cs) == 1 and idx[0] > 0):
                if len(cs) >= 2 and idx[0] == 0:
                    rows.append([[] for _ in cols])
                for i, (_, c) in zip(idx, cs):
                    while len(rows[-1]) < len(cols): rows[-1].append([])
                    rows[-1][i] = rows[-1][i] + c
                n += 1
            else: break
        if len(rows) < 2: return None
        try:
            hh = '<table class="ml tt2">'
            for r in rows:
                cellh = []
                for c in r:
                    parts = [emit(list(ln)) for ln in bands_of(c, key=vext) if [e for e in ln if e.k != 'sp']] if c else []
                    cellh.append(' '.join(parts))
                hh += '<tr>' + ''.join('<td>%s</td>' % c for c in cellh) + '</tr>'
            return hh + '</table>', n
        except Complex:
            return None

    def html_of(s, bands, joiner, col_right):
        """bands -> html; figures / tables as blocks; untypeable lines as images"""
        parts = []
        mixed = False
        prev_end = None
        seq = []
        for pi, bd in bands:
            blocks = [e for e in bd if e.k in ('fig', 'tab')]
            rest = [e for e in bd if e.k not in ('fig', 'tab')]
            if blocks:
                for b in sorted(blocks, key=lambda e: e.y0):
                    if b.k == 'tab': seq.append(('blk', b.h))
                    else:
                        fn, w, h = s.render(pi, (b.x0, b.y0, b.x1, b.y1), 'f', pad=3)
                        seq.append(('blk', '<img class="qf" src="pyq-assets/kcet/%s" width="%d" height="%d" alt="Figure" loading="lazy">' % (fn, w, h)))
                sub = bands_of(rest, key=vext) if rest else []
            else:
                sub = [rest]
            seq += [('ln', pi, ln) for ln in sub if [e for e in ln if e.k != 'sp']]
        k = 0
        while k < len(seq):
            it = seq[k]
            if it[0] == 'blk':
                parts.append(it); k += 1; continue
            run = []
            j = k
            while j < len(seq) and seq[j][0] == 'ln' and seq[j][1] == it[1]: run.append(seq[j][2]); j += 1
            tb = s.columns(run, 0) if joiner == 'flow' else None
            if tb:
                parts.append(('blk', tb[0])); k += tb[1]; continue
            pi, ln = it[1], it[2]; k += 1
            try:
                t = emit(list(ln))
                real = [e for e in ln if e.k != 'sp']
                parts.append(('txt', t, min(e.x0 for e in real), max(e.x1 for e in real)))
            except Complex:
                real = [e for e in ln if e.k != 'sp']
                yy0 = min(vext(e)[0] if e.k not in ('acc',) else e.y0 for e in real); yy1 = max(vext(e)[1] for e in real)
                fn, w, h = s.render(pi, (min(e.x0 for e in real), yy0 - 1, max(e.x1 for e in real), yy1 + 1), 'm', pad=1.5)
                mixed = True
                parts.append(('img', '<img class="qm" src="pyq-assets/kcet/%s" width="%d" height="%d" alt="" loading="lazy">' % (fn, w, h), min(e.x0 for e in real), max(e.x1 for e in real)))
        out = ''
        last = None
        for p in parts:
            if p[0] == 'blk':
                out += p[1]; last = None; continue
            if last is None or not out: out += p[1]
            else:
                full = last[3] > col_right - 30
                out += (' ' if full and joiner == 'flow' and p[0] == 'txt' and last[0] == 'txt' else '<br>') + p[1]
            last = p
        out = re.sub(r'(<br>)+$', '', out)
        return out.strip(), mixed

    def convert(s, models, style, cols_right):
        bands = s.build(models)
        mk = None
        for st in ([style] + [x for x in ('1234', 'ABCD', 'abcd') if x != style]):
            mk = find_markers([bd for _, bd in bands], st, s.reg['indent'])
            if mk:
                style = st; break
        if not mk: return None
        # split elements into stem and four options
        seg = {k: [] for k in range(5)}       # 0 = stem, 1..4 options
        for bi, (pi, bd) in enumerate(bands):
            for e in bd:
                if any(e in m[4] for m in mk): continue
                pos = (bi, e.xc)
                k = 0
                for j, m in enumerate(mk):
                    if pos >= (m[0], m[2] - 0.5) or (bi > m[0]): k = j + 1
                if k and bi == mk[k - 1][0] and e.xc < mk[k - 1][1] and k == 1: k = 0
                seg[k].append((bi, pi, e))
        res = {}
        mixed = False
        for k in range(5):
            byb = collections.OrderedDict()
            for bi, pi, e in seg[k]: byb.setdefault((bi, pi), []).append(e)
            bl = [(pi, els) for (bi, pi), els in byb.items()]
            if k == 0:
                h, mx = s.html_of(bl, 'flow', cols_right)
            else:
                # an option: type it if every line types, else one image of the option
                try:
                    hs = []
                    for pi, els in bl:
                        if any(e.k in ('fig', 'tab') for e in els): raise Complex('blk')
                        for ln in bands_of(els, key=vext):
                            if [e for e in ln if e.k != 'sp']: hs.append(emit(list(ln)))
                    h, mx = ' '.join(hs), False
                except Complex:
                    h, mx = s.html_of(bl, 'lines', cols_right)
            mixed |= mx
            if k == 0: h = re.sub(r'^(?:\d{1,2})?\s*\.\s+', '', h)
            res[k] = h
        if not all(res[k].strip() for k in range(1, 5)): return None
        return {'q': res[0], 'o': [res[k] for k in range(1, 5)], 'ol': style, 'st': 'mixed' if mixed else 'typed', 'imgs': s.imgs}


WM = set()


def paper(name, styles):
    global WM
    doc = pymupdf.open(os.path.join(SRC, name + '.pdf'))
    WM = watermark_off(doc)
    models = {pi: page_model(p) for pi, p in enumerate(doc)}
    W = doc[0].rect.width
    out = []
    for reg in regions(doc, name):
        q = Q(doc, name, reg, WM)
        col_right = max(p[3] for p in reg['pieces']) if reg['pieces'] else W - 14
        try:
            r = q.convert(models, styles.get(reg['n'], '1234'), col_right - 4)
        except Exception as ex:
            print('   %s q%d: %s %s' % (name, reg['n'], type(ex).__name__, ex)); r = None
        if r is None:
            for f in q.imgs:
                try: os.remove(os.path.join(IMG, f))
                except OSError: pass
            out.append({'n': reg['n'], 'st': 'fail'})
        else:
            r['n'] = reg['n']; out.append(r)
    json.dump(out, open(os.path.join(OUT, name + '.json'), 'w'), indent=0, ensure_ascii=False)
    c = collections.Counter(x['st'] for x in out)
    print('%-9s %s' % (name, dict(c)))


if __name__ == '__main__':
    st = json.load(open(os.path.join(OUT, 'styles.json'))) if os.path.exists(os.path.join(OUT, 'styles.json')) else {}
    names = ONLY or sorted(f[:-4] for f in os.listdir(SRC) if f.endswith('.pdf'))
    for nm in names:
        paper(nm, {int(k): v for k, v in st.get(nm, {}).items()})
