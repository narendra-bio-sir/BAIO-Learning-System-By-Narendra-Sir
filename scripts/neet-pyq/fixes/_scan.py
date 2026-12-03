# helpers for the typed-from-scan papers (NEET 2026, RE-NEET 2026)
import os
exec(open(os.path.join(os.path.dirname(__file__), '_common.py')).read())
import sys; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); from svgdraw import Fig
import math
F = {}; A = {}; T = {}
def Q(n, t, a, q, o, **k):
    """t = chapter tag (P1-n, P2-n, C1-n, C2-n, B1-n, B2-n, PB, PR); a = answer option(s), e.g. 3 or '1,2' or '*' (bonus)"""
    F[n] = dict(q=q, o=o, figs=k.pop('figs', []), **k); A[n] = str(a); T[n] = t
def PG(n): return 'pages/%s/p%02d.png' % (PAGEDIR, n)
def OF(n, pg, boxes, erase=None):
    """option figures cropped from page pg; boxes in page pixels"""
    names = ['q%03d-%s.png' % (n, c) for c in 'abcd']
    return ['[FIG:%s]' % x for x in names], {nm: (PG(pg),) + tuple(b) + ((erase.get(i, []),) if erase else ()) for i, (nm, b) in enumerate(zip(names, boxes))}
def chem(s): return _re.sub(r'(?<=[A-Za-z\)\]])(\d+)', r'<sub>\1</sub>', s)
def rx(a, c, b): return '%s —%s→ %s' % (a, c, b)
def tt(ys, out='Y', ins='AB'):
    rows = ''.join('<tr>' + ''.join('<td>%s</td>' % c for c in bits) + '<td>%s</td></tr>' % y for bits, y in zip(['00', '01', '10', '11'], ys))
    return '<table class="ml tt"><tr>' + ''.join('<th>%s</th>' % c for c in ins) + '<th>%s</th></tr>%s</table>' % (out, rows)
LO = lambda *t: [', '.join('%s-%s' % (L, r) for L, r in zip('ABCD', x.split())) for x in t]
SS = ['Statement I is correct but Statement II is incorrect', 'Statement I is incorrect but Statement II is correct', 'Both Statement I and Statement II are correct', 'Both Statement I and Statement II are incorrect']
def sketch(fn, yl='v', xl='t', w=230, up=70, down=0, label=None, extra=None, origin='0'):
    """small qualitative graph: fn(t) for t in [0,1], values in [-1,1] scaled to up/down pixels"""
    g = Fig(w + (10 * len(xl) if len(xl) > 2 else 0), up + down + 45); ox, oy = 34, up + 18
    g.axes(ox, oy, w - 60, up + 2, xl, yl, origin=origin, neg_y=down)
    X = lambda t: ox + t * (w - 80); Y = lambda v: oy - v * (up - 8)
    if fn: g.curve(lambda t: (t, fn(t)), 0, 1, X, Y)
    if extra: extra(g, X, Y)
    if label: g.text(4, 18, label, anchor='start', bold=True)
    return g.svg()
def smooth(pts):
    """function t->v through control points [(t, v)...]: monotone-in-t Catmull-Rom spline"""
    P = [pts[0]] + list(pts) + [pts[-1]]
    def f(t):
        for k in range(1, len(P) - 2):
            (a, va), (b, vb) = P[k], P[k + 1]
            if a <= t <= b:
                u = (t - a) / (b - a) if b > a else 0
                m0 = (vb - P[k - 1][1]) / max(b - P[k - 1][0], 1e-9) * (b - a)
                m1 = (P[k + 2][1] - va) / max(P[k + 2][0] - a, 1e-9) * (b - a)
                h00, h10, h01, h11 = 2*u**3 - 3*u**2 + 1, u**3 - 2*u**2 + u, -2*u**3 + 3*u**2, u**3 - u**2
                return h00 * va + h10 * m0 + h01 * vb + h11 * m1
        return pts[-1][1]
    return f
def newman(front, back, w=200, h=190):
    """front = (up, lower-left, lower-right) groups on the front carbon; back = (upper-left, upper-right, down) on the rear carbon"""
    g = Fig(w, h); cx, cy, R = w / 2, h / 2, 42
    g.circle(cx, cy, R)
    for (ang, lab) in zip((-90, 150, 30), front):
        a = math.radians(ang); x, y = cx + 68 * math.cos(a), cy + 68 * math.sin(a)
        g.line(cx, cy, x, y); g.text(x + 14 * math.cos(a), y + 14 * math.sin(a) + 5, lab, size=14)
    for (ang, lab) in zip((-150, -30, 90), back):
        a = math.radians(ang); x1, y1 = cx + R * math.cos(a), cy + R * math.sin(a); x, y = cx + 68 * math.cos(a), cy + 68 * math.sin(a)
        g.line(x1, y1, x, y); g.text(x + 14 * math.cos(a), y + 14 * math.sin(a) + 5, lab, size=14)
    return g.svg()
