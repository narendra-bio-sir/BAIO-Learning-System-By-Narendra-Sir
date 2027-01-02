/* BAIO Theme for the whole app. Loaded at the end of <head> on every page.
   Reads the student's choice (localStorage 'baio_home_theme', set from Home → More tools → BAIO Theme):
     original (default: nothing changes) · auto (by season) · winter · summer · monsoon · festive
   How it works: each page's own colour variables (page background, cards, lines, gold and teal accents) keep their
   lightness but take the theme's hue, so text contrast stays the same in dark and light mode on every page.
   A few soft seasonal sparkles float at the top of the page (still when reduced motion is on).
   Test: any page with ?season=winter (or summer, monsoon, festive, auto, original). */
/* Every page: no square tap flash. Android Chrome paints a grey/blue rectangle over a tapped button or link that
   ignores its rounded corners; turn it off and give pressed buttons a soft dim instead. */
(function () {
  var st = document.createElement('style'); st.id = 'baio-tap';
  st.textContent = 'html{-webkit-tap-highlight-color:transparent}'
    + 'button,a,[role="button"],label,summary,.btn,.chip{-webkit-tap-highlight-color:transparent}'
    + 'button:not(:disabled):active,.btn:active,[role="button"]:active{opacity:.82}';
  (document.head || document.documentElement).appendChild(st);
})();
(function () {
  var KEY = 'baio_home_theme', CHOICES = ['original', 'auto', 'winter', 'summer', 'monsoon', 'festive'];
  /* hue for backgrounds, for the "gold" accents and for the "teal" accents; min saturation for backgrounds */
  var T = {
    winter:  { bg: 218, a: 212, b: 192, sat: .34, p: 'snow',   c: ['#ffffff', '#cfe4ff'] },
    summer:  { bg: 24,  a: 26,  b: 42,  sat: .34, p: 'sun',    c: ['#ffe27a', '#ffb648'] },
    monsoon: { bg: 168, a: 150, b: 182, sat: .30, p: 'rain',   c: ['#bff3ff', '#9fe3d0'] },
    festive: { bg: 346, a: 38,  b: 352, sat: .34, p: 'lights', c: ['#ffe58a', '#ff9f43'] }
  };
  var BG = ['--navy', '--navy2', '--bg', '--bg-0', '--bg-1', '--bg-2', '--panel', '--panel2', '--panel-2', '--card', '--card2', '--bh-bg', '--bh-card'];
  var GOLD = ['--gold', '--gold2', '--gold-2', '--p1', '--p3', '--hs-p1', '--hs-p3', '--fv-1', '--fv-2'], TEAL = ['--teal', '--teal2', '--teal-2', '--teal-soft', '--sel'], LINE = ['--line', '--border'];
  var ALL = BG.concat(GOLD, TEAL, LINE), root = document.documentElement;

  function choice() {
    var c = 'original';
    try { c = localStorage.getItem(KEY) || 'original'; } catch (e) {}
    try { var q = new URLSearchParams(location.search).get('season'); if (CHOICES.indexOf(q) >= 0) c = q; } catch (e) {}
    return CHOICES.indexOf(c) >= 0 ? c : 'original';
  }
  function season(c) {
    if (c !== 'auto') return c;
    var d = new Date(); try { var qd = new URLSearchParams(location.search).get('date'); if (qd && /^\d{4}-\d{2}-\d{2}$/.test(qd)) d = new Date(qd + 'T09:00:00'); } catch (e) {}
    var m = d.getMonth() + 1; return (m === 12 || m <= 2) ? 'winter' : m <= 5 ? 'summer' : m <= 9 ? 'monsoon' : 'festive';
  }
  /* colour helpers */
  function parse(v) {
    v = (v || '').trim(); var m;
    if ((m = v.match(/^#([0-9a-f]{3,8})$/i))) { var h = m[1]; if (h.length < 6) h = h.split('').map(function (x) { return x + x; }).join('');
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1]; }
    if ((m = v.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i))) {
      var a = m[4] == null ? 1 : /%$/.test(m[4]) ? parseFloat(m[4]) / 100 : +m[4]; return [+m[1], +m[2], +m[3], a]; }
    return null;
  }
  function toHsl(r, g, b) { r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = 0, h = 0, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; }
  function fromHsl(h, s, l) { h = ((h % 360) + 360) % 360 / 360; if (!s) return [l, l, l].map(function (x) { return Math.round(x * 255); });
    var q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = function (t) { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map(function (x) { return Math.round(x * 255); }); }
  /* relative luminance (WCAG): how bright a colour looks, so blue/gold/green accents keep the original's contrast */
  function lum(r, g, b) { var f = function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); }
  function shift(v, hue, minSat, keepLum) {
    var c = parse(v); if (!c) return null; var hsl = toHsl(c[0], c[1], c[2]);
    if (keepLum) {   /* find the lightness at which the new hue is exactly as bright as the original */
      var want = lum(c[0], c[1], c[2]), sat = Math.min(Math.max(hsl[1], minSat || 0), .9), lo = 0, hi = 1;
      for (var k = 0; k < 18; k++) { var mid = (lo + hi) / 2, t = fromHsl(hue, sat, mid); if (lum(t[0], t[1], t[2]) < want) lo = mid; else hi = mid; }
      hsl[2] = (lo + hi) / 2;
    }
    if (hsl[1] < .04 && hsl[2] > .96) return null;            /* pure white cards stay white */
    var s = Math.max(hsl[1], minSat || 0); if (minSat && hsl[2] > .85) s = Math.max(s, .62);   /* light page backgrounds: a visible tint */
    if (hsl[2] < .06 || hsl[2] > .99) s = Math.min(s, .25);
    var o = fromHsl(hue, Math.min(s, .9), hsl[2]);
    return c[3] < 1 ? 'rgba(' + o.join(',') + ',' + (+c[3].toFixed(3)) + ')' : '#' + o.map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }

  var applied = null;
  function clear() { ALL.forEach(function (n) { root.style.removeProperty(n); }); }
  function apply() {
    var c = choice(), key = season(c);
    clear(); applied = null;
    if (key === 'original' || !T[key]) { root.removeAttribute('data-baio-theme'); band(null); storm(null); return; }
    var t = T[key], cs = getComputedStyle(root);
    root.setAttribute('data-baio-theme', key);
    var set = function (list, hue, minSat, keepLum) { list.forEach(function (n) { var v = cs.getPropertyValue(n); if (!v) return; var nv = shift(v, hue, minSat, keepLum); if (nv) root.style.setProperty(n, nv); }); };
    /* accents (headings, links, "6 ways to study") keep the original's brightness, so they stay as readable on light pages as in dark */
    set(BG, t.bg, t.sat); set(GOLD, t.a, .55, true); set(TEAL, t.b, .45, true); set(LINE, t.a, .3);
    applied = key; band(key); heroes(); storm(key);
    if (document.querySelector('link[href*="chapter-ui/home-skin.css"]')) root.setAttribute('data-baio-skin', '');
  }
  /* mark the hero cards drawn with the BAIO purple gradient, so only those (never other pages' own hero designs) are recoloured */
  function heroes() {
    if (!document.body) return;
    var list = document.querySelectorAll('.app>.header,.hero');
    for (var i = 0; i < list.length; i++) {
      var el = list[i]; if (el.classList.contains('bt-hero') || el.closest('#bhHome')) continue;
      if (/rgb\(74, 31, 209\)/.test(getComputedStyle(el).backgroundImage)) el.classList.add('bt-hero');
    }
  }

  /* a few soft sparkles at the very top of the page (scrolls away with it); not on Home, which has its own */
  function band(key) {
    var old = document.getElementById('baioThemeBand'); if (old) old.remove();
    if (!key || !document.body || document.getElementById('bhHome')) return;
    var t = T[key], d = document.createElement('div'), h = '', seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    d.id = 'baioThemeBand'; d.setAttribute('aria-hidden', 'true'); d.className = 'bt-' + t.p;
    for (var i = 0; i < 16; i++) h += '<i style="left:' + (rnd() * 100).toFixed(1) + '%;top:' + (rnd() * 100).toFixed(1) + '%;background:' + t.c[i % 2] + ';animation-delay:-' + (rnd() * 6).toFixed(2) + 's;animation-duration:' + (4 + rnd() * 4).toFixed(2) + 's"></i>';
    d.innerHTML = h; document.body.appendChild(d);
  }
  /* monsoon: thunder and lightning on the hero card (Home hero, chapter headers, purple BAIO heroes) —
     a soft flash and a zig-zag bolt every few seconds (the card itself never moves); nothing moves with reduced motion */
  var BOLT = '<path d="M27 0 11 50h12L6 118l30-76H23L36 0z"/>';
  function storm(key) {
    if (!document.body) return;
    var hosts = document.querySelectorAll('#bhHome .bh-hero,.app>.header,header.an-hero,.bt-hero');
    for (var i = 0; i < hosts.length; i++) {
      var h = hosts[i], s = h.querySelector(':scope>.bt-storm');
      if (key !== 'monsoon') { if (s) s.remove(); h.classList.remove('bt-thunder'); continue; }
      h.classList.add('bt-thunder');
      if (s) continue;
      if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
      s = document.createElement('div'); s.className = 'bt-storm'; s.setAttribute('aria-hidden', 'true');
      s.innerHTML = '<span class="fl"></span><svg class="bo b1" viewBox="0 0 40 120">' + BOLT + '</svg><svg class="bo b2" viewBox="0 0 40 120">' + BOLT + '</svg>';
      h.appendChild(s);
    }
  }
  var css = document.createElement('style');
  css.textContent = '#baioThemeBand{position:absolute;left:0;right:0;top:0;height:200px;pointer-events:none;overflow:hidden;z-index:2147483000;' +
    '-webkit-mask-image:linear-gradient(#000 40%,transparent);mask-image:linear-gradient(#000 40%,transparent)}' +
    '#baioThemeBand i{position:absolute;display:block;width:5px;height:5px;border-radius:50%;opacity:.55}' +
    '#baioThemeBand.bt-rain i{width:2px;height:12px;border-radius:2px;opacity:.45}' +
    '#baioThemeBand.bt-lights i{box-shadow:0 0 8px 2px rgba(255,200,80,.6)}' +
    '@media (prefers-reduced-motion:no-preference){#baioThemeBand i{animation:btFloat ease-in-out infinite}#baioThemeBand.bt-snow i,#baioThemeBand.bt-rain i{animation-name:btFall;animation-timing-function:linear}}' +
    '@keyframes btFloat{0%,100%{transform:translateY(0);opacity:.55}50%{transform:translateY(-10px);opacity:.15}}' +
    '@keyframes btFall{from{transform:translateY(-30px);opacity:0}15%{opacity:.6}to{transform:translateY(180px);opacity:0}}' +
    '.bt-thunder{isolation:isolate}' +
    '.bt-storm{position:absolute!important;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;z-index:-1!important}' +
    '.bt-storm .fl{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse at 66% 0%,rgba(255,255,255,.95),rgba(215,232,255,.5) 50%,rgba(215,232,255,.12) 90%)}' +
    '.bt-storm .bo{position:absolute;width:34px;height:102px;top:-6px;right:32%;opacity:0;fill:#FFF8D6;filter:drop-shadow(0 0 6px #fff) drop-shadow(0 0 14px rgba(180,215,255,.95))}' +
    '.bt-storm .b2{width:22px;height:66px;right:auto;left:42%;top:-4px;transform:rotate(14deg)}' +
    '@media (prefers-reduced-motion:no-preference){.bt-storm .fl{animation:btFlash 9s linear infinite}.bt-storm .b1{animation:btBolt 9s linear infinite}' +
      '.bt-storm .b2{animation:btBolt2 9s linear infinite}}' +
    '@keyframes btFlash{0%,22%{opacity:0}23%{opacity:.35}24%{opacity:0}60%{opacity:0}61%{opacity:.9}62%{opacity:.15}63.5%{opacity:.75}66%{opacity:0}100%{opacity:0}}' +
    '@keyframes btBolt{0%,60.5%{opacity:0}61%{opacity:1}62%{opacity:.2}63.5%{opacity:1}65.5%{opacity:0}100%{opacity:0}}' +
    '@keyframes btBolt2{0%,22.5%{opacity:0}23%{opacity:.8}24.5%{opacity:0}100%{opacity:0}}' +
    '@media print{.bt-storm{display:none}}' +
    '@media print{#baioThemeBand{display:none}}' +
    /* a purple BAIO hero card (chapter pages, Store, games, rapid fire) takes the theme's colours (same gradients as the Home hero) */
    [['winter', '#1C3F94', '#2F67D6', '#6FA8FF', '120,190,255', '28,63,148'], ['summer', '#C2410C', '#E2532B', '#FFB648', '255,220,120', '226,83,43'],
     ['monsoon', '#0B5D57', '#11806F', '#3DB38E', '160,240,220', '11,93,87'], ['festive', '#7A1838', '#B8323A', '#F08A24', '255,200,90', '122,24,56']].map(function (g) {
      var on = 'html[data-baio-theme="' + g[0] + '"][data-baio-skin] ';   /* chapter pages (chapter-ui/home-skin.css): purple buttons, active tabs */
      return on + '.btn:not(.secondary),' + on + '.tab-btn.active,' + on + '.tabbar .tab.active,' + on + '.start-btn,' + on + '.fc-btn.primary,' + on + '.qz-next,' + on + '.opt-btn.sel,' + on + '.marks-info' +
        '{background:linear-gradient(135deg,' + g[1] + ',' + g[2] + ')!important;box-shadow:0 6px 14px rgba(' + g[5] + ',.3)!important}' +
        on + '.hs-tile .lk{color:' + g[1] + '!important}' + on + '.btn.secondary{border-color:rgba(' + g[5] + ',.35)!important}' +
        'html[data-baio-theme="' + g[0] + '"] .bt-hero{background:radial-gradient(circle at 85% 25%,rgba(' + g[4] + ',.5),transparent 45%),linear-gradient(135deg,' + g[1] + ' 0%,' + g[2] + ' 50%,' + g[3] + ' 100%)!important;box-shadow:0 18px 36px rgba(' + g[5] + ',.35)!important}';
    }).join('');
  (document.head || root).appendChild(css);

  apply();
  /* again once the body and late stylesheets are in, and whenever the page switches light/dark */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
  window.addEventListener('load', apply);
  var busy = false, mo = new MutationObserver(function () { if (busy) return; busy = true; setTimeout(function () { busy = false; apply(); }, 0); });
  mo.observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  document.addEventListener('DOMContentLoaded', function () { if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] }); });
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(); });
  window.BAIO_APP_THEME = { refresh: apply, current: function () { return applied || 'original'; } };
})();

/* Smooth light <-> dark switch on every page. Pages switch with documentElement.setAttribute('data-theme', ...)
   or removeAttribute('data-theme'); when that happens right after a tap, the whole page cross-fades from the old
   look to the new one (View Transitions), so cards, gradients, text and pictures all change together.
   Phones without View Transitions get a colour fade instead. Page loads, reduced motion and background
   syncs stay instant. While the fade starts, getAttribute/hasAttribute already report the new theme. */
(function () {
  var root = document.documentElement;
  if (!root || root.__baioThemeFade) return;
  root.__baioThemeFade = true;
  var oSet = root.setAttribute, oRem = root.removeAttribute, oGet = root.getAttribute, oHas = root.hasAttribute;
  var GONE = {}, pending = null, waiting = false, fadeT = 0, MS = 450;
  var st = document.createElement('style'); st.id = 'baio-theme-fade';
  st.textContent = '::view-transition-old(root),::view-transition-new(root){animation-duration:' + MS + 'ms;animation-timing-function:cubic-bezier(.4,0,.2,1)}'
    + 'html.baio-tt,html.baio-tt *,html.baio-tt *:before,html.baio-tt *:after{transition:background-color ' + MS + 'ms ease,color ' + MS + 'ms ease,border-color ' + MS + 'ms ease,fill ' + MS + 'ms ease,stroke ' + MS + 'ms ease,box-shadow ' + MS + 'ms ease,outline-color ' + MS + 'ms ease!important}';
  (document.head || root).appendChild(st);
  function isTheme(n) { return String(n).toLowerCase() === 'data-theme'; }
  function now() { return oHas.call(root, 'data-theme') ? oGet.call(root, 'data-theme') : GONE; }
  function commit(v) { if (v === GONE) oRem.call(root, 'data-theme'); else oSet.call(root, 'data-theme', v); }
  function refresh() { try { if (window.BAIO_APP_THEME) window.BAIO_APP_THEME.refresh(); } catch (e) {} }
  function canFade() {
    if (document.readyState !== 'complete' || document.visibilityState === 'hidden') return false;
    try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false; } catch (e) {}
    var ua = navigator.userActivation; return !ua || ua.isActive;   /* only when the student just tapped */
  }
  function change(v) {
    if (waiting) { pending = v; return; }               /* a fade is about to start: it takes the latest choice */
    if (v === now()) return commit(v);
    if (!canFade()) return commit(v);
    if (document.startViewTransition) {
      pending = v; waiting = true;
      try {
        document.startViewTransition(function () { var p = pending; pending = null; waiting = false; commit(p); refresh(); });
      } catch (e) { var p = pending; pending = null; waiting = false; commit(p); }
      return;
    }
    root.classList.add('baio-tt'); commit(v); clearTimeout(fadeT);
    fadeT = setTimeout(function () { root.classList.remove('baio-tt'); }, MS + 80);
  }
  root.setAttribute = function (n, v) { if (isTheme(n)) return change(String(v)); return oSet.apply(this, arguments); };
  root.removeAttribute = function (n) { if (isTheme(n)) return change(GONE); return oRem.apply(this, arguments); };
  root.getAttribute = function (n) { if (pending !== null && isTheme(n)) return pending === GONE ? null : pending; return oGet.apply(this, arguments); };
  root.hasAttribute = function (n) { if (pending !== null && isTheme(n)) return pending !== GONE; return oHas.apply(this, arguments); };
})();

/* The phone's status bar (meta theme-color) follows the page. After load and after every light/dark switch it takes
   the colour of the bar pinned at the top of the page, or else the page background, so the strip above the app
   is never dark over a light page (or light over a dark one). */
(function () {
  var root = document.documentElement;
  if (!root || window.__baioStatusBar) return;
  window.__baioStatusBar = true;
  var t1 = 0, t2 = 0, last = '';
  function rgba(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    return p.length < 3 ? null : [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  }
  function bg(el) { try { return rgba(getComputedStyle(el).backgroundColor); } catch (e) { return null; } }
  function pinned(el) { try { var p = getComputedStyle(el).position; return p === 'fixed' || p === 'sticky'; } catch (e) { return false; } }
  function colour() {
    var b = document.body; if (!b) return null;
    /* the page background: body, else html */
    var base = bg(b); if (!base || base[3] < 0.5) base = bg(root);
    if (!base || base[3] < 0.5) return null;            /* a picture or gradient page: keep the page's own colour */
    var c = base.slice(0, 3);
    /* a bar pinned at the very top (top nav, app bar) covers the page there */
    var el = null; try { el = document.elementFromPoint(Math.round(innerWidth / 2), 1); } catch (e) {}
    for (; el && el !== b && el !== root; el = el.parentElement) {
      if (!pinned(el)) continue;
      if (el.getBoundingClientRect().height > innerHeight * 0.4) continue;   /* a pop-up's dimmed backdrop, not a top bar */
      var k = bg(el); if (k && k[3] >= 0.35) { c = [0, 1, 2].map(function (i) { return k[i] * k[3] + c[i] * (1 - k[3]); }); }
      break;
    }
    return '#' + c.map(function (n) { return ('0' + Math.round(n).toString(16)).slice(-2); }).join('');
  }
  function sync(fin) {
    if (root.classList.contains('baio-launch')) return;  /* Home's opening screen sets its own colour */
    var c = colour(); if (!c) return;
    var ms = document.querySelectorAll('meta[name="theme-color"]');
    if (!ms.length) { var n = document.createElement('meta'); n.name = 'theme-color'; (document.head || root).appendChild(n); ms = [n]; }
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if (fin && c !== last && m.parentNode) {               /* a fresh tag makes Android repaint the bar even if a change was missed mid-fade */
        var f = m.cloneNode(false); f.setAttribute('content', c); m.parentNode.replaceChild(f, m);
      } else if ((m.getAttribute('content') || '').toLowerCase() !== c) m.setAttribute('content', c);
    }
    if (fin) last = c;
  }
  function soon() {
    clearTimeout(t1); clearTimeout(t2);
    t1 = setTimeout(function () { sync(false); }, 0);
    t2 = setTimeout(function () { sync(true); }, 560);     /* after the 0.45 s fade has settled */
  }
  var mo = new MutationObserver(soon);                   /* pages switch with data-theme, a few with a class */
  mo.observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  function watchBody() { if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { watchBody(); soon(); }); else { watchBody(); soon(); }
  window.addEventListener('load', soon);
  window.addEventListener('pageshow', function (e) { if (e.persisted) soon(); });
  document.addEventListener('baio-launch-done', function () { setTimeout(soon, 520); });
})();

/* PDFs, audio and slide decks are served from the BAIO-Media site (kept out of this repo so the
   site stays small). Browsers ignore `download` on links to another site, so for those links fetch
   the file and save it under its name; if that fails, open it in a new tab. Links without
   `download` open in a new tab so the app itself stays open. */
(function () {
  var MEDIA = 'https://narendra-bio-sir.github.io/BAIO-Media/';
  if (window.__baioMediaLinks) return;
  window.__baioMediaLinks = true;
  function isMedia(a) { return a && typeof a.href === 'string' && a.href.indexOf(MEDIA) === 0; }
  function save(a) {
    var url = a.href;
    var name = a.getAttribute('download') || decodeURIComponent(url.split(/[?#]/)[0].split('/').pop());
    fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) {
      var u = URL.createObjectURL(b), x = document.createElement('a');
      x.href = u; x.download = name; x.style.display = 'none';
      document.body.appendChild(x); x.click(); x.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
    }).catch(function () { window.open(url, '_blank', 'noopener'); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!isMedia(a) || e.defaultPrevented) return;
    if (a.hasAttribute('download')) { e.preventDefault(); save(a); }
    else if (!a.target) { a.target = '_blank'; a.rel = 'noopener'; }
  }, true);
  /* Scripts that build a link and call .click() without adding it to the page. */
  var click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (isMedia(this) && !this.isConnected) {
      if (this.hasAttribute('download')) return save(this);
      if (!this.target) return void window.open(this.href, '_blank', 'noopener');
    }
    return click.apply(this, arguments);
  };
})();
/* Readable text on every page, in light and dark. Some buttons and badges were styled for one theme only (for
   example dark words on the "gold" accent, which is yellow in dark mode but deep purple or blue in light mode),
   so their words disappeared in the other theme. After the page loads, and again whenever the theme changes or
   new content appears, each piece of text is compared with the colour behind it; where the two are too close
   (contrast under 3:1) the text switches to white or near-black, whichever reads better. Text over a picture,
   a gradient or a floating layer is left alone, because the colour behind it cannot be read reliably. */
(function () {
  var MIN = 3, INK = [17, 17, 34], WHITE = [255, 255, 255], root = document.documentElement;
  var SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|SVG|CANVAS|IMG|VIDEO|IFRAME|OPTION|BR|HR)$/;
  function rgb(c) { var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; var v = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; }
  function lin(x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
  function lum(c) { return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(top, bot) { var a = top[3]; return [top[0] * a + bot[0] * (1 - a), top[1] * a + bot[1] * (1 - a), top[2] * a + bot[2] * (1 - a), 1]; }
  /* the solid colour behind el, or null when it cannot be known (picture, gradient, floating layer) */
  function behind(el) {
    var layers = [], e = el;
    while (e && e.nodeType === 1) {
      var cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;
      var c = rgb(cs.backgroundColor);
      if (c && c[3] > 0) { layers.push(c); if (c[3] >= 0.99) break; }
      if (e !== el && (cs.position === 'absolute' || cs.position === 'fixed') && !layers.length) return null;
      if (cs.filter && cs.filter !== 'none' && /invert|hue/.test(cs.filter)) return null;
      e = e.parentElement;
    }
    if (!layers.length || layers[layers.length - 1][3] < 0.99) return null;
    var base = layers.pop(); while (layers.length) base = mix(layers.pop(), base); return base;
  }
  function ownText(el) {
    if (el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') return true;
    if (el.tagName === 'INPUT') return /^(text|search|email|tel|number|password|url|)$/.test((el.getAttribute('type') || '').toLowerCase());
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /[A-Za-z0-9\u0900-\u0DFF₹]/.test(n.nodeValue)) return true;
    return false;
  }
  function check(el) {
    if (SKIP.test(el.tagName) || el.closest('svg')) return;
    if (el.hasAttribute('data-baio-ink')) {   /* undo an earlier fix first, restoring any colour the page itself set */
      var was = (el.getAttribute('data-baio-ink') || '').split('|');
      el.style.removeProperty('color'); el.style.removeProperty('-webkit-text-fill-color');
      if (was[0]) el.style.setProperty('color', was[0], was[1] || ''); if (was[2]) el.style.setProperty('-webkit-text-fill-color', was[2], was[3] || '');
      el.removeAttribute('data-baio-ink');
    }
    if (!ownText(el)) return;
    var cs = getComputedStyle(el), fg = rgb(cs.color);
    if (!fg || fg[3] < 0.35 || parseFloat(cs.opacity) < 0.35) return;
    var tf = rgb(cs.webkitTextFillColor); if (tf && tf[3] < 0.35) return;
    var bg = behind(el); if (!bg) return;
    var now = ratio(mix(fg, bg), bg); if (now >= MIN) return;
    var w = ratio(WHITE, bg), k = ratio(INK, bg), pick = w >= k ? WHITE : INK;
    if (Math.max(w, k) < now + 1) return;
    var st = el.style; el.setAttribute('data-baio-ink', [st.getPropertyValue('color'), st.getPropertyPriority('color'), st.getPropertyValue('-webkit-text-fill-color'), st.getPropertyPriority('-webkit-text-fill-color')].join('|'));
    el.style.setProperty('color', 'rgb(' + pick.join(',') + ')', 'important');
    el.style.setProperty('-webkit-text-fill-color', 'rgb(' + pick.join(',') + ')', 'important');
  }
  function scan(top) {
    if (!top || top.nodeType !== 1) return;
    var list = [top].concat([].slice.call(top.getElementsByTagName('*'))), i = 0;
    (function chunk() {
      var end = Math.min(i + 400, list.length);
      for (; i < end; i++) { try { check(list[i]); } catch (e) {} }
      if (i < list.length) (window.requestIdleCallback || setTimeout)(chunk);
    })();
  }
  var full = 0, added = [], addT = 0;
  function all() { clearTimeout(full); full = setTimeout(function () { added = []; scan(document.body); }, 120); }
  function queue(n) { added.push(n); clearTimeout(addT); addT = setTimeout(function () { var a = added; added = []; a.forEach(function (x) { if (x.isConnected) scan(x); }); }, 200); }
  function start() {
    all();
    window.addEventListener('load', all);
    /* theme switch (light / dark, BAIO Theme colours): check everything again once the new colours are in */
    new MutationObserver(function () { setTimeout(all, 500); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-season', 'style'] });
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (n) { if (n.nodeType === 1) queue(n); else if (n.nodeType === 3 && m.target.nodeType === 1) queue(m.target); });
        else if (m.target.nodeType === 1 && !m.target.hasAttribute('data-baio-ink')) queue(m.target);
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'data-theme'] });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
