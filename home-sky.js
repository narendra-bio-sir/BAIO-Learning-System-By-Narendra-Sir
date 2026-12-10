/* BAIO home hero (and chapter page / Performance Analytics hero headers): a live sky that follows the time of day (runs right after home-season.js, before first paint).
     morning 5:00–11:59 · afternoon 12:00–16:59 · evening 17:00–19:59 · night 20:00–4:59
   It sets data-tod on <html>, paints the hero sky, swaps the hero drawing for the sun / moon scene and adds moving
   clouds, birds, stars and shooting stars. The season theme (BAIO Theme) still adds its snow / rain / lights over
   the sky and tints the rest of the page. Re-checks every minute.
   Test: index.html?tod=morning|afternoon|evening|night */
(function () {
  /* Home hero card, or a chapter page's hero header (chapter-ui/home-skin.js loads this file there) */
  var hero = document.querySelector('#bhHome .bh-hero'), chap = false;
  if (!hero) { hero = document.querySelector('.app > .header, header.an-hero'); chap = !!hero; }
  if (!hero || hero.hasAttribute('data-sky')) return;
  hero.setAttribute('data-sky', chap ? 'c' : '1');
  var svg = chap ? null : hero.querySelector(':scope > svg'), greet = chap ? null : document.getElementById('bhGreet');
  var q = new URLSearchParams(location.search), force = q.get('tod');
  var root = document.documentElement;

  var css = document.createElement('style'); css.id = 'bhSkyCss';
  css.textContent = [
    /* skies: darker on the left so the white words stay readable */
    'html[data-tod] #bhHome .bh-hero{transition:background .8s}',
    'html[data-tod="morning"] #bhHome .bh-hero{background:radial-gradient(circle at 80% 78%,rgba(255,214,140,.85),transparent 42%),linear-gradient(150deg,#27407E 0%,#4F6FC0 38%,#E48A8C 74%,#FFC58A 100%);box-shadow:0 18px 36px rgba(230,120,110,.32)}',
    'html[data-tod="afternoon"] #bhHome .bh-hero{background:radial-gradient(circle at 78% 22%,rgba(255,246,190,.75),transparent 40%),linear-gradient(150deg,#0F4FA8 0%,#1E7BDB 48%,#5FB4F5 82%,#A9DBFF 100%);box-shadow:0 18px 36px rgba(30,123,219,.32)}',
    'html[data-tod="evening"] #bhHome .bh-hero{background:radial-gradient(circle at 78% 74%,rgba(255,170,90,.8),transparent 40%),linear-gradient(160deg,#241052 0%,#5B2387 36%,#C2457E 68%,#FF8E5E 100%);box-shadow:0 18px 36px rgba(194,69,126,.34)}',
    'html[data-tod="night"] #bhHome .bh-hero{background:radial-gradient(circle at 80% 26%,rgba(160,180,255,.35),transparent 40%),linear-gradient(160deg,#070B26 0%,#121A4A 50%,#22296E 100%);box-shadow:0 18px 36px rgba(10,14,50,.5)}',
    'html[data-tod]:not([data-theme="light"]) #bhHome .bh-hero{border:1px solid rgba(255,255,255,.08)}',
    'html[data-tod] #bhHome .bh-hero .bh-tag{background:rgba(255,255,255,.2);color:#fff}',
    'html[data-tod] #bhHome .bh-hero p{color:#fff;opacity:.92}',
    'html[data-tod] #bhHome .bh-go{background:#fff;color:#1B2559 !important}',
    'html[data-tod="evening"] #bhHome .bh-go{color:#5B2387 !important}',
    'html[data-tod="night"] #bhHome .bh-go{background:#FFE9A8;color:#121A4A !important}',
    /* the season's snow / sun sparkles / rain / lights (BAIO Theme) keep moving across the sky, behind the words */
    'html[data-tod] #bhHome .bh-hero > svg{opacity:1;filter:drop-shadow(0 12px 18px rgba(0,0,0,.28));animation:none}',
    '.bh-hero .tod-layer{-webkit-mask-image:none;mask-image:none}',
    '.tod-layer span{position:absolute;display:block}',
    /* stars */
    '.tod-layer .st{width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;opacity:var(--o);animation:todTw var(--d) ease-in-out infinite;animation-delay:var(--l)}',
    '@keyframes todTw{50%{opacity:.15;transform:scale(.6)}}',
    /* shooting star */
    '.tod-layer .sh{top:12%;left:30%;width:90px;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff);transform:rotate(-24deg);opacity:0;animation:todSh 7s ease-in 2s infinite}',
    '@keyframes todSh{0%{opacity:0;translate:0 0}3%{opacity:1}12%{opacity:0;translate:-180px 80px}100%{opacity:0;translate:-180px 80px}}',
    /* clouds drifting across the whole card */
    '.tod-layer .cl{width:var(--w);height:calc(var(--w)*.34);border-radius:99px;background:rgba(255,255,255,var(--a));top:var(--t);left:-30%;animation:todCl var(--d) linear infinite;animation-delay:var(--l)}',
    '.tod-layer .cl::before,.tod-layer .cl::after{content:"";position:absolute;border-radius:50%;background:inherit}',
    '.tod-layer .cl::before{width:46%;height:130%;left:16%;top:-62%}',
    '.tod-layer .cl::after{width:34%;height:100%;left:48%;top:-42%}',
    '@keyframes todCl{to{left:115%}}',
    /* birds */
    '.tod-layer .bd{width:16px;height:8px;top:var(--t);left:-10%;animation:todBd var(--d) linear infinite;animation-delay:var(--l)}',
    '.tod-layer .bd::before,.tod-layer .bd::after{content:"";position:absolute;top:0;width:8px;height:8px;border-top:2px solid var(--c);border-radius:50% 50% 0 0;animation:todFl .5s ease-in-out infinite alternate}',
    '.tod-layer .bd::before{left:0;transform-origin:100% 100%}.tod-layer .bd::after{right:0;transform-origin:0 100%}',
    '@keyframes todBd{0%{left:-10%;translate:0 0}50%{translate:0 -10px}100%{left:110%;translate:0 6px}}',
    '@keyframes todFl{to{transform:rotate(-18deg)}}',
    /* drawing parts */
    '.bh-hero svg .t-spin{transform-box:fill-box;transform-origin:center;animation:todSpin 40s linear infinite}',
    '.bh-hero svg .t-glow{transform-box:fill-box;transform-origin:center;animation:todGlow 4s ease-in-out infinite}',
    '.bh-hero svg .t-rise{animation:none}',
    '.bh-hero svg .t-sink{animation:none}',
    '.bh-hero svg .t-wave{animation:todWave 3s ease-in-out infinite}',
    '.bh-hero svg .t-tw{animation:todTw 3s ease-in-out infinite}',
    '.bh-hero svg .t-tw2{animation:todTw 4.4s ease-in-out 1.2s infinite}',
    '.bh-hero svg .t-cloud{animation:todDrift 9s ease-in-out infinite}',
    '.bh-hero svg .t-slow{animation-duration:13s;animation-direction:alternate-reverse}',
    '.bh-hero svg .t-fly{animation:todFly 6s ease-in-out infinite}',
    '@keyframes todFly{50%{transform:translate(-12px,-6px)}}',
    '@keyframes todSpin{to{transform:rotate(360deg)}}',
    '@keyframes todGlow{50%{transform:scale(1.08);opacity:.75}}',
    '@keyframes todRise{50%{transform:translateY(-7px)}}',
    '@keyframes todSink{50%{transform:translateY(6px)}}',
    '@keyframes todWave{50%{transform:translateX(5px);opacity:.55}}',
    '@keyframes todDrift{50%{transform:translateX(-10px)}}',
    /* chapter pages: the same skies on the hero header; the chapter's own icon stays as it is */
    'html[data-tod="morning"] [data-sky="c"]{background:radial-gradient(circle at 84% 70%,rgba(255,214,140,.85),transparent 42%),linear-gradient(150deg,#27407E 0%,#4F6FC0 38%,#E48A8C 74%,#FFC58A 100%)!important;box-shadow:0 18px 36px rgba(230,120,110,.32)!important}',
    'html[data-tod="afternoon"] [data-sky="c"]{background:radial-gradient(circle at 84% 24%,rgba(255,246,190,.75),transparent 40%),linear-gradient(150deg,#0F4FA8 0%,#1E7BDB 48%,#5FB4F5 82%,#A9DBFF 100%)!important;box-shadow:0 18px 36px rgba(30,123,219,.32)!important}',
    'html[data-tod="evening"] [data-sky="c"]{background:radial-gradient(circle at 84% 70%,rgba(255,170,90,.8),transparent 40%),linear-gradient(160deg,#241052 0%,#5B2387 36%,#C2457E 68%,#FF8E5E 100%)!important;box-shadow:0 18px 36px rgba(194,69,126,.34)!important}',
    'html[data-tod="night"] [data-sky="c"]{background:radial-gradient(circle at 84% 26%,rgba(160,180,255,.35),transparent 40%),linear-gradient(160deg,#070B26 0%,#121A4A 50%,#22296E 100%)!important;box-shadow:0 18px 36px rgba(10,14,50,.5)!important}',
    '[data-sky="c"] > .tod-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;border-radius:inherit}',
    '.tod-layer .orb{right:6%;top:10%;width:96px;height:96px;border-radius:50%;filter:blur(2px);animation:todGlow 4s ease-in-out infinite}',
    'html[data-tod="morning"] .tod-layer .orb{top:auto;bottom:-30px;background:radial-gradient(circle,#FFE9A0 0%,#FFC94A 45%,rgba(255,170,80,0) 70%)}',
    'html[data-tod="afternoon"] .tod-layer .orb{background:radial-gradient(circle,#FFFBD0 0%,#FFE45C 42%,rgba(255,220,90,0) 70%)}',
    'html[data-tod="evening"] .tod-layer .orb{top:auto;bottom:-34px;background:radial-gradient(circle,#FFD08A 0%,#FF7A45 45%,rgba(255,110,70,0) 70%)}',
    'html[data-tod="night"] .tod-layer .orb{width:130px;height:130px;right:-10px;top:26px;filter:none;animation:none;background:radial-gradient(circle,rgba(235,240,255,.5) 0%,rgba(190,205,255,.26) 36%,rgba(160,180,255,.08) 55%,rgba(160,180,255,0) 70%)}',
    'html[data-tod="night"] .tod-layer .orb::after{content:"";position:absolute;left:4px;top:42px;width:30px;height:30px;border-radius:50%;box-shadow:-9px -7px 0 0 #FFF1C4;filter:drop-shadow(0 0 6px rgba(255,240,190,.75))}',
    '@media (prefers-reduced-motion:reduce){.tod-layer span,.tod-layer span::before,.tod-layer span::after,.bh-hero svg *{animation:none!important}.tod-layer .sh,.tod-layer .cl,.tod-layer .bd{display:none}}'
  ].join('\n');
  document.head.appendChild(css);

  function rays(cx, cy, r1, r2, n, col, w) {
    var s = '<g class="t-spin" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round">';
    for (var k = 0; k < n; k++) { var a = k * 2 * Math.PI / n; s += '<path d="M' + (cx + r1 * Math.cos(a)).toFixed(1) + ' ' + (cy + r1 * Math.sin(a)).toFixed(1) + 'L' + (cx + r2 * Math.cos(a)).toFixed(1) + ' ' + (cy + r2 * Math.sin(a)).toFixed(1) + '"/>'; }
    return s + '</g>';
  }
  /* each scene sits in a round window (like the original cell / snow globe) */
  function win(id, top, bot, inner) {
    return '<defs><linearGradient id="' + id + 'S" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + top + '"/><stop offset="1" stop-color="' + bot + '"/></linearGradient>' +
      '<clipPath id="' + id + 'C"><circle cx="100" cy="100" r="80"/></clipPath></defs>' +
      '<circle cx="100" cy="100" r="80" fill="url(#' + id + 'S)"/><g clip-path="url(#' + id + 'C)">' + inner + '</g>' +
      '<circle cx="100" cy="100" r="80" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5"/>' +
      '<path d="M48 52a68 68 0 0 1 40-26" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round" fill="none"/>';
  }
  var bird = function (x, y, k, c) { return '<path class="t-fly" style="animation-delay:-' + k + 's" d="M' + x + ' ' + y + 'q5-6 10 0q5-6 10 0" stroke="' + c + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; };
  var cloud = function (x, y, sc, op, cls, col) { return '<g class="' + cls + '" opacity="' + op + '"><path transform="translate(' + x + ' ' + y + ') scale(' + sc + ')" d="M0 24a12 12 0 0 1 16-14 18 18 0 0 1 34 2 11 11 0 0 1 4 22H6a8 8 0 0 1-6-10z" fill="' + (col || '#fff') + '"/></g>'; };
  var ART = {
    morning: win('tdM', '#8DB4FF', '#FFD2A1',
      '<g class="t-rise">' + rays(100, 130, 40, 62, 14, '#FFF0B8', 6) + '<circle class="t-glow" cx="100" cy="130" r="44" fill="#FFF3C4" opacity=".45"/><circle cx="100" cy="130" r="32" fill="#FFC94A"/><circle cx="92" cy="122" r="12" fill="#FFE9A0" opacity=".7"/></g>' +
      '<path d="M10 148c26-18 54-20 84-8s58 10 100-8v70H10z" fill="#4FAE6E"/><path d="M10 164c34-14 72-10 108 0s50 6 76-2v40H10z" fill="#2F8552"/>' +
      cloud(38, 52, .9, .95, 't-cloud') + cloud(120, 74, .6, .8, 't-cloud t-slow') + bird(118, 46, 0, '#2B3F70') + bird(140, 58, .25, '#2B3F70')),
    afternoon: win('tdA', '#2F8CF0', '#BFE4FF',
      rays(108, 74, 34, 56, 12, '#FFF6B0', 6) + '<circle class="t-glow" cx="108" cy="74" r="40" fill="#FFF8C8" opacity=".4"/><circle cx="108" cy="74" r="30" fill="#FFD93B"/><circle cx="100" cy="66" r="11" fill="#FFF2A6" opacity=".75"/>' +
      '<path d="M10 164c40-10 80-12 120-4s50 6 70 0v40H10z" fill="#5CC27C"/>' +
      cloud(30, 110, 1.15, 1, 't-cloud') + cloud(128, 120, .7, .9, 't-cloud t-slow') + cloud(54, 40, .55, .75, 't-cloud t-slow')),
    evening: win('tdE', '#5A2387', '#FF9A62',
      '<circle class="t-tw" cx="60" cy="44" r="2" fill="#fff"/><circle class="t-tw2" cx="140" cy="36" r="1.8" fill="#fff"/><circle class="t-tw" cx="100" cy="30" r="1.4" fill="#fff"/>' +
      '<g class="t-sink"><circle class="t-glow" cx="100" cy="124" r="46" fill="#FFC08A" opacity=".4"/><circle cx="100" cy="124" r="32" fill="#FF7A45"/><circle cx="92" cy="116" r="12" fill="#FFB27A" opacity=".7"/></g>' +
      '<rect x="10" y="128" width="190" height="80" fill="#3B1A5E"/><path d="M10 128h190" stroke="#FFC48A" stroke-width="2" opacity=".8"/>' +
      '<g stroke="#FF9F6B" stroke-width="4" stroke-linecap="round"><path class="t-wave" d="M70 142h60"/><path class="t-wave" style="animation-delay:-1s" d="M80 154h40" opacity=".8"/><path class="t-wave" style="animation-delay:-2s" d="M90 166h20" opacity=".6"/></g>' +
      bird(52, 70, 0, '#2A0F3F') + bird(74, 82, .3, '#2A0F3F')),
    night: win('tdN', '#141B55', '#2E3990',
      '<g fill="#fff"><circle class="t-tw" cx="44" cy="80" r="1.6"/><circle class="t-tw2" cx="64" cy="140" r="1.4"/><circle class="t-tw" cx="150" cy="150" r="1.6"/><circle class="t-tw2" cx="84" cy="42" r="1.4"/>' +
      '<path class="t-tw" d="M150 46l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z"/><path class="t-tw2" d="M58 104l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>' +
      '<defs><mask id="tdNm"><rect width="200" height="200" fill="#fff"/><circle cx="124" cy="80" r="34" fill="#000"/></mask></defs>' +
      '<circle class="t-glow" cx="104" cy="94" r="52" fill="#B8C4FF" opacity=".22"/>' +
      '<g mask="url(#tdNm)"><circle cx="104" cy="94" r="40" fill="#FFF1B8"/><circle cx="84" cy="106" r="6" fill="#E5C66E" opacity=".6"/><circle cx="78" cy="84" r="4" fill="#E5C66E" opacity=".55"/><circle cx="96" cy="122" r="3.5" fill="#E5C66E" opacity=".5"/></g>' +
      cloud(92, 138, .8, .9, 't-cloud', '#3E4894'))
  };
  var EMO = { morning: '🌅', afternoon: '☀️', evening: '🌇', night: '🌙' };
  var HELLO = { morning: 'Good morning', afternoon: 'Good afternoon', evening: 'Good evening', night: 'Good evening' };

  function period(d) {
    if (force && ART[force]) return force;
    var h = d.getHours();
    return h >= 5 && h < 12 ? 'morning' : h < 17 && h >= 12 ? 'afternoon' : h >= 17 && h < 20 ? 'evening' : 'night';
  }
  function layer(t) {
    var seed = 5, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, h = '', i;
    var stars = { morning: 0, afternoon: 0, evening: 10, night: 28 }[t];
    for (i = 0; i < stars; i++) h += '<span class="st" style="left:' + (rnd() * 100).toFixed(1) + '%;top:' + (rnd() * (t === 'evening' ? 45 : 92)).toFixed(1) + '%;--o:' + (.35 + rnd() * .6).toFixed(2) + ';--d:' + (2 + rnd() * 3).toFixed(2) + 's;--l:-' + (rnd() * 4).toFixed(2) + 's"></span>';
    if (t === 'night') h += '<span class="sh"></span>';
    var clouds = { morning: [[110, '12%', .22, 38, 0], [70, '58%', .16, 52, -20]], afternoon: [[120, '10%', .28, 34, -6], [80, '62%', .2, 46, -26], [60, '34%', .14, 58, -40]], evening: [[100, '30%', .1, 50, -12]], night: [[110, '64%', .07, 64, -30]] }[t];
    clouds.forEach(function (c) { h += '<span class="cl" style="--w:' + c[0] + 'px;--t:' + c[1] + ';--a:' + c[2] + ';--d:' + c[3] + 's;--l:' + c[4] + 's"></span>'; });
    var birds = { morning: 3, afternoon: 0, evening: 2, night: 0 }[t], bc = t === 'evening' ? '#2A0F3F' : '#24365E';
    for (i = 0; i < birds; i++) h += '<span class="bd" style="--t:' + (14 + i * 9 + rnd() * 6).toFixed(0) + '%;--d:' + (16 + i * 4) + 's;--l:-' + (i * 5 + 2) + 's;--c:' + bc + ';scale:' + (1 - i * .18).toFixed(2) + '"></span>';
    if (chap) h = '<span class="orb"></span>' + h;
    var lay = document.createElement('div'); lay.className = (chap ? '' : 'hs-layer ') + 'tod-layer'; lay.setAttribute('aria-hidden', 'true'); lay.innerHTML = h;
    return lay;
  }

  var cur = null;
  function apply(force2) {
    var t = period(new Date());
    if (t === cur && !force2) return;
    cur = t;
    root.setAttribute('data-tod', t);
    [].forEach.call(hero.querySelectorAll('.tod-layer'), function (e) { e.remove(); });
    hero.insertBefore(layer(t), hero.firstChild);
    if (svg) { svg.setAttribute('viewBox', '0 0 200 200'); svg.innerHTML = ART[t]; svg.classList.add('hs-art'); }
    var hr = new Date().getHours(), hello = t === 'night' && hr < 5 && !force ? 'Hello, night owl' : HELLO[t];
    if (greet) greet.textContent = hello + ' ' + EMO[t];
    if (window.BAIO_SEASON) window.BAIO_SEASON.emoji = EMO[t];
  }
  try { apply(); } catch (e) {}

  /* the BAIO Theme picker redraws the hero for a season: put the sky back on top of it */
  if (window.BAIO_SEASON && window.BAIO_SEASON.set) {
    var set0 = window.BAIO_SEASON.set;
    window.BAIO_SEASON.set = function (c) { set0(c); try { apply(true); } catch (e) {} };
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) try { apply(); } catch (e) {} });
  window.BAIO_SKY = { get: function () { return cur; }, refresh: function () { apply(true); } };
})();
