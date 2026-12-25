/* BAIO Widgets, shared by widgets.html (all of them) and Home > My Widgets (the ones a student pins).
   BAIOWidgets.LIST          id, name and what it shows
   BAIOWidgets.mount(el, id) draws one widget into el and keeps it up to date
   BAIOWidgets.pinned() / toggle(id)   the student's Home choice (localStorage 'baio_home_widgets')
   Dates to change each year: EXAMS, CLASSES, HOLIDAYS below. Test any day with ?today=2027-01-08 */
(function () {
  var BASE = (function () { var s = document.currentScript; return s ? s.src.replace(/widgets\/widgets\.js.*$/, '') : ''; })();

  /* ---------- dates ---------- */
  /* [date, title, note, page]: I PUC (1) and II PUC (2), in date order */
  var P10 = '10:00 AM – 1:00 PM', TT1 = 'exam-corner.html#i-puc-timetable', TT2 = 'exam-corner.html#ii-puc-timetable', RS = 'pu1-revision-schedule.html';
  var EXAMS = {
    1: [
      ['2027-01-04', 'NEET / JEE / KCET test', 'Section Sharp', RS], ['2027-01-11', 'NEET / JEE / KCET test', 'Section Sharp', RS], ['2027-01-18', 'NEET / JEE / KCET test', 'Section Sharp', RS],
      ['2027-01-23', 'I PUC full syllabus test', 'NEET / JEE / KCET', RS], ['2027-02-01', 'Preparatory Theory Exam', '1 to 6 Feb', RS],
      ['2027-02-10', 'Kannada', 'Annual · ' + P10, TT1], ['2027-02-11', 'Hindi', 'Annual · ' + P10, TT1], ['2027-02-12', 'English', 'Annual · ' + P10, TT1],
      ['2027-02-15', 'Physics', 'Annual · ' + P10, TT1], ['2027-02-16', 'Computer Science', 'Annual · ' + P10, TT1], ['2027-02-17', 'Chemistry', 'Annual · ' + P10, TT1],
      ['2027-02-19', 'Mathematics', 'Annual · ' + P10, TT1], ['2027-02-20', 'Electronics', 'Annual · ' + P10, TT1], ['2027-02-22', 'Biology', 'Annual · ' + P10, 'pu1-board-planner.html']
    ],
    2: [
      ['2027-01-08', 'Preparatory 1 Biology', 'DPUE · 10:30 AM – 1:30 PM', 'pu2-board-planner.html'], ['2027-01-10', 'KCET application opens', 'Apply on the KEA website', 'announcements.html'],
      ['2027-01-16', 'Preparatory 2 Biology', 'DPUE · 10:30 AM – 1:30 PM', 'pu2-board-planner.html'],
      ['2027-02-27', 'Kannada', 'Board · ' + P10, TT2], ['2027-03-01', 'English', 'Board · ' + P10, TT2], ['2027-03-04', 'Physics', 'Board · ' + P10, TT2], ['2027-03-08', 'Chemistry', 'Board · ' + P10, TT2],
      ['2027-03-12', 'Mathematics', 'Board · ' + P10, TT2], ['2027-03-15', 'Biology / Computer Science', 'Board · ' + P10, TT2], ['2027-03-16', 'Electronics', 'Board · ' + P10, TT2], ['2027-03-17', 'Hindi', 'Board · ' + P10, TT2],
      ['2027-04-16', 'KCET Physics, Chemistry', 'KEA (UGCET)', 'kcet-planner.html'], ['2027-04-17', 'KCET Maths, Biology', 'KEA (UGCET)', 'kcet-planner.html'],
      ['2027-05-02', 'NEET UG', 'Confirm on the NTA website', 'careers.html#calendar'], ['2027-05-04', 'Board Exam 2 Biology', P10, TT2]
    ]
  };
  /* I PUC Biology revision classes, Section Sharp: the same days as pu1-revision-schedule.html (chapter, part; part 0 = whole) */
  var CLASSES = [['2026-12-24', 8, 0], ['2026-12-26', 13, 1], ['2026-12-29', 13, 2], ['2026-12-30', 3, 1], ['2026-12-31', 3, 2], ['2027-01-02', 9, 1], ['2027-01-06', 9, 2], ['2027-01-09', 11, 1], ['2027-01-12', 11, 2],
    ['2027-01-13', 12, 1], ['2027-01-14', 12, 2], ['2027-01-16', 19, 0], ['2027-01-20', 5, 0], ['2027-01-21', 10, 0], ['2027-01-27', 2, 0], ['2027-01-28', 6, 0], ['2027-01-30', 18, 0], ['2027-01-30', 1, 0]];
  var HOLIDAYS = { '2026-12-25': 'Christmas', '2027-01-07': 'Ellu Amavasye', '2027-01-15': 'Makara Sankranti', '2027-01-26': 'Republic Day' };
  /* Countdown: three goals for each class */
  var GOALS = { 1: [['2027-02-01', 'Preparatory'], ['2027-02-10', 'First paper'], ['2027-02-22', 'Biology']], 2: [['2027-03-15', 'Board Biology'], ['2027-04-16', 'KCET'], ['2027-05-02', 'NEET UG']] };

  /* ---------- helpers ---------- */
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function json(k, d) { try { var v = JSON.parse(get(k)); return v == null ? d : v; } catch (e) { return d; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function dt(s) { var q = s.split('-'); return new Date(+q[0], q[1] - 1, +q[2]); }
  function today() { var q = null; try { q = new URLSearchParams(location.search).get('today'); } catch (e) {} return /^\d{4}-\d\d-\d\d$/.test(q || '') ? q : iso(new Date()); }
  function gap(s) { return Math.round((dt(s) - dt(today())) / 864e5); }
  function dayNo() { var d = dt(today()); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function say(s) { var d = dt(s); return WD[d.getDay()] + ' ' + d.getDate() + ' ' + MO[d.getMonth()]; }
  function left(n) { return n <= 0 ? 'Today' : n === 1 ? '1 day' : n + ' days'; }
  function url(p) { return esc(BASE + p); }
  /* I PUC or II PUC: the widgets' own choice, else Bio Zone's, else the student's profile, else II PUC as on Home */
  function cls() {
    var c = +get('baio_widget_cls') || +(json('baio_zone', {}) || {}).cls; if (c === 1 || c === 2) return c;
    var y = String((json('baio_student', {}) || {}).year || '').toUpperCase().replace(/\s+/g, '');
    return y && !/II|PU-?2|PUC-?2|2ND|12/.test(y) && /I|PU-?1|PUC-?1|1ST|11/.test(y) ? 1 : 2;
  }
  function seg() { var c = cls(); return '<span class="bw-seg" role="group" aria-label="Your class">' + [1, 2].map(function (n) { return '<button type="button" data-cls="' + n + '" aria-pressed="' + (c === n) + '">' + (n === 1 ? 'I PUC' : 'II PUC') + '</button>'; }).join('') + '</span>'; }
  function head(t, right) { return '<div class="bw-h"><span>' + t + '</span>' + (right || '') + '</div>'; }
  function leaf(band, big, title, note, href) { var k = '<i>' + band + '</i><div><b>' + big + '</b>' + (title ? '<strong>' + title + '</strong>' : '') + (note ? '<small>' + note + '</small>' : '') + '</div>'; return href ? '<a class="bw-leaf" href="' + url(href) + '">' + k + '</a>' : '<div class="bw-leaf">' + k + '</div>'; }
  function box(title, note, href) { var k = '<b>' + title + '</b>' + (note ? '<small>' + note + '</small>' : ''); return href ? '<a class="bw-box" href="' + url(href) + '">' + k + '</a>' : '<div class="bw-box">' + k + '</div>'; }
  var CH = {};   /* 'pu1-ch8' -> the chapter of baio-chapters.js */
  function chapters() { (window.BAIO_CHAPTERS || []).forEach(function (c) { CH['pu' + c.puc.slice(-1) + '-ch' + c.num.replace(/\D/g, '')] = c; }); return CH; }
  function chName(id) { var c = chapters()[id], m = /^pu(\d)-ch(\d+)$/.exec(id || ''); return c && m ? (m[1] === '1' ? 'I PUC' : 'II PUC') + ' · Ch ' + m[2] + ' · ' + esc(c.title) : 'NCERT Biology'; }
  /* data files are fetched only when a widget that needs them is on the page */
  var loads = {};
  function need(file, ready, cb) {
    if (ready()) return cb();
    if (!loads[file]) loads[file] = new Promise(function (ok) { var s = document.createElement('script'); s.src = BASE + file; s.onload = s.onerror = ok; document.head.appendChild(s); });
    loads[file].then(function () { cb(!ready()); });
  }
  var needZone = function (cb) { need('zone/content.js?v=c18', function () { return window.ZONE && ZONE.FACTS && ZONE.CLUES; }, cb); };
  var needGuru = function (cb) { need('guru-mantra/data.js', function () { return window.GURU_MANTRA; }, cb); };
  var OFF = '<div class="bw-say">Connect to the internet once to load this.</div>';

  /* ---------- the widgets: draw(el, st) fills el; st is kept between draws ---------- */
  var W = {};
  W.exam = function (el) {
    var up = EXAMS[cls()].filter(function (e) { return gap(e[0]) >= 0; }), n = up[0];
    el.innerHTML = head('Next exam', seg()) + (n ? '<div class="bw-two">' + leaf(say(n[0]), left(gap(n[0])), esc(n[1]), esc(n[2]), n[3]) + '<div class="bw-col">' + (up.slice(1, 4).map(function (e) { return box(esc(e[1]), say(e[0]) + ' · ' + left(gap(e[0])), e[3]); }).join('') || box('Nothing after this')) + '</div></div>' : leaf(say(today()), 'All done', 'No exams left on the list'));
  };
  W.count = function (el) {
    el.innerHTML = head('Countdown', seg()) + '<div class="bw-three">' + GOALS[cls()].map(function (g) { var n = gap(g[0]), d = dt(g[0]); return leaf(d.getDate() + ' ' + MO[d.getMonth()], n < 0 ? 'Over' : n === 0 ? 'Today' : n, esc(g[1]), n > 0 ? (n === 1 ? 'day left' : 'days left') : ''); }).join('') + '</div>';
  };
  W.cls = function (el) {
    var up = CLASSES.filter(function (c) { return gap(c[0]) >= 0; }), n = up[0], hol = HOLIDAYS[today()];
    function nm(c) { var x = chapters()['pu1-ch' + c[1]]; return 'Ch ' + c[1] + (x ? ' ' + esc(x.title) : ''); }
    function pt(c) { return c[2] ? 'Part ' + c[2] + ' of 2' : 'Full chapter'; }
    el.innerHTML = head('Biology class · I PUC Sharp') + (n ? '<div class="bw-two">' + leaf(say(n[0]), left(gap(n[0])), nm(n), pt(n), RS) + '<div class="bw-col">' + (up.slice(1, hol ? 3 : 4).map(function (c) { return box(nm(c), say(c[0]) + ' · ' + pt(c), RS); }).join('') || box('Last revision class')) + (hol ? box('Holiday today', esc(hol)) : '') + '</div></div>' : leaf(say(today()), 'Complete', 'All revision classes are over', '', RS));
  };
  W.month = function (el, st) {
    var t = today(), c = cls(), d0 = dt(st.m || t.slice(0, 7) + '-01'), y = d0.getFullYear(), m = d0.getMonth(), sel = st.sel || t, ev = {};
    function add(d, k, s) { (ev[d] = ev[d] || []).push([k, s]); }
    EXAMS[c].forEach(function (e) { add(e[0], 'x', e[1] + (/^(Annual|Board) · /.test(e[2]) ? ' exam' : '')); });
    if (c === 1) { CLASSES.forEach(function (k) { add(k[0], 'c', 'Class: Ch ' + k[1] + (k[2] ? ' part ' + k[2] : '')); }); Object.keys(HOLIDAYS).forEach(function (h) { add(h, 'h', HOLIDAYS[h]); }); }
    var cells = 'SMTWTFS'.split('').map(function (x) { return '<span aria-hidden="true">' + x + '</span>'; }).join('');
    for (var i = 0; i < d0.getDay(); i++) cells += '<span></span>';
    for (var n = 1, last = new Date(y, m + 1, 0).getDate(); n <= last; n++) { var k = iso(new Date(y, m, n)), e = ev[k];
      cells += '<button type="button" data-day="' + k + '" class="' + (e ? e[0][0] : '') + (k === t ? ' td' : '') + (k === sel ? ' sel' : '') + '" aria-label="' + esc(say(k) + (e ? ', ' + e.map(function (x) { return x[1]; }).join(', ') : '')) + '">' + n + '<i></i></button>'; }
    el.innerHTML = head('Exam calendar', seg()) + '<div class="bw-leaf"><i>' + MO[m] + ' ' + y + '</i><div class="bw-cal">' + cells + '</div></div>' + '<div class="bw-row">' + box(ev[sel] ? ev[sel].map(function (x) { return esc(x[1]); }).join('<br>') : 'Nothing on this day', say(sel)) + '<span class="bw-nav"><button type="button" data-mv="-1" aria-label="Previous month">‹</button><button type="button" data-mv="1" aria-label="Next month">›</button></span></div>'
      + '<div class="bw-key"><span><i style="background:var(--a)"></i>Exam</span>' + (c === 1 ? '<span><i style="background:#0B7A55"></i>Class</span><span><i style="background:#A34A00"></i>Holiday</span>' : '') + '</div>';
    el.onclick = function (e) { var b = e.target.closest('[data-day],[data-mv]'); if (!b) return;
      if (b.dataset.day) st.sel = b.dataset.day; else { var d = new Date(y, m + +b.dataset.mv, 1); st.m = iso(d); st.sel = st.m.slice(0, 7) === t.slice(0, 7) ? t : st.m; }
      redraw(el); };
  };
  W.plan = function (el) {   /* the same ticks as Home's Daily NEET plan and neet-3-steps.html */
    var key = 'baio_3steps_' + dt(today()).toDateString(), on = (get(key) || '').split(',').filter(Boolean);
    var S = [['1', 'Learn', '45 min · a new topic'], ['2', 'Practise', '15 min · 10 timed questions'], ['3', 'Revise', '5 min · Daily Bio Zone']];
    var n = Math.min(3, on.length);
    el.innerHTML = head('Today’s study plan', '<span>' + n + ' of 3 done</span>') + S.map(function (s) { var d = on.indexOf(s[0]) >= 0; return '<button type="button" class="bw-tick" data-s="' + s[0] + '" aria-pressed="' + d + '"><i aria-hidden="true">✓</i><span><b>' + s[1] + '</b><small>' + s[2] + '</small></span></button>'; }).join('');
    el.onclick = function (e) { var b = e.target.closest('[data-s]'); if (!b) return; var i = on.indexOf(b.dataset.s); if (i >= 0) on.splice(i, 1); else on.push(b.dataset.s); set(key, on.sort().join(',')); redraw(el); };
  };
  W.timer = function (el, st) {
    var T = json('baio_widget_timer', null) || { len: 25, left: 1500, end: 0 };
    function secs() { return T.end ? Math.max(0, Math.round((T.end - Date.now()) / 1000)) : T.left; }
    function save() { set('baio_widget_timer', JSON.stringify(T)); }
    function face(s) { return two(Math.floor(s / 60)) + ':' + two(s % 60); }
    function fkey() { return 'baio_widget_focus_' + iso(new Date()); }
    function finish() { set(fkey(), (+get(fkey()) || 0) + T.len); T = { len: T.len, left: 0, end: 0 }; save(); try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {} }
    if (T.end && Date.now() >= T.end) finish();
    var s = secs(), run = !!T.end, tot = +get(fkey()) || 0;
    el.innerHTML = head('Focus timer', '<span class="bw-seg" role="group" aria-label="Minutes">' + [25, 50].map(function (n) { return '<button type="button" data-len="' + n + '" aria-pressed="' + (T.len === n) + '">' + n + ' min</button>'; }).join('') + '</span>')
      + leaf(run ? 'Focus' : s === 0 ? 'Session done' : s < T.len * 60 ? 'Paused' : 'Ready', '<span data-face role="timer">' + face(s) + '</span>', '', tot ? tot + ' min focused today' : 'Phone away, one topic only')
      + '<div class="bw-row"><button type="button" class="bw-btn on" data-go>' + (run ? 'Pause' : s === 0 ? 'Start again' : s < T.len * 60 ? 'Resume' : 'Start') + '</button><button type="button" class="bw-btn" data-reset>Reset</button></div>';
    clearInterval(st.t);
    if (run) st.t = setInterval(function () { if (!el.isConnected) return clearInterval(st.t); var f = el.querySelector('[data-face]'); if (Date.now() >= T.end) { clearInterval(st.t); redraw(el); } else if (f) f.textContent = face(secs()); }, 500);
    el.onclick = function (e) { var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.len) T = { len: +b.dataset.len, left: b.dataset.len * 60, end: 0 };
      else if ('reset' in b.dataset) T = { len: T.len, left: T.len * 60, end: 0 };
      else if (T.end) T = { len: T.len, left: secs(), end: 0 };
      else { var from = T.left || T.len * 60; T = { len: T.len, left: from, end: Date.now() + from * 1000 }; }
      save(); redraw(el); };
  };
  W.streak = function (el) {
    var Z = json('baio_zone', {}) || {}, h = Z.hist || {}, t = dt(today()), y = iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1)), n = Z.last === today() || Z.last === y ? Z.streak || 0 : 0, days = '';
    for (var i = 6; i >= 0; i--) { var d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - i), on = h[iso(d)] != null; days += '<span class="' + (i ? '' : 'td') + '"><i class="' + (on ? 'on' : '') + '"></i>' + 'SMTWTFS'[d.getDay()] + '</span>'; }
    var done = h[today()] != null;
    el.innerHTML = head('Streak') + '<div class="bw-leaf"><i>Daily Bio Zone</i><div><b>' + n + (n === 1 ? ' day' : ' days') + '</b><div class="bw-week">' + days + '</div></div></div><a class="bw-btn on" href="' + url('zone.html#daily') + '">' + (done ? 'Done today' : 'Play today’s 5') + '</a>';
  };
  W.progress = function (el) {
    var c = cls(), P = window.BAIO_PROG, live = (window.BAIO_CHAPTERS || []).filter(function (x) { return x.live && x.puc === 'PUC-' + c; }), begun = 0, last = null;
    live.forEach(function (x) { var lg = P ? P.log(x.progressKey) : []; if (!lg.length) return; begun++; lg.forEach(function (l) { var w = new Date(l && l.date).getTime(); if (w && (!last || w > last.w)) last = { w: w, c: x }; }); });
    var go = last ? last.c : live[0];
    el.innerHTML = head('Progress') + '<div class="bw-leaf"><i>' + (c === 1 ? 'I PUC' : 'II PUC') + ' Biology</i><div><b>' + begun + ' of ' + live.length + '</b><small>chapters practised</small><div class="bw-bar"><i style="width:' + (live.length ? begun / live.length * 100 : 0) + '%"></i></div></div></div>' + (go ? '<a class="bw-btn on" href="' + url(go.href) + '">' + (last ? 'Continue ' : 'Start ') + 'Ch ' + go.num.replace(/\D/g, '') + '</a>' : '');
  };
  W.fact = function (el, st) {
    needZone(function (bad) { if (bad) { el.innerHTML = head('Bio fact') + OFF; return; }
      var F = ZONE.FACTS, f = F[(dayNo() + (st.n || 0)) % F.length], c = chapters()[f.c];   /* the same fact as Home and Bio Zone */
      el.innerHTML = head(st.n ? 'Bio fact' : 'Bio fact of the day') + '<div class="bw-say"><span>' + f.t + '</span><small>' + chName(f.c) + '</small></div><div class="bw-row"><button type="button" class="bw-btn" data-next>Another fact</button>' + (c && c.live ? '<a class="bw-btn on" href="' + url(c.href) + '">Open chapter</a>' : '') + '</div>';
      el.onclick = function (e) { if (e.target.closest('[data-next]')) { st.n = (st.n || 0) + 1; redraw(el); } }; });
  };
  W.guess = function (el, st) {
    needZone(function (bad) { if (bad) { el.innerHTML = head('Who am I?') + OFF; return; }
      var C = ZONE.CLUES, q = C[(dayNo() + (st.n || 0)) % C.length], shown = st.a ? q.c.length : st.k || 1;
      if (!st.o) { var r = (dayNo() + (st.n || 0)) % q.o.length; st.o = q.o.slice(r).concat(q.o.slice(0, r)); }   /* the answer is first in the data: turn the order */
      el.innerHTML = head('Who am I?', '<span>Clue ' + shown + ' of ' + q.c.length + '</span>') + '<div class="bw-say">' + q.c.slice(0, shown).map(function (x) { return '<span>' + x + '</span>'; }).join('') + (st.a ? '<small>' + (st.a === q.a ? 'Correct! ' : 'It is ' + esc(q.a) + '. ') + chName(q.ch) + '</small>' : '') + '</div><div class="bw-opts">'
        + st.o.map(function (o) { return '<button type="button" data-o="' + esc(o) + '"' + (st.a ? ' disabled' : '') + ' class="' + (st.a ? (o === q.a ? 'ok' : o === st.a ? 'no' : '') : '') + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="bw-row"><button type="button" class="bw-btn" data-more>' + (st.a ? 'Next puzzle' : shown < q.c.length ? 'Another clue' : 'Show answer') + '</button></div>';
      el.onclick = function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return;
        if (b.dataset.o) st.a = b.dataset.o; else if (st.a) { st.n = (st.n || 0) + 1; st.a = st.o = null; st.k = 1; } else if (shown < q.c.length) st.k = shown + 1; else st.a = '-';
        redraw(el); }; });
  };
  W.mantra = function (el) {
    needGuru(function (bad) { if (bad) { el.innerHTML = head('Guru Mantra') + OFF; return; }
      var L = get('baio_widget_lang') || 'en', all = []; GURU_MANTRA.secs.forEach(function (s) { s.list.forEach(function (x) { all.push(x); }); }); var x = all[dayNo() % all.length];
      function tx(o) { return esc(o[L] || o.en); }
      el.innerHTML = head('Guru Mantra', '<span class="bw-seg" role="group" aria-label="Language">' + [['en', 'EN', 'English'], ['kn', 'ಕನ್ನಡ', 'Kannada'], ['hi', 'हिंदी', 'Hindi']].map(function (l) { return '<button type="button" data-l="' + l[0] + '" aria-label="' + l[2] + '" aria-pressed="' + (L === l[0]) + '">' + l[1] + '</button>'; }).join('') + '</span>')
        + '<div class="bw-say" lang="' + L + '"><span>' + tx(x.m) + '</span><small>' + tx(x.d) + '</small></div><a class="bw-btn" href="' + url('guru-mantra.html') + '">All mantras</a>';
      el.onclick = function (e) { var b = e.target.closest('[data-l]'); if (b) { set('baio_widget_lang', b.dataset.l); redraw(el); } }; });
  };
  var news = null;
  W.news = function (el) {
    function show(a) { el.innerHTML = head('New in BAIO') + (a ? a.slice(0, 3).map(function (x) { return box(esc(x.title), esc(String(x.date || '').replace(/^Posted:\s*/, '')), 'announcements.html'); }).join('') : OFF); }
    if (news) return show(news);
    fetch(BASE + 'announcements-index.json').then(function (r) { return r.json(); }).then(function (a) { news = a; show(a); }).catch(function () { show(null); });
  };

  var LIST = [
    { id: 'exam', name: 'Next exam', c: 'rose' }, { id: 'cls', name: 'Biology class', c: 'mint' }, { id: 'count', name: 'Countdown', c: 'lilac' }, { id: 'plan', name: 'Study plan', c: 'amber' },
    { id: 'streak', name: 'Streak', c: 'amber', s: 1 }, { id: 'progress', name: 'Progress', c: 'aqua', s: 1 }, { id: 'timer', name: 'Focus timer', c: 'aqua' }, { id: 'guess', name: 'Who am I?', c: 'lilac' },
    { id: 'fact', name: 'Bio fact', c: 'sky' }, { id: 'mantra', name: 'Guru Mantra', c: 'amber' }, { id: 'month', name: 'Exam calendar', c: 'rose' }, { id: 'news', name: 'New in BAIO', c: 'sky' }
  ];
  function item(id) { return LIST.filter(function (x) { return x.id === id; })[0]; }
  var live = [];   /* the widgets on this page: {el, id, st} */
  function draw(m) { m.el.onclick = null; W[m.id](m.el, m.st); }
  function redraw(el) {   /* a tap replaces its button: give the focus back to the same one */
    var act = document.activeElement, i = el.contains(act) ? Array.prototype.indexOf.call(el.querySelectorAll('button,a'), act) : -1;
    live.forEach(function (m) { if (m.el === el) draw(m); });
    var b = i >= 0 && el.querySelectorAll('button,a')[i]; if (b) b.focus({ preventScroll: true });
  }
  function all() { live = live.filter(function (m) { return m.el.isConnected; }); live.forEach(draw); }
  function mount(host, id) {
    var x = item(id); if (!x) return null; var el = document.createElement('section');
    el.className = 'bw bw-' + x.c + (x.s ? ' bw-s1' : ''); el.setAttribute('aria-label', x.name + ' widget'); host.appendChild(el);
    var m = { el: el, id: id, st: {} }; live.push(m); draw(m);
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-cls]'); if (b) { set('baio_widget_cls', b.dataset.cls); live.forEach(function (k) { if (k.id === 'month') k.st = {}; }); all(); } });
    return el;
  }
  var HOME = 'baio_home_widgets', FIRST = ['exam', 'streak', 'progress'];
  function pinned() { var a = json(HOME, null); return (Array.isArray(a) ? a : FIRST).filter(item); }
  function toggle(id) { var a = pinned(), i = a.indexOf(id); if (i >= 0) a.splice(i, 1); else a.push(id); set(HOME, JSON.stringify(a)); return i < 0; }
  /* a new day, or a return to the app: fresh dates and ticks */
  var day = iso(new Date());
  setInterval(function () { var d = iso(new Date()); if (d !== day) { day = d; all(); } }, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) all(); });
  window.BAIOWidgets = { LIST: LIST, mount: mount, pinned: pinned, toggle: toggle };
})();
