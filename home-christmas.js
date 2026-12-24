/* BAIO home: Christmas look for 24 and 25 December (the student's own date), whatever BAIO Theme they picked.
   Hero: red and green sky, a Christmas tree with a glowing star and blinking baubles, a string of lights, falling
   snow, a snow drift and a sleigh that flies across now and then. The greeting reads "Merry Christmas 🎄".
   Light snow falls over the whole home screen while it is open (tapping the tree adds a heavy fall), a small sleigh
   crosses the top bar now and then, and the four Study tiles get a Santa hat, a bauble, a little tree and a gift.
   The hero words and the "Continue learning" button stay as they are. Still pictures only with reduced motion.
   Runs right after home-season.js, before first paint.
   Test: index.html?xmas=1 (show on any day) · index.html?xmas=0 (hide) */
(function () {
  var q = new URLSearchParams(location.search), now = new Date(), f = q.get('xmas');
  var on = f === '1' || (f !== '0' && now.getMonth() === 11 && (now.getDate() === 24 || now.getDate() === 25));
  if (!on) return;
  var hero = document.querySelector('#bhHome .bh-hero'); if (!hero) return;
  var svg = hero.querySelector(':scope > svg'), root = document.documentElement;

  var css = document.createElement('style'); css.id = 'bhXmasCss';
  css.textContent = [
    'html[data-xmas] #bhHome .bh-hero{background:radial-gradient(circle at 80% 30%,rgba(255,214,120,.55),transparent 42%),linear-gradient(145deg,#0B4A33 0%,#12704A 42%,#B3262E 100%);box-shadow:0 18px 36px rgba(140,30,40,.35)}',
    'html[data-xmas]:not([data-theme="light"]) #bhHome .bh-hero{background:radial-gradient(circle at 80% 30%,rgba(255,200,90,.30),transparent 42%),linear-gradient(145deg,#062A1D 0%,#0B4A33 45%,#7A1620 100%);box-shadow:0 14px 32px rgba(0,0,0,.45)}',
    'html[data-xmas] #bhHome .bh-hero .bh-tag{background:rgba(255,255,255,.2);color:#fff}',
    'html[data-xmas] #bhHome .bh-hero p{color:#fff;opacity:.92}',
    'html[data-xmas] #bhHome .bh-go{background:#FFF4E0;color:#9E1B24 !important}',
    'html[data-xmas] #bhHome .bh-hero > .hs-layer:not(.xm-layer){display:none}',
    'html[data-xmas] #bhHome .bh-hero > svg{opacity:1;filter:drop-shadow(0 12px 18px rgba(0,0,0,.3));animation:none;cursor:pointer;pointer-events:auto;z-index:1}',
    'html[data-xmas] body{background-image:linear-gradient(180deg,rgba(200,40,50,.12),rgba(30,140,90,.08) 300px,rgba(30,140,90,0) 560px);background-repeat:no-repeat}',
    '#bhHome .bh-hero > .xm-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;-webkit-mask-image:none;mask-image:none}',
    '#bhHome .bh-hero > .xm-layer svg{position:static;display:block;width:100%;height:100%;filter:none;opacity:1;animation:none;right:auto;top:auto}',
    '#bhHome .bh-hero > .xm-sky{z-index:2}',
    '.xm-snow{position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,.45),rgba(0,0,0,.45) 48%,#000 72%);mask-image:linear-gradient(90deg,rgba(0,0,0,.45),rgba(0,0,0,.45) 48%,#000 72%)}',
    '.xm-snow i,.xm-page i{position:absolute;top:-14px;display:block;width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.9);opacity:var(--o);transform:scale(var(--s))}',
    '.xm-snow i:nth-child(5n),.xm-page i:nth-child(4n){width:auto;height:auto;background:none;box-shadow:none;color:#fff;font-size:12px;line-height:1;text-shadow:0 0 6px rgba(255,255,255,.8)}',
    '.xm-lights{position:absolute;left:0;right:0;top:-4px;height:34px}',
    '.xm-lights svg{width:100%;height:100%;display:block}',
    '.xm-drift{position:absolute;left:0;right:0;bottom:-2px;height:26px}',
    '.xm-drift svg{width:100%;height:100%;display:block}',
    '.xm-sleigh{transform:rotate(-20deg);position:absolute;top:70%;left:40%;width:92px;height:35px;opacity:0}',
    '.xm-page{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;transition:opacity 1.2s}',
    '.xm-page.off{opacity:0}',
    '.xm-page:not(.xm-burst) i{width:4px;height:4px}',
    '.xm-page:not(.xm-burst) i:nth-child(4n){font-size:10px;width:auto;height:auto}',
    '#bhHome .bh-top{position:relative}',
    '.xm-topsky{position:absolute;left:-12px;right:-12px;top:2px;height:44px;pointer-events:none;overflow:hidden;z-index:3}',
    '.xm-sleigh.xm-top{transform:none;top:6px;left:-80px;width:72px;height:28px;opacity:1}',
    '.xm-topsky svg{display:block;width:100%;height:100%}',
    '.xm-deco{position:absolute;pointer-events:none;z-index:2;line-height:0}',
    '.xm-deco svg{display:block;width:100%;height:100%}',
    '#bhHome .bh-tile .ic{position:relative}',
    '.xm-hat{width:34px;height:26px;left:-10px;top:-14px;transform:rotate(-18deg)}',
    '.xm-bauble{width:18px;height:46px;right:22px;top:-2px;transform-origin:50% 0}',
    '.xm-mini{width:30px;height:38px;right:12px;top:12px}',
    '.xm-gift{width:30px;height:30px;right:12px;top:14px}',
    '@media (prefers-reduced-motion:no-preference){',
    '  .xm-snow i,.xm-page i{animation:xmFall linear infinite}',
    '  .xm-page i{animation-name:xmFallPage}',
    '  .xm-lights .b{animation:xmBlink 1.6s ease-in-out infinite}',
    '  .xm-lights .b:nth-of-type(2n){animation-delay:-.8s}',
    '  .xm-lights .b:nth-of-type(3n){animation-delay:-.4s}',
    '  .xm-sleigh{animation:xmSleigh 18s linear 1.5s infinite}',
    '  #bhHome .bh-hero > .xm-sky .xm-sleigh svg{animation:xmBob 1.1s ease-in-out infinite}',
    '  .xm-sleigh .lg{transform-box:fill-box;transform-origin:50% 0;animation:xmRun .34s ease-in-out infinite alternate}',
    '  .xm-sleigh .lb{animation-direction:alternate-reverse}',
    '  .xm-sleigh.xm-top{animation:xmTop 12s linear 1s infinite}',
    '  .xm-topsky .xm-top svg{animation:xmBob 1.1s ease-in-out infinite}',
    '  .xm-bauble{animation:xmSwing 2.6s ease-in-out infinite}',
    '  .xm-mini svg path:nth-of-type(2){animation:xmBlink 1.4s ease-in-out infinite}',
    '  .xm-sleigh .d2{animation-name:xmRun2}',
    '  .xm-star{transform-origin:100px 26px;animation:xmStar 2.4s ease-in-out infinite}',
    '  .xm-bb{animation:xmBlink 2s ease-in-out infinite}',
    '  .xm-bb:nth-of-type(2n){animation-delay:-1s}',
    '  .xm-bb:nth-of-type(3n){animation-delay:-.5s}',
    '  #bhHome .bh-hero > svg.xm-pop{animation:xmPop .5s ease-out}',
    '}',
    '@keyframes xmFall{from{transform:translate(0,0) scale(var(--s))}50%{transform:translate(10px,130px) scale(var(--s))}to{transform:translate(-4px,270px) scale(var(--s))}}',
    '@keyframes xmFallPage{from{transform:translate(0,0) scale(var(--s))}50%{transform:translate(14px,55vh) scale(var(--s))}to{transform:translate(-6px,110vh) scale(var(--s))}}',
    '@keyframes xmBlink{0%,100%{opacity:1}50%{opacity:.4}}',
    '@keyframes xmStar{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.18) rotate(8deg)}}',
    '@keyframes xmRun{from{transform:rotate(-38deg)}to{transform:rotate(30deg)}}',
    '@keyframes xmRun2{from{transform:rotate(-26deg)}to{transform:rotate(40deg)}}',
    '@keyframes xmTop{0%{left:-80px;top:12px}25%{top:3px}50%{left:100%;top:8px}51%,100%{left:100%;top:8px}}',
    '@keyframes xmSwing{0%,100%{transform:rotate(9deg)}50%{transform:rotate(-9deg)}}',
    '@keyframes xmBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(2deg)}}',
    '@keyframes xmSleigh{0%{left:40%;top:74%;opacity:0}4%{opacity:1}22%{left:78%;top:34%}40%{left:104%;top:-14%;opacity:1}41%,100%{left:104%;top:-14%;opacity:0}}',
    '@keyframes xmPop{0%{transform:scale(1)}40%{transform:scale(1.08) rotate(-3deg)}100%{transform:scale(1)}}'
  ].join('\n');
  document.head.appendChild(css);

  /* the tree (replaces the hero drawing) */
  var TREE =
    '<defs><radialGradient id="xmGl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF3B0"/><stop offset="1" stop-color="#FFD54A" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="xmT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3CCB7F"/><stop offset="1" stop-color="#11804A"/></linearGradient></defs>' +
    '<circle cx="100" cy="100" r="80" fill="#fff" opacity=".08"/>' +
    '<rect x="90" y="158" width="20" height="20" rx="3" fill="#7A4A26"/>' +
    '<path d="M100 40 146 92h-16l26 32h-18l28 38H44l28-38H54l26-32H54z" fill="url(#xmT)"/>' +
    '<path d="M100 40 146 92h-16l26 32h-18l28 38H44l28-38H54l26-32H54z" fill="none" stroke="#0B5A33" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M70 90c20 8 40 8 62-2M62 124c26 10 52 10 80-2M54 158c30 8 62 8 94-2" fill="none" stroke="#FFD54A" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/>' +
    '<g><circle class="xm-bb" cx="86" cy="76" r="5" fill="#FF4D5E"/><circle class="xm-bb" cx="114" cy="82" r="5" fill="#FFD54A"/><circle class="xm-bb" cx="78" cy="108" r="5.5" fill="#5CC8FF"/>' +
    '<circle class="xm-bb" cx="104" cy="112" r="5.5" fill="#FF4D5E"/><circle class="xm-bb" cx="128" cy="116" r="5.5" fill="#FFF"/><circle class="xm-bb" cx="66" cy="146" r="6" fill="#FFD54A"/>' +
    '<circle class="xm-bb" cx="94" cy="142" r="6" fill="#FF8AD8"/><circle class="xm-bb" cx="122" cy="148" r="6" fill="#5CC8FF"/><circle class="xm-bb" cx="144" cy="140" r="6" fill="#FF4D5E"/></g>' +
    '<circle cx="100" cy="28" r="22" fill="url(#xmGl)"/>' +
    '<path class="xm-star" d="M100 12l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3-9.3-4.9-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5z" fill="#FFD54A" stroke="#FFF3B0" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<rect x="44" y="166" width="26" height="20" rx="3" fill="#E23B4A"/><path d="M57 166v20M44 175h26" stroke="#FFD54A" stroke-width="3"/>' +
    '<path d="M51 166c0-6 6-6 6 0 0-6 6-6 6 0" fill="none" stroke="#FFD54A" stroke-width="2.4"/>' +
    '<rect x="128" y="170" width="24" height="16" rx="3" fill="#3B7BE8"/><path d="M140 170v16M128 178h24" stroke="#fff" stroke-width="3"/>' +
    '<rect x="112" y="174" width="16" height="12" rx="2" fill="#FFD54A"/><path d="M120 174v12" stroke="#E23B4A" stroke-width="2.4"/>';

  /* the sleigh (left) pulled by two reindeer (right), all facing the way they fly: left to right.
     Each leg turns at its hip; front and back legs swing in turn so the reindeer gallop. */
  var deer = function (x, ph) {
    var leg = function (hx, hy, cls) { return '<path class="lg ' + cls + '" d="M' + hx + ' ' + hy + 'v9" style="animation-delay:' + ph + 's"/>'; };
    return '<g transform="translate(' + x + ' 0)" fill="#3A1F14">' +
      '<g stroke="#3A1F14" stroke-width="2" stroke-linecap="round">' + leg(6, 24, 'lb') + leg(9, 25, 'lb d2') + leg(18, 25, 'lf') + leg(21, 24, 'lf d2') + '</g>' +
      '<ellipse cx="14" cy="21" rx="11" ry="5.5"/><path d="M2 19l-3-3 2 5z"/><path d="M22 18l5-7 4 2-5 8z"/><ellipse cx="30" cy="11" rx="4.4" ry="3.2"/>' +
      '<circle cx="34.2" cy="11.6" r="1.3" fill="#E23B4A"/><circle cx="30.4" cy="10" r=".8" fill="#fff"/>' +
      '<path d="M28 8l-2-6M27 5l-3-1M30 8l1-6M31 4l3-1" stroke="#7A4A26" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>';
  };
  var SLEIGH = '<svg viewBox="0 0 120 46" aria-hidden="true">' +
    '<path d="M32 15 84 13 112 12" fill="none" stroke="#FFD54A" stroke-width="1.1"/>' + deer(54, 0) + deer(84, -0.12) +
    '<rect x="4" y="9" width="10" height="10" rx="2" fill="#3B7BE8"/><path d="M9 9v10" stroke="#FFD54A" stroke-width="1.6"/>' +
    '<circle cx="24" cy="12" r="7" fill="#E23B4A"/><circle cx="25" cy="5" r="4.2" fill="#FFD9B8"/><path d="M20 4c2-6 9-6 11 0z" fill="#E23B4A"/><circle cx="18" cy="2" r="1.8" fill="#fff"/>' +
    '<path d="M21 7c1 3 7 3 8 0" fill="#fff"/><circle cx="26.6" cy="4.6" r=".7" fill="#3A1F14"/>' +
    '<path d="M6 18h34c4 0 6 3 5 7l-2 8H10c-4 0-6-3-5-6z" fill="#D92B3A"/><path d="M6 21h36" stroke="#FFD54A" stroke-width="1.4"/>' +
    '<path d="M2 38h42c4 0 6-2 7-5" fill="none" stroke="#FFD54A" stroke-width="2.4" stroke-linecap="round"/><path d="M12 33v5M36 33v5" stroke="#FFD54A" stroke-width="2"/>' +
    '</svg>';

  function bulbs() {
    var h = '<svg viewBox="0 0 360 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6 Q30 26 60 8 T120 8 T180 8 T240 8 T300 8 T360 8" fill="none" stroke="#1D3B2A" stroke-width="1.6" opacity=".8"/>';
    var C = ['#FF4D5E', '#FFD54A', '#5CC8FF', '#7CF29A', '#FF8AD8'];
    for (var i = 0; i < 12; i++) {
      var x = 15 + i * 30, y = 17 + (i % 2 ? -5 : 2);
      h += '<ellipse class="b" cx="' + x + '" cy="' + (y + 6) + '" rx="3.6" ry="5.4" fill="' + C[i % C.length] + '" style="filter:drop-shadow(0 0 4px ' + C[i % C.length] + ')"/><rect x="' + (x - 2.2) + '" y="' + (y - 1) + '" width="4.4" height="3.4" rx="1" fill="#2B4A38"/>';
    }
    return h + '</svg>';
  }
  function flakes(n, seed, page) {
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, h = '';
    for (var i = 0; i < n; i++) {
      var star = page ? i % 4 === 3 : i % 5 === 4;
      h += '<i style="left:' + (rnd() * 100).toFixed(1) + '%;--s:' + (0.5 + rnd() * 0.9).toFixed(2) + ';--o:' + (0.5 + rnd() * 0.5).toFixed(2) +
        ';animation-duration:' + ((page ? 6 : 4) + rnd() * 5).toFixed(2) + 's;animation-delay:-' + (rnd() * (page ? 3 : 8)).toFixed(2) + 's' + (page ? '' : ';top:' + (rnd() * 90 - 10).toFixed(0) + '%') + '">' + (star ? '❄' : '') + '</i>';
    }
    return h;
  }

  var greetSet = false;
  function greet() {
    var g = document.getElementById('bhGreet'); if (!g) return;
    if (g.textContent !== 'Merry Christmas 🎄') g.textContent = 'Merry Christmas 🎄';
    if (!greetSet) { greetSet = true; new MutationObserver(function () { if (g.textContent !== 'Merry Christmas 🎄') g.textContent = 'Merry Christmas 🎄'; }).observe(g, { childList: true, characterData: true, subtree: true }); }
  }

  function apply() {
    root.setAttribute('data-xmas', '1');
    [].forEach.call(hero.querySelectorAll('.xm-layer'), function (e) { e.remove(); });
    var lay = document.createElement('div'); lay.className = 'hs-layer xm-layer'; lay.setAttribute('aria-hidden', 'true');
    lay.innerHTML = '<div class="xm-snow">' + flakes(30, 7, false) + '</div><div class="xm-lights">' + bulbs() + '</div>' +
      '<div class="xm-drift"><svg viewBox="0 0 360 26" preserveAspectRatio="none"><path d="M0 14c40-12 80 6 120-2s80-12 120 0 80 8 120-4v18H0z" fill="#fff" opacity=".9"/><path d="M0 20c50-8 100 4 160-2s120-6 200 0v8H0z" fill="#E8F3FF"/></svg></div>';
    hero.insertBefore(lay, hero.firstChild);
    var sky = document.createElement('div'); sky.className = 'hs-layer xm-layer xm-sky'; sky.setAttribute('aria-hidden', 'true');
    sky.innerHTML = '<div class="xm-sleigh">' + SLEIGH + '</div>'; hero.appendChild(sky);
    if (svg) { svg.setAttribute('viewBox', '0 0 200 200'); svg.innerHTML = TREE; svg.classList.add('hs-art'); }
    if (window.BAIO_SEASON) window.BAIO_SEASON.emoji = '🎄';
    greet();
  }

  /* light snow over the whole home screen while it is open; tapping the tree adds a short heavy fall */
  function snowPage() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.xm-page:not(.xm-burst)')) return;
    var p = document.createElement('div'); p.className = 'xm-page'; p.setAttribute('aria-hidden', 'true'); p.innerHTML = flakes(24, 3, true);
    document.body.appendChild(p);
  }
  function burst() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    [].forEach.call(document.querySelectorAll('.xm-burst'), function (e) { e.remove(); });
    var p = document.createElement('div'); p.className = 'xm-page xm-burst'; p.setAttribute('aria-hidden', 'true'); p.innerHTML = flakes(40, 9, true);
    document.body.appendChild(p);
    setTimeout(function () { p.classList.add('off'); }, 7000);
    setTimeout(function () { p.remove(); }, 8300);
  }

  /* a small sleigh across the top bar (greeting and icons) */
  function topSleigh() {
    var bar = document.querySelector('#bhHome .bh-top'); if (!bar || bar.querySelector('.xm-topsky')) return;
    var t = document.createElement('div'); t.className = 'xm-topsky'; t.setAttribute('aria-hidden', 'true');
    t.innerHTML = '<div class="xm-sleigh xm-top">' + SLEIGH + '</div>'; bar.appendChild(t);
  }

  /* small Christmas touches on the four Study tiles: Santa hat, hanging bauble, little tree, gift */
  var DECO = [
    ['.ic', 'xm-hat', '<svg viewBox="0 0 40 30"><path d="M4 24C8 10 18 3 30 6c4 1 6 5 5 9-3-3-7-4-10-2L12 24z" fill="#E23B4A"/><rect x="1" y="21" width="24" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="16" r="4" fill="#fff"/></svg>'],
    ['', 'xm-bauble', '<svg viewBox="0 0 24 60"><path d="M12 0v34" stroke="#C9A227" stroke-width="1.4"/><rect x="8.5" y="32" width="7" height="5" rx="1.5" fill="#C9A227"/><circle cx="12" cy="47" r="11" fill="#E23B4A"/><path d="M3 45c6 3 12 3 18 0" stroke="#FFD54A" stroke-width="2" fill="none"/><circle cx="8" cy="43" r="2.6" fill="#fff" opacity=".7"/></svg>'],
    ['', 'xm-mini', '<svg viewBox="0 0 40 50"><path d="M20 4 34 22h-7l9 12h-7l9 12H2l9-12H4l9-12H6z" fill="#1E9E5A"/><rect x="17" y="46" width="6" height="4" fill="#7A4A26"/><path d="M20 0l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#FFD54A"/><circle cx="16" cy="24" r="2" fill="#FF4D5E"/><circle cx="24" cy="31" r="2" fill="#FFD54A"/><circle cx="14" cy="39" r="2" fill="#5CC8FF"/><circle cx="27" cy="42" r="2" fill="#FF4D5E"/></svg>'],
    ['', 'xm-gift', '<svg viewBox="0 0 40 40"><rect x="4" y="16" width="32" height="22" rx="3" fill="#3B7BE8"/><rect x="2" y="11" width="36" height="8" rx="2" fill="#5C93F0"/><path d="M20 11v27" stroke="#FFD54A" stroke-width="5"/><path d="M20 11c-3-8-12-9-12-4s9 4 12 4c3 0 12 1 12-4s-9 4-12 4z" fill="none" stroke="#FFD54A" stroke-width="2.6"/></svg>']
  ];
  function decorate() {
    var tiles = document.querySelectorAll('#bhHome .bh-tile');
    DECO.forEach(function (d, i) {
      var tile = tiles[i]; if (!tile) return;
      var host = d[0] ? tile.querySelector(d[0]) : tile; if (!host || host.querySelector('.xm-deco')) return;
      var e = document.createElement('span'); e.className = 'xm-deco ' + d[1]; e.setAttribute('aria-hidden', 'true'); e.innerHTML = d[2]; host.appendChild(e);
    });
  }

  try { apply(); } catch (e) {}
  if (svg) svg.addEventListener('click', function () { svg.classList.remove('xm-pop'); void svg.getBoundingClientRect(); svg.classList.add('xm-pop'); burst(); });
  /* the BAIO Theme picker redraws the hero for a season: put Christmas back on top */
  if (window.BAIO_SEASON && window.BAIO_SEASON.set) {
    var set0 = window.BAIO_SEASON.set;
    window.BAIO_SEASON.set = function (c) { set0(c); try { apply(); } catch (e) {} };
  }
  function start() { greet(); snowPage(); topSleigh(); decorate(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
