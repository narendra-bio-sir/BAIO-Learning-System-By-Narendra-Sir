/* BAIO home page themes (runs right after the hero markup, before first paint). The rest of the app follows the
   same choice through baio-theme.js (page colours on every page).
   The student picks a theme from More tools → "BAIO Theme" (saved as localStorage 'baio_home_theme'):
     original (default: the classic purple cell) · auto (changes with the season) · winter · summer · monsoon · festive
   A theme changes only the look (hero colours, drawing, moving snow / sun / rain / lights, greeting emoji, page tint);
   the hero words and the "Continue learning" button stay exactly as in the original.
   Auto season by month: Winter Dec–Feb · Summer Mar–May · Monsoon Jun–Sep · Festive Oct–Nov; in Auto, special days
   (fixed dates) bring their own emoji and confetti for that one day.
   Test: index.html?season=auto&date=2027-01-26  (or ?season=winter|summer|monsoon|festive|original) */
(function () {
  var DAYS = {   /* MM-DD: one-day specials (fixed-date days only) */
    '01-01': { e: '🎉', p: 'confetti' },
    '01-26': { e: '🇮🇳', p: 'tricolour' },
    '08-15': { e: '🇮🇳', p: 'tricolour' },
    '09-05': { e: '🍎', p: 'confetti' },
    '11-01': { e: '💛❤️', p: 'rajyotsava' },
    '11-14': { e: '🎈', p: 'confetti' },
    '12-25': { e: '🎄', p: 'snow' }
  };
  var S = {
    winter: { e: '❄️', p: 'snow',
      art: '<defs><radialGradient id="hsW" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F2F8FF"/><stop offset=".6" stop-color="#A9CCFF"/><stop offset="1" stop-color="#4F82E8"/></radialGradient></defs>' +
        '<circle cx="100" cy="104" r="76" fill="url(#hsW)"/><circle cx="100" cy="104" r="76" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5"/>' +
        '<circle cx="96" cy="98" r="28" fill="#3B5FD0"/><circle cx="104" cy="92" r="9" fill="#1C2F7A" opacity=".6"/>' +
        '<path d="M30 70c10-26 40-44 70-44s60 18 70 44c-14-8-24-6-34 2-10-10-22-10-36-2-14-8-26-8-36 2-10-8-22-10-34-2z" fill="#fff"/>' +
        '<g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M150 140v26M137 153h26M141 144l18 18M159 144l-18 18"/></g>' +
        '<g stroke="#DDEBFF" stroke-width="2.4" stroke-linecap="round"><path d="M52 140v18M43 149h18M46 143l12 12M58 143l-12 12"/></g>' },
    summer: { e: '☀️', p: 'sun',
      art: '<defs><radialGradient id="hsS" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FFFBD6"/><stop offset=".55" stop-color="#FFD54A"/><stop offset="1" stop-color="#F59A1B"/></radialGradient></defs>' +
        '<g stroke="#FFE27A" stroke-width="7" stroke-linecap="round" opacity=".9" class="hs-rays">' + (function () { var s = ''; for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; s += '<path d="M' + (100 + 64 * Math.cos(a)).toFixed(1) + ' ' + (96 + 64 * Math.sin(a)).toFixed(1) + 'L' + (100 + 86 * Math.cos(a)).toFixed(1) + ' ' + (96 + 86 * Math.sin(a)).toFixed(1) + '"/>'; } return s; })() + '</g>' +
        '<circle cx="100" cy="96" r="54" fill="url(#hsS)"/>' +
        '<path d="M66 150c18-40 54-58 92-56-6 36-36 66-92 56z" fill="#2FB36B"/><path d="M70 148c24-20 46-34 80-50" stroke="#167C45" stroke-width="3" fill="none"/>' },
    monsoon: { e: '🌧️', p: 'rain',
      art: '<path d="M48 96a30 30 0 0 1 8-58 40 40 0 0 1 76-6 30 30 0 0 1 18 58z" fill="#EAF6FF"/><path d="M48 96h102" stroke="#CFE6F5" stroke-width="2"/>' +
        '<g stroke="#BFF3FF" stroke-width="4" stroke-linecap="round" class="hs-drops"><path d="M66 112l-6 16M96 112l-6 16M126 112l-6 16M81 136l-6 16M111 136l-6 16"/></g>' +
        '<path d="M120 186c-6-40 14-70 56-80-2 42-24 72-56 80z" fill="#7EE08F"/><path d="M122 182c12-26 28-46 50-70" stroke="#2E8E4A" stroke-width="3" fill="none"/>' +
        '<path d="M40 188c-2-30 12-50 40-58 0 30-14 52-40 58z" fill="#A6EFA0"/>' },
    festive: { e: '🪔', p: 'lights',
      art: '<defs><radialGradient id="hsF" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#FFF6C2"/><stop offset=".5" stop-color="#FFC93C"/><stop offset="1" stop-color="#FF7A1A" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="100" cy="74" r="62" fill="url(#hsF)" opacity=".85" class="hs-halo"/>' +
        '<path d="M100 30c14 18 18 34 0 52-18-18-14-34 0-52z" fill="#FFE070" class="hs-flame"/><path d="M100 46c7 10 8 20 0 30-8-10-7-20 0-30z" fill="#FFF8D8" class="hs-flame"/>' +
        '<path d="M40 104h120c-6 34-30 52-60 52s-54-18-60-52z" fill="#D9541E"/><path d="M40 104h120" stroke="#FFC93C" stroke-width="7" stroke-linecap="round"/>' +
        '<g fill="#FFC93C"><circle cx="70" cy="128" r="5"/><circle cx="100" cy="134" r="5"/><circle cx="130" cy="128" r="5"/></g>' +
        '<g fill="#FF9F43"><circle cx="34" cy="168" r="7"/><circle cx="56" cy="176" r="5"/><circle cx="160" cy="170" r="7"/><circle cx="140" cy="180" r="5"/></g>' }
  };

  var KEY = 'baio_home_theme', CHOICES = ['original', 'auto', 'winter', 'summer', 'monsoon', 'festive'];
  var hero = document.querySelector('#bhHome .bh-hero'); if (!hero) return;
  var q = new URLSearchParams(location.search), now = new Date();
  var qd = q.get('date'); if (qd && /^\d{4}-\d{2}-\d{2}$/.test(qd)) now = new Date(qd + 'T09:00:00');
  var svg = hero.querySelector(':scope > svg'), greet = document.getElementById('bhGreet');
  var ORIG = { art: svg ? svg.innerHTML : '', vb: svg ? svg.getAttribute('viewBox') : '' };
  var current = 'original', emoji = '👋';

  function clear(){
    var r = document.documentElement; r.removeAttribute('data-season'); r.removeAttribute('data-special');
    [].forEach.call(hero.querySelectorAll('.hs-layer'), function (e) { e.remove(); });
    if (svg){ svg.innerHTML = ORIG.art; svg.setAttribute('viewBox', ORIG.vb); svg.classList.remove('hs-art'); }
  }
  function setEmoji(e){ if (greet) greet.textContent = greet.textContent.replace(emoji, e); emoji = e; window.BAIO_SEASON.emoji = e; }

  function apply(choice){
    if (CHOICES.indexOf(choice) < 0) choice = 'original';
    clear(); current = choice;
    if (choice === 'original'){ setEmoji('👋'); window.BAIO_SEASON.key = 'original'; return; }
    var m = now.getMonth() + 1, md = ('0' + m).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
    var key = choice !== 'auto' ? choice : (m === 12 || m <= 2) ? 'winter' : m <= 5 ? 'summer' : m <= 9 ? 'monsoon' : 'festive';
    var se = S[key], day = choice === 'auto' ? DAYS[md] : null;
    var root = document.documentElement; root.setAttribute('data-season', key); if (day) root.setAttribute('data-special', md);
    window.BAIO_SEASON.key = key;

    setEmoji(day ? day.e : se.e);

    /* picture: the seasonal drawing replaces the cell */
    if (svg){ svg.setAttribute('viewBox', '0 0 200 200'); svg.innerHTML = se.art; svg.classList.add('hs-art'); }

    /* moving sparkles (faded over the words); festive lights and confetti keep to the right */
    var kind = day ? day.p : se.p, n = { snow: 26, rain: 34, sun: 14, lights: 18, confetti: 26, tricolour: 26, rajyotsava: 26 }[kind] || 20;
    var seed = 11, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var lay = document.createElement('div'); lay.className = 'hs-layer hs-' + kind; lay.setAttribute('aria-hidden', 'true');
    var right = kind === 'lights' || kind === 'confetti' || kind === 'tricolour' || kind === 'rajyotsava', h = '';
    var COL = { confetti: ['#FFD54A', '#FF7AB6', '#7EE0FF', '#A6F08A'], tricolour: ['#FF9933', '#FFFFFF', '#138808'], rajyotsava: ['#FFD400', '#E2231A'] }[kind];
    for (var i = 0; i < n; i++){
      var x = right ? 52 + rnd() * 46 : rnd() * 100, y = rnd() * 100, s2 = (0.6 + rnd() * 0.9).toFixed(2), o = (0.45 + rnd() * 0.5).toFixed(2), d = (rnd() * 6).toFixed(2), du = (3 + rnd() * 4).toFixed(2);
      h += '<i style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;--s:' + s2 + ';--o:' + o + ';animation-delay:-' + d + 's;animation-duration:' + du + 's' + (COL ? ';background:' + COL[i % COL.length] : '') + '"></i>';
    }
    lay.innerHTML = h; hero.insertBefore(lay, hero.firstChild);
  }

  window.BAIO_SEASON = { key: 'original', emoji: '👋',
    get: function () { return current; },
    set: function (c) { try { localStorage.setItem(KEY, c); } catch (e) {} apply(c); if (window.BAIO_APP_THEME) window.BAIO_APP_THEME.refresh(); } };
  try {
    var saved = 'original'; try { saved = localStorage.getItem(KEY) || 'original'; } catch (e) {}
    var qs = q.get('season'); if (CHOICES.indexOf(qs) >= 0) saved = qs;
    apply(saved);
  } catch (e) { try { clear(); } catch (e2) {} }

  /* "BAIO Theme" picker (More tools → BAIO Theme) */
  function picker(){
    var sh = document.getElementById('bhThemeSheet'); if (!sh) return;
    var list = sh.querySelector('.hs-pick');
    function mark(){ [].forEach.call(list.querySelectorAll('button'), function (b) { var on = b.getAttribute('data-theme') === current; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    function open(){ mark(); sh.classList.add('open'); sh.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
    function close(){ sh.classList.remove('open'); sh.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
    var chip = document.getElementById('bhThemeChip'); if (chip) chip.addEventListener('click', function (e) { e.preventDefault(); open(); });
    document.getElementById('bhThemeClose').addEventListener('click', close);
    sh.addEventListener('click', function (e) { if (e.target === sh) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sh.classList.contains('open')) close(); });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-theme]'); if (!b) return;
      window.BAIO_SEASON.set(b.getAttribute('data-theme')); mark();
      setTimeout(function () { close(); var t = document.getElementById('bhHome'); if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 260);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', picker); else picker();
})();
