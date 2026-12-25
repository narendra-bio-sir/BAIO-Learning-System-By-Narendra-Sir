/* BAIO home: festival looks, the same way home-christmas.js dresses Home for Christmas, whatever BAIO Theme the
   student picked. On a festival day (the student's own date) the hero gets the festival's colours and drawing, a
   garland or string of lights across the top, moving particles (petals, kites, stars, colour, fireworks...), and
   the greeting changes (e.g. "Happy Deepavali 🪔"). A light fall of the same particles runs over Home while it is
   open, tapping the drawing adds a burst, and the four Study tiles get a small festival sticker.
   The hero words and the "Continue learning" button stay as they are. Still pictures only with reduced motion.
   Christmas (24, 25 Dec) stays in home-christmas.js.
   Moon-based festivals change date every year: their dates are listed for each year in DATES below (2027 checked
   against published 2027 calendars; where calendars differ by a day, both days are listed). Add the next year's
   dates before it starts. Fixed-date days (New Year, Republic Day...) repeat every year by themselves.
   Runs right after home-christmas.js, before first paint.
   Test: index.html?fest=deepavali (any festival id below, on any day) · index.html?fest=0 (hide) · ?date=2027-10-29 */
(function () {
  var q = new URLSearchParams(location.search), f = q.get('fest'), now = new Date();
  var qd = q.get('date'); if (qd && /^\d{4}-\d{2}-\d{2}$/.test(qd)) now = new Date(qd + 'T09:00:00');
  if (f === '0') return;
  var wishOnly = document.documentElement.hasAttribute('data-xmas');   /* Christmas look is on: add only its wish card */
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var Y = now.getFullYear(), MD = pad(now.getMonth() + 1) + '-' + pad(now.getDate()), YMD = Y + '-' + MD;
  if (!f && (MD === '12-24' || MD === '12-25')) wishOnly = true;      /* Christmas has its own look (home-christmas.js) */

  /* moon-based dates, per year */
  var DATES = {
    2027: {
      sankranti: ['01-14', '01-15'], shivaratri: ['03-06'], eid: ['03-10'], holi: ['03-22', '03-23'], ugadi: ['04-07'],
      bakrid: ['05-17'], rakhi: ['08-17'], janmashtami: ['08-24', '08-25'], ganesh: ['09-04'],
      dasara: ['10-08', '10-09'], deepavali: ['10-28', '10-29', '10-30']
    }
  };
  var FIXED = { newyear: ['01-01'], republic: ['01-26'], independence: ['08-15'], teachers: ['09-05'], gandhi: ['10-02'], rajyotsava: ['11-01'], children: ['11-14'] };

  /* ---------- drawings (200 x 200, like the hero picture) ---------- */
  function fw(cx, cy, r, c, d) {    /* a firework burst */
    var s = '<g class="fx-fw" style="transform-origin:' + cx + 'px ' + cy + 'px;animation-delay:' + d + 's" stroke="' + c + '" stroke-width="3" stroke-linecap="round">';
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; s += '<path d="M' + (cx + r * .35 * Math.cos(a)).toFixed(1) + ' ' + (cy + r * .35 * Math.sin(a)).toFixed(1) + 'L' + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1) + '"/>'; }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + c + '" stroke="none"/></g>';
  }
  function chakra(cx, cy, r) {
    var s = '<g stroke="#1D2C8F" stroke-width="1.2"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke-width="1.8"/>';
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 12; s += '<path d="M' + (cx - r * Math.cos(a)).toFixed(1) + ' ' + (cy - r * Math.sin(a)).toFixed(1) + 'L' + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1) + '"/>'; }
    return s + '</g>';
  }
  function diya(cx, cy, s, cls) {
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="-26" rx="16" ry="20" fill="#FFD54A" opacity=".35" class="fx-glow"/>' +
      '<path class="fx-flick" d="M0-42c8 10 10 19 0 29-10-10-8-19 0-29z" fill="#FFC93C"/><path class="fx-flick" d="M0-33c4 6 5 11 0 17-5-6-4-11 0-17z" fill="#FFF6C8"/>' +
      '<path d="M-30-10h60c-4 18-16 26-30 26S-26 8-30-10z" fill="#C8461B"/><path d="M-30-10h60" stroke="#FFC93C" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="-12" cy="2" r="2.6" fill="#FFC93C"/><circle cx="0" cy="6" r="2.6" fill="#FFC93C"/><circle cx="12" cy="2" r="2.6" fill="#FFC93C"/></g>';
  }
  function flag(top, mid, bot, extra) {   /* a flag waving on a pole */
    return '<rect x="38" y="30" width="6" height="156" rx="3" fill="#E9E2D0"/><circle cx="41" cy="28" r="6" fill="#FFD54A"/>' +
      '<g class="fx-wave"><path d="M44 38c30-10 60 12 112 0v34c-52 12-82-10-112 0z" fill="' + top + '"/>' +
      (mid ? '<path d="M44 72c30-10 60 12 112 0v34c-52 12-82-10-112 0z" fill="' + mid + '"/>' : '') +
      '<path d="M44 ' + (mid ? 106 : 72) + 'c30-10 60 12 112 0v34c-52 12-82-10-112 0z" fill="' + bot + '"/>' + (extra || '') + '</g>' +
      '<ellipse cx="41" cy="188" rx="26" ry="6" fill="#000" opacity=".15"/>';
  }
  function lantern(x, y, c, d) {
    return '<g class="fx-swing" style="transform-origin:' + x + 'px ' + (y - 30) + 'px;animation-delay:' + d + 's"><path d="M' + x + ' ' + (y - 30) + 'v14" stroke="#FFD54A" stroke-width="1.5"/>' +
      '<path d="M' + (x - 6) + ' ' + (y - 16) + 'h12l4 6h-20z" fill="#C9A227"/><path d="M' + (x - 10) + ' ' + (y - 10) + 'h20l3 22h-26z" fill="' + c + '"/>' +
      '<path d="M' + (x - 7) + ' ' + (y - 6) + 'h14l2 15h-18z" fill="#FFF3B0" class="fx-glow"/><path d="M' + (x - 13) + ' ' + (y + 12) + 'h26l-5 6h-16z" fill="#C9A227"/></g>';
  }
  function balloon(x, y, c, d) {
    return '<g class="fx-bob" style="animation-delay:' + d + 's"><path d="M' + x + ' ' + (y + 24) + 'q-6 30 6 60" stroke="#fff" stroke-opacity=".8" stroke-width="1.4" fill="none"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="18" ry="22" fill="' + c + '"/><path d="M' + (x - 4) + ' ' + (y + 22) + 'h8l-4 5z" fill="' + c + '"/>' +
      '<ellipse cx="' + (x - 6) + '" cy="' + (y - 8) + '" rx="4" ry="7" fill="#fff" opacity=".45"/></g>';
  }
  var ART = {
    newyear: function () {
      return fw(48, 52, 34, '#FFD54A', 0) + fw(150, 40, 28, '#FF7AC8', -.7) + fw(160, 120, 22, '#7CF2E0', -1.3) + fw(40, 130, 20, '#B9A2FF', -.4) +
        '<defs><linearGradient id="fxNy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset="1" stop-color="#FFB020"/></linearGradient></defs>' +
        '<text x="100" y="118" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="900" font-size="56" fill="url(#fxNy)" stroke="#7A4A00" stroke-width="1.2">' + (MD === '01-01' ? Y : Y + 1) + '</text>' +
        '<text x="100" y="146" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="800" font-size="12" letter-spacing="1.5" fill="#fff">HAPPY NEW YEAR</text>';
    },
    sankranti: function () {
      var kite = function (x, y, c1, c2, d, r) {
        return '<g class="fx-kite" style="transform-origin:' + x + 'px ' + (y + 30) + 'px;animation-delay:' + d + 's"><g transform="rotate(' + r + ' ' + x + ' ' + y + ')">' +
          '<path d="M' + x + ' ' + (y - 30) + 'L' + (x + 24) + ' ' + y + 'L' + x + ' ' + (y + 32) + 'L' + (x - 24) + ' ' + y + 'z" fill="' + c1 + '"/>' +
          '<path d="M' + x + ' ' + (y - 30) + 'L' + (x + 24) + ' ' + y + 'L' + x + ' ' + y + 'z" fill="' + c2 + '"/><path d="M' + x + ' ' + (y - 30) + 'V' + (y + 32) + 'M' + (x - 24) + ' ' + y + 'H' + (x + 24) + '" stroke="#5A3A12" stroke-width="1.2"/>' +
          '<path d="M' + x + ' ' + (y + 32) + 'q-8 12 2 22t-4 20" stroke="#5A3A12" stroke-width="1.2" fill="none"/><path d="M' + (x - 5) + ' ' + (y + 44) + 'l5 4 5-4-5-4z" fill="' + c2 + '"/></g></g>';
      };
      return '<circle cx="150" cy="44" r="22" fill="#FFE27A" opacity=".9"/>' + kite(70, 56, '#FF4D6D', '#FFD54A', 0, -14) + kite(138, 92, '#3BB4FF', '#7CF29A', -1.2, 12) +
        '<path d="M70 120Q90 160 60 200M138 158Q150 180 120 200" stroke="#fff" stroke-opacity=".55" stroke-width="1" fill="none"/>' +
        '<g><rect x="18" y="120" width="8" height="78" rx="3" fill="#6B2E5A"/><rect x="30" y="132" width="7" height="66" rx="3" fill="#7E3A6B"/><path d="M18 140h8M18 160h8M18 180h8M30 152h7M30 172h7" stroke="#3E1534" stroke-width="2"/>' +
        '<path d="M22 122c-10-14-20-16-28-12 10 0 18 6 28 12zM33 134c8-16 18-20 26-18-10 2-18 8-26 18z" fill="#3FAE5A"/></g>' +
        '<g transform="translate(150 176)"><ellipse cx="0" cy="8" rx="30" ry="8" fill="#B07A3A"/><path d="M-26 6q26-26 52 0z" fill="#F4E6C3"/><circle cx="-8" cy="-2" r="4" fill="#E8C27A"/><circle cx="6" cy="-4" r="4" fill="#fff"/><rect x="-2" y="-8" width="8" height="6" rx="1.5" fill="#B5652A"/></g>';
    },
    republic: function () { return flag('#FF9933', '#FFFFFF', '#138808', chakra(100, 89, 13)); },
    shivaratri: function () {
      return '<circle cx="150" cy="40" r="22" fill="#FFF6D6"/><circle cx="160" cy="34" r="20" fill="#241656"/>' +
        '<g class="fx-tw" fill="#fff"><circle cx="40" cy="30" r="1.8"/><circle cx="70" cy="18" r="1.4"/><circle cx="110" cy="26" r="1.6"/><circle cx="182" cy="80" r="1.4"/></g>' +
        '<rect x="96" y="40" width="8" height="150" rx="3" fill="#D9D2C2"/><path d="M78 42c0 28 10 40 22 40s22-12 22-40" fill="none" stroke="#E9E2D0" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M100 18l7 26h-14z" fill="#E9E2D0"/><path d="M78 30l5 14h-10zM122 30l5 14h-10z" fill="#E9E2D0"/>' +
        '<g transform="translate(100 112)"><path d="M-12-14h24l-9 14 9 14h-24l9-14z" fill="#B5652A"/><path d="M-12-14h24M-12 14h24" stroke="#7A3B12" stroke-width="2"/><path d="M12 0q14 4 10 16" stroke="#FFD54A" stroke-width="1.5" fill="none"/><circle cx="22" cy="16" r="2.4" fill="#FFD54A"/></g>' +
        '<g fill="#3FAE5A"><path d="M48 160c-10-18 0-30 6-32 4 10 4 22-6 32z"/><path d="M50 162c-20-4-26-16-24-22 10 2 20 10 24 22z"/><path d="M52 162c18-8 30-4 32 2-10 4-22 4-32-2z"/></g>' + diya(152, 176, .8);
    },
    eid: function () {
      return '<path d="M126 26a44 44 0 1 0 30 76 36 36 0 1 1-30-76z" fill="#FFE27A"/><path class="fx-tw" d="M162 54l3.5 7.5 8 1-6 5.6 1.6 8-7.1-4-7.1 4 1.6-8-6-5.6 8-1z" fill="#FFF6C8"/>' +
        lantern(40, 62, '#2FB38E', 0) + lantern(70, 48, '#E2A23A', -.9) +
        '<g fill="#1F1550" opacity=".9"><path d="M20 200v-36h30v-6a22 22 0 0 1 44 0v6h30v36z"/><rect x="128" y="140" width="10" height="60"/><path d="M128 140l5-16 5 16z"/><rect x="150" y="150" width="34" height="50"/><path d="M150 150a17 17 0 0 1 34 0z"/></g>' +
        '<g fill="#FFD54A" class="fx-glow"><rect x="64" y="176" width="6" height="10" rx="3"/><rect x="44" y="178" width="6" height="8" rx="3"/><rect x="164" y="170" width="6" height="10" rx="3"/></g>';
    },
    holi: function () {
      var bowl = function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-26-4q26-26 52 0z" fill="' + c + '"/><path d="M-30-4h60c-4 18-16 24-30 24S-26 14-30-4z" fill="#8A4B1F"/><path d="M-30-4h60" stroke="#C9833F" stroke-width="3"/></g>'; };
      return '<g class="fx-splat"><circle cx="66" cy="62" r="34" fill="#FF4FA3" opacity=".85"/><circle cx="40" cy="40" r="8" fill="#FF4FA3"/><circle cx="96" cy="34" r="6" fill="#FF4FA3"/></g>' +
        '<g class="fx-splat" style="animation-delay:-1s"><circle cx="140" cy="70" r="30" fill="#FFC300" opacity=".85"/><circle cx="170" cy="46" r="7" fill="#FFC300"/></g>' +
        '<g class="fx-splat" style="animation-delay:-2s"><circle cx="108" cy="112" r="28" fill="#2EC4B6" opacity=".8"/><circle cx="80" cy="128" r="6" fill="#2EC4B6"/><circle cx="150" cy="118" r="7" fill="#7B4DFF"/></g>' +
        bowl(52, 170, '#FF4FA3') + bowl(110, 178, '#FFC300') + bowl(166, 168, '#2EC4B6');
    },
    ugadi: function () {   /* a copper kalasha with mango leaves and a coconut, and a plate of bevu-bella */
      var leaf = function (a) { return '<g transform="rotate(' + a + ' 100 92)"><path d="M100 92c-6-18-4-40 0-52 4 12 6 34 0 52z" fill="#2E9E4A"/><path d="M100 90V44" stroke="#1B6B30" stroke-width="1.2"/></g>'; };
      return [-62, -38, -14, 14, 38, 62].map(leaf).join('') +
        '<ellipse cx="100" cy="80" rx="17" ry="19" fill="#8A5A2A"/><path d="M90 66q10-12 20 0" stroke="#5A3A12" stroke-width="3" fill="none"/><circle cx="96" cy="78" r="2" fill="#5A3A12"/><circle cx="104" cy="78" r="2" fill="#5A3A12"/>' +
        '<path d="M82 96h36l-4 10H86z" fill="#C9772E"/><rect x="78" y="92" width="44" height="6" rx="3" fill="#E9A24A"/>' +
        '<path d="M86 106c-26 6-40 22-40 40 0 22 24 36 54 36s54-14 54-36c0-18-14-34-40-40z" fill="#C9772E"/>' +
        '<path d="M58 128c28 10 56 10 84 0" stroke="#FFD54A" stroke-width="4" fill="none"/><path d="M50 150c32 10 68 10 100 0" stroke="#E2263B" stroke-width="5" fill="none"/>' +
        '<g fill="#FFD54A"><circle cx="100" cy="148" r="6"/><circle cx="76" cy="146" r="3.5"/><circle cx="124" cy="146" r="3.5"/></g>' +
        '<path d="M70 118c10-6 20-8 30-8" stroke="#F4C27A" stroke-width="3" stroke-linecap="round" opacity=".6" fill="none"/>' +
        '<g transform="translate(168 178)"><ellipse cx="0" cy="8" rx="24" ry="7" fill="#B07A3A"/><rect x="-14" y="-4" width="13" height="11" rx="2" fill="#B5652A"/><g fill="#3FAE5A"><path d="M5 6c4-14 12-18 18-16-6 6-11 11-18 16z"/><path d="M3 6c-2-11 4-18 9-20-2 7-4 13-9 20z"/></g></g>';
    },
    rakhi: function () {
      var s = '<path d="M10 104c40-10 60 4 90 0s50-14 90-4" stroke="#E2263B" stroke-width="5" fill="none"/><path d="M10 112c40-8 60 2 90-2s50-10 90-2" stroke="#FFD54A" stroke-width="2.4" fill="none"/>' +
        '<g transform="translate(14 108)"><path d="M0 0l-8 14M0 0l-2 16" stroke="#E2263B" stroke-width="3"/></g><g transform="translate(188 104)"><path d="M0 0l8 14M0 0l2 16" stroke="#E2263B" stroke-width="3"/></g>' +
        '<g class="fx-spin" style="transform-origin:100px 106px">';
      for (var k = 0; k < 12; k++) s += '<ellipse cx="100" cy="72" rx="9" ry="22" fill="' + (k % 2 ? '#FF7A1A' : '#FFC300') + '" transform="rotate(' + (k * 30) + ' 100 106)"/>';
      return s + '</g><circle cx="100" cy="106" r="26" fill="#E2263B"/><circle cx="100" cy="106" r="18" fill="#FFD54A"/><circle cx="100" cy="106" r="9" fill="#1E9E5A"/>' +
        '<g fill="#fff"><circle cx="100" cy="84" r="2.4"/><circle cx="122" cy="106" r="2.4"/><circle cx="100" cy="128" r="2.4"/><circle cx="78" cy="106" r="2.4"/></g>';
    },
    janmashtami: function () {
      return '<g class="fx-sway" style="transform-origin:150px 190px"><path d="M150 190Q146 110 118 40" stroke="#E9D8A6" stroke-width="2.4" fill="none"/>' +
        '<g transform="rotate(-20 124 56)"><ellipse cx="124" cy="56" rx="20" ry="32" fill="#1E9E5A"/><ellipse cx="124" cy="52" rx="13" ry="20" fill="#0FA3B1"/><ellipse cx="124" cy="50" rx="8" ry="12" fill="#1D2C8F"/><ellipse cx="124" cy="48" rx="4" ry="6" fill="#4A1E7A"/></g></g>' +
        '<g transform="rotate(-28 90 120)"><rect x="20" y="114" width="150" height="12" rx="6" fill="#C9A227"/><g fill="#5A3A12"><circle cx="60" cy="120" r="2.6"/><circle cx="76" cy="120" r="2.6"/><circle cx="92" cy="120" r="2.6"/><circle cx="108" cy="120" r="2.6"/><circle cx="124" cy="120" r="2.6"/></g><rect x="146" y="114" width="6" height="12" fill="#E2263B"/></g>' +
        '<g transform="translate(64 162)"><path d="M-30 0c0-20 12-30 30-30s30 10 30 30-12 30-30 30-30-10-30-30z" fill="#B5652A"/><path d="M-16-30h32l-4-8h-24z" fill="#8A4B1F"/><path d="M-14-36q14-14 28 0" fill="#FFF8E8"/><path d="M-26 4h52" stroke="#FFD54A" stroke-width="3" stroke-dasharray="3 5"/></g>';
    },
    ganesh: function () {
      var mod = function (x, y) { return '<path d="M' + x + ' ' + (y - 20) + 'c-4 6-14 12-14 22a14 10 0 0 0 28 0c0-10-10-16-14-22z" fill="#FFF1CF"/><path d="M' + x + ' ' + (y - 20) + 'v30M' + (x - 8) + ' ' + (y - 8) + 'q4 14 2 18M' + (x + 8) + ' ' + (y - 8) + 'q-4 14-2 18" stroke="#E5C58A" stroke-width="1.4" fill="none"/>'; };
      var s = '<path d="M10 20q90 70 180 0" fill="none" stroke="#2E7D32" stroke-width="2"/>';
      for (var k = 0; k <= 12; k++) { var t = k / 12, x = 10 + 180 * t, y = 20 + 140 * t * (1 - t) * .5 * 2; s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="' + (k % 2 ? '#FF8C00' : '#FFC300') + '"/>'; }
      return s + '<g transform="translate(98 150)"><ellipse cx="0" cy="22" rx="62" ry="12" fill="#C9A227"/><ellipse cx="0" cy="18" rx="54" ry="9" fill="#E8C35A"/>' + mod(-26, 12) + mod(0, 6) + mod(26, 12) + mod(-13, -6) + mod(13, -6) + '</g>' +
        '<g transform="translate(46 90)"><g fill="#E2263B">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-12" rx="7" ry="12" transform="rotate(' + a + ')"/>'; }).join('') + '</g><circle r="4" fill="#FFD54A"/></g>' + diya(160, 100, .7);
    },
    teachers: function () {
      return '<rect x="22" y="24" width="156" height="96" rx="8" fill="#2D5A3D" stroke="#B07A3A" stroke-width="7"/>' +
        '<text x="100" y="66" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="800" font-size="20" fill="#F4F1E8">Thank you,</text>' +
        '<text x="100" y="94" text-anchor="middle" font-family="Poppins,Inter,Arial,sans-serif" font-weight="800" font-size="20" fill="#FFE27A">Teachers!</text>' +
        '<path class="fx-tw" d="M160 38l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#fff"/>' +
        '<g transform="translate(70 168)"><rect x="-40" y="0" width="80" height="14" rx="3" fill="#3B7BE8"/><rect x="-36" y="-14" width="74" height="14" rx="3" fill="#E2263B"/><rect x="-32" y="-28" width="66" height="14" rx="3" fill="#FFC300"/></g>' +
        '<g transform="translate(70 120)"><path d="M0 4c-14-8-26 2-22 18 3 12 12 18 22 14 10 4 19-2 22-14 4-16-8-26-22-18z" fill="#E23B4A"/><path d="M0 4q-2-10 6-14" stroke="#5A3A12" stroke-width="2.4" fill="none"/><path d="M4-2c6-8 14-6 16-2-6 2-10 2-16 2z" fill="#3FAE5A"/></g>' +
        '<g transform="rotate(-30 150 160)"><rect x="110" y="152" width="70" height="12" fill="#FFC300"/><path d="M180 152l14 6-14 6z" fill="#F4D9A8"/><rect x="104" y="152" width="8" height="12" fill="#E79AB0"/></g>';
    },
    gandhi: function () {
      var s = '<g class="fx-spin" style="transform-origin:120px 120px"><circle cx="120" cy="120" r="44" fill="none" stroke="#B07A3A" stroke-width="5"/>';
      for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; s += '<path d="M120 120L' + (120 + 44 * Math.cos(a)).toFixed(1) + ' ' + (120 + 44 * Math.sin(a)).toFixed(1) + '" stroke="#B07A3A" stroke-width="3"/>'; }
      return s + '<circle cx="120" cy="120" r="7" fill="#8A5A2A"/></g><path d="M70 176h110M120 164v12" stroke="#8A5A2A" stroke-width="6" stroke-linecap="round"/>' +
        '<g fill="none" stroke="#F4F1E8" stroke-width="4"><circle cx="40" cy="60" r="17"/><circle cx="84" cy="60" r="17"/><path d="M57 58q5-6 10 0M23 56l-12-6M101 56l12-6"/></g>' +
        '<g class="fx-bob" fill="#fff"><path d="M150 34c8-2 14 2 18 8 6-6 14-6 20-2-8 2-12 8-14 14-4 6-14 8-22 4l-8 4 2-8c-4-6-2-14 4-20z"/></g>';
    },
    dasara: function () {
      var dots = function (pts, c) { return pts.map(function (p, i) { return '<circle class="fx-bulb" cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="' + c + '" style="animation-delay:-' + (i % 4) * .3 + 's"/>'; }).join(''); };
      var outline = [];
      for (var x = 16; x <= 184; x += 12) outline.push([x, 150]);
      for (var y = 150; y >= 110; y -= 10) { outline.push([16, y]); outline.push([184, y]); }
      for (var x2 = 40; x2 <= 160; x2 += 12) outline.push([x2, 110]);
      for (var a = 0; a <= 12; a++) { var t = Math.PI * a / 12; outline.push([100 - 30 * Math.cos(t), 78 - 34 * Math.sin(t)]); }
      [[40, 96], [40, 84], [160, 96], [160, 84], [100, 36], [100, 26]].forEach(function (p) { outline.push(p); });
      return '<g fill="#2A1450" opacity=".9"><rect x="16" y="110" width="168" height="80"/><rect x="70" y="78" width="60" height="32"/><path d="M70 78a30 34 0 0 1 60 0z"/>' +
        '<rect x="32" y="90" width="16" height="20"/><path d="M32 90a8 10 0 0 1 16 0z"/><rect x="152" y="90" width="16" height="20"/><path d="M152 90a8 10 0 0 1 16 0z"/><rect x="98" y="28" width="4" height="16"/></g>' +
        '<g fill="#FFD54A" opacity=".55"><rect x="30" y="124" width="10" height="16" rx="5"/><rect x="56" y="124" width="10" height="16" rx="5"/><rect x="134" y="124" width="10" height="16" rx="5"/><rect x="160" y="124" width="10" height="16" rx="5"/><path d="M88 190v-30a12 12 0 0 1 24 0v30z"/></g>' +
        dots(outline, '#FFE27A') + '<path d="M0 192h200" stroke="#FFD54A" stroke-width="3"/>';
    },
    deepavali: function () {
      var s = fw(48, 44, 26, '#FFD54A', 0) + fw(160, 34, 22, '#FF7AC8', -.8) + fw(176, 96, 16, '#7CF2E0', -1.5) + '<g transform="translate(100 168)">';
      for (var k = 0; k < 8; k++) s += '<ellipse cx="0" cy="-12" rx="7" ry="13" fill="' + ['#FF4D6D', '#FFC300', '#2EC4B6', '#7B4DFF'][k % 4] + '" transform="rotate(' + (k * 45) + ') translate(0 -10)" opacity=".9"/>';
      return s + '<circle r="10" fill="#fff"/><circle r="5" fill="#FF7A1A"/></g>' + diya(100, 128, 1.25) + diya(36, 176, .6) + diya(166, 178, .6);
    },
    rajyotsava: function () { return flag('#FFD500', '', '#E2231A', '<text x="100" y="80" text-anchor="middle" font-family="\'Noto Sans Kannada\',Tunga,sans-serif" font-weight="800" font-size="22" fill="#B0170F">ಕನ್ನಡ</text>'); },
    children: function () {
      return balloon(60, 50, '#FF4D6D', 0) + balloon(100, 36, '#FFC300', -.6) + balloon(140, 54, '#3BB4FF', -1.1) + balloon(80, 86, '#7CF29A', -1.6) + balloon(124, 92, '#B9A2FF', -.3) +
        '<g transform="translate(150 166)"><path d="M0 18V-6" stroke="#2E7D32" stroke-width="2.4"/><path d="M0 4c-8-2-12 2-14 6 6 0 10-2 14-6z" fill="#3FAE5A"/><path d="M0-6c-8-4-10-12-4-16 2 4 4 4 4 4s2 0 4-4c6 4 4 12-4 16z" fill="#E2263B"/></g>' +
        '<path d="M20 178l30 0 6-8h-42z" fill="#fff"/><path d="M35 170v-18l12 14z" fill="#FFF3B0"/>';
    }
  };
  ART.independence = ART.republic; ART.bakrid = ART.eid;

  /* ---------- garland across the top of the hero ---------- */
  function garland(kind, C) {
    var h = '<svg viewBox="0 0 360 40" preserveAspectRatio="none" aria-hidden="true">', i, x;
    if (kind === 'bunting') {
      h += '<path d="M0 4Q90 18 180 4T360 4" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>';
      for (i = 0; i < 15; i++) { x = 6 + i * 24; var yy = 4 + 7 * Math.sin(Math.PI * ((x % 180) / 180)); h += '<path d="M' + x + ' ' + yy.toFixed(1) + 'h16l-8 16z" fill="' + C[i % C.length] + '"/>'; }
    } else if (kind === 'toran') {
      h += '<path d="M0 3H360" stroke="#C0392B" stroke-width="4"/>';
      for (i = 0; i < 18; i++) { x = 10 + i * 20; h += i % 2 ? '<circle cx="' + x + '" cy="9" r="5" fill="' + (i % 4 === 1 ? '#FF8C00' : '#FFC300') + '"/>' : '<path d="M' + x + ' 4c-6 8-6 22 0 32 6-10 6-24 0-32z" fill="#2E9E4A"/><path d="M' + x + ' 6v28" stroke="#1B6B30" stroke-width="1"/>'; }
    } else if (kind === 'marigold') {
      for (var sw = 0; sw < 4; sw++) for (i = 0; i <= 8; i++) { var t = i / 8, xx = sw * 90 + 90 * t, y2 = 4 + 22 * t * (1 - t) * 2; h += '<circle cx="' + xx.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="5" fill="' + (i % 2 ? '#FF8C00' : '#FFC300') + '"/>'; }
    } else {   /* bulbs */
      h += '<path d="M0 6 Q30 26 60 8 T120 8 T180 8 T240 8 T300 8 T360 8" fill="none" stroke="#2A1A10" stroke-width="1.6" opacity=".7"/>';
      for (i = 0; i < 12; i++) { x = 15 + i * 30; var y = 17 + (i % 2 ? -5 : 2); h += '<ellipse class="fx-bulb" cx="' + x + '" cy="' + (y + 6) + '" rx="3.6" ry="5.4" fill="' + C[i % C.length] + '" style="filter:drop-shadow(0 0 4px ' + C[i % C.length] + ');animation-delay:-' + (i % 3) * .5 + 's"/>'; }
    }
    return h + '</svg>';
  }

  /* ---------- the festivals ---------- */
  var TRI = ['#FF9933', '#FFFFFF', '#138808'];
  var F = {
    newyear: { greet: 'Happy New Year 🎉', bg: ['#1B1A5E', '#3B2A9E', '#B8327A'], top: ['bulbs', ['#FFD54A', '#FF7AC8', '#7CF2E0', '#B9A2FF']], fx: ['confetti', ['#FFD54A', '#FF7AC8', '#7CF2E0', '#B9A2FF', '#fff']], page: ['confetti', ['#FFD54A', '#FF7AC8', '#7CF2E0', '#B9A2FF']], fireworks: 1, tiles: ['🎉', '🥳', '✨', '🎆'] },
    sankranti: { greet: 'Happy Sankranti 🪁', bg: ['#0E6FA8', '#28A0D8', '#F2A33A'], top: ['marigold'], fx: ['drift', ['🪁', '🪁', '✨']], page: ['drift', ['🪁']], tiles: ['🪁', '🌾', '☀️', '🍬'] },
    republic: { greet: 'Happy Republic Day 🇮🇳', bg: ['#E27420', '#1E3A8A', '#128A3E'], top: ['bunting', TRI], fx: ['fall', TRI], page: ['fall', TRI], tiles: ['🇮🇳', '🎖️', '🕊️', '📜'] },
    independence: { greet: 'Happy Independence Day 🇮🇳', bg: ['#E27420', '#1E3A8A', '#128A3E'], top: ['bunting', TRI], fx: ['fall', TRI], page: ['fall', TRI], tiles: ['🇮🇳', '🪁', '🕊️', '🎖️'] },
    shivaratri: { greet: 'Happy Maha Shivaratri 🔱', bg: ['#0E0A33', '#241656', '#3B2A8E'], top: ['bulbs', ['#FFF3B0', '#FFD54A']], fx: ['twinkle', ['#FFF6D6', '#fff']], page: ['twinkle', ['#FFF6D6']], tiles: ['🔱', '🌙', '🪔', '🍃'] },
    eid: { greet: 'Eid Mubarak 🌙', bg: ['#0B3B3A', '#0F5E58', '#1C2A6B'], top: ['bulbs', ['#FFE27A', '#7CF2C8', '#FFF6C8']], fx: ['twinkle', ['#FFF6C8', '#FFE27A']], page: ['twinkle', ['#FFE27A']], tiles: ['🌙', '⭐', '🏮', '🤲'] },
    bakrid: { greet: 'Eid al-Adha Mubarak 🌙', bg: ['#0B3B3A', '#0F5E58', '#1C2A6B'], top: ['bulbs', ['#FFE27A', '#7CF2C8', '#FFF6C8']], fx: ['twinkle', ['#FFF6C8', '#FFE27A']], page: ['twinkle', ['#FFE27A']], tiles: ['🌙', '⭐', '🏮', '🤲'] },
    holi: { greet: 'Happy Holi 🎨', bg: ['#C2185B', '#7B4DFF', '#13A89E'], top: ['bunting', ['#FF4FA3', '#FFC300', '#2EC4B6', '#7B4DFF', '#FF7A1A']], fx: ['puff', ['#FF4FA3', '#FFC300', '#2EC4B6', '#7B4DFF', '#7CF29A']], page: ['fall', ['#FF4FA3', '#FFC300', '#2EC4B6', '#7B4DFF']], tiles: ['🎨', '💦', '🌈', '😄'] },
    ugadi: { greet: 'Happy Ugadi 🌿', bg: ['#1E6B30', '#3E9B3A', '#E2A23A'], top: ['toran'], fx: ['fall', ['🍃', '🌼', '#FFC300']], page: ['fall', ['🍃', '🌼']], tiles: ['🌿', '🥭', '🌼', '🪔'] },
    rakhi: { greet: 'Happy Raksha Bandhan 💛', bg: ['#B3123A', '#E2486B', '#F2A33A'], top: ['marigold'], fx: ['fall', ['✨', '💛', '#FFD54A']], page: ['fall', ['💛', '✨']], tiles: ['💛', '🎁', '🍬', '✨'] },
    janmashtami: { greet: 'Happy Janmashtami 🦚', bg: ['#0B2A6B', '#0F6E8C', '#1E9E5A'], top: ['marigold'], fx: ['drift', ['🦚', '✨', '#FFD54A']], page: ['drift', ['🪶', '✨']], tiles: ['🦚', '🪈', '🧈', '✨'] },
    ganesh: { greet: 'Happy Ganesh Chaturthi 🌼', bg: ['#B23A12', '#E2702A', '#F2B33D'], top: ['marigold'], fx: ['fall', ['🌼', '#FF8C00', '#FFC300']], page: ['fall', ['🌼', '🌺']], tiles: ['🌼', '🪔', '🌺', '🙏'] },
    teachers: { greet: "Happy Teachers' Day 🍎", bg: ['#1F4E8C', '#3B7BE8', '#2EC4B6'], top: ['bunting', ['#FFC300', '#FF4D6D', '#7CF29A', '#fff']], fx: ['drift', ['⭐', '✏️', '📚']], page: ['fall', ['⭐', '✨']], tiles: ['🍎', '📚', '✏️', '🏆'] },
    gandhi: { greet: 'Gandhi Jayanti 🕊️', bg: ['#5A4632', '#8A6E4B', '#3E7A5A'], top: ['bunting', TRI], fx: ['drift', ['🕊️', '#fff']], page: ['drift', ['🕊️']], tiles: ['🕊️', '👓', '🇮🇳', '📖'] },
    dasara: { greet: 'Happy Dasara ✨', bg: ['#3A0A4A', '#7A1A5A', '#D9822B'], top: ['bulbs', ['#FFE27A', '#FFB020', '#FFF6C8']], fx: ['twinkle', ['#FFE27A', '#FFB020']], page: ['fall', ['🌼', '✨']], tiles: ['🐘', '🌼', '✨', '🏰'] },
    deepavali: { greet: 'Happy Deepavali 🪔', bg: ['#2A0A3A', '#6E1A3A', '#D9692B'], top: ['bulbs', ['#FFD54A', '#FF7A1A', '#FF4D6D', '#7CF2E0']], fx: ['twinkle', ['#FFD54A', '#FFB020', '#fff']], page: ['twinkle', ['#FFD54A', '#FF7A1A']], fireworks: 1, tiles: ['🪔', '🎆', '🪷', '✨'] },
    rajyotsava: { greet: 'Happy Kannada Rajyotsava 💛❤️', bg: ['#B0170F', '#E2231A', '#F2B800'], top: ['bunting', ['#FFD500', '#E2231A']], fx: ['fall', ['#FFD500', '#E2231A', '#FFD500']], page: ['fall', ['#FFD500', '#E2231A']], tiles: ['💛', '❤️', '📜', '🌼'] },
    children: { greet: "Happy Children's Day 🎈", bg: ['#2F6FDB', '#7B4DFF', '#FF7AC8'], top: ['bunting', ['#FF4D6D', '#FFC300', '#3BB4FF', '#7CF29A', '#B9A2FF']], fx: ['rise', ['🎈', '🎈', '⭐']], page: ['rise', ['🎈']], tiles: ['🎈', '🧸', '🪁', '🌹'] }
  };

  /* wishes from Narendra Sir, shown in a card under the hero (kn: an optional line in Kannada) */
  var WISH = {
    newyear: ['May {Y} bring you good health, steady study habits and the results you are working for.'],
    sankranti: ['As the sun moves north, may your studies move ahead too. Share ellu-bella and speak sweet words.', 'ಎಳ್ಳು ಬೆಲ್ಲ ತಿಂದು ಒಳ್ಳೆ ಮಾತಾಡಿ'],
    republic: ['Let us honour the Constitution that gives every one of us the right to learn and to dream.'],
    shivaratri: ['May this night of prayer bring you calm, focus and strength for the exams ahead.'],
    eid: ['May this Eid fill your home with joy, peace and blessings. Eid Mubarak to you and your family.'],
    bakrid: ['May this festival of sacrifice and sharing bring peace and happiness to your family.'],
    holi: ['May your life be as colourful as Holi. Play safe with natural colours, then come back to your books refreshed.'],
    ugadi: ['A new year begins. Like bevu-bella, life gives both bitter and sweet: may this year give you more sweet results.', 'ಯುಗಾದಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು'],
    independence: ['Our freedom came through hard work and sacrifice. Let us use it to learn, grow and serve the nation.'],
    rakhi: ['Celebrating the bond of brothers and sisters. May you always protect and support each other.'],
    janmashtami: ["May Lord Krishna's wisdom guide you to do your duty with a calm and steady mind."],
    ganesh: ['May Lord Ganesha, the remover of obstacles, clear your path and bless your studies with success.'],
    teachers: ['Thank you to every teacher who lights the way, and to my students, who make teaching a joy every day.'],
    gandhi: ['"Live as if you were to die tomorrow. Learn as if you were to live forever." — Mahatma Gandhi'],
    dasara: ['May the victory of good over evil inspire you to win over every challenge in front of you.', 'ನಾಡಹಬ್ಬ ದಸರಾ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು'],
    deepavali: ['May the diyas fill your home with joy and your mind with knowledge. Celebrate safely with your family.', 'ದೀಪಾವಳಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು'],
    rajyotsava: ['Proud to be Kannadiga! Let us keep our language and culture alive in everything we learn.', 'ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವದ ಶುಭಾಶಯಗಳು · ಸಿರಿಗನ್ನಡಂ ಗೆಲ್ಗೆ'],
    children: ['Stay curious, keep asking questions and never stop dreaming big.'],
    christmas: ['May this season bring you joy, peace and happy moments with your family.']
  };
  var APP = 'https://narendra-bio-sir.github.io/BAIO-Learning-System-By-Narendra-Sir/';
  function wishCard(key, greetText, c1, c2) {
    var w = WISH[key], hero0 = document.querySelector('#bhHome .bh-hero'); if (!w || !hero0 || document.getElementById('bhWish')) return;
    var seen = 'baio_wish_' + YMD + '_' + key; try { if (localStorage.getItem(seen) && !f) return; } catch (e) {}
    var text = w[0].replace('{Y}', MD === '01-01' ? Y : Y + 1);
    var st = document.createElement('style'); st.textContent =
      '#bhWish{position:relative;margin:12px 0 0;padding:14px 16px 14px;border-radius:20px;background:var(--panel,#1c1440);border:1.5px solid ' + c1 + ';box-shadow:0 10px 26px rgba(0,0,0,.18);overflow:hidden}' +
      '#bhWish:before{content:"";position:absolute;inset:0;background:linear-gradient(120deg,' + c1 + ',' + c2 + ');opacity:.14;pointer-events:none}' +
      '#bhWish>*{position:relative}#bhWish h3{margin:0 30px 4px 0;font:800 16px Poppins,Inter,sans-serif;color:var(--ink,#fff)}' +
      '#bhWish p{margin:0;font-size:13.5px;line-height:1.5;color:var(--ink,#fff);opacity:.92}#bhWish .kn{margin-top:4px;font-weight:700;opacity:1}' +
      '#bhWish .by{margin-top:6px;font-size:12.5px;font-weight:700;color:var(--ink-dim,#cfc4ff)}' +
      '#bhWish .bt{display:flex;gap:8px;margin-top:10px}#bhWish .bt button{border:0;border-radius:999px;padding:8px 14px;font:700 13px Inter,sans-serif;cursor:pointer;background:linear-gradient(120deg,' + c1 + ',' + c2 + ');color:#fff}' +
      '#bhWish .x{position:absolute;right:8px;top:8px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(127,127,127,.18);color:var(--ink,#fff);font-size:15px;cursor:pointer}';
    document.head.appendChild(st);
    var c = document.createElement('section'); c.id = 'bhWish'; c.setAttribute('aria-label', 'Festival wishes');
    c.innerHTML = '<button type="button" class="x" aria-label="Close wishes">✕</button><h3></h3><p class="w"></p>' + (w[1] ? '<p class="kn" lang="kn"></p>' : '') +
      '<div class="by">— Narendra Sir, BAIO Learning System</div><div class="bt"><button type="button" class="sh">📤 Share wishes</button></div>';
    c.querySelector('h3').textContent = greetText; c.querySelector('.w').textContent = text; if (w[1]) c.querySelector('.kn').textContent = w[1];
    hero0.parentNode.insertBefore(c, hero0.nextSibling);
    c.querySelector('.x').onclick = function () { c.remove(); try { localStorage.setItem(seen, '1'); } catch (e) {} };
    c.querySelector('.sh').onclick = function () {
      var msg = greetText + '\n' + text + (w[1] ? '\n' + w[1] : '') + '\n— Narendra Sir, BAIO Learning System\n' + APP;
      if (navigator.share) navigator.share({ title: greetText, text: msg }).catch(function () {});
      else window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    };
  }
  function onReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  if (wishOnly && !(f && f !== 'christmas')) { onReady(function () { wishCard('christmas', 'Merry Christmas 🎄', '#12704A', '#B3262E'); }); return; }

  /* which festival is today */
  var id = f && F[f] ? f : null;
  if (!id) {
    var yd = DATES[Y] || {};
    Object.keys(FIXED).forEach(function (k) { if (FIXED[k].indexOf(MD) > -1) id = k; });
    Object.keys(yd).forEach(function (k) { if (yd[k].indexOf(MD) > -1) id = k; });
  }
  if (!id) return;
  var P = F[id];
  var hero = document.querySelector('#bhHome .bh-hero'); if (!hero) return;
  var svg = hero.querySelector(':scope > svg'), root = document.documentElement;
  window.BAIO_FESTIVAL = id;

  var g = P.bg, dark = function (c) { return 'color-mix(in srgb,' + c + ' 62%,#000)'; };
  var css = document.createElement('style'); css.id = 'bhFestCss';
  css.textContent = [
    'html[data-fest] #bhHome .bh-hero{background:radial-gradient(circle at 82% 28%,rgba(255,230,150,.45),transparent 44%),linear-gradient(145deg,' + g[0] + ' 0%,' + g[1] + ' 50%,' + g[2] + ' 100%);box-shadow:0 18px 36px rgba(40,20,60,.35)}',
    'html[data-fest]:not([data-theme="light"]) #bhHome .bh-hero{background:radial-gradient(circle at 82% 28%,rgba(255,210,120,.22),transparent 44%),linear-gradient(145deg,' + dark(g[0]) + ' 0%,' + dark(g[1]) + ' 50%,' + dark(g[2]) + ' 100%);box-shadow:0 14px 32px rgba(0,0,0,.45)}',
    'html[data-fest] #bhHome .bh-hero .bh-tag{background:rgba(255,255,255,.2);color:#fff}',
    'html[data-fest] #bhHome .bh-hero h1,html[data-fest] #bhHome .bh-hero p{color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.25)}',
    'html[data-fest] #bhHome .bh-hero p{opacity:.95}',
    'html[data-fest] #bhHome .bh-go{background:#FFF8E6;color:' + g[0] + ' !important}',
    'html[data-fest] #bhHome .bh-hero > .hs-layer:not(.fx-layer){display:none}',
    'html[data-fest] #bhHome .bh-hero > svg{opacity:1;filter:drop-shadow(0 12px 18px rgba(0,0,0,.3));animation:none;cursor:pointer;pointer-events:auto;z-index:1}',
    'html[data-fest] body{background-image:linear-gradient(180deg,color-mix(in srgb,' + g[1] + ' 14%,transparent),color-mix(in srgb,' + g[2] + ' 8%,transparent) 300px,transparent 560px);background-repeat:no-repeat}',
    '#bhHome .bh-hero > .fx-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;-webkit-mask-image:none;mask-image:none}',
    '.fx-parts{position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,.45),rgba(0,0,0,.45) 48%,#000 72%);mask-image:linear-gradient(90deg,rgba(0,0,0,.45),rgba(0,0,0,.45) 48%,#000 72%)}',
    '.fx-parts i,.fx-page i{position:absolute;top:-16px;display:block;width:7px;height:7px;border-radius:50%;opacity:var(--o);transform:scale(var(--s));font-style:normal;line-height:1}',
    '.fx-parts i.e,.fx-page i.e{width:auto;height:auto;border-radius:0;font-size:15px;background:none!important}',
    '.fx-parts i.c,.fx-page i.c{width:6px;height:10px;border-radius:1.5px}',
    '.fx-parts.rise i,.fx-page.rise i{top:auto;bottom:-24px}',
    '.fx-parts.puff i{width:70px;height:70px;filter:blur(14px);top:auto}',
    '.fx-top{position:absolute;left:0;right:0;top:-2px;height:36px}.fx-top svg{width:100%;height:100%;display:block}',
    '.fx-sky{position:absolute;inset:0;z-index:0}',
    '.fx-burst{position:absolute;width:4px;height:4px}.fx-burst b{position:absolute;left:0;top:0;width:4px;height:4px;border-radius:50%;background:var(--c);box-shadow:0 0 6px var(--c);opacity:0}',
    '.fx-page{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden;transition:opacity 1.2s}.fx-page.off{opacity:0}',
    '.fx-page i{width:5px;height:5px}.fx-page i.e{font-size:13px}',
    '.fx-deco{position:absolute;right:10px;top:10px;font-size:20px;line-height:1;pointer-events:none;z-index:2;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}',
    '#bhHome .bh-tile{position:relative}',
    '@media (prefers-reduced-motion:no-preference){',
    '  .fx-parts i,.fx-page i{animation:fxFall linear infinite}.fx-page i{animation-name:fxFallP}',
    '  .fx-parts.rise i{animation-name:fxRise}.fx-page.rise i{animation-name:fxRiseP}',
    '  .fx-parts.drift i{animation-name:fxDrift}.fx-page.drift i{animation-name:fxDriftP}',
    '  .fx-parts.twinkle i,.fx-page.twinkle i{animation-name:fxTw;animation-timing-function:ease-in-out}',
    '  .fx-parts.puff i{animation-name:fxPuff;animation-timing-function:ease-out}',
    '  .fx-burst b{animation:fxBurst 2.6s ease-out infinite;animation-delay:var(--d)}',
    '  .fx-bulb{animation:fxBlink 1.6s ease-in-out infinite}',
    '  .fx-flick{transform-box:fill-box;transform-origin:50% 100%;animation:fxFlick .7s ease-in-out infinite alternate}',
    '  .fx-glow{animation:fxBlink 2.2s ease-in-out infinite}',
    '  .fx-tw{animation:fxBlink 1.8s ease-in-out infinite}',
    '  .fx-fw{animation:fxFw 2.4s ease-out infinite}',
    '  .fx-wave{transform-origin:44px 72px;animation:fxWave 2.2s ease-in-out infinite}',
    '  .fx-swing{animation:fxSwing 2.6s ease-in-out infinite}',
    '  .fx-bob{animation:fxBob 2.4s ease-in-out infinite}',
    '  .fx-sway,.fx-kite{animation:fxSway 3s ease-in-out infinite}',
    '  .fx-spin{animation:fxSpin 14s linear infinite}',
    '  .fx-splat{transform-box:fill-box;transform-origin:50% 50%;animation:fxSplat 3s ease-in-out infinite}',
    '  #bhHome .bh-hero > svg.fx-pop{animation:fxPop .5s ease-out}',
    '  .fx-deco{animation:fxBob 2.6s ease-in-out infinite}',
    '}',
    '@keyframes fxFall{from{transform:translate(0,0) scale(var(--s)) rotate(0)}50%{transform:translate(10px,130px) scale(var(--s)) rotate(180deg)}to{transform:translate(-4px,270px) scale(var(--s)) rotate(360deg)}}',
    '@keyframes fxFallP{from{transform:translate(0,0) scale(var(--s)) rotate(0)}50%{transform:translate(14px,55vh) scale(var(--s)) rotate(180deg)}to{transform:translate(-6px,110vh) scale(var(--s)) rotate(360deg)}}',
    '@keyframes fxRise{from{transform:translate(0,0) scale(var(--s))}50%{transform:translate(12px,-140px) scale(var(--s))}to{transform:translate(-6px,-290px) scale(var(--s))}}',
    '@keyframes fxRiseP{from{transform:translate(0,0) scale(var(--s))}50%{transform:translate(18px,-55vh) scale(var(--s))}to{transform:translate(-8px,-115vh) scale(var(--s))}}',
    '@keyframes fxDrift{from{transform:translate(-30px,0) scale(var(--s)) rotate(-8deg)}50%{transform:translate(40px,120px) scale(var(--s)) rotate(10deg)}to{transform:translate(110px,260px) scale(var(--s)) rotate(-6deg)}}',
    '@keyframes fxDriftP{from{transform:translate(-40px,0) scale(var(--s)) rotate(-8deg)}50%{transform:translate(50px,55vh) scale(var(--s)) rotate(10deg)}to{transform:translate(140px,110vh) scale(var(--s)) rotate(-6deg)}}',
    '@keyframes fxTw{0%,100%{opacity:.15;transform:scale(calc(var(--s)*.6))}50%{opacity:var(--o);transform:scale(calc(var(--s)*1.3))}}',
    '@keyframes fxPuff{0%{opacity:0;transform:scale(.3)}30%{opacity:.55}100%{opacity:0;transform:scale(1.6)}}',
    '@keyframes fxBurst{0%{opacity:0;transform:rotate(var(--a)) translateX(0)}8%{opacity:1}70%{opacity:.9}100%{opacity:0;transform:rotate(var(--a)) translateX(var(--r)) translateY(10px)}}',
    '@keyframes fxBlink{0%,100%{opacity:1}50%{opacity:.35}}',
    '@keyframes fxFlick{from{transform:scale(1,1) skewX(-3deg)}to{transform:scale(.9,1.1) skewX(4deg)}}',
    '@keyframes fxFw{0%{transform:scale(.2);opacity:0}15%{opacity:1}60%{transform:scale(1);opacity:1}100%{transform:scale(1.15);opacity:0}}',
    '@keyframes fxWave{0%,100%{transform:skewY(0) scaleX(1)}50%{transform:skewY(-3deg) scaleX(.97)}}',
    '@keyframes fxSwing{0%,100%{transform:rotate(7deg)}50%{transform:rotate(-7deg)}}',
    '@keyframes fxBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}',
    '@keyframes fxSway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}',
    '@keyframes fxSpin{to{transform:rotate(360deg)}}',
    '@keyframes fxSplat{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}',
    '@keyframes fxPop{0%{transform:scale(1)}40%{transform:scale(1.08) rotate(-3deg)}100%{transform:scale(1)}}'
  ].join('\n');
  document.head.appendChild(css);

  /* particles: '#rrggbb' = a dot (a paper strip for confetti), anything else = an emoji */
  function parts(spec, n, seed, page) {
    var mode = spec[0], items = spec[1], h = '';
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var i = 0; i < n; i++) {
      var it = items[i % items.length], dot = it.charAt(0) === '#';
      var dur = mode === 'twinkle' ? 1.6 + rnd() * 2.4 : mode === 'puff' ? 3 + rnd() * 3 : (page ? 7 : 5) + rnd() * 5;
      var pos = 'left:' + (rnd() * 100).toFixed(1) + '%;';
      if (mode === 'twinkle') pos += 'top:' + (rnd() * 100).toFixed(1) + '%;';
      else if (mode === 'puff') pos += 'top:' + (rnd() * 80).toFixed(1) + '%;';
      else if (!page) pos += (mode === 'rise' ? 'bottom:' : 'top:') + (rnd() * 90 - 20).toFixed(0) + '%;';
      h += '<i class="' + (dot ? (mode === 'confetti' ? 'c' : '') : 'e') + '" style="' + pos + (dot ? 'background:' + it + ';box-shadow:0 0 5px ' + it + '80;' : '') +
        '--s:' + (0.6 + rnd() * 0.8).toFixed(2) + ';--o:' + (0.6 + rnd() * 0.4).toFixed(2) + ';animation-duration:' + dur.toFixed(2) + 's;animation-delay:-' + (rnd() * dur).toFixed(2) + 's">' + (dot ? '' : it) + '</i>';
    }
    return h;
  }
  function bursts(n, seed) {
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, h = '', C = ['#FFD54A', '#FF7AC8', '#7CF2E0', '#FF7A1A', '#B9A2FF'];
    for (var b = 0; b < n; b++) {
      var c = C[b % C.length], d = (rnd() * 2.6).toFixed(2), r = (26 + rnd() * 22).toFixed(0);
      h += '<span class="fx-burst" style="left:' + (40 + rnd() * 56).toFixed(0) + '%;top:' + (10 + rnd() * 50).toFixed(0) + '%">';
      for (var k = 0; k < 14; k++) h += '<b style="--c:' + c + ';--a:' + (k * 360 / 14) + 'deg;--r:' + r + 'px;--d:-' + d + 's"></b>';
      h += '</span>';
    }
    return h;
  }

  var greetSet = false;
  function greet() {
    var el = document.getElementById('bhGreet'); if (!el) return;
    if (el.textContent !== P.greet) el.textContent = P.greet;
    if (!greetSet) { greetSet = true; var n = 0;   /* keep it; give up after a few rewrites so two scripts can never fight forever */
      var mo = new MutationObserver(function () { if (el.textContent !== P.greet && ++n < 8) el.textContent = P.greet; else if (n >= 8) mo.disconnect(); });
      mo.observe(el, { childList: true, characterData: true, subtree: true }); }
  }
  function apply() {
    root.setAttribute('data-fest', id);
    [].forEach.call(hero.querySelectorAll('.fx-layer'), function (e) { e.remove(); });
    var lay = document.createElement('div'); lay.className = 'hs-layer fx-layer'; lay.setAttribute('aria-hidden', 'true');
    var m = P.fx[0] === 'confetti' ? 'fall' : P.fx[0];
    lay.innerHTML = (P.fireworks ? '<div class="fx-sky">' + bursts(4, 11) + '</div>' : '') +
      '<div class="fx-parts ' + m + '">' + parts(P.fx, P.fx[0] === 'puff' ? 7 : P.fx[0] === 'twinkle' ? 26 : 22, 7, false) + '</div>' +
      '<div class="fx-top">' + garland(P.top[0], P.top[1] || []) + '</div>';
    hero.insertBefore(lay, hero.firstChild);
    if (svg) { svg.setAttribute('viewBox', '0 0 200 200'); svg.innerHTML = ART[id](); svg.classList.add('hs-art'); }
    if (window.BAIO_SEASON) window.BAIO_SEASON.emoji = P.greet.split(' ').pop();
    greet();
  }
  function rm() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function pageFx() {
    if (rm() || document.querySelector('.fx-page:not(.fx-hit)')) return;
    var m = P.page[0] === 'confetti' ? 'fall' : P.page[0];
    var p = document.createElement('div'); p.className = 'fx-page ' + m; p.setAttribute('aria-hidden', 'true'); p.innerHTML = parts(P.page, m === 'twinkle' ? 22 : 14, 3, true);
    document.body.appendChild(p);
  }
  function burst() {
    if (rm()) return;
    [].forEach.call(document.querySelectorAll('.fx-hit'), function (e) { e.remove(); });
    var spec = P.page[0] === 'twinkle' ? ['fall', P.page[1]] : P.page, m = spec[0] === 'confetti' ? 'fall' : spec[0];
    var p = document.createElement('div'); p.className = 'fx-page fx-hit ' + m; p.setAttribute('aria-hidden', 'true'); p.innerHTML = parts(spec, 36, 9, true);
    document.body.appendChild(p);
    setTimeout(function () { p.classList.add('off'); }, 7000);
    setTimeout(function () { p.remove(); }, 8300);
  }
  function decorate() {
    var tiles = document.querySelectorAll('#bhHome .bh-tile');
    P.tiles.forEach(function (e, i) {
      var t = tiles[i]; if (!t || t.querySelector('.fx-deco')) return;
      var s = document.createElement('span'); s.className = 'fx-deco'; s.setAttribute('aria-hidden', 'true'); s.style.animationDelay = (-i * .6) + 's'; s.textContent = e; t.appendChild(s);
    });
  }

  try { apply(); } catch (e) {}
  if (svg) svg.addEventListener('click', function () { svg.classList.remove('fx-pop'); void svg.getBoundingClientRect(); svg.classList.add('fx-pop'); burst(); });
  if (window.BAIO_SEASON && window.BAIO_SEASON.set) {   /* the BAIO Theme picker redraws the hero: put the festival back on top */
    var set0 = window.BAIO_SEASON.set;
    window.BAIO_SEASON.set = function (c) { set0(c); try { apply(); } catch (e) {} };
  }
  function start() { greet(); pageFx(); decorate(); wishCard(id, P.greet, g[0], g[2]); }
  onReady(start);
})();
