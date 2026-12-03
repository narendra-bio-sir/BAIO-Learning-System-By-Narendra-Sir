"""Tiny SVG drawing kit for redrawing exam figures (graphs, circuits, simple diagrams).
Text markup: a_b -> subscript b, a^b -> superscript b (single token, or {..} group)."""
import math, re
SW = 1.6


def _esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def _rich(s):
    out = []; i = 0
    tok = re.compile(r'([_^])(\{[^}]*\}|.)')
    pos = 0
    for m in tok.finditer(s):
        out.append(_esc(s[pos:m.start()]))
        t = m.group(2).strip('{}')
        dy = '0.35em' if m.group(1) == '_' else '-0.45em'
        back = '-0.35em' if m.group(1) == '_' else '0.45em'
        out.append('<tspan dy="%s" font-size="70%%">%s</tspan><tspan dy="%s">​</tspan>' % (dy, _esc(t), back))
        pos = m.end()
    out.append(_esc(s[pos:]))
    return ''.join(out)


class Fig:
    def __init__(self, w, h, font=15):
        self.w, self.h, self.font, self.el = w, h, font, []

    def line(self, x1, y1, x2, y2, dash=False, w=SW):
        self.el.append('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke-width="%s"%s/>' % (x1, y1, x2, y2, w, ' stroke-dasharray="5 4"' if dash else ''))

    def poly(self, pts, close=False, fill='none', dash=False, w=SW):
        tag = 'polygon' if close else 'polyline'
        self.el.append('<%s points="%s" fill="%s" stroke-width="%s"%s/>' % (tag, ' '.join('%.1f,%.1f' % p for p in pts), fill, w, ' stroke-dasharray="5 4"' if dash else ''))

    def path(self, d, fill='none', dash=False, w=SW):
        self.el.append('<path d="%s" fill="%s" stroke-width="%s"%s/>' % (d, fill, w, ' stroke-dasharray="5 4"' if dash else ''))

    def circle(self, x, y, r, fill='none', w=SW):
        self.el.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" stroke-width="%s"/>' % (x, y, r, fill, w))

    def dot(self, x, y, r=3): self.circle(x, y, r, fill='#000', w=0)

    def text(self, x, y, s, anchor='middle', size=None, italic=False, bold=False):
        self.el.append('<text x="%.1f" y="%.1f" text-anchor="%s" font-size="%s"%s%s stroke="none" fill="#000">%s</text>' % (
            x, y, anchor, size or self.font, ' font-style="italic"' if italic else '', ' font-weight="bold"' if bold else '', _rich(s)))

    def head(self, x, y, ang, L=9, Wd=4.5):
        a = math.radians(ang); ux, uy = math.cos(a), math.sin(a)
        p1 = (x - L * ux + Wd * uy, y - L * uy - Wd * ux); p2 = (x - L * ux - Wd * uy, y - L * uy + Wd * ux)
        self.poly([(x, y), p1, p2], close=True, fill='#000', w=0.5)

    def arrow(self, x1, y1, x2, y2, dash=False, both=False):
        self.line(x1, y1, x2, y2, dash)
        ang = math.degrees(math.atan2(y2 - y1, x2 - x1)); self.head(x2, y2, ang)
        if both: self.head(x1, y1, ang + 180)

    def axes(self, ox, oy, xlen, ylen, xl='', yl='', origin='O', neg_y=0, neg_x=0):
        self.arrow(ox - neg_x, oy, ox + xlen, oy); self.arrow(ox, oy + neg_y, ox, oy - ylen)
        if xl: self.text(ox + xlen + 4, oy + 5, xl, anchor='start', italic=len(xl) <= 2)
        if yl: self.text(ox + 7, oy - ylen + 10, yl, anchor='start', italic=len(yl) <= 2)
        if origin: self.text(ox - 6, oy + 16, origin, anchor='end')

    def curve(self, fx, t0, t1, X, Y, n=120, dash=False):
        """fx(t) -> (x, y) in data units; X, Y map data -> pixels"""
        pts = [fx(t0 + (t1 - t0) * k / n) for k in range(n + 1)]
        self.poly([(X(a), Y(b)) for a, b in pts], dash=dash)

    # ---- circuit symbols (horizontal h=True or vertical) ----
    def resistor(self, x1, y1, x2, y2, label='', side=-1, zig=6, amp=6):
        L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L; nx, ny = -uy, ux
        seg = min(L * 0.6, 48); a = (L - seg) / 2
        pts = [(x1, y1), (x1 + ux * a, y1 + uy * a)]
        for k in range(zig * 2):
            t = a + seg * (k + 0.5) / (zig * 2); s = amp if k % 2 == 0 else -amp
            pts.append((x1 + ux * t + nx * s, y1 + uy * t + ny * s))
        pts += [(x1 + ux * (a + seg), y1 + uy * (a + seg)), (x2, y2)]
        self.poly(pts)
        if label: self.text((x1 + x2) / 2 + nx * side * 16 * (1 if abs(ux) > 0.5 else 1.6), (y1 + y2) / 2 + ny * side * 16 + (5 if abs(ux) > 0.5 else 5), label, anchor='middle')

    def battery(self, x1, y1, x2, y2, label='', plus_first=True, cells=1, side=1):
        L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L; nx, ny = -uy, ux
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2; gap = 5; span = (cells * 2 - 1) * gap
        s0 = -span / 2
        self.line(x1, y1, mx + ux * s0, my + uy * s0); self.line(mx - ux * s0, my - uy * s0, x2, y2)
        for c in range(cells * 2):
            t = s0 + c * gap; longp = (c % 2 == 0) == plus_first; h = 13 if longp else 7
            px, py = mx + ux * t, my + uy * t
            self.line(px - nx * h, py - ny * h, px + nx * h, py + ny * h, w=SW if longp else 3)
        if label: self.text(mx + nx * side * 26, my + ny * side * 26 + 5, label)

    def cap(self, x1, y1, x2, y2, label='', side=-1):
        L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L; nx, ny = -uy, ux
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2; g = 4
        self.line(x1, y1, mx - ux * g, my - uy * g); self.line(mx + ux * g, my + uy * g, x2, y2)
        for s in (-g, g):
            px, py = mx + ux * s, my + uy * s; self.line(px - nx * 12, py - ny * 12, px + nx * 12, py + ny * 12)
        if label: self.text(mx + nx * side * 24, my + ny * side * 24 + 5, label)

    def diode(self, x1, y1, x2, y2, label='', side=-1):
        """arrow (triangle) points from (x1,y1) towards (x2,y2) = conventional forward direction"""
        L = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / L, (y2 - y1) / L; nx, ny = -uy, ux
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2; s = 10
        b = (mx - ux * s, my - uy * s); t = (mx + ux * s, my + uy * s)
        self.line(x1, y1, *b); self.line(*t, x2, y2)
        self.poly([(b[0] + nx * s, b[1] + ny * s), (b[0] - nx * s, b[1] - ny * s), t], close=True, fill='#fff')
        self.line(t[0] + nx * s, t[1] + ny * s, t[0] - nx * s, t[1] - ny * s)
        if label: self.text(mx + nx * side * 24, my + ny * side * 24 + 5, label)

    def svg(self):
        return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" font-family="Times New Roman, serif" '
                'stroke="#000" stroke-linecap="round" stroke-linejoin="round"><rect width="100%%" height="100%%" fill="#fff" stroke="none"/>%s</svg>') % (
            self.w, self.h, self.w, self.h, ''.join(self.el))
