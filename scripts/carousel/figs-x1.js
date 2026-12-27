/* Drawn diagrams for the I PUC carousels (new two-box style). Labels follow NCERT Class XI (2026-27 reprint).
   Names are '<chapter>-<what>', e.g. FIGS['c1-name']. Uses the helpers in figs-kit.js. */
(function(){
  var F = window.FIGS, K = F.K, C = K.C, t = K.t, tm = K.tm, box = K.box, node = K.node, ln = K.ln, ar = K.ar, p = K.p, c = K.c, e = K.e, lab = K.lab, svg = K.svg;
  /* seeded random: rnd(seed) returns a generator, so a figure looks the same on every render */
  var rnd = function(seed){ var s = seed * 7919 % 233280; return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; };

  /* ---------- Ch 1 The Living World ---------- */
  F['c1-names'] = svg(300,
    [['Aam', 'Hindi', 120, 70, C.v], ['Maavu', 'Kannada', 120, 160, C.g], ['Amba', 'Marathi', 120, 250, C.o]].map(function(b){
      return box(20, b[3] - 36, 200, 72, '#fff', b[4], 36) + t(b[2], b[3] + 2, b[0], { a: 'middle', fs: 26, fw: 800, c: b[4] }) + t(b[2], b[3] + 24, b[1], { a: 'middle', fs: 15, fw: 600, c: C.dim }) + ar(226, b[3], 420, 160, C.ink, 3); }).join('') +
    t(330, 24, 'local names: differ place to place', { a: 'middle', fs: 17, fw: 700, c: C.r }) +
    box(430, 100, 300, 120, C.lg, C.dg, 20) + t(580, 150, 'Mangifera indica', { a: 'middle', fs: 30, fw: 800, c: C.dg, it: 1 }) + t(580, 186, 'one name all over the world', { a: 'middle', fs: 17, fw: 600, c: C.dim }) +
    t(835, 140, '🥭', { a: 'middle', fs: 70 }) + t(835, 205, 'mango', { a: 'middle', fs: 18, fw: 700, c: C.dim }));

  F['c1-binomial'] = svg(250,
    t(205, 95, 'Mangifera', { a: 'middle', fs: 60, fw: 800, c: C.v, it: 1 }) + t(510, 95, 'indica', { a: 'middle', fs: 60, fw: 800, c: C.g, it: 1 }) + t(770, 95, 'Linn.', { a: 'middle', fs: 60, fw: 800, c: C.o }) +
    p('M60 118 v16 h290 v-16', C.v, 3) + p('M410 118 v16 h200 v-16', C.g, 3) + p('M690 118 v16 h160 v-16', C.o, 3) +
    ln(205, 134, 205, 160, C.v, 3) + ln(510, 134, 510, 160, C.g, 3) + ln(770, 134, 770, 160, C.o, 3) +
    node(80, 162, 250, 70, 'Generic name', { stroke: C.v, c: C.v, fill: C.lv, sub: 'genus · Capital letter' }) +
    node(390, 162, 240, 70, 'Specific epithet', { stroke: C.g, c: C.g, fill: C.lg, sub: 'species · small letter' }) +
    node(660, 162, 250, 70, 'Author', { stroke: C.o, c: C.o, fill: C.lo, sub: 'Linnaeus described it' }) +
    t(470, 26, 'Latin · italics when printed · each word underlined separately when handwritten', { a: 'middle', fs: 18, fw: 700, c: C.dim }));

  F['c1-taxa'] = svg(345,
    e(250, 165, 230, 145, C.lv, C.v) + t(250, 48, 'Animals', { a: 'middle', fs: 24, fw: 800, c: C.v }) +
    e(250, 185, 160, 100, C.lb, C.b) + t(250, 112, 'Mammals', { a: 'middle', fs: 22, fw: 800, c: C.b }) +
    e(250, 210, 90, 55, C.lg, C.g) + t(250, 205, 'Dogs', { a: 'middle', fs: 22, fw: 800, c: C.g }) + t(250, 230, '(Alsatians…)', { a: 'middle', fs: 15, fw: 600, c: C.dim }) +
    e(690, 165, 200, 140, C.ly, '#C99A06') + t(690, 60, 'Plants', { a: 'middle', fs: 24, fw: 800, c: '#8A6200' }) +
    e(640, 200, 80, 50, C.lo, C.o) + t(640, 207, 'Wheat', { a: 'middle', fs: 21, fw: 800, c: C.o }) +
    e(770, 200, 70, 50, C.lo, C.o) + t(770, 207, 'Rice', { a: 'middle', fs: 21, fw: 800, c: C.o }) +
    t(470, 338, 'Every group, big or small, is a taxon (plural: taxa)', { a: 'middle', fs: 19, fw: 700, c: C.ink }));

  F['c1-ladder'] = (function(){
    var R = ['Species', 'Genus', 'Family', 'Order', 'Class', 'Phylum / Division', 'Kingdom'], col = ['#5B2EE0', '#2C6BD6', '#0F8A76', '#1E6B42', '#C99A06', '#D2691E', '#D8344F'], g = '';
    R.forEach(function(r, i){ var x = 30 + i * 62, y = 420 - (i + 1) * 54, w = 240; g += box(x, y, w, 46, col[i], 'none', 10) + t(x + 18, y + 31, r, { fs: 21, fw: 800, c: '#fff' }); });
    g += ar(700, 400, 700, 40, C.r, 5) + t(722, 70, 'Going UP:', { fs: 20, fw: 800, c: C.r }) + t(722, 98, 'common characters', { fs: 19, fw: 600 }) + t(722, 122, '<tspan font-weight="800" fill="#D8344F">decrease</tspan>', { fs: 19 }) +
      t(722, 170, 'harder to find', { fs: 19, fw: 600 }) + t(722, 194, 'relationships', { fs: 19, fw: 600 }) +
      t(722, 300, 'Going DOWN:', { fs: 20, fw: 800, c: C.g }) + t(722, 328, 'members share', { fs: 19, fw: 600 }) + t(722, 352, '<tspan font-weight="800" fill="#0F8A76">more</tspan> characters', { fs: 19, fw: 600 }) +
      t(60, 410, 'lowest category', { fs: 16, fw: 700, c: C.dim }) + t(668, 30, 'highest', { fs: 16, fw: 700, c: C.dim, a: 'end' });
    return svg(430, g); })();

  F['c1-genus'] = (function(){
    function tree(x, w, gname, sp, col, note, sw){ var m = x + w / 2, nw = Math.min(240, w - 20), g = node(m - nw / 2, 20, nw, 60, gname, { fill: col + '22', stroke: col, c: col, fs: 26 }), n = sp.length;
      sp.forEach(function(s, i){ var cx = m + (i - (n - 1) / 2) * (sw + 8); g += ln(m, 82, cx, 140, col, 2.5) + node(cx - sw / 2, 142, sw, 76, s[0], { stroke: col, c: col, fs: 17, sub: s[1], subfs: 14 }); });
      return g + t(m, 250, note, { a: 'middle', fs: 16, fw: 600, c: C.dim }); }
    return svg(265, tree(0, 300, '<tspan font-style="italic">Panthera</tspan>', [['leo', 'lion'], ['tigris', 'tiger'], ['pardus', 'leopard']], '#D2691E', 'big cats', 94) +
      tree(300, 420, '<tspan font-style="italic">Solanum</tspan>', [['tuberosum', 'potato'], ['melongena', 'brinjal'], ['nigrum', '']], '#0F8A76', 'one genus, many species', 128) +
      tree(720, 220, '<tspan font-style="italic">Felis</tspan>', [['cats', '']], '#5B2EE0', 'a different genus', 100));
  })();

  F['c1-chain'] = (function(){
    var A = [['Panthera + Felis', 'Felidae', 'Family'], ['Felidae + Canidae', 'Carnivora', 'Order'], ['Carnivora + Primata', 'Mammalia', 'Class'], ['fishes … mammals', 'Chordata', 'Phylum'], ['all phyla', 'Animalia', 'Kingdom']];
    var P = [['Solanum, Petunia, Datura', 'Solanaceae', 'Family'], ['Solanaceae + Convolvulaceae', 'Polymoniales', 'Order'], ['classes', 'Division', 'plants use Division'], ['all divisions', 'Plantae', 'Kingdom']];
    var g = t(230, 26, 'ANIMALS', { a: 'middle', fs: 21, fw: 800, c: C.o }) + t(705, 26, 'PLANTS', { a: 'middle', fs: 21, fw: 800, c: C.g });
    A.forEach(function(r, i){ var y = 42 + i * 74; g += box(10, y, 440, 60, C.lo, C.o, 12) + t(24, y + 25, r[0], { fs: 16, fw: 600, c: C.dim }) + t(24, y + 50, '→ <tspan fill="#D2691E">' + r[1] + '</tspan>', { fs: 22, fw: 800 }) + t(436, y + 38, r[2], { a: 'end', fs: 15, fw: 800, c: C.o }); });
    P.forEach(function(r, i){ var y = 42 + i * 74; g += box(480, y, 450, 60, C.lg, C.g, 12) + t(494, y + 25, r[0], { fs: 16, fw: 600, c: C.dim }) + t(494, y + 50, '→ <tspan fill="#0F8A76">' + r[1] + '</tspan>', { fs: 22, fw: 800 }) + t(916, y + 38, r[2], { a: 'end', fs: 15, fw: 800, c: C.g }); });
    return svg(415, g); })();
  /* ---------- Ch 2 Biological Classification ---------- */
  F['c2-history'] = svg(300, (function(){
    var S = [['Aristotle', 'plants: trees, shrubs, herbs|animals: red blood or not', C.o], ['Linnaeus', 'Two kingdoms:|Plantae & Animalia', C.b], ['Whittaker, 1969', 'Five kingdoms: Monera,|Protista, Fungi, Plantae, Animalia', C.g], ['Three domains', 'Monera split in two:|six kingdoms', C.v]], g = ln(30, 150, 910, 150, '#CFC8E8', 8);
    S.forEach(function(x, i){ var cx = 120 + i * 233; g += c(cx, 150, 16, x[2], '#fff', 4) + t(cx, 110, x[0], { a: 'middle', fs: 22, fw: 800, c: x[2] }) + tm(cx, 205, x[1], { fs: 16, fw: 600, c: C.ink }); if(i) g += ar(cx - 215, 150, cx - 22, 150, C.ink, 3); });
    return g + t(470, 285, 'Whittaker’s criteria: cell structure, body organisation, nutrition, reproduction, phylogenetic relationships', { a: 'middle', fs: 16, fw: 700, c: C.dim }) + t(470, 40, 'Classification keeps changing as our understanding grows', { a: 'middle', fs: 19, fw: 800 }); })());

  F['c2-shapes'] = svg(250, (function(){
    var g = '';
    /* cocci */ [[70, 90], [100, 80], [85, 115], [120, 110], [60, 130]].forEach(function(q){ g += c(q[0], q[1], 15, '#B9E3D6', C.g, 3); });
    /* bacilli */ [[260, 80, -15], [300, 120, 10], [250, 140, 25]].forEach(function(q){ g += e(q[0], q[1], 40, 15, '#CFE0FF', C.b, 3, q[2]); }); g += p('M340 120 q20 -10 40 4', C.b, 2.5);
    /* vibrio */ g += p('M480 80 q50 20 40 70', '#C99A06', 22) + p('M480 80 q50 20 40 70', '#FFE8A3', 15) + p('M520 150 q20 10 30 -8', '#C99A06', 2.5);
    /* spirilla */ g += p('M640 110 q20 -40 40 0 q20 40 40 0 q20 -40 40 0 q20 40 40 0', C.v, 14) + p('M640 110 q20 -40 40 0 q20 40 40 0 q20 -40 40 0 q20 40 40 0', '#E3D8FF', 8) + p('M800 110 q20 -14 36 2', C.v, 2.5);
    [['Coccus', 'spherical', 90, C.g], ['Bacillus', 'rod', 290, C.b], ['Vibrium', 'comma', 510, '#8A6200'], ['Spirillum', 'spiral', 730, C.v]].forEach(function(q){ g += t(q[2], 200, q[0], { a: 'middle', fs: 24, fw: 800, c: q[3] }) + t(q[2], 228, q[1], { a: 'middle', fs: 18, fw: 600, c: C.dim }); });
    return g + t(860, 60, 'flagellum', { a: 'end', fs: 15, fw: 700, c: C.dim }) + ln(800, 66, 818, 100, C.dim, 1.5); })());

  F['c2-nostoc'] = svg(220, (function(){
    var g = box(20, 40, 900, 120, '#EAF7E4', '#9CCB8E', 60, 2) + t(470, 30, 'gelatinous sheath', { a: 'middle', fs: 16, fw: 700, c: C.dim });
    for(var i = 0; i < 17; i++){ var x = 60 + i * 49, het = i === 5 || i === 12; g += c(x, 100, 22, het ? '#F2E6B8' : '#4C9A44', het ? '#B08A2E' : '#2E6B2A', het ? 4 : 2); }
    g += lab(305, 100, 340, 200, 'Heterocyst: fixes N₂', { c: '#8A6200' }) + lab(160, 112, 60, 200, 'vegetative cell', { fs: 17 });
    return g + t(900, 205, 'Nostoc', { a: 'end', fs: 22, fw: 800, it: 1, c: C.dg }); })());

  F['c2-hyphae'] = svg(260, (function(){
    var g = t(220, 28, 'Septate hypha', { a: 'middle', fs: 21, fw: 800, c: C.v }) + box(30, 60, 380, 44, '#F3EEFF', C.v, 22);
    for(var x = 105; x < 400; x += 75) g += ln(x, 62, x, 102, C.v, 3);
    [67, 142, 217, 292, 367].forEach(function(x){ g += c(x, 82, 7, C.v); });
    g += t(220, 132, 'cross walls (septa)', { a: 'middle', fs: 16, fw: 600, c: C.dim });
    g += t(700, 28, 'Coenocytic (aseptate) hypha', { a: 'middle', fs: 21, fw: 800, c: C.o }) + box(510, 60, 380, 44, '#FFF1E3', C.o, 22);
    [540, 580, 625, 660, 700, 745, 790, 830, 862].forEach(function(x, i){ g += c(x, 82 + (i % 2 ? 7 : -7), 6, C.o); });
    g += t(700, 132, 'no cross walls, many nuclei', { a: 'middle', fs: 16, fw: 600, c: C.dim });
    g += node(40, 170, 250, 70, 'Plasmogamy', { stroke: C.g, c: C.g, sub: 'fusion of protoplasms' }) + ar(294, 205, 340, 205) + node(344, 170, 250, 70, 'Karyogamy', { stroke: C.b, c: C.b, sub: 'fusion of two nuclei' }) + ar(598, 205, 644, 205) + node(648, 170, 250, 70, 'Meiosis', { stroke: C.r, c: C.r, sub: 'haploid spores' });
    return g; })());

  F['c2-virus'] = svg(380, (function(){
    var g = '';
    /* TMV: helical rod */
    g += box(60, 60, 90, 290, '#E4F2DD', '#5DAA5F', 8);
    for(var y = 66; y < 345; y += 14) g += e(105, y, 45, 6, '#BFE0B2', '#5DAA5F', 1.5);
    g += p('M105 60 Q125 90 85 120 Q125 150 85 180 Q125 210 85 240 Q125 270 85 300 Q125 330 105 350', C.r, 3);
    g += lab(118, 128, 200, 110, 'RNA', { c: C.r }) + lab(140, 250, 200, 250, 'Capsid', { c: C.dg }) + t(105, 30, 'TMV', { a: 'middle', fs: 24, fw: 800, c: C.dg });
    /* bacteriophage */
    var x = 640;
    g += K.poly((x) + ',40 ' + (x + 55) + ',72 ' + (x + 55) + ',132 ' + x + ',164 ' + (x - 55) + ',132 ' + (x - 55) + ',72', '#EFE9FF', C.v, 3);
    g += p('M' + (x - 25) + ' 80 q30 20 0 40 q30 20 10 30', C.v, 2.5);
    g += box(x - 18, 164, 36, 14, '#C9B8F2', C.v, 3, 2) + box(x - 14, 178, 28, 110, '#DCD0FA', C.v, 4, 2);
    for(var yy = 186; yy < 286; yy += 12) g += ln(x - 14, yy, x + 14, yy, C.v, 1.2);
    g += box(x - 40, 288, 80, 12, '#C9B8F2', C.v, 3, 2);
    [[-1, 1], [1, 1]].forEach(function(s){ g += p('M' + x + ' 300 l' + 70 * s[0] + ' 30 l' + 20 * s[0] + ' 40', C.v, 3) + p('M' + x + ' 300 l' + 35 * s[0] + ' 45 l' + 10 * s[0] + ' 30', C.v, 3); });
    g += lab(x + 52, 100, x + 110, 90, 'Head', { c: C.v }) + lab(x + 18, 170, x + 110, 165, 'Collar', { c: C.v }) + lab(x + 14, 230, x + 110, 230, 'Sheath', { c: C.v }) + lab(x + 76, 330, x + 120, 320, 'Tail fibres', { c: C.v });
    g += t(x, 22, 'Bacteriophage', { a: 'middle', fs: 24, fw: 800, c: C.v }) + t(400, 360, 'ss RNA (plant virus)', { a: 'middle', fs: 17, fw: 700, c: C.dim }) + t(x, 372, 'usually ds DNA', { a: 'middle', fs: 17, fw: 700, c: C.dim });
    return g; })());

  /* ---------- Ch 3 Plant Kingdom ---------- */
  F['c3-gametes'] = svg(300, (function(){
    function gam(x, y, r, col, fl){ var g = c(x, y, r, col + '33', col, 3); if(fl) g += p('M' + (x - r * 0.6) + ' ' + (y - r * 0.8) + ' q-10 -22 4 -34', col, 2.5) + p('M' + (x + r * 0.6) + ' ' + (y - r * 0.8) + ' q10 -22 -4 -34', col, 2.5); return g; }
    var g = '';
    [[0, 'ISOGAMY', 'same size, flagellated', 'Ulothrix', 22, 22, 1, 1], [1, 'ISOGAMY', 'same size, no flagella', 'Spirogyra', 22, 22, 0, 0], [2, 'ANISOGAMY', 'different sizes', 'Eudorina', 30, 15, 1, 1], [3, 'OOGAMY', 'large egg + small motile male', 'Volvox, Fucus', 44, 12, 0, 1]].forEach(function(q){
      var cx = 118 + q[0] * 235, col = [C.g, C.b, C.o, C.v][q[0]];
      g += box(cx - 108, 20, 216, 270, '#fff', col, 18, 2.5) + t(cx, 56, q[1], { a: 'middle', fs: 21, fw: 800, c: col }) + tm(cx, 84, q[2], { fs: 15, fw: 600, c: C.dim });
      g += gam(cx - 45, 160, q[4], col, q[6]) + gam(cx + 45, 165, q[5], col, q[7]) + t(cx, 168, '+', { a: 'middle', fs: 30, fw: 800, c: C.ink });
      g += t(cx, 262, q[3], { a: 'middle', fs: 19, fw: 800, it: 1, c: C.ink }); });
    return g; })());

  F['c3-kelp'] = svg(330, (function(){
    var g = box(0, 290, 420, 30, '#C9B79A', 'none', 6);
    g += p('M200 290 q-30 -10 -40 0 M200 290 q-10 -20 -30 -8 M200 290 q30 -10 40 0 M200 290 q12 -20 32 -6', '#6B4E1F', 5);
    g += p('M200 284 C205 220 195 170 200 120', '#7A5A22', 9);
    g += p('M200 130 C150 100 120 40 140 10 C170 40 190 80 200 120 Z', '#A8862E', 3, '#C7A441') + p('M200 120 C250 90 290 40 270 8 C240 40 215 80 200 120 Z', '#A8862E', 3, '#C7A441') + p('M200 125 C200 80 205 40 200 5', '#A8862E', 3, '#BFA03C');
    g += lab(285, 40, 470, 60, '<tspan fill="#8A6200">Frond</tspan>: leaf-like, photosynthetic') + lab(203, 210, 470, 170, '<tspan fill="#8A6200">Stipe</tspan>: the stalk') + lab(235, 285, 470, 280, '<tspan fill="#8A6200">Holdfast</tspan>: attaches to the substratum');
    return g + t(470, 20, 'Brown alga (kelp) body', { fs: 20, fw: 800, c: C.dim }); })());

  F['c3-bryo'] = svg(420, (function(){
    var g = box(10, 10, 430, 400, '#EEF8E8', '#8FCB86', 20, 2) + t(225, 42, 'GAMETOPHYTE (n) · dominant, free-living', { a: 'middle', fs: 17, fw: 800, c: C.dg });
    g += box(480, 10, 450, 400, '#FFF6D6', '#E0B43A', 20, 2) + t(705, 42, 'SPOROPHYTE (2n) · on the gametophyte', { a: 'middle', fs: 17, fw: 800, c: '#8A6200' });
    g += node(40, 70, 370, 70, 'Thallus-like plant body', { stroke: C.dg, c: C.dg, sub: 'rhizoids; no true roots, stem, leaves' });
    g += node(40, 175, 175, 80, 'Antheridium', { stroke: C.b, c: C.b, sub: 'biflagellate|antherozoids', fs: 19 }) + node(235, 175, 175, 80, 'Archegonium', { stroke: C.r, c: C.r, sub: 'flask-shaped,|one egg', fs: 19 });
    g += node(120, 300, 210, 70, 'Zygote', { stroke: C.v, c: C.v, sub: 'NO meiosis at once' });
    g += ar(127, 145, 127, 172) + ar(322, 145, 322, 172) + p('M127 258 Q140 290 170 298', C.b, 3, null, true) + p('M322 258 Q310 290 280 298', C.r, 3, null, true) + t(225, 288, 'water', { a: 'middle', fs: 16, fw: 700, c: C.b });
    g += ar(332, 335, 520, 335, C.ink, 4);
    g += node(520, 290, 380, 90, 'Multicellular sporophyte', { stroke: '#C99A06', c: '#8A6200', sub: 'foot · seta · capsule; fed by gametophyte' });
    g += node(560, 120, 300, 80, 'Meiosis → haploid spores', { stroke: C.r, c: C.r, fs: 19 }) + ar(710, 288, 710, 204);
    g += ar(556, 160, 446, 160, C.g, 4) + t(700, 252, 'spores → new gametophyte', { a: 'end', fs: 15, fw: 700, c: C.g });
    return g; })());

  F['c3-livmoss'] = svg(330, (function(){
    var g = t(220, 26, 'Liverwort: Marchantia', { a: 'middle', fs: 21, fw: 800, c: C.dg });
    g += p('M40 210 C40 120 140 100 220 150 C300 100 400 120 400 210 C330 190 290 230 220 205 C150 230 110 190 40 210 Z', '#2E7D32', 3, '#7CC06E');
    g += p('M220 150 L220 205', '#2E7D32', 2) + p('M130 160 L150 200 M310 160 L290 200', '#2E7D32', 1.5);
    [[150, 165], [290, 168]].forEach(function(q){ g += e(q[0], q[1], 18, 10, '#CDEBC4', '#1E6B42', 2.5) + c(q[0] - 5, q[1] - 2, 3, '#1E6B42') + c(q[0] + 5, q[1] - 2, 3, '#1E6B42') + c(q[0], q[1] + 3, 3, '#1E6B42'); });
    for(var i = 0; i < 14; i++) g += ln(70 + i * 22, 210, 64 + i * 22 + (i % 3) * 4, 250, '#8C7355', 1.8);
    g += lab(150, 165, 60, 80, 'Gemma cup', { fs: 18 }) + lab(160, 240, 60, 290, 'Rhizoids', { fs: 18 }) + t(390, 300, 'thalloid, dorsiventral', { a: 'end', fs: 16, fw: 700, c: C.dim });
    g += t(720, 26, 'Moss: Funaria', { a: 'middle', fs: 21, fw: 800, c: C.dg });
    g += p('M700 290 L700 170', '#2E7D32', 5);
    for(var j = 0; j < 7; j++){ var y = 280 - j * 17, s = j % 2 ? 1 : -1; g += e(700 + s * 18, y, 20, 6, '#6DB560', '#2E7D32', 1.5, -30 * s); }
    g += p('M700 170 C702 120 712 90 720 70', '#B07A2A', 3) + e(726, 58, 10, 18, '#D7A24A', '#8A5A12', 2.5, 25) + p('M719 42 l6 -10 l6 10', '#8A5A12', 2);
    for(var k = 0; k < 8; k++) g += ln(690 + k * 3, 292, 680 + k * 5, 316, '#8C7355', 1.5);
    g += lab(726, 58, 790, 60, 'Capsule', { fs: 18 }) + lab(712, 110, 790, 115, 'Seta', { fs: 18 }) + lab(718, 210, 790, 200, 'Leafy gametophyte', { fs: 18 }) + lab(692, 305, 790, 300, 'Rhizoids', { fs: 18 });
    g += t(560, 140, 'sporophyte', { a: 'middle', fs: 16, fw: 700, c: '#8A5A12' }) + ln(600, 135, 712, 95, '#8A5A12', 1.5, false, '5 4');
    return g; })());

  F['c3-gymno'] = svg(300, (function(){
    var g = t(230, 26, 'Gymnosperm: ovules NAKED', { a: 'middle', fs: 21, fw: 800, c: '#8A6200' });
    g += p('M230 280 C228 200 232 120 230 50', '#8A6200', 8);
    for(var i = 0; i < 5; i++){ var y = 90 + i * 38; g += p('M230 ' + y + ' C190 ' + (y - 10) + ' 150 ' + (y - 4) + ' 130 ' + (y + 6), '#8A6200', 3) + p('M230 ' + y + ' C270 ' + (y - 10) + ' 310 ' + (y - 4) + ' 330 ' + (y + 6), '#8A6200', 3);
      g += c(165, y + 6, 9, '#F2D78A', '#8A6200', 2.5) + c(295, y + 6, 9, '#F2D78A', '#8A6200', 2.5); }
    g += lab(295, 166, 360, 140, 'exposed ovule', { fs: 17 }) + t(230, 296, 'megasporophyll with ovules (Cycas)', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    g += t(700, 26, 'Angiosperm: ovules in an OVARY', { a: 'middle', fs: 21, fw: 800, c: C.v });
    g += p('M700 272 L700 230', C.g, 6) + p('M640 230 C620 150 650 90 700 70 C750 90 780 150 760 230 Z', C.v, 4, '#EFE9FF') + p('M700 70 L700 50', C.v, 4) + e(700, 46, 16, 8, '#D9C9FF', C.v, 3);
    [120, 155, 190].forEach(function(y){ g += c(690, y, 10, '#F2D78A', '#8A6200', 2.5) + ln(700, y, 703, y, '#8A6200', 2); });
    g += lab(758, 180, 800, 180, 'ovary wall', { fs: 17 }) + lab(690, 155, 800, 130, 'ovules inside', { fs: 17 }) + t(700, 296, 'seeds enclosed in fruits', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    return g; })());

  /* ---------- Ch 4 Animal Kingdom ---------- */
  F['c4-org'] = svg(268, (function(){
    var g = '', L = [['Cellular', 'loose cell aggregates', 'Sponges', C.o], ['Tissue', 'cells → tissues', 'Coelenterates', C.b], ['Organ', 'tissues → organs', 'Platyhelminthes', C.g], ['Organ system', 'organs → systems', 'Annelids to chordates', C.v]];
    L.forEach(function(q, i){ var x = 10 + i * 232, y = 150 - i * 40, h = 84 + i * 40;
      g += box(x, y, 212, h, q[3] + '22', q[3], 14, 2.5) + t(x + 106, y + 32, q[0], { a: 'middle', fs: 21, fw: 800, c: q[3] }) + t(x + 106, y + 56, q[1], { a: 'middle', fs: 15, fw: 600, c: C.dim });
      g += t(x + 106, 260, q[2], { a: 'middle', fs: 16, fw: 800, c: C.ink }); });
    return g + ar(20, 30, 300, 30, C.v, 3) + t(310, 36, 'more complex', { fs: 17, fw: 700, c: C.v }); })());

  F['c4-sym'] = svg(300, (function(){
    var g = t(230, 26, 'RADIAL', { a: 'middle', fs: 22, fw: 800, c: C.b }) + t(230, 50, 'any plane through the central axis', { a: 'middle', fs: 15, fw: 600, c: C.dim });
    for(var i = 0; i < 5; i++){ var a = i * Math.PI / 5; g += e(230 + Math.cos(a) * 0, 170, 22, 100, '#E8F0FF', C.b, 2, i * 72); }
    g += c(230, 170, 26, '#fff', C.b, 3);
    [0, 45, 90, 135].forEach(function(d){ var r = d * Math.PI / 180; g += ln(230 - Math.cos(r) * 120, 170 - Math.sin(r) * 120, 230 + Math.cos(r) * 120, 170 + Math.sin(r) * 120, C.r, 2, false, '7 5'); });
    g += t(230, 296, 'coelenterates, ctenophores, echinoderms (adult)', { a: 'middle', fs: 14, fw: 700, c: C.ink });
    g += t(700, 26, 'BILATERAL', { a: 'middle', fs: 22, fw: 800, c: C.g }) + t(700, 50, 'only ONE plane gives left = right', { a: 'middle', fs: 15, fw: 600, c: C.dim });
    g += p('M700 72 C760 80 770 140 750 200 C740 240 720 270 700 280 C680 270 660 240 650 200 C630 140 640 80 700 72 Z', C.g, 3, '#E6F5EF');
    for(var j = 0; j < 6; j++) g += ln(652 + (j === 0 ? 6 : 0), 105 + j * 28, 748 - (j === 0 ? 6 : 0), 105 + j * 28, C.g, 1.2);
    g += c(682, 92, 5, C.ink) + c(718, 92, 5, C.ink) + ln(700, 60, 700, 292, C.r, 3, false, '9 6');
    return g + t(700, 296, 'annelids, arthropods, chordates', { a: 'middle', fs: 14, fw: 700, c: C.ink }); })());

  F['c4-layers'] = svg(290, (function(){
    function ring(cx, tri){ var g = c(cx, 145, 115, '#BFE3FF', C.b, 3);
      if(tri) g += c(cx, 145, 88, '#F9D3DA', C.r, 3); else g += c(cx, 145, 88, '#F3F1F8', '#B5AECB', 2, '5 4');
      g += c(cx, 145, 62, '#D8F1C8', C.g, 3) + c(cx, 145, 36, '#fff', '#B5AECB', 2); return g; }
    var g = ring(200, 0) + t(200, 284, 'DIPLOBLASTIC (coelenterates)', { a: 'middle', fs: 17, fw: 800, c: C.b });
    g += lab(200, 34, 360, 30, 'Ectoderm', { fs: 17, c: C.b }) + lab(275, 120, 360, 110, 'Mesoglea', { fs: 17, c: C.dim }) + lab(250, 160, 360, 175, 'Endoderm', { fs: 17, c: C.g });
    g += ring(690, 1) + t(690, 284, 'TRIPLOBLASTIC (flatworms → chordates)', { a: 'middle', fs: 17, fw: 800, c: C.r });
    g += lab(690, 34, 850, 30, 'Ectoderm', { fs: 17, c: C.b }) + lab(765, 120, 850, 110, 'Mesoderm', { fs: 17, c: C.r }) + lab(740, 160, 850, 175, 'Endoderm', { fs: 17, c: C.g });
    return g; })());

  F['c4-coelom'] = svg(320, (function(){
    var g = '';
    [[0, 'COELOMATE', 'cavity lined by mesoderm', 'annelids → chordates', C.g], [1, 'PSEUDOCOELOMATE', 'mesoderm in scattered pouches', 'aschelminthes', C.o], [2, 'ACOELOMATE', 'no body cavity', 'platyhelminthes', C.b]].forEach(function(q){
      var cx = 155 + q[0] * 315, cy = 150, k = q[0];
      g += c(cx, cy, 105, '#BFE3FF', C.b, 3);
      if(k === 0) g += c(cx, cy, 90, '#F9D3DA', C.r, 3) + c(cx, cy, 70, '#FFF8DC', '#E0B43A', 2) + c(cx, cy, 44, '#F9D3DA', C.r, 3);
      if(k === 1) g += c(cx, cy, 90, '#FFF8DC', '#E0B43A', 2) + c(cx, cy, 44, '#F9D3DA', C.r, 3) + [[-60, -40], [55, -50], [62, 40], [-50, 55]].map(function(d){ return e(cx + d[0], cy + d[1], 14, 9, '#F9D3DA', C.r, 2); }).join('');
      if(k === 2) g += c(cx, cy, 90, '#F9D3DA', C.r, 3);
      g += c(cx, cy, 30, '#D8F1C8', C.g, 3) + c(cx, cy, 14, '#fff', '#8A84A8', 1.5);
      g += t(cx, 284, q[1], { a: 'middle', fs: 19, fw: 800, c: q[4] }) + t(cx, 306, q[3], { a: 'middle', fs: 15, fw: 700, c: C.dim }); });
    g += t(470, 18, '', {});
    return g; })());

  F['c4-sponge'] = svg(330, (function(){
    var g = p('M300 320 L270 120 C265 70 300 40 340 40 L420 40 C460 40 495 70 490 120 L460 320 Z', '#C87B2C', 4, '#F7D9A8');
    g += p('M325 300 L305 125 C303 95 325 80 350 80 L410 80 C435 80 457 95 455 125 L435 300 Z', '#C87B2C', 2, '#FFF6E0');
    g += box(260, 315, 240, 14, '#8C7355', 'none', 4);
    [[285, 160], [290, 230], [295, 280], [475, 160], [470, 230], [465, 280]].forEach(function(q){ var dx = q[0] < 380 ? 1 : -1; g += c(q[0], q[1], 7, '#fff', '#C87B2C', 2) + ar(q[0] - dx * 55, q[1], q[0] - dx * 10, q[1], C.b, 3); });
    g += ar(380, 220, 380, 60, C.b, 4) + ar(380, 45, 380, 0, C.b, 4);
    g += lab(230, 160, 120, 140, 'Ostia', { fs: 19, a: 'end' }) + t(120, 165, '(water in)', { a: 'end', fs: 15, fw: 600, c: C.b });
    g += lab(400, 200, 560, 210, 'Spongocoel', { fs: 19 }) + t(560, 240, 'lined by choanocytes', { fs: 15, fw: 600, c: C.dim });
    g += lab(420, 42, 560, 50, 'Osculum (water out)', { fs: 19 });
    g += t(560, 290, 'food · respiration · waste removal', { fs: 16, fw: 700, c: '#8A5A12' });
    return g; })());

  F['c4-polyp'] = svg(306, (function(){
    var g = t(220, 26, 'POLYP: sessile, cylindrical', { a: 'middle', fs: 20, fw: 800, c: C.b });
    g += p('M180 270 L185 120 L255 120 L260 270 Z', C.b, 3, '#E8F0FF') + box(160, 268, 120, 14, '#8C7355', 'none', 4);
    for(var i = 0; i < 6; i++){ var x = 188 + i * 13; g += p('M' + x + ' 120 Q' + (x - 30 + i * 12) + ' 70 ' + (x - 40 + i * 16) + ' 50', C.b, 3); }
    g += e(220, 120, 22, 6, '#fff', C.b, 2) + t(220, 296, 'Hydra, Adamsia', { a: 'middle', fs: 15, fw: 700, c: C.ink });
    g += t(700, 26, 'MEDUSA: umbrella, free-swimming', { a: 'middle', fs: 20, fw: 800, c: C.v });
    g += p('M590 150 C590 70 810 70 810 150 C770 140 630 140 590 150 Z', C.v, 3, '#EFE9FF');
    for(var j = 0; j < 7; j++){ var x2 = 600 + j * 33; g += p('M' + x2 + ' 148 q12 40 -4 80 q-10 25 6 50', C.v, 2.5); }
    g += p('M690 145 q-6 40 4 70 M710 145 q6 40 -4 70', C.v, 4) + t(700, 296, 'Aurelia (jelly fish)', { a: 'middle', fs: 15, fw: 700, c: C.ink });
    g += ar(330, 150, 560, 150, C.g, 3) + t(445, 138, 'asexually', { a: 'middle', fs: 15, fw: 700, c: C.g });
    g += p('M560 190 Q445 240 330 190', C.r, 3, null, true) + t(445, 245, 'sexually', { a: 'middle', fs: 15, fw: 700, c: C.r });
    return g + t(445, 110, 'Obelia: metagenesis', { a: 'middle', fs: 16, fw: 800, c: C.ink }); })());

  F['c4-chordate'] = svg(270, (function(){
    var g = p('M70 140 C70 90 140 70 260 72 L700 80 C780 82 860 110 900 140 C860 170 780 196 700 198 L260 206 C140 208 70 190 70 140 Z', C.dg, 3, '#EEF8E8');
    g += p('M120 108 L760 112', C.b, 10) + p('M130 128 L740 132', C.o, 12);
    g += p('M560 170 L700 165', '#8A84A8', 3) + ln(560, 170, 560, 200, C.r, 0);
    for(var i = 0; i < 5; i++){ var x = 180 + i * 26; g += p('M' + x + ' 150 l0 32', C.r, 4); }
    g += ln(700, 80, 700, 198, C.ink, 2, false, '6 5') + c(560, 170, 6, C.ink);
    g += lab(400, 108, 400, 30, '<tspan fill="#2C6BD6">Dorsal hollow nerve cord</tspan>', { fs: 18 }) + lab(600, 131, 640, 50, '<tspan fill="#D2691E">Notochord</tspan>', { fs: 18 });
    g += lab(232, 182, 200, 250, '<tspan fill="#D8344F">Pharyngeal gill slits</tspan>', { fs: 18 }) + lab(560, 170, 470, 250, 'Anus', { fs: 18 }) + lab(800, 160, 760, 250, 'Post-anal tail', { fs: 18 });
    return g; })());

  F['c4-vert'] = svg(330, (function(){
    var g = node(370, 10, 200, 52, 'Vertebrata', { stroke: C.v, c: C.v });
    g += node(120, 95, 230, 62, 'Agnatha', { stroke: C.o, c: C.o, sub: 'no jaws' }) + node(590, 95, 250, 62, 'Gnathostomata', { stroke: C.g, c: C.g, sub: 'jaws' });
    g += ar(440, 62, 240, 93) + ar(500, 62, 710, 93);
    g += node(100, 200, 270, 60, 'Cyclostomata', { stroke: C.o, c: C.o, sub: 'lamprey, hagfish' }) + ar(235, 157, 235, 198);
    g += node(430, 190, 220, 56, 'Pisces (fins)', { stroke: C.b, c: C.b, fs: 19 }) + node(690, 190, 230, 56, 'Tetrapoda (limbs)', { stroke: C.r, c: C.r, fs: 19 });
    g += ar(690, 157, 545, 188) + ar(730, 157, 800, 188);
    g += t(540, 275, 'Chondrichthyes', { a: 'middle', fs: 17, fw: 700, c: C.b }) + t(540, 300, 'Osteichthyes', { a: 'middle', fs: 17, fw: 700, c: C.b });
    g += t(805, 275, 'Amphibia · Reptilia', { a: 'middle', fs: 17, fw: 700, c: C.r }) + t(805, 300, 'Aves · Mammalia', { a: 'middle', fs: 17, fw: 700, c: C.r });
    return g; })());

  /* ---------- Ch 5 Morphology of Flowering Plants ---------- */
  F['c5-roots'] = svg(320, (function(){
    var g = '', soil = box(0, 60, 940, 220, '#F3E7D3', 'none', 12), R = '#8A5A12';
    g += soil;
    /* tap */
    g += p('M150 40 L150 60', C.g, 6) + p('M150 60 C152 130 148 200 150 265', R, 6);
    [[90, 1], [125, -1], [160, 1], [195, -1]].forEach(function(q){ var y = q[0]; g += p('M150 ' + y + ' q' + (40 * q[1]) + ' 10 ' + (70 * q[1]) + ' 40', R, 3) + p('M150 ' + (y + 15) + ' q' + (-30 * q[1]) + ' 10 ' + (-55 * q[1]) + ' 32', R, 2.5); });
    g += t(150, 305, 'TAP root (mustard)', { a: 'middle', fs: 18, fw: 800, c: C.ink }) + t(150, 30, 'from the radicle', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    /* fibrous */
    g += p('M470 40 L470 62', C.g, 6);
    for(var i = 0; i < 9; i++){ var dx = (i - 4) * 22; g += p('M470 64 C' + (470 + dx * 0.5) + ' 120 ' + (470 + dx * 1.2) + ' 180 ' + (470 + dx * 1.6) + ' ' + (230 + (i % 2) * 20), R, 3); }
    g += t(470, 305, 'FIBROUS roots (wheat)', { a: 'middle', fs: 18, fw: 800, c: C.ink }) + t(470, 30, 'from the base of the stem', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    /* adventitious (banyan prop) */
    g += p('M700 60 L700 20 M700 20 L880 20', R, 9);
    [740, 790, 840].forEach(function(x){ g += p('M' + x + ' 20 L' + x + ' 150', R, 4) + p('M' + x + ' 150 l-14 22 M' + x + ' 150 l12 24', R, 2.5); });
    g += p('M700 60 C700 120 690 170 700 220', R, 7);
    g += t(790, 305, 'ADVENTITIOUS (banyan)', { a: 'middle', fs: 18, fw: 800, c: C.ink }) + t(790, 200, 'not from the radicle;', { a: 'middle', fs: 15, fw: 700, c: C.dim }) + t(790, 222, 'also grass, Monstera', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    return g; })());

  F['c5-roottip'] = svg(305, (function(){
    var g = p('M40 110 L700 110 C790 110 850 130 880 150 C850 170 790 190 700 190 L40 190 Z', '#8A5A12', 3, '#F7E6C4');
    g += p('M760 112 C830 115 870 135 880 150 C870 165 830 185 760 188 C780 170 785 130 760 112 Z', '#8A5A12', 2, '#E2B877');
    var Z = [[40, 300, 'Region of maturation', 'root hairs form here', C.g], [300, 500, 'Region of elongation', 'growth in length', C.b], [500, 700, 'Meristematic region', 'cells divide', C.r]];
    Z.forEach(function(z){ g += ln(z[1], 104, z[1], 196, '#8A84A8', 2, false, '6 5') + t((z[0] + z[1]) / 2, 272, z[2], { a: 'middle', fs: 17, fw: 800, c: z[4] }) + t((z[0] + z[1]) / 2, 294, z[3], { a: 'middle', fs: 14, fw: 600, c: C.dim }); });
    for(var i = 0; i < 12; i++){ var x = 60 + i * 20; g += p('M' + x + ' 110 q-4 -30 6 -56', '#8A5A12', 1.8) + p('M' + (x + 8) + ' 190 q-4 30 6 56', '#8A5A12', 1.8); }
    for(var k = 0; k < 10; k++) for(var j = 0; j < 3; j++) g += c(515 + k * 18, 130 + j * 20, 5, '#F9D3DA', C.r, 1);
    g += lab(830, 150, 830, 60, 'Root cap', { fs: 18 }) + t(830, 90, 'protects the apex', { fs: 14, fw: 600, c: C.dim, a: 'middle' });
    return g; })());

  F['c5-leaf'] = svg(330, (function(){
    var g = p('M80 320 L80 20', '#3E7B2C', 8);
    g += p('M84 230 C120 228 140 222 160 210', '#3E7B2C', 4) + e(98, 236, 12, 8, '#7CC06E', '#3E7B2C', 2);
    g += p('M160 210 C190 120 300 60 420 50 C380 150 280 220 160 210 Z', '#3E7B2C', 3, '#9AD47F') + p('M160 210 Q300 130 420 50', '#2E6B22', 2.5);
    [[210, 175, 250, 120], [250, 150, 290, 92], [300, 120, 330, 72], [230, 165, 300, 190], [280, 135, 350, 150]].forEach(function(q){ g += ln(q[0], q[1], q[2], q[3], '#2E6B22', 1.5); });
    g += p('M84 238 q-20 12 -26 34', '#3E7B2C', 3, '#9AD47F') + p('M90 244 q14 18 34 22', '#3E7B2C', 3, '#9AD47F');
    g += c(92, 216, 7, '#E0B43A', '#8A6200', 2);
    g += lab(330, 100, 470, 60, 'Lamina (leaf blade)', { fs: 18 }) + lab(280, 140, 470, 120, 'Midrib + veins', { fs: 18 }) + lab(130, 222, 470, 180, 'Petiole', { fs: 18 });
    g += lab(92, 216, 120, 290, 'Axillary bud', { fs: 16 }) + lab(110, 262, 470, 240, 'Stipules', { fs: 18 }) + lab(84, 238, 470, 300, 'Leaf base', { fs: 18 });
    g += box(680, 20, 250, 300, '#F6F3FF', '#D9D2F2', 16, 2) + t(805, 50, 'Venation', { a: 'middle', fs: 19, fw: 800, c: C.v });
    g += e(745, 150, 45, 75, '#9AD47F', '#3E7B2C', 2) + ln(745, 78, 745, 222, '#2E6B22', 2);
    for(var i = 0; i < 4; i++) g += ln(745, 105 + i * 28, 718, 92 + i * 28, '#2E6B22', 1.2) + ln(745, 112 + i * 28, 772, 98 + i * 28, '#2E6B22', 1.2) + ln(728, 100 + i * 28, 724, 118 + i * 28, '#2E6B22', 1);
    g += e(865, 150, 22, 85, '#9AD47F', '#3E7B2C', 2);
    [-12, -6, 0, 6, 12].forEach(function(d){ g += p('M865 66 Q' + (865 + d * 1.6) + ' 150 865 234', '#2E6B22', 1.2); });
    g += t(745, 255, 'Reticulate', { a: 'middle', fs: 15, fw: 800 }) + t(745, 275, 'dicots', { a: 'middle', fs: 14, fw: 600, c: C.dim }) + t(865, 255, 'Parallel', { a: 'middle', fs: 15, fw: 800 }) + t(865, 275, 'monocots', { a: 'middle', fs: 14, fw: 600, c: C.dim });
    return g; })());

  F['c5-compound'] = svg(300, (function(){
    function lf(x, y, rot, s){ return e(x, y, 30 * s, 11 * s, '#9AD47F', '#3E7B2C', 2, rot); }
    var g = t(230, 26, 'PINNATE (neem)', { a: 'middle', fs: 20, fw: 800, c: C.g }) + p('M230 290 L230 50', '#3E7B2C', 4);
    for(var i = 0; i < 6; i++){ var y = 70 + i * 36; g += lf(196, y, -20, 1) + lf(264, y, 20, 1); }
    g += lab(232, 200, 330, 230, 'Rachis', { fs: 17 }) + t(230, 296, 'leaflets on a common axis', { a: 'middle', fs: 14, fw: 600, c: C.dim });
    g += t(700, 26, 'PALMATE (silk cotton)', { a: 'middle', fs: 20, fw: 800, c: C.v }) + p('M700 290 L700 170', '#3E7B2C', 4);
    [-80, -40, 0, 40, 80].forEach(function(d){ var r = (d - 90) * Math.PI / 180; g += e(700 + Math.cos(r) * 70, 170 + Math.sin(r) * 70, 58, 15, '#9AD47F', '#3E7B2C', 2, d - 90); });
    g += lab(700, 170, 800, 240, 'tip of petiole', { fs: 17 }) + t(700, 296, 'leaflets from one point', { a: 'middle', fs: 14, fw: 600, c: C.dim });
    return g; })());

  F['c5-phyllo'] = svg(290, (function(){
    function lf(x, y, rot){ return e(x, y, 34, 12, '#9AD47F', '#3E7B2C', 2, rot); }
    var g = '';
    [[150, 'ALTERNATE', '1 leaf per node', 'china rose, mustard, sunflower'], [470, 'OPPOSITE', '2 leaves per node', 'Calotropis, guava'], [790, 'WHORLED', '3+ leaves per node', 'Alstonia']].forEach(function(q, k){
      var x = q[0]; g += p('M' + x + ' 250 L' + x + ' 40', '#3E7B2C', 5);
      for(var i = 0; i < 4; i++){ var y = 70 + i * 50;
        if(k === 0) g += i % 2 ? lf(x - 34, y, 20) : lf(x + 34, y, -20);
        if(k === 1) g += lf(x - 34, y, 20) + lf(x + 34, y, -20);
        if(k === 2 && i < 3){ y = 75 + i * 65; g += lf(x - 34, y, 20) + lf(x + 34, y, -20) + e(x, y + 6, 12, 26, '#B8E3A6', '#3E7B2C', 2); }
        g += c(x, k === 2 ? 75 + Math.min(i, 2) * 65 : y, 4, '#2E6B22'); }
      g += t(x, 272, q[1], { a: 'middle', fs: 19, fw: 800, c: C.ink }) + t(x, 22, q[2], { a: 'middle', fs: 15, fw: 700, c: C.dim }) + t(x, 290, q[3], { a: 'middle', fs: 13, fw: 600, c: C.dim }); });
    return g; })());

  F['c5-inflo'] = svg(320, (function(){
    function fl(x, y, n, col){ return c(x, y, 17, col + '33', col, 2.5) + t(x, y + 6, n, { a: 'middle', fs: 15, fw: 800, c: col }); }
    var g = t(230, 26, 'RACEMOSE', { a: 'middle', fs: 21, fw: 800, c: C.g }) + p('M230 300 L230 50', '#3E7B2C', 4) + ar(230, 60, 230, 34, C.g, 3);
    [[1, 270], [2, 225], [3, 180], [4, 135], [5, 90]].forEach(function(q, i){ var s = i % 2 ? 1 : -1; g += ln(230, q[1], 230 + s * 50, q[1] - 14, '#3E7B2C', 2.5) + fl(230 + s * 68, q[1] - 18, q[0], C.g); });
    g += t(380, 140, 'axis keeps growing', { fs: 15, fw: 700, c: C.g }) + t(380, 165, 'oldest flower at base', { fs: 15, fw: 700, c: C.dim }) + t(380, 190, '= acropetal', { fs: 16, fw: 800, c: C.ink });
    g += t(700, 26, 'CYMOSE', { a: 'middle', fs: 21, fw: 800, c: C.r }) + p('M700 300 L700 80', '#3E7B2C', 4) + fl(700, 62, 1, C.r);
    g += p('M700 170 L640 120', '#3E7B2C', 3) + fl(628, 106, 2, C.r) + p('M700 170 L760 120', '#3E7B2C', 3) + fl(772, 106, 2, C.r);
    g += p('M640 120 L600 190', '#3E7B2C', 2) + fl(594, 206, 3, C.r) + p('M760 120 L800 190', '#3E7B2C', 2) + fl(806, 206, 3, C.r);
    g += t(860, 270, 'axis ends in a flower', { a: 'end', fs: 15, fw: 700, c: C.r }) + t(860, 294, '= basipetal', { a: 'end', fs: 16, fw: 800, c: C.ink });
    return g; })());

  F['c5-gyny'] = svg(300, (function(){
    var g = '';
    [[150, 'HYPOGYNOUS', 'ovary SUPERIOR', 'mustard, china rose, brinjal'], [470, 'PERIGYNOUS', 'ovary HALF INFERIOR', 'plum, rose, peach'], [790, 'EPIGYNOUS', 'ovary INFERIOR', 'guava, cucumber, sunflower ray florets']].forEach(function(q, k){
      var x = q[0], th = '#3E7B2C';
      g += p('M' + x + ' 250 L' + x + ' 200', th, 6);
      if(k === 0){ g += p('M' + (x - 60) + ' 200 Q' + x + ' 185 ' + (x + 60) + ' 200 Z', th, 3, '#CDEBC4') + e(x, 150, 28, 38, '#FFE3A8', '#B07A00', 3) + ln(x, 112, x, 70, '#B07A00', 3) + e(x, 66, 12, 6, '#FFE3A8', '#B07A00', 2);
        g += p('M' + (x - 55) + ' 198 q-30 -40 -20 -90', C.v, 3) + p('M' + (x + 55) + ' 198 q30 -40 20 -90', C.v, 3); }
      if(k === 1){ g += p('M' + (x - 80) + ' 120 Q' + (x - 70) + ' 205 ' + x + ' 205 Q' + (x + 70) + ' 205 ' + (x + 80) + ' 120', th, 4, '#CDEBC4') + e(x, 168, 26, 32, '#FFE3A8', '#B07A00', 3) + ln(x, 136, x, 80, '#B07A00', 3) + e(x, 76, 12, 6, '#FFE3A8', '#B07A00', 2);
        g += p('M' + (x - 80) + ' 120 q-20 -40 -5 -80', C.v, 3) + p('M' + (x + 80) + ' 120 q20 -40 5 -80', C.v, 3); }
      if(k === 2){ g += p('M' + (x - 40) + ' 140 Q' + (x - 45) + ' 205 ' + x + ' 205 Q' + (x + 45) + ' 205 ' + (x + 40) + ' 140 Z', th, 4, '#CDEBC4') + e(x, 168, 26, 28, '#FFE3A8', '#B07A00', 3) + ln(x, 140, x, 80, '#B07A00', 3) + e(x, 76, 12, 6, '#FFE3A8', '#B07A00', 2);
        g += p('M' + (x - 40) + ' 140 q-30 -40 -15 -90', C.v, 3) + p('M' + (x + 40) + ' 140 q30 -40 15 -90', C.v, 3); }
      g += t(x, 22, q[1], { a: 'middle', fs: 19, fw: 800, c: C.ink }) + t(x, 272, q[2], { a: 'middle', fs: 16, fw: 800, c: '#B07A00' }) + t(x, 294, q[3], { a: 'middle', fs: 13, fw: 600, c: C.dim }); });
    return g; })());

  F['c5-aest'] = svg(270, (function(){
    var g = '';
    function pet(cx, cy, a, over){ var r = a * Math.PI / 180, x = cx + Math.cos(r) * 52, y = cy + Math.sin(r) * 52; return e(x, y, 30, 12, over ? '#EFE9FF' : '#fff', C.v, 3, a + 90); }
    [[118, 'Valvate', 'just touch', 'Calotropis'], [353, 'Twisted', 'each overlaps the next', 'china rose, cotton'], [588, 'Imbricate', 'overlap, no order', 'Cassia, gulmohur'], [823, 'Vexillary', 'standard > wings > keel', 'pea, bean']].forEach(function(q, k){
      var cx = q[0], cy = 115;
      if(k === 0) for(var i = 0; i < 5; i++){ var a = -90 + i * 72, r = a * Math.PI / 180; g += p('M' + (cx + Math.cos(r - 0.6) * 60) + ' ' + (cy + Math.sin(r - 0.6) * 60) + ' A60 60 0 0 1 ' + (cx + Math.cos(r + 0.6) * 60) + ' ' + (cy + Math.sin(r + 0.6) * 60), C.v, 5); }
      if(k === 1) for(var j = 0; j < 5; j++){ var a2 = -90 + j * 72, r2 = a2 * Math.PI / 180; g += p('M' + (cx + Math.cos(r2 - 0.75) * 52) + ' ' + (cy + Math.sin(r2 - 0.75) * 52) + ' A62 62 0 0 1 ' + (cx + Math.cos(r2 + 0.75) * 66) + ' ' + (cy + Math.sin(r2 + 0.75) * 66), C.v, 5); }
      if(k === 2){ var ins = [0, 0, 1, 0, 1]; for(var m = 0; m < 5; m++){ var a3 = -90 + m * 72, r3 = a3 * Math.PI / 180, R1 = ins[m] ? 50 : 64; g += p('M' + (cx + Math.cos(r3 - 0.72) * R1) + ' ' + (cy + Math.sin(r3 - 0.72) * R1) + ' A' + R1 + ' ' + R1 + ' 0 0 1 ' + (cx + Math.cos(r3 + 0.72) * R1) + ' ' + (cy + Math.sin(r3 + 0.72) * R1), C.v, 5); } }
      if(k === 3){ g += p('M' + (cx - 72) + ' ' + (cy - 20) + ' A75 75 0 0 1 ' + (cx + 72) + ' ' + (cy - 20), C.o, 6) + t(cx, cy - 66, 'standard', { a: 'middle', fs: 13, fw: 700, c: C.o });
        g += p('M' + (cx - 58) + ' ' + (cy - 36) + ' A62 62 0 0 0 ' + (cx - 30) + ' ' + (cy + 52), C.b, 5) + p('M' + (cx + 58) + ' ' + (cy - 36) + ' A62 62 0 0 1 ' + (cx + 30) + ' ' + (cy + 52), C.b, 5);
        g += p('M' + (cx - 40) + ' ' + (cy + 30) + ' Q' + cx + ' ' + (cy + 62) + ' ' + (cx + 40) + ' ' + (cy + 30), C.r, 5) + t(cx, cy + 6, 'wings', { a: 'middle', fs: 13, fw: 700, c: C.b }) + t(cx, cy + 32, 'keel', { a: 'middle', fs: 13, fw: 700, c: C.r }); }
      g += t(cx, 220, q[1], { a: 'middle', fs: 19, fw: 800, c: C.ink }) + t(cx, 243, q[2], { a: 'middle', fs: 13, fw: 600, c: C.dim }) + t(cx, 264, q[3], { a: 'middle', fs: 14, fw: 700, it: 0, c: C.v }); });
    return g; })());

  F['c5-placenta'] = svg(280, (function(){
    var g = '', O = '#B07A00', ov = function(x, y){ return c(x, y, 7, '#FFE3A8', O, 2); };
    [[94, 'Marginal', 'pea'], [282, 'Axile', 'china rose, tomato, lemon'], [470, 'Parietal', 'mustard, Argemone'], [658, 'Free central', 'Dianthus, Primrose'], [846, 'Basal', 'sunflower, marigold']].forEach(function(q, k){
      var x = q[0], y = 110;
      if(k === 0){ g += e(x, y, 34, 75, '#FFF6E0', O, 3) + ln(x + 30, y - 60, x + 30, y + 60, O, 3); for(var i = 0; i < 5; i++) g += ov(x + 16, y - 50 + i * 25); }
      else { g += c(x, y, 66, '#FFF6E0', O, 3);
        if(k === 1){ g += ln(x - 66, y, x + 66, y, O, 3) + ln(x, y - 66, x, y + 66, O, 3) + c(x, y, 10, O); [[-18, -18], [18, -18], [-18, 18], [18, 18], [-34, -10], [34, 10], [10, -34], [-10, 34]].forEach(function(d){ g += ov(x + d[0], y + d[1]); }); }
        if(k === 2){ g += ln(x - 66, y, x + 66, y, O, 2, false, '6 4'); [[-50, -36], [-36, -50], [50, 36], [36, 50], [-50, 36], [50, -36]].forEach(function(d){ g += ov(x + d[0] * 0.95, y + d[1] * 0.95); }); }
        if(k === 3){ g += box(x - 8, y - 40, 16, 80, O, 'none', 6); [[-20, -30], [20, -30], [-20, 0], [20, 0], [-20, 30], [20, 30]].forEach(function(d){ g += ov(x + d[0], y + d[1]); }); }
        if(k === 4){ g += ln(x, y + 66, x, y + 20, O, 3) + e(x, y, 18, 24, '#FFE3A8', O, 3); } }
      g += t(x, 220, q[1], { a: 'middle', fs: 18, fw: 800, c: C.ink }) + tm(x, 252, q[2].replace(', ', ',|'), { fs: 13, fw: 600, c: C.dim }); });
    return g; })());

  F['c5-seed'] = svg(320, (function(){
    var g = t(220, 24, 'Dicot seed (bean / gram)', { a: 'middle', fs: 19, fw: 800, c: C.g });
    g += e(220, 160, 170, 115, '#F3E2C4', '#8A5A12', 4) + e(220, 160, 155, 100, '#FFF3DC', '#8A5A12', 2) + p('M220 62 L220 258', '#8A5A12', 2, null, false, '6 5');
    g += p('M180 130 C200 120 230 120 250 132 L240 150 C225 142 200 142 190 150 Z', C.g, 2, '#B8E3A6') + p('M240 140 l40 -14 l-6 14 Z', C.g, 2, '#7CC06E');
    g += lab(120, 200, 40, 300, 'Cotyledon', { fs: 16 }) + lab(275, 132, 360, 52, 'Plumule', { fs: 16 }) + lab(185, 145, 30, 60, 'Radicle', { fs: 16 });
    g += lab(345, 232, 300, 300, 'Seed coat', { fs: 15 });
    g += t(700, 24, 'Monocot seed (maize, V.S.)', { a: 'middle', fs: 19, fw: 800, c: C.o });
    g += p('M640 50 C720 40 800 90 810 170 C815 240 760 290 690 290 C640 290 600 260 595 200 C590 130 600 60 640 50 Z', '#8A5A12', 4, '#FFF0B8');
    g += p('M640 50 C720 40 800 90 810 170 C815 240 760 290 690 290', '#C99A06', 6);
    g += p('M600 170 C620 160 650 165 660 190 C665 225 640 265 610 260 C596 240 594 200 600 170 Z', C.g, 2.5, '#CDEBC4');
    g += e(625, 185, 9, 18, '#B8E3A6', C.g, 2) + e(622, 238, 9, 16, '#E9CFA0', '#8A5A12', 2);
    g += lab(740, 120, 826, 70, 'Endosperm', { fs: 15 }) + lab(805, 150, 826, 135, 'Aleurone', { fs: 15 }) + lab(650, 210, 826, 215, 'Scutellum', { fs: 15 });
    g += lab(625, 172, 560, 90, 'Coleoptile', { fs: 15, a: 'end' }) + lab(622, 250, 560, 300, 'Coleorhiza', { fs: 15, a: 'end' });
    return g; })());

  F['c5-floral'] = svg(330, (function(){
    var cx = 230, cy = 175, g = c(cx, 22, 7, C.ink) + t(cx + 16, 28, 'mother axis', { fs: 14, fw: 700, c: C.dim });
    for(var i = 0; i < 5; i++){ var a = (-90 + i * 72) * Math.PI / 180, b = (-54 + i * 72) * Math.PI / 180;
      g += p('M' + (cx + Math.cos(a - 0.3) * 130) + ' ' + (cy + Math.sin(a - 0.3) * 130) + ' A130 130 0 0 1 ' + (cx + Math.cos(a + 0.3) * 130) + ' ' + (cy + Math.sin(a + 0.3) * 130) + ' Q' + (cx + Math.cos(a) * 112) + ' ' + (cy + Math.sin(a) * 112) + ' ' + (cx + Math.cos(a - 0.3) * 130) + ' ' + (cy + Math.sin(a - 0.3) * 130), C.g, 3, '#CDEBC4');
      g += p('M' + (cx + Math.cos(b - 0.5) * 98) + ' ' + (cy + Math.sin(b - 0.5) * 98) + ' A98 98 0 0 1 ' + (cx + Math.cos(b + 0.5) * 98) + ' ' + (cy + Math.sin(b + 0.5) * 98), C.v, 6);
      g += e(cx + Math.cos(b) * 70, cy + Math.sin(b) * 70, 11, 16, '#FFE3A8', '#B07A00', 2.5, b * 180 / Math.PI + 90) + ln(cx + Math.cos(b) * 82, cy + Math.sin(b) * 82, cx + Math.cos(b) * 96, cy + Math.sin(b) * 96, '#B07A00', 2); }
    g += e(cx, cy, 30, 40, '#FFF6E0', C.r, 3, -30) + ln(cx - 20, cy - 34, cx + 20, cy + 34, C.r, 2) + c(cx - 10, cy + 6, 5, '#FFE3A8', C.r, 1.5) + c(cx + 10, cy - 6, 5, '#FFE3A8', C.r, 1.5);
    g += t(470, 60, 'Solanaceae floral diagram', { fs: 20, fw: 800, c: C.ink });
    [['Calyx', '5 united sepals, persistent, valvate', C.g], ['Corolla', '5 united petals, valvate', C.v], ['Androecium', '5 stamens, epipetalous', '#B07A00'], ['Gynoecium', '2 carpels, syncarpous, superior, axile', C.r]].forEach(function(q, k){
      var y = 105 + k * 52; g += c(482, y - 6, 9, q[2]) + t(500, y, q[0], { fs: 18, fw: 800, c: q[2] }) + t(500, y + 22, q[1], { fs: 14, fw: 600, c: C.dim }); });
    return g + t(470, 320, 'Bicarpellary ovary placed obliquely', { fs: 15, fw: 700, c: C.r }); })());

  /* ---------- Ch 6 Anatomy of Flowering Plants ---------- */
  F['c6-stoma'] = svg(300, (function(){
    var g = '', G = '#2E7D32';
    function cells(cx){ var r = ''; for(var i = 0; i < 4; i++) for(var j = 0; j < 3; j++) r += box(cx - 190 + i * 95, 40 + j * 80, 95, 80, '#F4FBF0', '#B9DDB0', 0, 1.5); return r; }
    g += cells(230) + cells(700);
    g += p('M230 90 C190 100 185 200 230 210 C215 190 215 110 230 90 Z', G, 3, '#7CC06E') + p('M230 90 C270 100 275 200 230 210 C245 190 245 110 230 90 Z', G, 3, '#7CC06E');
    for(var k = 0; k < 4; k++) g += c(205 + (k % 2) * 50, 120 + Math.floor(k / 2) * 55, 5, '#2E7D32');
    g += e(230, 150, 9, 52, '#fff', G, 1.5);
    g += t(230, 280, 'Bean-shaped guard cells', { a: 'middle', fs: 18, fw: 800, c: C.ink }) + t(230, 25, 'most plants', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    g += p('M680 95 L680 205 L700 205 L700 175 L692 150 L700 125 L700 95 Z', G, 3, '#7CC06E') + p('M720 95 L720 205 L700 205 L700 175 L708 150 L700 125 L700 95 Z', G, 3, '#7CC06E');
    g += p('M660 80 h20 v140 h-20 Z M720 80 h20 v140 h-20 Z', '#8A84A8', 2, '#E7F3E2');
    g += t(700, 280, 'Dumb-bell guard cells', { a: 'middle', fs: 18, fw: 800, c: C.ink }) + t(700, 25, 'grasses', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    g += lab(230, 150, 340, 120, 'Stomatal pore', { fs: 15 }) + lab(205, 120, 340, 70, 'Guard cell + chloroplasts', { fs: 15 }) + lab(670, 200, 590, 235, 'Subsidiary cell', { fs: 15, a: 'end' });
    return g; })());

  F['c6-vb'] = svg(290, (function(){
    var g = '', X = C.r, P = C.b;
    /* radial */
    g += c(150, 135, 100, '#F6F3FF', '#B5AECB', 2);
    [0, 90, 180, 270].forEach(function(d){ var r = d * Math.PI / 180; g += c(150 + Math.cos(r) * 55, 135 + Math.sin(r) * 55, 22, X + '33', X, 3); });
    [45, 135, 225, 315].forEach(function(d){ var r = d * Math.PI / 180; g += c(150 + Math.cos(r) * 55, 135 + Math.sin(r) * 55, 20, P + '33', P, 3); });
    g += t(150, 262, 'RADIAL', { a: 'middle', fs: 19, fw: 800, c: C.ink }) + t(150, 284, 'different radii: roots', { a: 'middle', fs: 14, fw: 600, c: C.dim });
    /* conjoint closed */
    g += e(470, 135, 80, 100, '#F6F3FF', '#7A6E9E', 4) + e(470, 85, 55, 32, P + '33', P, 3) + e(470, 165, 55, 45, X + '33', X, 3);
    g += t(470, 90, 'phloem', { a: 'middle', fs: 15, fw: 700, c: P }) + t(470, 172, 'xylem', { a: 'middle', fs: 15, fw: 700, c: X });
    g += t(470, 262, 'CONJOINT CLOSED', { a: 'middle', fs: 19, fw: 800, c: C.ink }) + t(470, 284, 'no cambium: monocots', { a: 'middle', fs: 14, fw: 600, c: C.dim });
    /* conjoint open */
    g += e(790, 135, 80, 100, '#F6F3FF', '#B5AECB', 2) + e(790, 78, 55, 30, P + '33', P, 3) + box(735, 118, 110, 16, '#F2D78A', '#B07A00', 4, 2) + e(790, 175, 55, 40, X + '33', X, 3);
    g += t(790, 84, 'phloem', { a: 'middle', fs: 15, fw: 700, c: P }) + t(790, 182, 'xylem', { a: 'middle', fs: 15, fw: 700, c: X }) + lab(845, 126, 932, 30, 'cambium', { fs: 15, c: '#8A6200', a: 'end' });
    g += t(790, 262, 'CONJOINT OPEN', { a: 'middle', fs: 19, fw: 800, c: C.ink }) + t(790, 284, 'cambium: dicot stems', { a: 'middle', fs: 14, fw: 600, c: C.dim });
    return g; })());

  /* straight leader: dot at (px,y), horizontal line to the label at lx (labels never cross) */
  function hl(px, y, lx, s, o){ o = o || {}; var end = o.a === 'end'; return c(px, y, 4, C.ink) + ln(px, y, lx + (end ? 8 : -8), y, C.ink, 1.8) + t(lx, y + 6, s, { fs: o.fs || 16, fw: 700, c: o.c, a: end ? 'end' : null }); }

  F['c6-roots'] = svg(320, (function(){
    function root(cx, n, pith){ var g = c(cx, 150, 135, '#F4FBF0', C.g, 3) + c(cx, 150, 75, '#FFF6D6', '#C99A06', 3) + c(cx, 150, 68, '#fff', '#E0B43A', 2);
      for(var i = 0; i < 18; i++){ var a = (i * 20 + 10) * Math.PI / 180; g += ln(cx + Math.cos(a) * 135, 150 + Math.sin(a) * 135, cx + Math.cos(a) * 150, 150 + Math.sin(a) * 150, C.g, 2); }
      for(var k = 0; k < n; k++){ var b = k * 2 * Math.PI / n, b2 = b + Math.PI / n; g += c(cx + Math.cos(b) * 48, 150 + Math.sin(b) * 48, n > 4 ? 9 : 13, C.r + '44', C.r, 2.5) + c(cx + Math.cos(b2) * 48, 150 + Math.sin(b2) * 48, n > 4 ? 7 : 10, C.b + '44', C.b, 2); }
      return g + c(cx, 150, pith, '#EFE9FF', C.v, 2); }
    var g = root(220, 4, 14) + t(220, 312, 'DICOT root: 2–4 xylem patches, small pith', { a: 'middle', fs: 16, fw: 800, c: C.ink });
    g += root(700, 8, 30) + t(700, 312, 'MONOCOT root: >6 (polyarch), large pith', { a: 'middle', fs: 16, fw: 800, c: C.ink });
    var R = function(r, y){ return 220 + Math.sqrt(r * r - (y - 150) * (y - 150)); };
    g += hl(R(105, 62), 62, 400, 'Cortex') + hl(R(75, 92), 92, 400, '<tspan fill="#8A6200">Endodermis</tspan>') + hl(R(68, 122), 122, 400, 'Pericycle');
    g += hl(281, 150, 400, '<tspan fill="#D8344F">Xylem</tspan>') + hl(254 + 10, 184, 400, '<tspan fill="#2C6BD6">Phloem</tspan>') + hl(R(135, 250), 250, 400, 'Epiblema');
    return g; })());

  F['c6-stems'] = svg(320, (function(){
    function vb(x, y, s){ return e(x, y, 13 * s, 17 * s, '#fff', '#7A6E9E', 2) + e(x, y - 7 * s, 9 * s, 6 * s, C.b + '55', 'none') + e(x, y + 5 * s, 9 * s, 7 * s, C.r + '55', 'none'); }
    var g = c(220, 150, 135, '#F4FBF0', C.g, 3) + c(220, 150, 122, 'none', '#7CC06E', 7);
    for(var i = 0; i < 12; i++){ var a = i * 30 * Math.PI / 180, x = 220 + Math.cos(a) * 82, y = 150 + Math.sin(a) * 82; g += '<g transform="rotate(' + (i * 30 + 90) + ' ' + x + ' ' + y + ')">' + vb(x, y, 1.1) + '</g>'; }
    g += t(220, 312, 'DICOT stem: bundles in a RING', { a: 'middle', fs: 16, fw: 800, c: C.ink }) + t(220, 156, 'pith', { a: 'middle', fs: 15, fw: 700, c: C.dim });
    g += c(700, 150, 135, '#FFFBEA', C.g, 3) + c(700, 150, 124, 'none', '#C99A06', 6);
    /* scattered bundles: evenly spread, none overlapping; peripheral ones smaller (NCERT) */
    var r = rnd(5), B = [], tries = 0;
    while(B.length < 30 && tries < 6000){ tries++;
      var rr = Math.sqrt(r()) * 100, aa = r() * Math.PI * 2, s = 0.6 + (1 - rr / 100) * 0.5, bx = 700 + Math.cos(aa) * rr, by = 150 + Math.sin(aa) * rr, ok = true;
      for(var j = 0; j < B.length; j++){ var dx = bx - B[j][0], dy = by - B[j][1]; if(Math.sqrt(dx * dx + dy * dy) < 17 * (s + B[j][2]) + 8){ ok = false; break; } }
      if(ok && rr + 17 * s < 112) B.push([bx, by, s]); }
    B.forEach(function(b){ g += vb(b[0], b[1], b[2]); });
    g += t(700, 312, 'MONOCOT stem: SCATTERED bundles', { a: 'middle', fs: 16, fw: 800, c: C.ink });
    g += hl(220 + Math.sqrt(122 * 122 - 70 * 70), 80, 386, 'Collenchyma', { fs: 15 }) + t(386, 106, 'hypodermis', { fs: 15, fw: 700 });
    g += hl(700 - Math.sqrt(124 * 124 - 80 * 80), 230, 540, 'Sclerenchyma', { fs: 15, a: 'end' }) + t(540, 256, 'hypodermis', { fs: 15, fw: 700, a: 'end' });
    return g; })());

  F['c6-leaf'] = svg(320, (function(){
    var W = 600, g = box(30, 30, W, 10, '#FFE9A8', '#E0B43A', 2, 1.5), VX = 520, VY = 204;
    for(var i = 0; i < 15; i++) g += box(30 + i * 40, 40, 40, 26, '#F4FBF0', '#9CCB8E', 0, 1.5);
    for(var j = 0; j < 20; j++){ g += box(32 + j * 30, 68, 26, 80, '#BDE6AA', '#4F9A3E', 10, 1.5); for(var k = 0; k < 4; k++) g += c(45 + j * 30, 83 + k * 18, 3.2, '#2E7D32'); }
    /* spongy cells: even, jittered grid with air spaces; kept clear of the bundle and of the label lines */
    var r = rnd(9);
    for(var row = 0; row < 3; row++) for(var col = 0; col < 14; col++){
      var x = 52 + col * 42 + (row % 2) * 21 + (r() - 0.5) * 8, y = 172 + row * 30 + (r() - 0.5) * 6;
      if(x > 612) continue;
      var dx = x - VX, dy = y - VY; if(Math.sqrt(dx * dx + dy * dy) < 62) continue;
      if(x > VX && Math.abs(y - VY) < 18) continue;
      g += e(x, y, 17, 11, '#D6F0C8', '#4F9A3E', 1.5, (r() - 0.5) * 50); }
    g += c(VX, VY, 36, '#F6F3FF', '#7A6E9E', 5) + e(VX, VY - 10, 22, 12, C.r + '66', 'none') + e(VX, VY + 14, 20, 9, C.b + '66', 'none');
    for(var n = 0; n < 15; n++) if(n !== 13) g += box(30 + n * 40, 250, 40, 26, '#F4FBF0', '#9CCB8E', 0, 1.5);
    g += box(550, 250, 40, 26, '#F4FBF0', '#9CCB8E', 0, 1.5) + p('M555 276 q15 -16 30 0 q-15 16 -30 0 Z', '#2E7D32', 2, '#7CC06E');
    g += p('M150 276 q15 -14 30 0 q-15 14 -30 0 Z', '#2E7D32', 2, '#7CC06E');
    g += box(30, 276, W, 10, '#FFE9A8', '#E0B43A', 2, 1.5);
    g += hl(624, 34, 660, 'Cuticle') + hl(612, 56, 660, 'Upper (adaxial) epidermis') + hl(606, 108, 660, '<tspan fill="#2E7D32">Palisade</tspan>: tall, vertical');
    g += hl(588, 172, 660, '<tspan fill="#2E7D32">Spongy</tspan>: loose, air spaces') + hl(VX + 36, VY, 660, '<tspan fill="#7A6E9E">Vascular bundle</tspan> + sheath');
    g += hl(612, 263, 660, 'Lower (abaxial) epidermis') + c(570, 276, 4, C.ink) + p('M570 276 L570 302 L652 302', C.ink, 1.8) + t(660, 308, '<tspan fill="#2E7D32">Stoma</tspan>: more on the lower side', { fs: 16, fw: 700 });
    return g; })());
})();

