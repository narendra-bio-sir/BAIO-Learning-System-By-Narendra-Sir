/* Drawn diagrams for II PUC chapters 2-13 (card inner width 944px). */
(function(){
  var F = window.FIGS, V = '#5B2EE0', VD = '#3B1E8F', T = '#0F8A76', P = '#C2185B', O = '#D2691E', M = '#5E567E', B = '#2C6BD6';
  function svg(h, body){ return '<svg viewBox="0 0 944 ' + h + '" font-family="Poppins,sans-serif">' + body + '</svg>'; }
  function tx(x, y, t, o){ o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 22) + '" font-weight="' + (o.w || 700) + '" fill="' + (o.c || '#1E1442') + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + '>' + t + '</text>'; }
  function lab(px, py, lx, ly, t, sub){ return '<line x1="' + px + '" y1="' + py + '" x2="' + lx + '" y2="' + (ly - 7) + '" stroke="#2A2150" stroke-width="2"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2A2150"/>' + tx(lx + (lx > px ? 8 : -8), ly, t, { a: lx > px ? 'start' : 'end' }) + (sub ? tx(lx + (lx > px ? 8 : -8), ly + 23, sub, { s: 17, w: 500, c: M, a: lx > px ? 'start' : 'end' }) : ''); }

  /* Human sperm */
  (function(){
    var s = '<ellipse cx="150" cy="180" rx="92" ry="62" fill="#E7DEFC" stroke="' + VD + '" stroke-width="4"/>';
    s += '<path d="M70,150 C70,105 140,104 160,118 C120,124 92,140 82,190 Z" fill="#FFC861" stroke="#D99A00" stroke-width="3"/>';
    s += '<ellipse cx="160" cy="180" rx="64" ry="42" fill="#9C7BEA"/>';
    s += '<rect x="240" y="166" width="34" height="28" rx="8" fill="#CFE9DF" stroke="' + T + '" stroke-width="3"/>';
    s += '<rect x="274" y="160" width="210" height="40" rx="18" fill="#FFD6E3" stroke="' + P + '" stroke-width="3"/>';
    for(var x = 284; x < 476; x += 22) s += '<ellipse cx="' + x + '" cy="180" rx="10" ry="12" fill="#F28AAE" stroke="' + P + '" stroke-width="1.5"/>';
    s += '<path d="M484,180 C540,130 580,230 636,180 S732,130 788,180 S880,230 936,176" stroke="' + V + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    s += lab(96, 130, 150, 40, 'Acrosome', 'enzymes to enter the ovum');
    s += lab(178, 196, 200, 300, 'Nucleus (n)', 'haploid · 23 chromosomes');
    s += lab(257, 166, 430, 60, 'Neck');
    s += lab(400, 200, 520, 300, 'Middle piece', 'mitochondria = energy');
    s += lab(760, 160, 640, 60, 'Tail', 'for swimming');
    s += tx(150, 270, 'HEAD', { s: 18, w: 800, c: M, a: 'middle' });
    F.sperm = svg(340, s);
  })();

  /* Antibody (Y shape: 2 heavy + 2 light chains) */
  (function(){
    var s = '';
    function arm(x1, y1, x2, y2, c, w){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    s += arm(300, 360, 300, 210, VD, 24) + arm(330, 360, 330, 210, VD, 24);
    s += arm(300, 210, 190, 60, VD, 24) + arm(330, 210, 440, 60, VD, 24);
    s += arm(258, 215, 160, 82, O, 22) + arm(372, 215, 470, 82, O, 22);
    s += '<circle cx="168" cy="54" r="28" fill="#FFE07A" stroke="#D99A00" stroke-width="3"/><circle cx="462" cy="54" r="28" fill="#FFE07A" stroke="#D99A00" stroke-width="3"/>';
    for(var k = 0; k < 2; k++) s += arm(306 + k * 18, 260 + k * 0, 324 - k * 18, 260, '#2A2150', 3);
    s += arm(262, 190, 290, 200, '#2A2150', 3) + arm(368, 190, 340, 200, '#2A2150', 3);
    s += lab(462, 54, 600, 46, 'Antigen-binding site', 'tip of each arm');
    s += lab(445, 160, 600, 126, 'Light chain (L)', '2 per antibody');
    s += lab(330, 300, 600, 206, 'Heavy chain (H)', '2 per antibody');
    s += lab(315, 260, 600, 286, 'Disulphide bonds', 'hold the chains together');
    s += tx(110, 380, 'H₂L₂', { s: 40, w: 900, c: VD });
    F.antibody = svg(400, s);
  })();

  /* lac operon */
  (function(){
    var s = '<line x1="10" y1="120" x2="934" y2="120" stroke="#2A2150" stroke-width="5"/>';
    var G = [['i', 10, 110, '#9C7BEA', 'regulator'], ['p', 150, 70, '#CFE9DF', 'promoter'], ['o', 226, 70, '#FFD6E3', 'operator'], ['z', 310, 200, '#FFE07A', 'β-galactosidase'], ['y', 518, 200, '#FFC861', 'permease'], ['a', 726, 200, '#F7A9C4', 'transacetylase']];
    G.forEach(function(g){ s += '<rect x="' + g[1] + '" y="92" width="' + g[2] + '" height="56" rx="10" fill="' + g[3] + '" stroke="#2A2150" stroke-width="2"/>' + tx(g[1] + g[2] / 2, 130, g[0], { s: 30, w: 900, a: 'middle' }) + tx(g[1] + g[2] / 2, 176, g[4], { s: 17, w: 600, c: M, a: 'middle' }); });
    s += '<path d="M310,60 L926,60" stroke="' + O + '" stroke-width="3" stroke-dasharray="8 6"/>' + tx(618, 48, 'structural genes · one mRNA (polycistronic)', { s: 19, c: O, a: 'middle' });
    s += '<rect x="20" y="215" width="430" height="150" rx="18" fill="#FFECEF"/>' + tx(40, 252, 'No lactose → OFF', { s: 25, w: 800, c: '#D8344F' }) +
      tx(40, 290, 'Repressor (from i) sits on', { s: 20, w: 500 }) + tx(40, 318, 'the operator → RNA polymerase', { s: 20, w: 500 }) + tx(40, 346, 'is blocked', { s: 20, w: 500 });
    s += '<rect x="494" y="215" width="440" height="150" rx="18" fill="#E6F5EF"/>' + tx(514, 252, 'Lactose present → ON', { s: 25, w: 800, c: T }) +
      tx(514, 290, 'Inducer binds the repressor; it', { s: 20, w: 500 }) + tx(514, 318, 'leaves the operator → z, y, a are', { s: 20, w: 500 }) + tx(514, 346, 'transcribed', { s: 20, w: 500 });
    F.lac = svg(380, s);
  })();

  /* pBR322 */
  (function(){
    var cx = 230, cy = 200, r = 150, s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2A2150" stroke-width="6"/>';
    function arc(a1, a2, c){ var p = function(a){ a = (a - 90) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }; return '<path d="M' + p(a1) + ' A' + r + ',' + r + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ',1 ' + p(a2) + '" stroke="' + c + '" stroke-width="22" fill="none"/>'; }
    s += arc(20, 120, '#FFC861') + arc(170, 250, '#F7A9C4') + arc(290, 330, '#9C7BEA');
    s += tx(cx, cy - 6, 'pBR322', { s: 34, w: 900, c: VD, a: 'middle' }) + tx(cx, cy + 26, '4.36 kb', { s: 20, w: 600, c: M, a: 'middle' });
    function pin(a, t, side){ var q = (a - 90) * Math.PI / 180, x = cx + (r + 14) * Math.cos(q), y = cy + (r + 14) * Math.sin(q), lx = side ? 420 : 40; return ''; }
    s += lab(357, 120, 440, 64, 'tetR', 'tetracycline resistance · BamH I, Sal I sites');
    s += lab(330, 330, 440, 200, 'ampR', 'ampicillin resistance · Pst I, Pvu I sites');
    s += lab(118, 102, 440, 286, 'ori', 'origin of replication · controls copy number');
    s += lab(230, 50, 440, 372, 'rop', 'codes proteins for replication');
    F.pbr = svg(400, s);
  })();

  /* EcoRI sticky ends (HTML) */
  F.ecori = '<div style="font:800 40px/1.5 Poppins;letter-spacing:.16em;text-align:center;padding:6px 0">' +
    '<div><span style="color:#5E567E">5′–</span>G<span style="color:#D8344F">▾</span>AATTC<span style="color:#5E567E">–3′</span></div>' +
    '<div><span style="color:#5E567E">3′–</span>CTTAA<span style="color:#D8344F">▴</span>G<span style="color:#5E567E">–5′</span></div>' +
    '<div style="font:900 30px Poppins;color:#8E5CF7;letter-spacing:0">↓ EcoRI cuts between G and A on both strands</div>' +
    '<div style="display:flex;justify-content:center;gap:60px;margin-top:4px"><div>G<br>CTTAA<span style="font-size:0">.</span></div><div>AATTC<br><span style="visibility:hidden">AAAA</span>G</div></div>' +
    '<div style="font:700 22px/1.4 Poppins;letter-spacing:0;color:#0F8A76;margin-top:4px">Single-stranded overhangs = <b>sticky ends</b> · joined by DNA ligase</div></div>';

  /* Population growth curves */
  (function(){
    var s = '<line x1="70" y1="350" x2="900" y2="350" stroke="#2A2150" stroke-width="3"/><line x1="70" y1="350" x2="70" y2="30" stroke="#2A2150" stroke-width="3"/>';
    s += tx(485, 390, 'Time →', { s: 22, a: 'middle' }) + '<text x="34" y="190" font-size="22" font-weight="700" fill="#1E1442" text-anchor="middle" transform="rotate(-90 34 190)">Population size (N)</text>';
    s += '<line x1="70" y1="110" x2="900" y2="110" stroke="' + T + '" stroke-width="2" stroke-dasharray="10 7"/>' + tx(895, 100, 'K = carrying capacity', { s: 19, c: T, a: 'end' });
    var j = 'M80,345', lg = 'M80,345';
    for(var x = 0; x <= 1; x += 0.02){ var X = 80 + x * 520, Y = 345 - 300 * (Math.exp(4 * x) - 1) / (Math.exp(4) - 1); if(Y > 30) j += ' L' + X.toFixed(1) + ',' + Y.toFixed(1); }
    for(var t = 0; t <= 1; t += 0.02){ var X2 = 80 + t * 810, Y2 = 345 - 235 / (1 + Math.exp(-10 * (t - 0.42))); lg += ' L' + X2.toFixed(1) + ',' + Y2.toFixed(1); }
    s += '<path d="' + j + '" stroke="#D8344F" stroke-width="6" fill="none"/><path d="' + lg + '" stroke="' + V + '" stroke-width="6" fill="none"/>';
    s += tx(450, 70, 'J: exponential  dN/dt = rN', { s: 21, c: '#D8344F' }) + tx(560, 220, 'S: logistic  dN/dt = rN(K−N)/K', { s: 21, c: V });
    F.growth = svg(400, s);
  })();

  /* Age pyramids */
  (function(){
    var s = '', P3 = [['Expanding', '#0F8A76', [150, 120, 92, 66, 40]], ['Stable', '#5B2EE0', [110, 106, 100, 88, 60]], ['Declining', '#D8344F', [70, 96, 110, 104, 80]]];
    P3.forEach(function(p, i){ var cx = 160 + i * 312; p[2].forEach(function(w, k){ var y = 260 - k * 46; s += '<rect x="' + (cx - w) + '" y="' + y + '" width="' + (2 * w) + '" height="40" rx="6" fill="' + p[1] + '" opacity="' + (0.55 + k * 0.1) + '"/>'; });
      s += tx(cx, 340, p[0], { s: 26, w: 800, c: p[1], a: 'middle' }); });
    s += tx(20, 290, 'pre-reproductive', { s: 15, w: 600, c: M }) + tx(20, 104, 'post-reproductive', { s: 15, w: 600, c: M });
    F.agepyr = svg(360, s);
  })();

  /* Three kinds of natural selection */
  (function(){
    var s = '';
    function bell(ox, mu, sd, h, c, dash){ var d = ''; for(var x = 0; x <= 260; x += 4){ var y = 250 - h * Math.exp(-Math.pow((x - mu) / sd, 2) / 2); d += (x ? ' L' : 'M') + (ox + x) + ',' + y.toFixed(1); } return '<path d="' + d + '" stroke="' + c + '" stroke-width="' + (dash ? 3 : 5) + '" fill="none"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
    var K = [['Stabilising', 'average favoured', [[130, 46, 150], [130, 24, 210]]], ['Directional', 'one extreme favoured', [[130, 46, 150], [190, 44, 160]]], ['Disruptive', 'both extremes favoured', [[130, 46, 150], [60, 22, 130], [200, 22, 130]]]];
    K.forEach(function(k, i){ var ox = 20 + i * 312; s += '<rect x="' + (ox - 10) + '" y="0" width="290" height="340" rx="20" fill="' + ['#F3EEFF', '#E6F5EF', '#FFF1E3'][i] + '"/><line x1="' + ox + '" y1="250" x2="' + (ox + 264) + '" y2="250" stroke="#2A2150" stroke-width="2"/>';
      s += bell(ox, k[2][0][0], k[2][0][1], k[2][0][2], '#9C93BF', 1); k[2].slice(1).forEach(function(b){ s += bell(ox, b[0], b[1], b[2], [V, T, O][i]); });
      s += tx(ox + 135, 290, k[0], { s: 25, w: 800, c: [V, T, O][i], a: 'middle' }) + tx(ox + 135, 318, k[1], { s: 17, w: 600, c: M, a: 'middle' }); });
    F.selection = svg(340, s);
  })();

  /* Species-area relationship */
  (function(){
    var s = '<line x1="80" y1="340" x2="900" y2="340" stroke="#2A2150" stroke-width="3"/><line x1="80" y1="340" x2="80" y2="30" stroke="#2A2150" stroke-width="3"/>';
    var d = 'M84,336'; for(var x = 0; x <= 1; x += 0.02){ d += ' L' + (84 + x * 800).toFixed(1) + ',' + (336 - 290 * Math.pow(x, 0.32)).toFixed(1); }
    s += '<path d="' + d + '" stroke="' + V + '" stroke-width="6" fill="none"/>';
    s += tx(490, 382, 'Area →', { s: 22, a: 'middle' }) + '<text x="40" y="190" font-size="22" font-weight="700" fill="#1E1442" text-anchor="middle" transform="rotate(-90 40 190)">Species richness</text>';
    s += '<rect x="430" y="170" width="450" height="120" rx="18" fill="#FFF6D6" stroke="#FFD966" stroke-width="2"/>' + tx(655, 216, 'log S = log C + Z log A', { s: 30, w: 900, c: VD, a: 'middle' }) + tx(655, 256, 'Z = 0.1–0.2 (any region) · 0.6–1.2 (continents)', { s: 18, w: 600, c: M, a: 'middle' });
    s += tx(100, 60, 'Alexander von Humboldt', { s: 20, c: O });
    F.specarea = svg(400, s);
  })();

  /* DNA double helix as a ladder (antiparallel strands) */
  (function(){
    var s = '', pairs = [['A','T'],['G','C'],['T','A'],['C','G'],['A','T'],['G','C'],['C','G']], col = { A: '#D8344F', T: '#2C6BD6', G: '#0F8A76', C: '#D2691E' };
    s += '<rect x="40" y="40" width="40" height="320" rx="16" fill="#9C7BEA"/><rect x="420" y="40" width="40" height="320" rx="16" fill="#9C7BEA"/>';
    s += tx(60, 28, "5′", { s: 22, a: 'middle', c: VD }) + tx(60, 390, "3′", { s: 22, a: 'middle', c: VD }) + tx(440, 28, "3′", { s: 22, a: 'middle', c: VD }) + tx(440, 390, "5′", { s: 22, a: 'middle', c: VD });
    pairs.forEach(function(p, i){ var y = 62 + i * 44; s += '<rect x="80" y="' + (y - 14) + '" width="160" height="28" rx="8" fill="' + col[p[0]] + '"/><rect x="260" y="' + (y - 14) + '" width="160" height="28" rx="8" fill="' + col[p[1]] + '"/>' +
      tx(160, y + 8, p[0], { s: 22, w: 900, c: '#fff', a: 'middle' }) + tx(340, y + 8, p[1], { s: 22, w: 900, c: '#fff', a: 'middle' }) +
      '<line x1="240" y1="' + (y - 6) + '" x2="260" y2="' + (y - 6) + '" stroke="#2A2150" stroke-width="2" stroke-dasharray="3 3"/><line x1="240" y1="' + (y + 6) + '" x2="260" y2="' + (y + 6) + '" stroke="#2A2150" stroke-width="2" stroke-dasharray="3 3"/>' + (p[0] === 'G' || p[0] === 'C' ? '<line x1="240" y1="' + y + '" x2="260" y2="' + y + '" stroke="#2A2150" stroke-width="2" stroke-dasharray="3 3"/>' : ''); });
    var R = [['Sugar–phosphate backbone', 'outside, antiparallel'], ['A = T', '2 hydrogen bonds'], ['G ≡ C', '3 hydrogen bonds'], ['One turn = 3.4 nm', '10 bp · 0.34 nm apart'], ['Watson & Crick, 1953', 'X-ray data of Wilkins & Franklin']];
    R.forEach(function(r, i){ var y = 52 + i * 70; s += '<rect x="510" y="' + (y - 30) + '" width="434" height="62" rx="14" fill="' + ['#F3EEFF', '#FFEAF1', '#E6F5EF', '#FFF6D6', '#E8F0FF'][i] + '"/>' + tx(528, y - 2, r[0], { s: 22, w: 800 }) + tx(528, y + 22, r[1], { s: 17, w: 500, c: M }); });
    F.dna = svg(400, s);
  })();
})();
