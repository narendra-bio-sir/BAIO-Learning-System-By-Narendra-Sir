/* Drawn diagrams for II PUC chapters 2-13 (card inner width 944px). */
(function(){
  var P_ = '#C2185B', F = window.FIGS, V = '#5B2EE0', VD = '#3B1E8F', T = '#0F8A76', P = '#C2185B', O = '#D2691E', M = '#5E567E', B = '#2C6BD6';
  function svg(h, body){ return '<svg viewBox="0 0 944 ' + h + '" font-family="Poppins,sans-serif">' + body + '</svg>'; }
  function tx(x, y, t, o){ o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 22) + '" font-weight="' + (o.w || 700) + '" fill="' + (o.c || '#1E1442') + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + '>' + t + '</text>'; }
  /* horizontal label: the leader line runs straight across from (px,py) to the text at x = lx */
  function hl(px, py, lx, t, sub){ return '<line x1="' + px + '" y1="' + py + '" x2="' + (lx - 10) + '" y2="' + py + '" stroke="#2A2150" stroke-width="2"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2A2150"/>' + tx(lx, py + 8, t) + (sub ? tx(lx, py + 31, sub, { s: 17, w: 500, c: M }) : ''); }
  /* vertical label for long horizontal figures: straight line up or down from (px,py) to text starting at x = px - 14 */
  function vl(px, py, ty, t, sub, a){ var up = ty < py, x = a === 'end' ? px + 14 : px - 14; return '<line x1="' + px + '" y1="' + py + '" x2="' + px + '" y2="' + (up ? ty + (sub ? 30 : 10) : ty - 24) + '" stroke="#2A2150" stroke-width="2"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2A2150"/>' + tx(x, ty, t, { a: a }) + (sub ? tx(x, ty + 23, sub, { s: 17, w: 500, c: M, a: a }) : ''); }
  function lab(px, py, lx, ly, t, sub){ return '<line x1="' + px + '" y1="' + py + '" x2="' + lx + '" y2="' + (ly - 7) + '" stroke="#2A2150" stroke-width="2"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2A2150"/>' + tx(lx + (lx > px ? 8 : -8), ly, t, { a: lx > px ? 'start' : 'end' }) + (sub ? tx(lx + (lx > px ? 8 : -8), ly + 23, sub, { s: 17, w: 500, c: M, a: lx > px ? 'start' : 'end' }) : ''); }

  /* Human sperm */
  (function(){
    var s = '<ellipse cx="200" cy="170" rx="120" ry="70" fill="#E7DEFC" stroke="' + VD + '" stroke-width="4"/>';
    s += '<ellipse cx="218" cy="170" rx="86" ry="50" fill="#9C7BEA"/>';
    s += '<path d="M196,100 A120,70 0 0,0 196,240 A96,70 0 0,1 196,100 Z" fill="#FFC861" stroke="#D99A00" stroke-width="3"/>';
    s += '<rect x="318" y="156" width="32" height="28" rx="6" fill="#CFE9DF" stroke="' + T + '" stroke-width="3"/>';
    s += '<rect x="350" y="150" width="220" height="40" rx="16" fill="#FFD6E3" stroke="' + P + '" stroke-width="3"/>';
    var z = 'M360,156'; for(var x = 360, k = 0; x < 560; x += 16, k++) z += ' L' + (x + 16) + ',' + (k % 2 ? 156 : 184);
    s += '<path d="' + z + '" stroke="#E0457B" stroke-width="5" fill="none" stroke-linejoin="round"/>';
    var t = 'M570,170', ty = function(x){ return 170 + 34 * Math.sin((x - 570) / 360 * 5 * Math.PI) * (1 - (x - 570) / 900); };
    for(var x2 = 570; x2 <= 930; x2 += 6) t += ' L' + x2 + ',' + ty(x2).toFixed(1);
    s += '<path d="' + t + '" stroke="' + V + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    s += vl(112, 128, 36, 'Acrosome', 'enzyme cap to enter the ovum');
    s += vl(334, 156, 104, 'Neck');
    s += vl(846, Math.round(ty(846)), 44, 'Tail', 'beats to swim', 'end');
    s += vl(238, 186, 284, 'Nucleus (n)', 'haploid · 23 chromosomes');
    s += vl(506, 190, 284, 'Middle piece', 'spiral of mitochondria = energy');
    [['Head', 80, 318, VD], ['Neck', 318, 350, T], ['Middle piece', 350, 570, P], ['Tail', 570, 930, V]].forEach(function(r){
      s += '<rect x="' + (r[1] + 3) + '" y="336" width="' + (r[2] - r[1] - 6) + '" height="10" rx="5" fill="' + r[3] + '"/>' + tx((r[1] + r[2]) / 2, 376, r[0], { s: 20, w: 800, c: r[3], a: 'middle' });
    });
    F.sperm = svg(390, s);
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
    s += hl(490, 54, 600, 'Antigen-binding site', 'tip of each arm');
    s += hl(438, 126, 600, 'Light chain (L)', '2 per antibody');
    s += hl(315, 260, 600, 'Disulphide bonds', 'hold the chains together');
    s += hl(338, 326, 600, 'Heavy chain (H)', '2 per antibody');
    s += tx(110, 380, 'H₂L₂', { s: 40, w: 900, c: VD });
    F.antibody = svg(400, s);
  })();

  /* lac operon */
  (function(){
    var s = '<line x1="10" y1="120" x2="934" y2="120" stroke="#2A2150" stroke-width="5"/>';
    var G = [['i', 10, 110, '#9C7BEA', 'regulator'], ['p', 150, 70, '#CFE9DF', 'promoter'], ['o', 226, 70, '#FFD6E3', 'operator'], ['z', 310, 200, '#FFE07A', 'β-galactosidase'], ['y', 518, 200, '#FFC861', 'permease'], ['a', 726, 200, '#F7A9C4', 'transacetylase']];
    G.forEach(function(g){ s += '<rect x="' + g[1] + '" y="92" width="' + g[2] + '" height="56" rx="10" fill="' + g[3] + '" stroke="#2A2150" stroke-width="2"/>' + tx(g[1] + g[2] / 2, 130, g[0], { s: 30, w: 900, a: 'middle' }) + tx(g[1] + g[2] / 2, g[0] === 'o' ? 198 : 176, g[4], { s: 17, w: 600, c: M, a: 'middle' }) + (g[0] === 'o' ? '<line x1="261" y1="150" x2="261" y2="182" stroke="#2A2150" stroke-width="1.5"/>' : ''); });
    s += '<path d="M310,60 L926,60" stroke="' + O + '" stroke-width="3" stroke-dasharray="8 6"/>' + tx(618, 48, 'structural genes · one mRNA (polycistronic)', { s: 19, c: O, a: 'middle' });
    s += '<rect x="20" y="215" width="430" height="150" rx="18" fill="#FFECEF"/>' + tx(40, 252, 'No lactose → OFF', { s: 25, w: 800, c: '#D8344F' }) +
      tx(40, 290, 'Repressor (from i) sits on', { s: 20, w: 500 }) + tx(40, 318, 'the operator → RNA polymerase', { s: 20, w: 500 }) + tx(40, 346, 'is blocked', { s: 20, w: 500 });
    s += '<rect x="494" y="215" width="440" height="150" rx="18" fill="#E6F5EF"/>' + tx(514, 252, 'Lactose present → ON', { s: 25, w: 800, c: T }) +
      tx(514, 290, 'Inducer binds the repressor; it', { s: 20, w: 500 }) + tx(514, 318, 'leaves the operator → z, y, a are', { s: 20, w: 500 }) + tx(514, 346, 'transcribed', { s: 20, w: 500 });
    F.lac = svg(380, s);
  })();

  /* pBR322 (NCERT Fig 9.4): genes inside the ring, restriction sites just outside it, a colour key on the right.
     Angles are clockwise from the top, from the bp positions on the 4361 bp map. */
  (function(){
    var cx = 262, cy = 222, r = 160, s = '';
    var P = function(a, rr){ a = a * Math.PI / 180; return [cx + rr * Math.sin(a), cy - rr * Math.cos(a)]; };
    function arc(a1, a2, c){ var p1 = P(a1, r), p2 = P(a2, r); return '<path d="M' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ',1 ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1) + '" stroke="' + c + '" stroke-width="24" fill="none"/>'; }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2A2150" stroke-width="6"/>';
    var G = [[7, 105, '#FFC861', 'tetR', 56], [158, 175, '#7FD1B0', 'rop', 166], [203, 218, '#FF9F45', 'ori', 210], [272, 343, '#F7A9C4', 'ampR', 307]];
    G.forEach(function(g){ s += arc(g[0], g[1], g[2]); var q = P(g[4], r - 52); s += tx(q[0], q[1] + 8, g[3], { s: 25, w: 900, c: '#1E1442', a: 'middle' }); });
    s += tx(cx, cy - 2, 'pBR322', { s: 32, w: 900, c: VD, a: 'middle' }) + tx(cx, cy + 26, '4361 bp', { s: 19, w: 600, c: M, a: 'middle' });
    /* restriction sites: a tick across the ring and the name outside */
    var R = [[0, 'EcoR I', -1], [3, 'Hind III, Cla I', 1], [31, 'BamH I', 1], [54, 'Sal I', 1], [170, 'Pvu II', 1], [298, 'Pst I', -1], [310, 'Pvu I', -1]];
    R.forEach(function(x){ var a = P(x[0], r - 16), b = P(x[0], r + 18), t = P(x[0], r + 30), left = x[2] < 0;
      s += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="' + P_ + '" stroke-width="4" stroke-linecap="round"/>';
      var dy = x[0] < 20 ? -4 : x[0] > 140 && x[0] < 220 ? 18 : 7;
      s += tx(t[0] + (x[0] < 20 ? (left ? -2 : 6) : 0), t[1] + dy, x[1], { s: 19, w: 700, c: P_, a: left ? 'end' : 'start' }); });
    /* key */
    var K = [['#FF9F45', 'ori', 'origin of replication;', 'controls copy number'], ['#F7A9C4', 'ampR', 'ampicillin resistance', 'Pst I, Pvu I sites'],
             ['#FFC861', 'tetR', 'tetracycline resistance', 'BamH I, Sal I sites'], ['#7FD1B0', 'rop', 'codes proteins for', 'plasmid replication']];
    K.forEach(function(k, i){ var y = 40 + i * 92; s += '<rect x="560" y="' + (y - 22) + '" width="26" height="26" rx="7" fill="' + k[0] + '"/>' + tx(600, y, k[1], { s: 24, w: 900 })
      + tx(560, y + 30, k[2], { s: 18, w: 500, c: M }) + tx(560, y + 53, k[3], { s: 18, w: 500, c: M }); });
    s += '<line x1="572" y1="398" x2="600" y2="398" stroke="' + P_ + '" stroke-width="4" stroke-linecap="round"/>' + tx(610, 405, 'restriction site', { s: 18, w: 700, c: P_ });
    F.pbr = svg(430, s);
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
