/* Diagram Drill · I PUC Biology Unit 1 (Diversity in the Living World: NCERT XI Ch 2, 3, 4).
   Labels and notes follow the NCERT Class XI text (2026-27 reprint). Every PYQ tag is a question in the app's
   NEET/KCET banks (pyq/*.js) that asks about that labelled part. Coordinates are slide pixels (1080x1350). */
(function(){
  /* small drawing helpers */
  function circ(x, y, r, f, s, w){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function line(x1, y1, x2, y2, s, w, ex){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round"' + (ex || '') + '/>'; }
  function path(d, f, s, w, ex){ return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2) + '"' : '') + ' stroke-linecap="round" stroke-linejoin="round"' + (ex || '') + '/>'; }
  var INK = '#1E1442', HY = '#8D6E63';

  /* ---------- Slide 2: three fungi ---------- */
  function sporangium(x, y, r){
    var g = circ(x, y, r, '#5D4037', '#3E2723', 3);
    for (var i = 0; i < 14; i++){ var a = i * 2.4, d = (i % 3 + 1) * r / 4; g += circ(x + Math.cos(a) * d, y + Math.sin(a) * d, 4, '#BCAAA4'); }
    return g;
  }
  var mucor = path('M90,522 C150,510 200,532 260,520 S380,512 465,524', '', HY, 7) +
    [250, 330, 410].map(function(x){ return path('M' + x + ',522 l-10,30 M' + x + ',522 l4,34 M' + x + ',522 l14,26', '', HY, 3); }).join('') +
    line(250, 520, 250, 384, HY, 7) + line(330, 520, 330, 342, HY, 7) + line(410, 520, 410, 399, HY, 7) +
    sporangium(250, 352, 34) + sporangium(330, 310, 36) + sporangium(410, 367, 33);

  var asp = path('M90,842 L465,842', '', HY, 7) + [130, 190, 250, 400, 450].map(function(x){ return line(x, 834, x, 850, '#5D4037', 3); }).join('') +
    line(330, 842, 330, 694, HY, 8) + circ(330, 676, 24, '#A5D6A7', '#2E7D32', 3);
  for (var k = 0; k < 11; k++){
    var an = Math.PI + k * Math.PI / 10;
    for (var j = 0; j < 4; j++){ var d2 = 34 + j * 17; asp += circ(330 + Math.cos(an) * d2, 676 + Math.sin(an) * d2, 8, j % 2 ? '#81C784' : '#66BB6A', '#2E7D32', 2); }
  }

  var aga = path('M80,1172 L470,1172', '', '#8D6E63', 4) +
    path('M200,1172 c-20,14 -40,10 -60,22 M260,1172 c10,18 30,14 40,28 M330,1172 c-10,16 -30,18 -36,30', '', HY, 3) +
    path('M306,1044 L302,1172 L338,1172 L332,1044 Z', '#F3E5D0', '#8D6E63', 3) +
    path('M226,1044 C230,982 274,956 320,956 C368,956 410,982 414,1044 Z', '#C08A5B', '#6D4C41', 3) +
    path('M234,1044 L406,1044 L394,1060 L246,1060 Z', '#E8C9A0', '#8D6E63', 2) +
    [254, 276, 298, 344, 366, 388].map(function(x){ return line(x, 1046, x + (x < 320 ? 3 : -3), 1058, '#8D6E63', 2); }).join('') +
    /* magnified basidium */
    circ(430, 1118, 48, '#FFF8E7', '#C08A5B', 3) + line(384, 1060, 404, 1080, '#C08A5B', 2, ' stroke-dasharray="6 6"') +
    path('M422,1158 C416,1132 416,1106 430,1096 C444,1106 444,1132 438,1158 Z', '#E8C9A0', '#6D4C41', 2) +
    [[414, 1082], [424, 1076], [436, 1076], [446, 1082]].map(function(p){ return line(430, 1098, p[0], p[1] + 6, '#6D4C41', 2) + circ(p[0], p[1], 6, '#6D4C41'); }).join('');

  /* ---------- Slide 3: moss ---------- */
  var mossLeaves = '';
  for (var m = 0; m < 9; m++){
    var yy = 1118 - m * 26, side = m % 2 ? -1 : 1, len = 74 - m * 5;
    mossLeaves += path('M470,' + yy + ' q' + (side * len * .45) + ',-' + (len * .55) + ' ' + (side * len) + ',-' + (len * .62) + ' q-' + (side * len * .45) + ',' + (len * .32) + ' -' + (side * len) + ',' + (len * .62) + 'Z', m % 3 ? '#66BB6A' : '#81C784', '#2E7D32', 2.5);
  }
  var moss = path('M90,1138 L560,1138', '', '#8D6E63', 4) +
    [-34, -18, -4, 10, 24, 38].map(function(dx, i){ return path('M470,1138 q' + (dx * .5) + ',22 ' + dx + ',' + (36 + i % 3 * 8) + ' m0,0 l' + (dx > 0 ? 6 : -6) + ',10', '', '#6D4C41', 2.5); }).join('') +
    line(470, 1138, 470, 900, '#558B2F', 8) + mossLeaves +
    path('M470,904 C468,760 480,560 540,436', '', '#C49A3A', 6) +
    path('M470,904 m-7,0 a7,10 0 1,0 14,0 a7,10 0 1,0 -14,0', '#C49A3A', '#8D6E3A', 2) +
    '<g transform="rotate(-28 572 398)">' + '<ellipse cx="572" cy="398" rx="58" ry="25" fill="#E0A458" stroke="#8D5A1E" stroke-width="3"/>' +
      path('M628,384 q14,14 0,28 Z', '#B8763A', '#8D5A1E', 2) + path('M536,398 q36,-8 72,0', '', '#B8763A', 2) + '</g>' +
    /* protonema */
    '<rect x="66" y="284" width="340" height="250" rx="22" fill="#F1F8E9" stroke="#AED581" stroke-width="2.5"/>' +
    path('M92,470 L150,458 L210,472 L270,452 L330,468 L388,456', '', '#43A047', 8) +
    path('M150,458 L172,410 L206,392 M270,452 L262,404 L290,372 M330,468 L352,500 M210,472 L196,508', '', '#43A047', 6) +
    [118, 180, 240, 300, 360].map(function(x){ return line(x, 452, x + 4, 474, '#1B5E20', 2); }).join('') +
    path('M290,372 q-10,-26 0,-44 q10,18 0,44 M290,372 q-24,-14 -28,-34 q22,8 28,34 M290,372 q24,-14 28,-34 q-22,8 -28,34', '#7CB342', '#33691E', 2) +
    path('M206,392 c4,-10 10,-14 18,-14', '', '#43A047', 5);

  /* ---------- Slide 4: Cycas and Pinus ---------- */
  var cyc = path('M70,690 L470,690', '', '#8D6E63', 4) + path('M314,690 L318,470 L342,470 L346,690 Z', '#A1887F', '#5D4037', 3);
  for (var c1 = 0; c1 < 8; c1++){ cyc += path('M316,' + (680 - c1 * 27) + ' l14,-12 l14,12 l-14,12 Z', 'none', '#5D4037', 1.5); }
  [[-150, 60], [-120, -10], [-60, -60], [0, -80], [60, -60], [120, -10], [150, 60]].forEach(function(e){
    var sx = 330, sy = 470, ex = sx + e[0], ey = sy + e[1], cx = sx + e[0] * .45, cy = sy + Math.min(e[1], 0) - 70;
    cyc += path('M' + sx + ',' + sy + ' Q' + cx + ',' + cy + ' ' + ex + ',' + ey, '', '#2E7D32', 4);
    for (var t = .18; t < .98; t += .11){
      var px = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex, py = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey;
      cyc += line(px, py, px - 14, py + 14, '#43A047', 3.5) + line(px, py, px + 14, py + 14, '#43A047', 3.5);
    }
  });
  cyc += path('M330,690 L330,722', '', '#8D6E63', 5) +
    [[290, 698], [366, 700], [306, 706]].map(function(p){ return circ(p[0], p[1], 9, '#4DB6AC', '#00796B', 2) + circ(p[0] - 9, p[1] + 3, 7, '#4DB6AC', '#00796B', 2) + circ(p[0] + 9, p[1] + 4, 7, '#4DB6AC', '#00796B', 2); }).join('');

  var pin = path('M70,1160 L470,1160', '', '#8D6E63', 4) + path('M318,1160 L324,800 L336,800 L342,1160 Z', '#8D6E63', '#5D4037', 3);
  [[820, 62], [880, 94], [945, 126], [1010, 158], [1075, 184]].forEach(function(tr){
    pin += path('M330,' + (tr[0] - 50) + ' L' + (330 - tr[1]) + ',' + (tr[0] + 22) + ' L' + (330 + tr[1]) + ',' + (tr[0] + 22) + ' Z', '#2E7D32', '#1B5E20', 2.5);
    for (var nx = -tr[1] + 14; nx < tr[1]; nx += 16) pin += line(330 + nx, tr[0] + 22, 330 + nx * 1.05, tr[0] + 32, '#1B5E20', 2);
  });
  pin += '<ellipse cx="262" cy="1118" rx="12" ry="20" fill="#A0522D" stroke="#5D3A1A" stroke-width="2"/>' + '<ellipse cx="402" cy="1050" rx="12" ry="20" fill="#A0522D" stroke="#5D3A1A" stroke-width="2"/>' +
    path('M256,1106 l12,0 M254,1118 l16,0 M256,1130 l12,0 M396,1038 l12,0 M394,1050 l16,0 M396,1062 l12,0', '', '#5D3A1A', 1.5) +
    [[212, 1000], [222, 1004], [446, 1124], [436, 1128]].map(function(p){ return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4" ry="8" fill="#E6C15A" stroke="#9E7C1C" stroke-width="1.5"/>'; }).join('') +
    path('M330,1160 C320,1180 300,1190 280,1196 M330,1160 C344,1182 362,1188 384,1194 M330,1160 L330,1204', '', '#8D6E63', 3) +
    [[282, 1196], [384, 1194], [330, 1204]].map(function(p){ return circ(p[0], p[1], 9, 'none', '#F57C00', 2.5) + circ(p[0], p[1], 3, '#F57C00'); }).join('');

  /* ---------- Slide 5: sponge ---------- */
  var OUT = 'M298,330 C270,520 236,820 296,1080 L464,1080 C524,820 490,520 462,330 Z';
  var INN = 'M334,336 C318,520 296,800 338,1030 L422,1030 C464,800 442,520 426,336 Z';
  var spg = path('M150,1080 L610,1080 L590,1120 L170,1120 Z', '#B0BEC5', '#78909C', 3) +
    path(OUT, '#F6D58E', '#B8860B', 4) + path(INN, '#E3F2FD', '#90A4AE', 2);
  for (var cc = 0; cc < 26; cc++){
    var tt = cc / 25, lx = 334 - 16 * Math.sin(Math.PI * tt) - 12 * tt + (tt > .85 ? (tt - .85) * 200 : 0), yv = 350 + tt * 670;
    spg += circ(lx + 5, yv, 5, '#7E57C2') + line(lx + 9, yv, lx + 22, yv - 4, '#7E57C2', 1.6);
    spg += circ(760 - lx - 5, yv, 5, '#7E57C2') + line(760 - lx - 9, yv, 760 - lx - 22, yv - 4, '#7E57C2', 1.6);
  }
  [[440], [600], [760], [920]].forEach(function(r){
    var y = r[0], xl = y < 700 ? 262 - (y - 440) * .06 : 250 + (y - 760) * .08, xr = 760 - xl;
    spg += '<ellipse cx="' + (xl + 22) + '" cy="' + y + '" rx="7" ry="12" fill="#5D4037"/>' + '<ellipse cx="' + (xr - 22) + '" cy="' + y + '" rx="7" ry="12" fill="#5D4037"/>';
    spg += line(xl - 30, y, xl + 64, y, '#1E88E5', 4, ' marker-end="url(#bw)"') + line(xr + 30, y, xr - 64, y, '#1E88E5', 4, ' marker-end="url(#bw)"');
  });
  spg += line(380, 600, 380, 262, '#1E88E5', 7, ' marker-end="url(#bw)"') + line(350, 820, 368, 640, '#1E88E5', 4, ' marker-end="url(#bw)" stroke-dasharray="8 8"') + line(410, 820, 392, 640, '#1E88E5', 4, ' marker-end="url(#bw)" stroke-dasharray="8 8"');
  [[304, 330, 288, 290], [318, 331, 310, 288], [456, 330, 474, 290], [442, 331, 450, 288]].forEach(function(s){ spg += line(s[0], s[1], s[2], s[3], '#8D6E3A', 3); });
  /* triradiate spicules in the wall */
  [[272, 520], [262, 680], [268, 860], [282, 1000], [488, 520], [498, 680], [492, 860], [478, 994]].forEach(function(q, i){
    var a0 = i * .7; for (var r = 0; r < 3; r++){ var a = a0 + r * 2.094; spg += line(q[0], q[1], q[0] + Math.cos(a) * 13, q[1] + Math.sin(a) * 13, '#8D6E3A', 3); } });
  spg = '<defs><marker id="bw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1E88E5"/></marker></defs>' + spg;

  /* ---------- Slide 6: comb jelly ---------- */
  var cj = '<defs><radialGradient id="jg" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#CFE8FB"/></radialGradient>' +
    '<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#B2FFF0" stop-opacity=".9"/><stop offset="1" stop-color="#B2FFF0" stop-opacity="0"/></radialGradient></defs>' +
    '<ellipse cx="380" cy="640" rx="250" ry="290" fill="url(#glow)"/>' +
    '<ellipse cx="380" cy="640" rx="170" ry="230" fill="url(#jg)" stroke="#64B5F6" stroke-width="4"/>';
  [-0.88, -0.5, 0, 0.5, 0.88].forEach(function(f){
    var cx = 380 + f * 170 * 1.33;
    cj += path('M380,412 Q' + cx + ',640 380,868', '', '#CE93D8', 3);
    for (var s2 = .12; s2 < .9; s2 += .075){
      var x0 = (1 - s2) * (1 - s2) * 380 + 2 * (1 - s2) * s2 * cx + s2 * s2 * 380, y0 = (1 - s2) * (1 - s2) * 412 + 2 * (1 - s2) * s2 * 640 + s2 * s2 * 868;
      var dx = 2 * (1 - s2) * (cx - 380) + 2 * s2 * (380 - cx), dy = 2 * (1 - s2) * 228 + 2 * s2 * 228, L = Math.sqrt(dx * dx + dy * dy);
      cj += line(x0 - dy / L * 10, y0 + dx / L * 10, x0 + dy / L * 10, y0 - dx / L * 10, ['#AB47BC', '#42A5F5', '#26A69A', '#FFB300'][Math.round(s2 * 13) % 4], 4);
    }
  });
  cj += path('M368,868 q12,10 24,0', '', '#5E35B1', 4) + circ(380, 414, 9, '#FFD54F', '#F9A825', 2) +
    '<ellipse cx="282" cy="700" rx="12" ry="26" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2"/>' + '<ellipse cx="478" cy="700" rx="12" ry="26" fill="#E1BEE7" stroke="#8E24AA" stroke-width="2"/>' +
    path('M282,726 C240,800 190,870 196,950 S250,1040 226,1076', '', '#8E24AA', 3.5) + path('M478,726 C520,810 576,870 566,950 S510,1030 536,1076', '', '#8E24AA', 3.5);
  [[214, 880], [198, 940], [214, 1000], [238, 1046], [550, 890], [566, 950], [548, 1004], [524, 1046]].forEach(function(p, i){
    var s = i < 4 ? -1 : 1; cj += path('M' + p[0] + ',' + p[1] + ' q' + (s * 20) + ',8 ' + (s * 34) + ',30', '', '#BA68C8', 2.5);
  });

  /* ---------- Slide 7: chordate ---------- */
  var cho = path('M110,525 C110,455 160,420 260,414 L880,446 C930,450 972,476 996,505 C972,528 930,560 880,566 L260,640 C160,640 110,595 110,525 Z', '#FFF3E0', '#8D6E63', 4) +
    path('M176,452 L950,484', '', '#283593', 17) + path('M176,452 L950,484', '', '#C5CAE9', 5) +
    path('M184,478 L944,500', '', '#C2185B', 13) + path('M184,478 L944,500', '', '#F48FB1', 8) +
    path('M118,530 C160,508 220,505 430,520 C520,526 620,532 726,544 C620,556 520,574 430,590 C260,600 170,590 118,530 Z', '#FFCC80', '#E65100', 3) +
    circ(726, 544, 7, '#BF360C') +
    [190, 225, 260, 295, 330, 365].map(function(x){ return '<ellipse cx="' + x + '" cy="549" rx="9" ry="22" fill="#FFFFFF" stroke="#E65100" stroke-width="2.5"/>'; }).join('') +
    '<ellipse cx="304" cy="612" rx="24" ry="13" fill="#E53935" stroke="#B71C1C" stroke-width="2"/>' + path('M282,612 L262,612 M326,612 L350,610', '', '#B71C1C', 4) +
    path('M734,592 L734,606 L992,606 L992,592 M863,606 L863,622', '', INK, 2.6);

  window.DC['pu1-unit1'] = {
    series: 'Diagram Drill', by: 'Narendra Sir', org: 'BAIO Learning System',
    title: 'I PUC Biology · Unit 1 · Diversity in the Living World',
    slides: [
      { type: 'cover', a: '6 NCERT<br>diagrams.', b: 'Can you label<br>every part?',
        p: 'I PUC Biology, Unit 1, with <b>NEET & KCET PYQ</b> tags.',
        list: ['Three kinds of fungi', 'Moss (<i>Funaria</i>)', '<i>Cycas</i> & <i>Pinus</i>', 'Sponge canal system', 'Comb jelly', 'Chordate body plan'] },

      { t: 'Three Kinds of Fungi', ch: 'Biological Classification', chn: 'I PUC · CHAPTER 2', svg: mucor + asp + aga,
        panels: [{ x: 70, y: 262, w: 170, h: '(a) <i>Mucor</i>', p: 'Phycomycetes' }, { x: 70, y: 580, w: 230, h: '(b) <i>Aspergillus</i>', p: 'Ascomycetes' }, { x: 70, y: 900, w: 230, h: '(c) <i>Agaricus</i>', p: 'Basidiomycetes' }],
        arrows: [[516, 300, 446, 350], [516, 462, 466, 524], [516, 616, 396, 640], [516, 770, 338, 770], [516, 936, 408, 1000], [516, 1076, 480, 1104]],
        labels: [
          { x: 530, y: 270, w: 490, h: 'Sporangium', p: 'Asexual spores (**sporangiospores**) form **inside** it: endogenous.' },
          { x: 530, y: 410, w: 490, h: 'Mycelium', p: '**Aseptate, coenocytic** hyphae. Phycomycetes: _Mucor, Rhizopus, Albugo_.', tag: 'NEET 2024' },
          { x: 530, y: 584, w: 490, h: 'Conidia', p: 'Asexual spores made **outside**, in chains on the conidiophore: exogenous.', tag: 'NEET 2019' },
          { x: 530, y: 740, w: 490, h: 'Conidiophore', p: 'Special hypha bearing the conidia. Mycelium is **branched and septate**.' },
          { x: 530, y: 902, w: 490, h: 'Basidiocarp', p: 'The mushroom you see: the fruiting body where the basidia are arranged.' },
          { x: 530, y: 1046, w: 490, h: 'Basidiospores', p: '**Four** on each basidium, made **outside** after karyogamy and meiosis.', tag: 'NEET 2018' }] },

      { t: 'Moss: <i>Funaria</i>', ch: 'Plant Kingdom', chn: 'I PUC · CHAPTER 3', svg: moss,
        arrows: [[656, 318, 618, 378], [656, 532, 506, 560], [656, 760, 482, 900], [656, 960, 528, 986], [656, 1150, 512, 1168]],
        labels: [
          { x: 70, y: 548, w: 340, h: 'Protonema', p: '**First stage**, grows directly from a spore: creeping, green, branched, filamentous.', tag: 'NEET 2023' },
          { x: 70, y: 860, w: 340, h: 'Not in mosses', p: '**Gemmae** (asexual buds in gemma cups) are found in some **liverworts**, like _Marchantia_.', tag: 'NEET 2021' },
          { x: 670, y: 290, w: 350, h: 'Capsule', p: 'Contains spores, formed after **meiosis**.' },
          { x: 670, y: 504, w: 350, h: 'Seta', p: 'Stalk that raises the capsule.' },
          { x: 670, y: 690, w: 350, h: 'Foot', p: 'Sporophyte = **foot, seta, capsule**; it grows on the gametophyte.', tag: 'KCET 2026' },
          { x: 670, y: 930, w: 350, h: 'Leafy stage', p: 'Upright axis, **spiral leaves**; bears the sex organs.' },
          { x: 670, y: 1122, w: 350, h: 'Rhizoids', p: '**Multicellular, branched**.' }] },

      { t: 'Gymnosperms: <i>Cycas</i> & <i>Pinus</i>', ch: 'Plant Kingdom', chn: 'I PUC · CHAPTER 3', svg: cyc + pin,
        panels: [{ x: 70, y: 258, w: 190, h: '(a) <i>Cycas</i>', p: 'Dioecious', tag: 'NEET 2017' }, { x: 70, y: 736, w: 220, h: '(b) <i>Pinus</i>' }],
        arrows: [[516, 296, 410, 446], [516, 452, 348, 560], [516, 600, 384, 702], [516, 778, 376, 860], [516, 940, 414, 1050], [516, 1112, 394, 1192]],
        labels: [
          { x: 530, y: 262, w: 490, h: 'Pinnate leaves', p: 'Compound leaves that **persist for a few years**.' },
          { x: 530, y: 414, w: 490, h: 'Unbranched stem', p: 'Stem is **unbranched** (branched in _Pinus_). Male cones and megasporophylls are on **different trees**.' },
          { x: 530, y: 566, w: 490, h: 'Coralloid roots', p: 'Small special roots with **N₂-fixing cyanobacteria**.' },
          { x: 530, y: 744, w: 490, h: 'Needle leaves', p: 'Less surface area, thick cuticle, **sunken stomata**: less water loss.' },
          { x: 530, y: 896, w: 490, h: 'Female cone', p: 'Ovules are **not enclosed by an ovary wall**: they stay exposed. Male and female cones on the **same tree**.', tag: ['NEET 2018', 'NEET 2026'] },
          { x: 530, y: 1086, w: 490, h: 'Mycorrhiza', p: 'Roots live with a **fungal** partner.', tag: 'NEET 2019' }] },

      { t: 'Sponge: Canal System', ch: 'Animal Kingdom', chn: 'I PUC · CHAPTER 4', svg: spg,
        arrows: [[656, 300, 396, 300], [656, 470, 488, 440], [656, 640, 398, 700], [656, 806, 444, 830], [656, 990, 486, 992]],
        labels: [
          { x: 670, y: 266, w: 350, h: 'Osculum', p: 'Water **leaves** through it.' },
          { x: 670, y: 420, w: 350, h: 'Ostia', p: 'Minute pores in the body wall: water **enters**.' },
          { x: 670, y: 598, w: 350, h: 'Spongocoel', p: 'Central cavity that the water flows into.' },
          { x: 670, y: 754, w: 350, h: 'Choanocytes', p: '**Collar cells** with flagella that line the spongocoel and canals.', tag: 'NEET 2017' },
          { x: 670, y: 958, w: 350, h: 'Spicules', p: 'Skeleton of **spicules** or **spongin** fibres.' }],
        note: { y: 1140, tag: 'NEET 2021', html: '<b>Canal system:</b> ostia → spongocoel → osculum. It helps in food gathering, respiratory exchange and removal of waste.' } },

      { t: 'Comb Jelly: <i>Pleurobrachia</i>', ch: 'Animal Kingdom', chn: 'I PUC · CHAPTER 4', svg: cj,
        arrows: [[656, 330, 520, 520], [656, 560, 596, 600], [656, 790, 490, 726]],
        labels: [
          { x: 670, y: 290, w: 350, h: 'Comb plates', p: '**Eight external rows** of ciliated comb plates help in **locomotion**.', tag: 'KCET 2024' },
          { x: 670, y: 530, w: 350, h: 'Bioluminescence', p: 'Emits light: well marked in ctenophores.' },
          { x: 670, y: 756, w: 350, h: 'Tentacle', p: 'Catches food. Digestion is both **extracellular and intracellular**.' }],
        note: { y: 1100, tag: ['NEET 2013', 'NEET 2024'], html: '<b>Sea walnuts:</b> exclusively marine, radially symmetrical, diploblastic, tissue level. Sexes not separate; reproduce <b>only by sexual means</b>; external fertilisation, indirect development.' } },

      { t: 'Chordate Body Plan', ch: 'Animal Kingdom', chn: 'I PUC · CHAPTER 4', svg: cho,
        arrows: [[300, 386, 300, 455], [760, 400, 760, 493], [240, 700, 260, 574], [520, 708, 330, 620], [863, 700, 863, 626]],
        labels: [
          { x: 70, y: 246, w: 440, h: 'Nerve cord', p: 'Dorsal, **hollow and single**.', tag: 'NEET 2023' },
          { x: 540, y: 246, w: 480, h: 'Notochord', p: 'Urochordata: **larval tail only**. Cephalochordata: head to tail, lifelong.', tag: 'NEET 2020' },
          { x: 70, y: 704, w: 340, h: 'Gill slits', p: 'Pharynx is **perforated** by gill slits.', tag: 'NEET 2017' },
          { x: 440, y: 712, w: 260, h: 'Heart', p: 'On the **ventral** side.' },
          { x: 720, y: 704, w: 300, h: 'Post-anal tail', p: 'Body part beyond the anus.', tag: 'RE-NEET 2026' }],
        table: { y: 900, rows: [['Character', 'Chordates', 'Non-chordates'], ['Notochord', 'Present', 'Absent'], ['Nerve cord', 'Dorsal, hollow, single', 'Ventral, solid, double'],
          ['Gill slits', 'Pharynx perforated', 'Absent'], ['Heart', 'Ventral', 'Dorsal (if present)'], ['Post-anal tail', 'Present', 'Absent']] } },

      { type: 'end', a: 'Now label', b: 'it yourself.',
        p: 'Blank <b>diagram worksheets</b> for every I PUC and II PUC chapter, free in the BAIO app.',
        cta: 'Open the BAIO app', cta2: 'Home → Diagram Worksheets (FREE)', link: 'Link in bio' }
    ]
  };
})();
