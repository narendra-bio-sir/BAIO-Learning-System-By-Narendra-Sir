/* Drawn diagrams for the I PUC carousels (new two-box style). Labels follow NCERT Class XI (2026-27 reprint).
   Names are '<chapter>-<what>', e.g. FIGS['c1-name']. Uses the helpers in figs-kit.js. */
(function(){
  var F = window.FIGS, K = F.K, C = K.C, t = K.t, tm = K.tm, box = K.box, node = K.node, ln = K.ln, ar = K.ar, p = K.p, c = K.c, e = K.e, lab = K.lab, svg = K.svg;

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
})();
