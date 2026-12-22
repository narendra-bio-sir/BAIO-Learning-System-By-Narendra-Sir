/* Drawn diagrams for the BAIO study carousels (HTML/SVG strings, card inner width 944px). */
(function(){
  var V = '#5B2EE0', VD = '#3B1E8F', T = '#0F8A76', P = '#C2185B', M = '#5E567E';
  function svg(h, body){ return '<svg viewBox="0 0 944 ' + h + '" font-family="Poppins,sans-serif">' + body + '</svg>'; }
  /* label with a leader line from (px,py) to the text at (lx,ly); sub = optional second line */
  function lab(px, py, lx, ly, t, sub){
    return '<line x1="' + px + '" y1="' + py + '" x2="' + (lx - 10) + '" y2="' + (ly - 7) + '" stroke="#2A2150" stroke-width="2"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2A2150"/>' +
      '<text x="' + lx + '" y="' + ly + '" font-size="23" font-weight="700" fill="#1E1442">' + t + '</text>' +
      (sub ? '<text x="' + lx + '" y="' + (ly + 25) + '" font-size="18" font-weight="500" fill="' + M + '">' + sub + '</text>' : '');
  }
  /* horizontal label: leader line runs straight across from the point (px,py) to the text at x = lx */
  function hl(px, py, lx, t, sub){
    return '<line x1="' + px + '" y1="' + py + '" x2="' + (lx - 10) + '" y2="' + py + '" stroke="#2A2150" stroke-width="2"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2A2150"/>' +
      '<text x="' + lx + '" y="' + (py + 8) + '" font-size="23" font-weight="700" fill="#1E1442">' + t + '</text>' +
      (sub ? '<text x="' + lx + '" y="' + (py + 33) + '" font-size="18" font-weight="500" fill="' + M + '">' + sub + '</text>' : '');
  }
  function pol(cx, cy, r, a){ a = a * Math.PI / 180; return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]; }
  var F = {};

  /* 1. Anther T.S. and one microsporangium enlarged */
  (function(){
    var s = '<rect x="118" y="112" width="64" height="156" rx="26" fill="#DDF1E9" stroke="' + T + '" stroke-width="3"/>';
    [[88,128],[88,252],[212,128],[212,252]].forEach(function(c){ s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="56" fill="#EFE9FF" stroke="' + V + '" stroke-width="4"/><circle cx="' + c[0] + '" cy="' + c[1] + '" r="28" fill="#FFE7A3" stroke="#E0A800" stroke-width="2"/>'; });
    s += '<circle cx="150" cy="190" r="13" fill="' + T + '"/>';
    s += '<text x="150" y="350" text-anchor="middle" font-size="23" font-weight="800" fill="#1E1442">Anther T.S.</text><text x="150" y="376" text-anchor="middle" font-size="18" fill="' + M + '">bilobed · dithecous · 4 sporangia</text>';
    s += '<line x1="246" y1="92" x2="520" y2="34" stroke="' + V + '" stroke-width="2" stroke-dasharray="7 6"/><line x1="250" y1="160" x2="520" y2="356" stroke="' + V + '" stroke-width="2" stroke-dasharray="7 6"/>';
    var cx = 590, cy = 195;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="176" fill="#D9CCFF" stroke="' + VD + '" stroke-width="3"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="156" fill="#B49CF4"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="134" fill="#E7DEFC"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="112" fill="#FFC861"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="92" fill="#FFF5DC"/>';
    for(var y = -72; y <= 72; y += 24) for(var x = -72; x <= 72; x += 24){ if(x * x + y * y < 76 * 76) s += '<circle cx="' + (cx + x + (y / 24 % 2 ? 12 : 0)) + '" cy="' + (cy + y) + '" r="10" fill="#FFE08A" stroke="#D99A00" stroke-width="1.5"/>'; }
    /* each point sits on its layer at the height of its label, so every leader line is horizontal */
    [[166,40,'Epidermis','outermost'],[145,96,'Endothecium','fibrous layer'],[123,152,'Middle layers','between the two'],[102,208,'Tapetum','nourishes pollen']].forEach(function(l){
      s += hl(Math.round(cx + Math.sqrt(l[0] * l[0] - (l[1] - cy) * (l[1] - cy))), l[1], 782, l[2], l[3]); });
    s += hl(626, 267, 782, 'Sporogenous', 'tissue → PMCs');
    F.anther = svg(400, s);
  })();

  /* 2. Pollen grain */
  (function(){
    var cx = 220, cy = 200, s = '';
    for(var a = 0; a < 360; a += 7.5){ if([330,90,210].some(function(p){ return Math.abs(((a - p + 540) % 360) - 180) < 12; })) continue; var q = pol(cx, cy, 180, a); s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="9" fill="#8E5CF7"/>'; }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="172" fill="#B79BF7"/>';
    [330,90,210].forEach(function(a){ var q = pol(cx, cy, 168, a); s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="20" fill="#fff" stroke="#8E5CF7" stroke-width="2"/>'; });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="155" fill="#FFF6DD" stroke="#3FB59A" stroke-width="7"/>';
    [[130,260],[300,140],[150,90],[320,290],[240,330],[100,190]].forEach(function(d){ s += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="5" fill="#E8C66A"/>'; });
    s += '<g transform="rotate(-28 175 150)"><ellipse cx="175" cy="150" rx="78" ry="30" fill="#F7A9C4" stroke="' + P + '" stroke-width="3"/><ellipse cx="175" cy="150" rx="30" ry="14" fill="' + P + '"/></g>';
    s += '<path d="M248,232 C276,210 318,222 318,250 C330,276 300,300 274,290 C246,300 230,262 248,232 Z" fill="#9C7BEA" stroke="' + VD + '" stroke-width="3"/>';
    var pp = pol(cx, cy, 168, 330);
    s += hl(275, 34, 480, 'Exine', 'sporopollenin · hardest organic matter');
    s += hl(pp[0], pp[1], 480, 'Germ pore', 'no sporopollenin · tube comes out');
    s += hl(190, 176, 480, 'Generative cell', 'small · divides → 2 male gametes');
    s += hl(290, 244, 480, 'Vegetative cell', 'big · food reserve · tube cell');
    s += hl(329, 310, 480, 'Intine', 'cellulose + pectin');
    F.pollen = svg(400, s);
  })();

  /* 3. Anatropous ovule (L.S.) */
  (function(){
    var s = '<path d="M118,416 C138,396 166,386 204,382" stroke="#7CC9A8" stroke-width="26" stroke-linecap="round" fill="none"/>';
    s += '<path d="M204,384 C40,372 48,28 230,28 C412,28 420,372 256,384 L246,364 C356,352 356,60 230,60 C104,60 104,352 214,364 Z" fill="#BFE6D6" stroke="' + T + '" stroke-width="3"/>';
    s += '<path d="M214,364 C104,352 104,60 230,60 C356,60 356,352 246,364 L240,344 C330,330 330,88 230,88 C130,88 130,330 220,344 Z" fill="#E3F5EC" stroke="' + T + '" stroke-width="3"/>';
    s += '<ellipse cx="230" cy="210" rx="96" ry="122" fill="#FFF1C9" stroke="#E0A800" stroke-width="3"/>';
    s += '<ellipse cx="230" cy="252" rx="44" ry="72" fill="#fff" stroke="' + V + '" stroke-width="3"/>';
    [[214,198],[230,192],[246,198]].forEach(function(c){ s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="8" fill="#7CC9A8" stroke="' + T + '"/>'; });
    s += '<circle cx="222" cy="250" r="8" fill="#F6B26B"/><circle cx="239" cy="254" r="8" fill="#F6B26B"/>';
    s += '<ellipse cx="230" cy="300" rx="10" ry="15" fill="#F7A9C4" stroke="' + P + '" stroke-width="2"/><ellipse cx="218" cy="308" rx="8" ry="11" fill="#FFD6E3" stroke="' + P + '"/><ellipse cx="242" cy="308" rx="8" ry="11" fill="#FFD6E3" stroke="' + P + '"/>';
    s += '<path d="M230,22 l0,-0" /><circle cx="230" cy="30" r="0"/>';
    s += hl(230, 40, 500, 'Chalaza', 'base of the ovule');
    s += hl(285, 96, 500, 'Inner integument');
    s += hl(290, 146, 500, 'Nucellus', 'stores food');
    s += hl(350, 200, 500, 'Outer integument');
    s += hl(273, 248, 500, 'Embryo sac', 'female gametophyte');
    /* the micropyle and hilum sit too close together for two horizontal rows: these two lines slope */
    s += lab(232, 360, 500, 320, 'Micropyle', 'pollen tube enters here');
    s += lab(206, 384, 500, 374, 'Hilum', 'ovule meets funicle');
    s += hl(122, 414, 500, 'Funicle');
    F.ovule = svg(430, s);
  })();

  /* 4. Embryo sac + megasporogenesis flow */
  (function(){
    var s = '<ellipse cx="160" cy="215" rx="104" ry="192" fill="#F3EEFF" stroke="' + V + '" stroke-width="4"/>';
    [[124,74],[196,74],[160,52]].forEach(function(c){ s += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="30" ry="24" fill="#CFE9DF" stroke="' + T + '" stroke-width="3"/><circle cx="' + c[0] + '" cy="' + c[1] + '" r="7" fill="' + T + '"/>'; });
    s += '<circle cx="140" cy="200" r="16" fill="#F6B26B" stroke="#C77700" stroke-width="2"/><circle cx="182" cy="214" r="16" fill="#F6B26B" stroke="#C77700" stroke-width="2"/>';
    /* egg apparatus at the micropylar end (NCERT Fig 2.8c): the long egg sits behind and between the two synergids, reaching down to their level,
       whose narrow tips carry the filiform apparatus */
    s += '<ellipse cx="160" cy="342" rx="30" ry="58" fill="#F7A9C4" stroke="' + P + '" stroke-width="3"/><circle cx="160" cy="306" r="10" fill="' + P + '"/>';
    [[-1, 132], [1, 188]].forEach(function(g){ var x = g[1];
      s += '<path transform="rotate(' + (g[0] * 9) + ' ' + x + ' 360)" d="M' + x + ',318 C' + (x + 30) + ',318 ' + (x + 28) + ',372 ' + x + ',398 C' + (x - 28) + ',372 ' + (x - 30) + ',318 ' + x + ',318 Z" fill="#FFD6E3" stroke="' + P + '" stroke-width="3"/>'
        + '<circle cx="' + (x - g[0] * 3) + '" cy="352" r="7" fill="' + P + '"/>';
      for(var k = -1; k <= 1; k++) s += '<line x1="' + (x + k * 5 + g[0] * 5) + '" y1="384" x2="' + (x + k * 5 + g[0] * 5) + '" y2="400" stroke="' + P + '" stroke-width="2.5" transform="rotate(' + (g[0] * 9) + ' ' + x + ' 360)"/>'; });
    s += '<text x="160" y="425" text-anchor="middle" font-size="17" font-weight="700" fill="' + M + '">micropylar end</text>';
    s += hl(212, 74, 296, 'Antipodals (3)');
    s += hl(222, 140, 296, 'Central cell');
    s += hl(196, 214, 296, 'Polar nuclei (2)');
    s += hl(164, 296, 296, 'Egg cell');
    s += hl(203, 350, 296, 'Synergids (2)');
    s += hl(186, 396, 296, 'Filiform apparatus');
    var st = ['MMC (2n) in nucellus','Meiosis → 4 megaspores (n)','3 die · 1 functional','3 free-nuclear mitoses → 8','7 cells · 8 nuclei'];
    st.forEach(function(t, i){ var y = 14 + i * 84; s += '<rect x="560" y="' + y + '" width="384" height="62" rx="16" fill="' + (i === 4 ? '#3B1E8F' : '#EFE9FF') + '" stroke="' + (i === 4 ? '#3B1E8F' : '#CDBDF7') + '" stroke-width="2"/>' +
      '<text x="752" y="' + (y + 39) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + (i === 4 ? '#FFD23F' : '#1E1442') + '">' + t + '</text>' +
      (i < 4 ? '<path d="M752,' + (y + 64) + ' l0,14 m-8,-8 l8,9 l8,-9" stroke="' + V + '" stroke-width="3" fill="none"/>' : ''); });
    F.sac = svg(432, s);
  })();

  /* 5. Three kinds of pollination */
  (function(){
    function flower(x, y, c){ var s = ''; for(var a = 0; a < 360; a += 72){ var q = pol(x, y, 22, a - 90); s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="17" fill="' + c + '"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="12" fill="#FFD23F" stroke="#D99A00" stroke-width="2"/>'; }
    function stem(x1, y1, x2, y2){ return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="#3FA66B" stroke-width="7" stroke-linecap="round"/>'; }
    function leaf(x, y, r){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="22" ry="9" fill="#5CC08A" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>'; }
    var AR = '<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + P + '"/></marker></defs>';
    var s = AR, pan = [
      ['Autogamy','same flower', function(o){ return stem(o + 150, 120, o + 150, 230) + leaf(o + 128, 190, -30) + flower(o + 150, 108, '#B49CF4') + '<path d="M' + (o + 176) + ',92 C' + (o + 250) + ',30 ' + (o + 250) + ',150 ' + (o + 166) + ',118" stroke="' + P + '" stroke-width="4" fill="none" stroke-dasharray="8 6" marker-end="url(#ah)"/>'; }],
      ['Geitonogamy','another flower, same plant', function(o){ return stem(o + 150, 230, o + 150, 170) + stem(o + 150, 172, o + 85, 120) + stem(o + 150, 172, o + 215, 120) + leaf(o + 172, 205, 30) + flower(o + 85, 112, '#B49CF4') + flower(o + 215, 112, '#B49CF4') +
        '<path d="M' + (o + 100) + ',84 C' + (o + 130) + ',30 ' + (o + 175) + ',30 ' + (o + 202) + ',82" stroke="' + P + '" stroke-width="4" fill="none" stroke-dasharray="8 6" marker-end="url(#ah)"/>'; }],
      ['Xenogamy','flower of another plant', function(o){ return stem(o + 75, 125, o + 75, 230) + stem(o + 225, 125, o + 225, 230) + leaf(o + 56, 196, -30) + leaf(o + 244, 196, 30) + flower(o + 75, 112, '#B49CF4') + flower(o + 225, 112, '#F7A9C4') +
        '<path d="M' + (o + 92) + ',84 C' + (o + 125) + ',28 ' + (o + 180) + ',28 ' + (o + 210) + ',82" stroke="' + P + '" stroke-width="4" fill="none" stroke-dasharray="8 6" marker-end="url(#ah)"/>'; }]
    ];
    pan.forEach(function(p, i){ var o = i * 322; s += '<rect x="' + o + '" y="0" width="300" height="340" rx="22" fill="' + (i === 2 ? '#FFF6D6' : '#F7F3FF') + '"/>' + '<line x1="' + (o + 30) + '" y1="232" x2="' + (o + 270) + '" y2="232" stroke="#9C8B6B" stroke-width="4" stroke-linecap="round"/>' + p[2](o) +
      '<text x="' + (o + 150) + '" y="280" text-anchor="middle" font-size="27" font-weight="800" fill="#3B1E8F">' + p[0] + '</text><text x="' + (o + 150) + '" y="312" text-anchor="middle" font-size="19" font-weight="600" fill="' + M + '">' + p[1] + '</text>'; });
    F.pollination = svg(340, s);
  })();

  /* 6. Artificial hybridisation steps (HTML) */
  F.hybrid = '<div style="display:flex;gap:12px;align-items:stretch">' + [['✂️','Emasculation','remove anthers before they burst'],['🛍️','Bagging','butter-paper bag keeps stray pollen out'],['🌼','Dusting','chosen pollen on the ripe stigma'],['🛍️','Rebagging','cover again till the fruit forms']].map(function(x, i){
    return '<div style="flex:1;background:' + (i % 2 ? '#FFF6D6' : '#F3EEFF') + ';border-radius:20px;padding:16px 12px;text-align:center;position:relative">' +
      '<div style="font-size:46px;line-height:1">' + x[0] + '</div><div style="font:800 15px Poppins;color:#D2691E;letter-spacing:.12em;margin-top:8px">STEP ' + (i + 1) + '</div>' +
      '<div style="font:800 25px Poppins;color:#3B1E8F;margin-top:2px">' + x[1] + '</div><div style="font:500 19px/1.3 Poppins;color:#5E567E;margin-top:4px">' + x[2] + '</div></div>'; }).join('<div style="align-self:center;font:900 28px Poppins;color:#8E5CF7">→</div>') + '</div>';

  /* 7. Double fertilisation (embryo sac + the two fusions) */
  (function(){
    var s = '<ellipse cx="150" cy="190" rx="92" ry="172" fill="#F3EEFF" stroke="' + V + '" stroke-width="4"/>';
    [[118,60],[182,60],[150,40]].forEach(function(c){ s += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="24" ry="19" fill="#CFE9DF" stroke="' + T + '" stroke-width="2"/>'; });
    s += '<circle cx="134" cy="180" r="14" fill="#F6B26B" stroke="#C77700" stroke-width="2"/><circle cx="168" cy="190" r="14" fill="#F6B26B" stroke="#C77700" stroke-width="2"/>';
    s += '<ellipse cx="150" cy="298" rx="28" ry="50" fill="#F7A9C4" stroke="' + P + '" stroke-width="3"/>';
    s += '<ellipse cx="120" cy="312" rx="24" ry="38" fill="#FFD6E3" stroke="' + P + '" stroke-width="2"/><ellipse cx="180" cy="312" rx="24" ry="38" fill="#FFD6E3" stroke="' + P + '" stroke-width="2" opacity=".55"/>';
    s += '<path d="M188,420 C188,392 188,360 188,330" stroke="#8E5CF7" stroke-width="16" stroke-linecap="round" fill="none"/>';
    s += '<defs><marker id="dm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1E1442"/></marker></defs>';
    s += '<circle cx="180" cy="318" r="7" fill="#1E1442"/><circle cx="196" cy="306" r="7" fill="#1E1442"/>';
    s += '<path d="M176,312 C168,300 166,292 162,288" stroke="#1E1442" stroke-width="3" fill="none" marker-end="url(#dm)"/>';
    s += '<path d="M200,298 C214,250 196,214 172,198" stroke="#1E1442" stroke-width="3" fill="none" stroke-dasharray="6 5" marker-end="url(#dm)"/>';
    s += '<text x="150" y="438" text-anchor="middle" font-size="17" font-weight="700" fill="' + M + '">pollen tube → synergid</text>';
    function eq(y, tg, c, a, b){ return '<rect x="300" y="' + y + '" width="644" height="176" rx="22" fill="' + c + '"/>' +
      '<text x="326" y="' + (y + 44) + '" font-size="18" font-weight="800" letter-spacing="2" fill="#D2691E">' + tg + '</text>' +
      '<text x="326" y="' + (y + 92) + '" font-size="26" font-weight="700" fill="#1E1442">' + a + '</text>' +
      '<text x="326" y="' + (y + 140) + '" font-size="30" font-weight="800" fill="#3B1E8F">' + b + '</text>'; }
    s += eq(16, '1 · SYNGAMY', '#FFEAF1', 'Male gamete (n) + Egg (n)', '→ Zygote (2n) → embryo');
    s += eq(214, '2 · TRIPLE FUSION', '#FFF3D0', 'Male gamete (n) + 2 polar nuclei', '→ PEN (3n) → endosperm');
    F.fert = svg(448, s);
  })();

  window.FIGS = F;
})();
