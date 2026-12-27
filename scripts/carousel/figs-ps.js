/* Drawn diagrams for the two-part Photosynthesis carousels (pu1-ch11-p1, pu1-ch11-p2).
   Labels follow NCERT Class XI Ch 11 (2026-27 reprint). Each entry is an SVG string; a slide uses fig:'ps-...'. */
(function(){
  var F = window.FIGS = window.FIGS || {};
  var P = 'font-family="Poppins,sans-serif"';
  function svg(h, body){ return '<svg viewBox="0 0 940 ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + P + '>' + DEFS + body + '</svg>'; }
  var DEFS = '<defs>' +
    '<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1E1442"/></marker>' +
    '<marker id="ahg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#0F8A76"/></marker>' +
    '<marker id="ahr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#D8344F"/></marker>' +
    '<marker id="ahb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2C6BD6"/></marker>' +
    '<marker id="ahy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E0A100"/></marker>' +
    '<linearGradient id="vib" x1="0" x2="1"><stop offset="0" stop-color="#7B2FBE"/><stop offset=".17" stop-color="#3D4FE0"/><stop offset=".33" stop-color="#1FA2E0"/><stop offset=".5" stop-color="#3DBE4A"/><stop offset=".66" stop-color="#F2DD1C"/><stop offset=".83" stop-color="#F58A1F"/><stop offset="1" stop-color="#E02424"/></linearGradient>' +
    '</defs>';
  function t(x, y, s, o){ o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 22) + '" font-weight="' + (o.fw || 600) + '" fill="' + (o.c || '#1E1442') + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.r ? ' transform="rotate(' + o.r + ' ' + x + ' ' + y + ')"' : '') + '>' + s + '</text>'; }
  function box(x, y, w, h, fill, stroke, r){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 16 : r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  function ln(x1, y1, x2, y2, c, w, m, d){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || '#1E1442') + '" stroke-width="' + (w || 3) + '"' + (m ? ' marker-end="url(#' + m + ')"' : '') + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function pth(d, c, w, m, f, dash){ return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (c || '#1E1442') + '" stroke-width="' + (w || 3) + '"' + (m ? ' marker-end="url(#' + m + ')"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function dot(x, y, r, c){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'; }
  /* label with a horizontal leader line from (px,py) to the label column */
  function lab(px, py, lx, s, o){ o = o || {}; return dot(px, py, 4, '#1E1442') + ln(px, py, lx - 10, py, '#1E1442', 1.6) + t(lx, py + 7, s, { fs: o.fs || 21, fw: o.fw || 600 }); }
  /* light arrow (wavy) ending at x,y */
  function light(x, y, s, up){ var k = up ? -1 : 1, d = 'M' + (x - 70) + ' ' + (y - 50 * k); for(var i = 1; i <= 6; i++) d += ' q' + (i % 2 ? '6 -10 12 ' : '6 10 12 ') + (8 * k); return pth(d + ' L' + x + ' ' + y, '#E0A100', 3, 'ahy') + (s ? t(x - 78, up ? y + 72 : y - 60, s, { fs: 17, fw: 700, c: '#B07A00' }) : ''); }
  var R = (function(){ var s = 7; return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; })();

  /* ---------- Part 1 ---------- */
  function jar(x, alive){
    var g = pth('M' + (x - 150) + ' 270 L' + (x - 150) + ' 125 Q' + (x - 150) + ' 45 ' + x + ' 45 Q' + (x + 150) + ' 45 ' + (x + 150) + ' 125 L' + (x + 150) + ' 270', '#7FA9D6', 4, null, 'rgba(200,225,255,.35)') +
      dot(x, 37, 9, '#7FA9D6') + box(x - 175, 270, 350, 14, '#B98A5A', '#8A6238', 5);
    // candle
    g += box(x - 112, 205, 26, 65, '#FFF3D6', '#C9A15F', 4) + ln(x - 99, 205, x - 99, 194, '#333', 2);
    g += alive ? '<ellipse cx="' + (x - 99) + '" cy="182" rx="9" ry="15" fill="#FF9F1C"/><ellipse cx="' + (x - 99) + '" cy="186" rx="4" ry="8" fill="#FFE066"/>'
               : pth('M' + (x - 99) + ' 190 q-8 -12 0 -22 q8 -10 0 -22', '#9AA0A6', 2.5);
    // mouse
    var mx = x + 78, mc = alive ? '#9C7B5B' : '#A7A7A7';
    g += '<ellipse cx="' + mx + '" cy="252" rx="38" ry="18" fill="' + mc + '"/>' + dot(mx + 36, 244, 13, mc) + dot(mx + 34, 232, 7, '#E7B8B8') +
      pth('M' + (mx - 38) + ' 256 q-24 4 -30 -14', mc, 4) + (alive ? dot(mx + 42, 242, 2.5, '#111') : ln(mx + 38, 242, mx + 46, 242, '#111', 2));
    if(alive){ // mint plant
      g += box(x - 40, 238, 50, 32, '#C1704A', '#8C4A2E', 6) + ln(x - 15, 238, x - 15, 135, '#2E7D32', 5);
      [[150, -1], [168, 1], [188, -1], [208, 1]].forEach(function(l){ g += '<ellipse cx="' + (x - 15 + 22 * l[1]) + '" cy="' + l[0] + '" rx="24" ry="11" fill="#43A047" transform="rotate(' + (-25 * l[1]) + ' ' + (x - 15 + 22 * l[1]) + ' ' + l[0] + ')"/>'; });
    }
    return g;
  }
  F['ps-priestley'] = svg(350, jar(235, false) + jar(705, true) +
    t(235, 320, 'Candle or mouse alone:', { a: 'middle', fs: 21, fw: 700, c: '#D8344F' }) + t(235, 344, 'the air gets “damaged”', { a: 'middle', fs: 20, fw: 500, c: '#D8344F' }) +
    t(705, 320, 'With a mint plant:', { a: 'middle', fs: 21, fw: 700, c: '#0F8A76' }) + t(705, 344, 'candle burns, mouse lives', { a: 'middle', fs: 20, fw: 500, c: '#0F8A76' }));

  (function(){
    var x0 = 180, x1 = 780, g = '';
    g += '<polygon points="50,215 140,215 95,120" fill="#E3F0FF" stroke="#6A9BD8" stroke-width="3"/>';
    g += pth('M140 175 L' + x0 + ' 160', '#BBB', 2) + pth('M140 180 L' + x0 + ' 192', '#BBB', 2);
    g += box(x0, 160, x1 - x0, 32, 'url(#vib)', 'none', 6);
    g += box(x0, 118, x1 - x0, 16, '#2E8B57', '#1E6B42', 8);
    for(var cx = x0 + 40; cx < x1; cx += 40) g += ln(cx, 119, cx, 133, '#1E6B42', 1.5);
    for(var i = 0; i < 260; i++){ var u = R(), xx = x0 + 8 + u * (x1 - x0 - 16), lam = 400 + 300 * u;
      var dens = Math.exp(-Math.pow((lam - 440) / 38, 2)) + 0.9 * Math.exp(-Math.pow((lam - 670) / 30, 2)) + 0.06;
      if(R() < dens){ var up = R() < 0.5; g += dot(xx.toFixed(1), (up ? 108 - R() * 30 : 144 + R() * 10).toFixed(1), 3.2, '#333'); } }
    g += t(95, 240, 'Prism', { a: 'middle', fs: 19, fw: 700 });
    g += t(255, 225, 'Blue: many bacteria', { a: 'middle', fs: 19, fw: 700, c: '#3D4FE0' }) + t(480, 225, 'Green: very few', { a: 'middle', fs: 19, fw: 700, c: '#2E8B57' }) + t(705, 225, 'Red: many bacteria', { a: 'middle', fs: 19, fw: 700, c: '#E02424' });
    g += dot(200, 36, 5, '#333') + t(214, 43, '= aerobic bacteria (detect O₂)', { fs: 19, fw: 600 }) + box(560, 28, 46, 14, '#2E8B57', 'none', 7) + t(616, 43, '= Cladophora (alga)', { fs: 19, fw: 600 });
    F['ps-engel'] = svg(250, g);
  })();

  (function(){
    var g = '<ellipse cx="330" cy="215" rx="290" ry="165" fill="#CFE8B4" stroke="#3E8E41" stroke-width="7"/><ellipse cx="330" cy="215" rx="276" ry="151" fill="#E2F2CF" stroke="#5DAA5F" stroke-width="3"/>';
    [[180, 215, 300, 240], [275, 150, 360, 125], [370, 250, 455, 180], [275, 300, 300, 270], [180, 260, 205, 300]].forEach(function(l){ g += ln(l[0], l[1], l[2], l[3], '#8FCB86', 9); });
    g += ln(525, 195, 592, 205, '#8FCB86', 9);
    function gr(x, y, n){ var s = ''; for(var i = 0; i < n; i++) s += box(x, y + i * 16, 70, 13, '#2E8B57', '#1E6B42', 6); return s; }
    g += gr(110, 180, 5) + gr(205, 110, 5) + gr(300, 200, 6) + gr(205, 270, 4) + gr(360, 95, 4) + gr(455, 128, 5);
    g += '<ellipse cx="480" cy="295" rx="30" ry="16" fill="#fff" stroke="#999" stroke-width="2"/>' + dot(455, 335, 12, '#F2C230');
    [[150, 300], [400, 230], [260, 250], [430, 362], [180, 150], [520, 250], [330, 330], [390, 300], [120, 290], [560, 170]].forEach(function(p){ g += dot(p[0], p[1], 4, '#8C2D19'); });
    var L = 690;
    g += lab(468, 62, L, 'Outer membrane') + lab(485, 92, L, 'Inner membrane') + lab(525, 150, L, '<tspan font-weight="800">Granum</tspan> (thylakoids)') +
      lab(588, 205, L, 'Stromal lamella') + lab(585, 250, L, '<tspan font-weight="800">Stroma</tspan> (matrix)') + lab(510, 295, L, 'Starch granule') +
      lab(467, 335, L, 'Lipid droplet') + lab(430, 362, L, 'Ribosomes');
    F['ps-chloro'] = svg(395, g);
  })();

  (function(){
    var X = function(l){ return 70 + (l - 400) * 490 / 300; }, a = '', b = '';
    for(var l = 400; l <= 700; l += 4){
      var A = Math.exp(-Math.pow((l - 430) / 22, 2)) + 0.78 * Math.exp(-Math.pow((l - 662) / 15, 2)) + 0.04;
      var B = 0.2 + 0.72 * Math.exp(-Math.pow((l - 440) / 40, 2)) + 0.62 * Math.exp(-Math.pow((l - 668) / 26, 2));
      a += (l === 400 ? 'M' : 'L') + X(l).toFixed(1) + ' ' + (245 - A * 185).toFixed(1); b += (l === 400 ? 'M' : 'L') + X(l).toFixed(1) + ' ' + (245 - B * 185).toFixed(1); }
    var g = ln(70, 250, 575, 250, '#1E1442', 3, 'ah') + ln(70, 250, 70, 30, '#1E1442', 3, 'ah') + box(70, 256, 490, 16, 'url(#vib)', 'none', 4) +
      pth(a, '#0F8A76', 4) + pth(b, '#D2691E', 4, null, null, '9 7') +
      t(70, 296, '400', { a: 'middle', fs: 17 }) + t(233, 296, '500', { a: 'middle', fs: 17 }) + t(397, 296, '600', { a: 'middle', fs: 17 }) + t(560, 296, '700', { a: 'middle', fs: 17 }) +
      t(315, 322, 'Wavelength (nm)', { a: 'middle', fs: 19, fw: 700 }) +
      ln(330, 40, 370, 40, '#0F8A76', 4) + t(378, 47, 'Chlorophyll a absorbs', { fs: 17, fw: 700, c: '#0F8A76' }) +
      ln(330, 70, 370, 70, '#D2691E', 4, null, '9 7') + t(378, 77, 'Action spectrum', { fs: 17, fw: 700, c: '#D2691E' }) +
      t(138, 46, 'blue', { fs: 18, fw: 800, c: '#3D4FE0' }) + t(462, 125, 'red', { a: 'end', fs: 18, fw: 800, c: '#E02424' });
    g += t(770, 26, 'Paper chromatography', { a: 'middle', fs: 18, fw: 800 }) + box(640, 38, 100, 285, '#FBF6EC', '#D8CCB4', 8);
    [['Carotenoids', 'yellow to yellow-orange', '#F4A300', 78], ['Xanthophylls', 'yellow', '#F2D41F', 138], ['Chlorophyll a', 'bright / blue green', '#1F9E89', 205], ['Chlorophyll b', 'yellow green', '#9BBF30', 268]].forEach(function(p){
      g += box(652, p[3] - 12, 76, 22, p[2], 'none', 10) + t(752, p[3] + 1, p[0], { fs: 18, fw: 800 }) + t(752, p[3] + 23, p[1], { fs: 15, fw: 500, c: '#5E567E' }); });
    F['ps-spectra'] = svg(330, g);
  })();

  (function(){
    var g = '', cx = 400, cy = 205;
    for(var ring = 0; ring < 3; ring++){ var r = 70 + ring * 46, n = 9 + ring * 4;
      for(var i = 0; i < n; i++){ var an = Math.PI * (1.05 + 0.9 * i / (n - 1)), x = cx + r * Math.cos(an) * 1.5, y = cy + r * Math.sin(an);
        g += ln(x, y, cx + (x - cx) * 0.55, cy + (y - cy) * 0.55, '#B9A8F0', 1.5) + dot(x.toFixed(1), y.toFixed(1), 13, ['#2E8B57', '#9BBF30', '#F2D41F', '#F4A300'][(i + ring) % 4]); } }
    g += dot(cx, cy, 36, '#1E6B42') + t(cx, cy + 7, 'P', { a: 'middle', fs: 22, fw: 800, c: '#fff' });
    g += light(cx - 200, cy - 150, 'Photon');
    g += box(640, 40, 250, 64, '#EFE9FF', '#8E5CF7') + t(765, 80, 'Primary acceptor', { a: 'middle', fs: 21, fw: 800, c: '#3B1E8F' });
    g += pth('M' + (cx + 30) + ' ' + (cy - 22) + ' Q560 120 636 80', '#3B1E8F', 3, 'ah') + t(598, 62, 'e⁻', { fs: 22, fw: 800, c: '#3B1E8F' });
    g += t(cx, cy + 75, 'Reaction centre: one chlorophyll a', { a: 'middle', fs: 20, fw: 800, c: '#1E6B42' });
    g += t(640, 220, 'Antenna (LHC):', { fs: 20, fw: 800 }) + t(640, 248, 'hundreds of pigment', { fs: 19, fw: 500 }) + t(640, 272, 'molecules on proteins', { fs: 19, fw: 500 }) + t(640, 296, 'pass energy to the centre', { fs: 19, fw: 500 });
    F['ps-lhc'] = svg(312, g);
  })();

  (function(){
    var g = ln(30, 400, 30, 30, '#8E8AA8', 2.5, 'ah') + t(20, 215, 'Redox potential scale', { fs: 16, fw: 700, c: '#8E8AA8', a: 'middle', r: -90 });
    g += box(110, 300, 160, 70, '#2E8B57', '#1E6B42') + t(190, 330, 'PS II', { a: 'middle', fs: 24, fw: 800, c: '#fff' }) + t(190, 356, 'P680', { a: 'middle', fs: 18, fw: 700, c: '#DFF5E3' });
    g += box(525, 300, 160, 70, '#2E8B57', '#1E6B42') + t(605, 330, 'PS I', { a: 'middle', fs: 24, fw: 800, c: '#fff' }) + t(605, 356, 'P700', { a: 'middle', fs: 18, fw: 700, c: '#DFF5E3' });
    g += box(150, 40, 170, 52, '#EFE9FF', '#8E5CF7', 12) + t(235, 73, 'e⁻ acceptor', { a: 'middle', fs: 20, fw: 800, c: '#3B1E8F' });
    g += box(560, 28, 170, 52, '#EFE9FF', '#8E5CF7', 12) + t(645, 61, 'e⁻ acceptor', { a: 'middle', fs: 20, fw: 800, c: '#3B1E8F' });
    g += ln(205, 298, 225, 96, '#3B1E8F', 4, 'ah');
    g += pth('M300 94 L522 290', '#3B1E8F', 4, 'ah');
    g += box(305, 162, 214, 62, '#FFF6D6', '#E0A100', 12) + t(412, 188, 'Electron transport', { a: 'middle', fs: 18, fw: 800 }) + t(412, 212, 'system (cytochromes)', { a: 'middle', fs: 17, fw: 600 });
    g += t(345, 270, 'ADP + iP → ATP', { a: 'middle', fs: 20, fw: 800, c: '#D2691E' });
    g += ln(605, 298, 632, 84, '#3B1E8F', 4, 'ah');
    g += pth('M730 64 L820 140', '#3B1E8F', 4, 'ah') + box(740, 145, 185, 70, '#E6F5EF', '#0F8A76', 12) + t(832, 175, 'NADP⁺ →', { a: 'middle', fs: 20, fw: 800, c: '#0F8A76' }) + t(832, 202, 'NADPH + H⁺', { a: 'middle', fs: 20, fw: 800, c: '#0F8A76' });
    g += light(130, 300, '680 nm') + light(535, 372, '700 nm', 1);
    g += ln(190, 420, 190, 374, '#2C6BD6', 3, 'ahb') + t(190, 446, 'H₂O → 2e⁻ + 2H⁺ + [O]', { a: 'middle', fs: 20, fw: 800, c: '#2C6BD6' });
    F['ps-z'] = svg(460, g);
  })();

  (function(){
    var g = box(250, 140, 170, 70, '#2E8B57', '#1E6B42') + t(335, 172, 'PS I', { a: 'middle', fs: 24, fw: 800, c: '#fff' }) + t(335, 197, 'P700', { a: 'middle', fs: 18, fw: 700, c: '#DFF5E3' });
    g += box(360, 20, 180, 52, '#EFE9FF', '#8E5CF7', 12) + t(450, 53, 'e⁻ acceptor', { a: 'middle', fs: 20, fw: 800, c: '#3B1E8F' });
    g += ln(345, 138, 420, 76, '#3B1E8F', 4, 'ah');
    g += box(560, 110, 210, 62, '#FFF6D6', '#E0A100', 12) + t(665, 137, 'Electron transport', { a: 'middle', fs: 18, fw: 800 }) + t(665, 160, 'system', { a: 'middle', fs: 17, fw: 600 });
    g += pth('M540 50 Q640 50 660 106', '#3B1E8F', 4, 'ah') + pth('M630 174 Q560 245 424 192', '#3B1E8F', 4, 'ah');
    g += t(660, 222, 'ADP + iP → ATP', { a: 'middle', fs: 20, fw: 800, c: '#D2691E' }) + light(250, 150, 'light');
    g += t(800, 60, 'ATP only', { fs: 21, fw: 800, c: '#0F8A76' }) + t(800, 88, 'no NADPH', { fs: 19, fw: 600, c: '#D8344F' }) + t(800, 114, 'no O₂', { fs: 19, fw: 600, c: '#D8344F' });
    F['ps-cyclic'] = svg(250, g);
  })();

  (function(){
    var g = '<rect x="0" y="0" width="940" height="130" fill="#E6F5E0"/><rect x="0" y="130" width="940" height="80" fill="#FFF1C9"/><rect x="0" y="210" width="940" height="190" fill="#FFE6DA"/>' +
      ln(0, 130, 940, 130, '#D9B04A', 3) + ln(0, 210, 940, 210, '#D9B04A', 3);
    g += t(20, 32, 'STROMA (outside)', { fs: 19, fw: 800, c: '#1E6B42' }) + t(20, 385, 'LUMEN (inside the thylakoid)', { fs: 19, fw: 800, c: '#B3472B' });
    g += box(70, 105, 110, 130, '#2E8B57', '#1E6B42') + t(125, 177, 'PS II', { a: 'middle', fs: 22, fw: 800, c: '#fff' });
    g += box(265, 115, 90, 110, '#7A4B00', '#5A3700') + t(310, 165, 'Cyt', { a: 'middle', fs: 18, fw: 800, c: '#fff' }) + t(310, 189, 'b₆f', { a: 'middle', fs: 18, fw: 800, c: '#fff' });
    g += box(440, 105, 110, 130, '#2E8B57', '#1E6B42') + t(495, 177, 'PS I', { a: 'middle', fs: 22, fw: 800, c: '#fff' });
    g += box(590, 52, 130, 56, '#FFE27A', '#E0A100', 12) + t(655, 75, 'NADP', { a: 'middle', fs: 17, fw: 800 }) + t(655, 97, 'reductase', { a: 'middle', fs: 16, fw: 700 });
    g += t(655, 32, 'NADP⁺ + H⁺ → NADPH', { a: 'middle', fs: 17, fw: 800, c: '#1E6B42' });
    g += pth('M180 150 L262 158', '#2C6BD6', 3, 'ahb') + pth('M355 158 L437 150', '#2C6BD6', 3, 'ahb') + pth('M550 112 L588 92', '#2C6BD6', 3, 'ahb') + t(395, 120, 'e⁻', { fs: 20, fw: 800, c: '#2C6BD6' });
    g += ln(222, 60, 222, 250, '#D8344F', 3, 'ahr', '8 6') + t(222, 50, 'H⁺', { a: 'middle', fs: 20, fw: 800, c: '#D8344F' });
    g += box(790, 110, 64, 110, '#6B3FA0', '#4A2A75', 10) + t(782, 178, 'CF₀', { a: 'end', fs: 18, fw: 800, c: '#4A2A75' });
    g += '<circle cx="822" cy="65" r="48" fill="#A37BE0" stroke="#6B3FA0" stroke-width="3"/>' + t(822, 73, 'CF₁', { a: 'middle', fs: 22, fw: 800, c: '#fff' });
    g += ln(822, 330, 822, 122, '#D8344F', 4, 'ahr') + t(822, 352, 'H⁺ flow out', { a: 'middle', fs: 18, fw: 800, c: '#D8344F' });
    g += t(902, 26, 'ADP+Pi', { a: 'middle', fs: 15, fw: 700 }) + t(895, 122, 'ATP', { a: 'middle', fs: 21, fw: 900, c: '#D2691E' }) + ln(898, 34, 898, 96, '#D2691E', 2.5, 'ah');
    g += ln(125, 300, 125, 240, '#2C6BD6', 3, 'ahb') + t(125, 325, '2H₂O → 4H⁺ + O₂', { a: 'middle', fs: 19, fw: 800, c: '#2C6BD6' });
    [[260, 265], [300, 300], [350, 262], [400, 310], [450, 270], [500, 300], [560, 262], [610, 305], [660, 270], [700, 320], [380, 350], [540, 345], [740, 270], [470, 345], [600, 360]].forEach(function(p){ g += t(p[0], p[1], 'H⁺', { fs: 17, fw: 800, c: '#D8344F' }); });
    g += t(560, 385, 'high H⁺ = proton gradient, low pH', { fs: 18, fw: 800, c: '#B3472B' });
    F['ps-chemi'] = svg(400, g);
  })();

  /* ---------- Part 2 ---------- */
  F['ps-l2d'] = svg(250,
    box(20, 20, 380, 200, '#E6F5EF', '#1E6B42', 22) + t(210, 62, 'LIGHT REACTION', { a: 'middle', fs: 24, fw: 800, c: '#1E6B42' }) + t(210, 92, '(thylakoid membranes)', { a: 'middle', fs: 18, fw: 500, c: '#5E567E' }) +
    t(210, 140, 'Light + H₂O →', { a: 'middle', fs: 22, fw: 700 }) + t(210, 176, 'ATP + NADPH + O₂', { a: 'middle', fs: 23, fw: 800, c: '#D2691E' }) +
    box(540, 20, 380, 200, '#FFF6D6', '#C99A06', 22) + t(730, 62, 'BIOSYNTHETIC PHASE', { a: 'middle', fs: 24, fw: 800, c: '#8A6200' }) + t(730, 92, '(stroma) “dark reaction”', { a: 'middle', fs: 18, fw: 500, c: '#5E567E' }) +
    t(730, 140, 'CO₂ + ATP + NADPH →', { a: 'middle', fs: 22, fw: 700 }) + t(730, 176, 'Sugars', { a: 'middle', fs: 24, fw: 800, c: '#1E6B42' }) +
    ln(405, 100, 532, 100, '#1E1442', 5, 'ah') + t(468, 88, 'ATP', { a: 'middle', fs: 19, fw: 800, c: '#D8344F' }) + ln(405, 150, 532, 150, '#1E1442', 5, 'ah') + t(460, 138, 'NADPH', { a: 'middle', fs: 19, fw: 800, c: '#D8344F' }) +
    t(468, 200, 'O₂ diffuses out', { a: 'middle', fs: 16, fw: 600, c: '#5E567E' }));

  (function(){
    var g = '<circle cx="470" cy="275" r="165" fill="none" stroke="#CDE7DA" stroke-width="16"/>';
    g += pth('M405 123 A165 165 0 0 1 540 125', '#1E6B42', 5, 'ahg') + pth('M630 315 A165 165 0 0 1 575 400', '#1E6B42', 5, 'ahg') + pth('M362 400 A165 165 0 0 1 318 230', '#1E6B42', 5, 'ahg');
    g += dot(470, 275, 66, '#1E6B42') + t(470, 268, 'CALVIN', { a: 'middle', fs: 22, fw: 800, c: '#FFD23F' }) + t(470, 294, 'CYCLE', { a: 'middle', fs: 20, fw: 800, c: '#fff' }) + t(470, 318, '(stroma)', { a: 'middle', fs: 15, fw: 500, c: '#DFF5E3' });
    g += box(545, 140, 360, 116, '#fff', '#1E6B42', 18) + t(725, 175, '1. CARBOXYLATION', { a: 'middle', fs: 22, fw: 800, c: '#1E6B42' }) + t(725, 207, 'RuBP + CO₂ → 2 × 3-PGA', { a: 'middle', fs: 20, fw: 800 }) + t(725, 236, 'enzyme: RuBisCO', { a: 'middle', fs: 18, fw: 500, c: '#5E567E' });
    g += box(290, 405, 360, 116, '#fff', '#C99A06', 18) + t(470, 440, '2. REDUCTION', { a: 'middle', fs: 22, fw: 800, c: '#8A6200' }) + t(470, 472, '3-PGA → triose phosphate', { a: 'middle', fs: 20, fw: 800 }) + t(470, 501, '2 ATP + 2 NADPH per CO₂', { a: 'middle', fs: 18, fw: 600, c: '#5E567E' });
    g += box(35, 140, 360, 116, '#fff', '#6B3FA0', 18) + t(215, 175, '3. REGENERATION', { a: 'middle', fs: 22, fw: 800, c: '#6B3FA0' }) + t(215, 207, 'triose phosphate → RuBP', { a: 'middle', fs: 20, fw: 800 }) + t(215, 236, '1 ATP per CO₂', { a: 'middle', fs: 18, fw: 600, c: '#5E567E' });
    g += box(640, 30, 265, 56, '#E8F0FF', '#2C6BD6', 14) + t(772, 66, 'CO₂ + H₂O enter', { a: 'middle', fs: 21, fw: 800, c: '#2C6BD6' }) + ln(772, 88, 772, 136, '#2C6BD6', 3, 'ahb');
    g += box(690, 440, 225, 56, '#FFECEF', '#D8344F', 14) + t(802, 476, 'Sucrose, starch', { a: 'middle', fs: 21, fw: 800, c: '#D8344F' }) + ln(652, 468, 686, 468, '#D8344F', 3, 'ahr');
    g += box(25, 440, 225, 56, '#FFF6D6', '#C99A06', 14) + t(137, 476, 'ATP + NADPH in', { a: 'middle', fs: 21, fw: 800, c: '#8A6200' }) + ln(252, 468, 286, 468, '#C99A06', 3, 'ahy');
    F['ps-calvin'] = svg(530, g);
  })();

  (function(){
    var cx = 290, cy = 200, g = '';
    for(var i = 0; i < 16; i++){ var a = i * Math.PI / 8, x = cx + 162 * Math.cos(a), y = cy + 162 * Math.sin(a);
      g += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="44" ry="20" fill="#D7EFC4" stroke="#6BAF5F" stroke-width="2.5" transform="rotate(' + (i * 22.5) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
      g += dot((x + 10 * Math.cos(a + 1.2)).toFixed(1), (y + 10 * Math.sin(a + 1.2)).toFixed(1), 3.5, '#4C9A44') + dot((x - 12 * Math.cos(a + 0.4)).toFixed(1), (y - 12 * Math.sin(a + 0.4)).toFixed(1), 3.5, '#4C9A44'); }
    for(i = 0; i < 12; i++){ var b = i * Math.PI / 6, x2 = cx + 98 * Math.cos(b), y2 = cy + 98 * Math.sin(b);
      g += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="30" fill="#7FBF6A" stroke="#2E6B2A" stroke-width="5"/>';
      for(var k = 0; k < 6; k++) g += dot((x2 + 15 * Math.cos(k + i)).toFixed(1), (y2 + 15 * Math.sin(k + i)).toFixed(1), 4.5, '#1E5A1E'); }
    g += dot(cx, cy, 62, '#F3E7FF') + '<circle cx="' + cx + '" cy="' + cy + '" r="62" fill="none" stroke="#9D7BD8" stroke-width="2"/>';
    [[-22, -18, 14], [20, -20, 12], [0, 10, 16]].forEach(function(p){ g += '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="' + p[2] + '" fill="#fff" stroke="#6B3FA0" stroke-width="3"/>'; });
    g += t(cx, cy + 50, 'phloem', { a: 'middle', fs: 13, fw: 700, c: '#6B3FA0' });
    var L = 545;
    g += lab(410, 70, L, '<tspan font-weight="800">Mesophyll cells</tspan>') +
      lab(355, 126, L, '<tspan font-weight="800">Bundle sheath cells</tspan>') + lab(330, 180, L, '<tspan font-weight="800">Vascular bundle</tspan>');
    g += t(L, 230, '“Kranz” = wreath', { fs: 22, fw: 800, c: '#D2691E' });
    g += t(L, 262, 'Bundle sheath: large cells,', { fs: 18, fw: 600 }) + t(L, 286, 'many chloroplasts, thick walls', { fs: 18, fw: 600 }) + t(L, 310, 'impervious to gases, no', { fs: 18, fw: 600 }) + t(L, 334, 'intercellular spaces', { fs: 18, fw: 600 });
    F['ps-kranz'] = svg(380, g);
  })();

  (function(){
    var g = box(15, 15, 440, 455, '#EEF8E8', '#6BAF5F', 24) + box(485, 15, 440, 455, '#DCEFD0', '#1E6B42', 24);
    g += t(235, 52, 'MESOPHYLL CELL', { a: 'middle', fs: 22, fw: 800, c: '#1E6B42' }) + t(235, 78, 'has PEPcase, no RuBisCO', { a: 'middle', fs: 16, fw: 600, c: '#5E567E' });
    g += t(705, 52, 'BUNDLE SHEATH CELL', { a: 'middle', fs: 22, fw: 800, c: '#1E6B42' }) + t(705, 78, 'has RuBisCO, no PEPcase', { a: 'middle', fs: 16, fw: 600, c: '#5E567E' });
    g += box(40, 100, 170, 46, '#E8F0FF', '#2C6BD6', 12) + t(125, 131, 'CO₂ (air)', { a: 'middle', fs: 19, fw: 800, c: '#2C6BD6' });
    g += box(35, 185, 150, 66, '#fff', '#1E1442', 14) + t(110, 215, 'PEP', { a: 'middle', fs: 22, fw: 800 }) + t(110, 240, '3C', { a: 'middle', fs: 16, fw: 600, c: '#5E567E' });
    g += box(285, 185, 150, 66, '#fff', '#1E1442', 14) + t(360, 215, 'OAA', { a: 'middle', fs: 22, fw: 800 }) + t(360, 240, '4C', { a: 'middle', fs: 16, fw: 600, c: '#5E567E' });
    g += ln(187, 218, 281, 218, '#1E1442', 4, 'ah') + t(234, 278, 'PEPcase', { a: 'middle', fs: 18, fw: 800, c: '#D8344F' }) + pth('M160 148 Q215 165 232 210', '#2C6BD6', 2.5, 'ahb');
    g += ln(360, 253, 360, 302, '#1E1442', 4, 'ah') + box(240, 305, 200, 70, '#FFF6D6', '#C99A06', 14) + t(340, 335, 'Malic or aspartic', { a: 'middle', fs: 17, fw: 800 }) + t(340, 360, 'acid (4C)', { a: 'middle', fs: 17, fw: 800 });
    g += ln(442, 340, 514, 340, '#1E1442', 4, 'ah') + box(518, 305, 190, 70, '#FFF6D6', '#C99A06', 14) + t(613, 335, 'C4 acid', { a: 'middle', fs: 18, fw: 800 }) + t(613, 360, 'broken down', { a: 'middle', fs: 16, fw: 600 });
    g += ln(600, 303, 600, 215, '#1E1442', 4, 'ah') + box(545, 165, 120, 46, '#E8F0FF', '#2C6BD6', 12) + t(605, 196, 'CO₂', { a: 'middle', fs: 20, fw: 800, c: '#2C6BD6' });
    g += ln(667, 188, 734, 188, '#1E1442', 4, 'ah') + dot(810, 188, 72, '#1E6B42') + t(810, 182, 'Calvin', { a: 'middle', fs: 20, fw: 800, c: '#FFD23F' }) + t(810, 206, 'cycle', { a: 'middle', fs: 18, fw: 700, c: '#fff' });
    g += t(810, 290, 'RuBisCO here', { a: 'middle', fs: 17, fw: 800, c: '#D8344F' }) + ln(810, 300, 810, 340, '#1E1442', 4, 'ah') + box(735, 345, 150, 50, '#FFECEF', '#D8344F', 12) + t(810, 378, 'Sugars', { a: 'middle', fs: 20, fw: 800, c: '#D8344F' });
    g += ln(613, 377, 613, 405, '#1E1442', 3, 'ah') + box(530, 408, 170, 48, '#fff', '#1E1442', 12) + t(615, 438, '3C molecule', { a: 'middle', fs: 18, fw: 800 });
    g += pth('M528 432 L110 432 L110 256', '#1E1442', 3, 'ah') + t(300, 455, 'back to mesophyll: PEP made again', { a: 'middle', fs: 16, fw: 600, c: '#5E567E' });
    F['ps-c4'] = svg(480, g);
  })();

  F['ps-photoresp'] = svg(330,
    box(345, 15, 250, 64, '#fff', '#1E6B42', 16) + t(470, 56, 'RuBP + RuBisCO', { a: 'middle', fs: 23, fw: 800, c: '#1E6B42' }) +
    pth('M420 82 Q330 120 245 150', '#2C6BD6', 4, 'ahb') + t(300, 112, '+ CO₂', { a: 'middle', fs: 20, fw: 800, c: '#2C6BD6' }) +
    pth('M520 82 Q610 120 695 150', '#D8344F', 4, 'ahr') + t(640, 112, '+ O₂', { a: 'middle', fs: 20, fw: 800, c: '#D8344F' }) +
    box(25, 155, 420, 120, '#E8F0FF', '#2C6BD6', 18) + t(235, 190, 'CARBOXYLASE', { a: 'middle', fs: 21, fw: 800, c: '#2C6BD6' }) + t(235, 222, '2 × 3-PGA', { a: 'middle', fs: 21, fw: 800 }) + t(235, 254, '→ Calvin cycle → sugars ✓', { a: 'middle', fs: 18, fw: 700, c: '#0F8A76' }) +
    box(495, 155, 420, 120, '#FFECEF', '#D8344F', 18) + t(705, 190, 'OXYGENASE: photorespiration', { a: 'middle', fs: 20, fw: 800, c: '#D8344F' }) + t(705, 222, 'phosphoglycerate + phosphoglycolate (2C)', { a: 'middle', fs: 16, fw: 800 }) + t(705, 254, 'no sugar, no ATP, no NADPH ✗', { a: 'middle', fs: 18, fw: 700, c: '#D8344F' }) +
    t(470, 312, 'Binding is competitive: the relative amounts of O₂ and CO₂ decide', { a: 'middle', fs: 19, fw: 700, c: '#5E567E' }));

  F['ps-light'] = svg(300,
    ln(90, 250, 900, 250, '#1E1442', 3, 'ah') + ln(90, 250, 90, 25, '#1E1442', 3, 'ah') + t(55, 140, 'Rate of photosynthesis', { a: 'middle', fs: 17, fw: 700, r: -90 }) +
    pth('M90 250 L300 105 Q360 66 480 62 L760 60', '#0F8A76', 5) + pth('M760 60 Q820 62 870 120', '#D8344F', 5, null, null, '10 7') +
    ln(320, 250, 320, 92, '#8E8AA8', 2, null, '7 6') + t(320, 280, 'saturation at ≈10% of full sunlight', { a: 'middle', fs: 17, fw: 700, c: '#5E567E' }) +
    t(104, 112, 'light is', { fs: 18, fw: 800, c: '#D2691E' }) + t(104, 135, 'limiting', { fs: 18, fw: 800, c: '#D2691E' }) +
    t(560, 40, 'other factors limit the rate', { a: 'middle', fs: 18, fw: 800, c: '#0F8A76' }) +
    t(905, 160, 'very high light:', { a: 'end', fs: 16, fw: 800, c: '#D8344F' }) + t(905, 182, 'chlorophyll breaks down', { a: 'end', fs: 16, fw: 600, c: '#D8344F' }) +
    t(870, 280, 'Light intensity', { a: 'end', fs: 18, fw: 700 }));

  F['ps-co2'] = svg(300,
    ln(90, 250, 900, 250, '#1E1442', 3, 'ah') + ln(90, 250, 90, 25, '#1E1442', 3, 'ah') + t(55, 140, 'Rate of photosynthesis', { a: 'middle', fs: 17, fw: 700, r: -90 }) +
    pth('M90 250 Q260 110 420 104 L880 102', '#D2691E', 5) + pth('M90 250 Q420 220 560 120 Q640 60 880 40', '#2C6BD6', 5) +
    ln(420, 250, 420, 104, '#D2691E', 2, null, '7 6') + t(420, 278, '360 µL L⁻¹', { a: 'middle', fs: 17, fw: 800, c: '#D2691E' }) +
    ln(540, 250, 540, 132, '#2C6BD6', 2, null, '7 6') + t(560, 278, '450 µL L⁻¹', { a: 'middle', fs: 17, fw: 800, c: '#2C6BD6' }) +
    t(230, 98, 'C4: saturates ≈360', { fs: 18, fw: 800, c: '#D2691E' }) + t(650, 160, 'C3: still rising', { fs: 18, fw: 800, c: '#2C6BD6' }) + t(650, 184, 'beyond 450', { fs: 18, fw: 800, c: '#2C6BD6' }) +
    t(880, 228, 'CO₂ concentration', { a: 'end', fs: 18, fw: 700 }));
})();
