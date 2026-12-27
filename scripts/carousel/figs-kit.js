/* Shared drawing helpers for the drawn carousel diagrams (figs-x1.js for I PUC, figs-x2.js for II PUC).
   K.svg(h, body) wraps a 940-wide SVG; every helper returns an SVG string. */
(function(){
  var F = window.FIGS = window.FIGS || {};
  var DEFS = '<defs>' + [['ah', '#1E1442'], ['ahg', '#0F8A76'], ['ahr', '#D8344F'], ['ahb', '#2C6BD6'], ['ahy', '#E0A100'], ['ahv', '#5B2EE0'], ['aho', '#D2691E']].map(function(m){
    return '<marker id="' + m[0] + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + m[1] + '"/></marker>'; }).join('') + '</defs>';
  var MK = { '#1E1442': 'ah', '#0F8A76': 'ahg', '#D8344F': 'ahr', '#2C6BD6': 'ahb', '#E0A100': 'ahy', '#5B2EE0': 'ahv', '#D2691E': 'aho' };
  var K = F.K = {
    C: { ink: '#1E1442', dim: '#5E567E', v: '#5B2EE0', g: '#0F8A76', r: '#D8344F', b: '#2C6BD6', y: '#E0A100', o: '#D2691E', dg: '#1E6B42', lg: '#E6F5EF', ly: '#FFF6D6', lv: '#EFE9FF', lr: '#FFECEF', lb: '#E8F0FF', lo: '#FFF1E3' },
    svg: function(h, body){ return '<svg viewBox="0 0 940 ' + h + '" xmlns="http://www.w3.org/2000/svg" font-family="Poppins,sans-serif">' + DEFS + body + '</svg>'; },
    /* text: o = {fs, fw, c, a:'middle'|'end', r: rotate} ; s may contain <tspan> */
    t: function(x, y, s, o){ o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 22) + '" font-weight="' + (o.fw || 600) + '" fill="' + (o.c || '#1E1442') + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.r ? ' transform="rotate(' + o.r + ' ' + x + ' ' + y + ')"' : '') + (o.it ? ' font-style="italic"' : '') + '>' + s + '</text>'; },
    /* centred multi-line text; lines = 'a|b|c' */
    tm: function(x, y, s, o){ o = o || {}; var lh = o.lh || (o.fs || 22) * 1.22, L = String(s).split('|'), r = ''; L.forEach(function(l, i){ r += K.t(x, y + i * lh - (L.length - 1) * lh / 2, l, { fs: o.fs, fw: o.fw, c: o.c, a: o.a || 'middle', it: o.it }); }); return r; },
    box: function(x, y, w, h, fill, stroke, r, sw){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 16 : r) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; },
    /* labelled node: centre text in a box; title|sub lines; o = {fill, stroke, c, fs, sub} */
    node: function(x, y, w, h, title, o){ o = o || {}; var g = K.box(x, y, w, h, o.fill || '#fff', o.stroke || '#1E1442', o.r == null ? 14 : o.r, o.sw);
      var fs = o.fs || 21;
      if(o.sub){ var sfs = o.subfs || 16, sh = (String(o.sub).split('|').length - 1) * sfs * 0.61; g += K.tm(x + w / 2, y + h / 2 - sfs * 0.55 - sh, title, { fs: fs, fw: 800, c: o.c || '#1E1442' }) + K.tm(x + w / 2, y + h / 2 + fs * 0.75 + (String(title).split('|').length - 1) * fs * 0.6 + sh, o.sub, { fs: o.subfs || 16, fw: 600, c: o.subc || '#5E567E' }); }
      else g += K.tm(x + w / 2, y + h / 2 + fs * 0.36, title, { fs: fs, fw: 800, c: o.c || '#1E1442' });
      return g; },
    ln: function(x1, y1, x2, y2, c, w, arrow, dash){ c = c || '#1E1442'; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 3) + '"' + (arrow ? ' marker-end="url(#' + (MK[c] || 'ah') + ')"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; },
    /* arrow shortcut */
    ar: function(x1, y1, x2, y2, c, w){ return K.ln(x1, y1, x2, y2, c, w || 3.5, true); },
    p: function(d, c, w, fill, arrow, dash){ c = c || '#1E1442'; return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + c + '" stroke-width="' + (w == null ? 3 : w) + '"' + (arrow ? ' marker-end="url(#' + (MK[c] || 'ah') + ')"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linejoin="round" stroke-linecap="round"/>'; },
    c: function(x, y, r, fill, stroke, sw){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 3) + '"' : '') + '/>'; },
    e: function(x, y, rx, ry, fill, stroke, sw, rot){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 3) + '"' : '') + (rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : '') + '/>'; },
    poly: function(pts, fill, stroke, sw){ return '<polygon points="' + pts + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 3) + '"' : '') + ' stroke-linejoin="round"/>'; },
    /* leader label: dot at (px,py), line to the label at (lx,ly); a = 'end' puts the label left of lx */
    lab: function(px, py, lx, ly, s, o){ o = o || {}; var end = o.a === 'end';
      return K.c(px, py, 4, '#1E1442') + K.p('M' + px + ' ' + py + ' L' + (lx + (end ? 8 : -8)) + ' ' + ly, '#1E1442', 1.8) + K.t(lx, ly + 7, s, { fs: o.fs || 20, fw: o.fw || 700, c: o.c, a: end ? 'end' : null }); },
    /* straight leaders that never cross: hl = horizontal (label at lx on the same y; a:'end' puts it left of lx), vl = vertical (label centred at px, baseline ty above or below) */
    hl: function(px, y, lx, s, o){ o = o || {}; var end = o.a === 'end'; return K.c(px, y, 4, '#1E1442') + K.ln(px, y, lx + (end ? 8 : -8), y, '#1E1442', 1.8) + K.t(lx, y + 6, s, { fs: o.fs || 16, fw: o.fw || 700, c: o.c, a: end ? 'end' : null }); },
    vl: function(px, py, ty, s, o){ o = o || {}; var fs = o.fs || 16, y2 = ty > py ? ty - fs - 2 : ty + 8; return K.c(px, py, 4, '#1E1442') + K.ln(px, py, px, y2, '#1E1442', 1.8) + K.t(px, ty, s, { fs: fs, fw: o.fw || 700, c: o.c, a: 'middle' }); },
    /* graph axes from (x0,y0) bottom-left, width w, height h; xl/yl labels */
    axes: function(x0, y0, w, h, xl, yl){ return K.ar(x0, y0, x0 + w, y0) + K.ar(x0, y0, x0, y0 - h) + (xl ? K.t(x0 + w, y0 + 30, xl, { a: 'end', fs: 18, fw: 700 }) : '') + (yl ? K.t(x0 - 22, y0 - h / 2, yl, { a: 'middle', fs: 17, fw: 700, r: -90 }) : ''); },
    /* cycle of n labelled nodes round (cx,cy) radius r: items [title, sub, colour] */
    cycle: function(cx, cy, rx, ry, items, o){ o = o || {}; var n = items.length, g = K.e(cx, cy, rx, ry, 'none', '#CDE7DA', 14), w = o.w || 230, h = o.h || 70;
      items.forEach(function(it, i){ var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a), c = it[2] || K.C.v;
        g += K.node(x - w / 2, y - h / 2, w, h, it[0], { fill: '#fff', stroke: c, c: c, sub: it[1], fs: o.fs || 20, subfs: o.subfs || 15 });
        var a2 = a + 2 * Math.PI / n, mid = (a + a2) / 2, x1 = cx + rx * Math.cos(mid - 0.16), y1 = cy + ry * Math.sin(mid - 0.16), x2 = cx + rx * Math.cos(mid + 0.16), y2 = cy + ry * Math.sin(mid + 0.16);
        g += K.p('M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1), '#0F8A76', 5, null, true); });
      return g; },
    /* simple seeded random for scattered dots */
    rnd: (function(){ var s = 11; return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; })()
  };
})();
