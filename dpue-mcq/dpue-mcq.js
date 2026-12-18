/* DPUE CET MCQs widget: chapter-wise MCQs from the DPUE 2026-27 I PUC and II PUC Biology CET material.
   Used by dpue-cet-mcq.html and by the "DPUE CET MCQs" tab of each chapter page.
   Data: II PUC dpue-mcq/chNN.js sets window.DPUE_MCQ[N]; I PUC dpue-mcq/pu1/chNN.js sets window.DPUE_MCQ1[N].
   Each is {ch, t, s:[{name, q:[{n, q:[blocks], o:[4], a, c?, u?, img?, wh?}]}]}
   A block is a paragraph string or an array of table cells. o[i] is a string, or an array of cells when c (column names) is set. */
(function(){
  'use strict';
  if (window.DPUEMCQ) return;
  var me = document.currentScript, BASE = me ? me.src.replace(/[^\/]*$/, '') : 'dpue-mcq/';
  var VER = (me && /[?&]v=(\d+)/.exec(me.src) || [0, '1'])[1];
  var KEY = 'baio_dpue_mcq_v1';
  var INDEX = [
    [1, 'Sexual Reproduction in Flowering Plants', '🌸', 109],
    [2, 'Human Reproduction', '👶', 146],
    [3, 'Reproductive Health', '🩺', 100],
    [4, 'Principles of Inheritance and Variation', '🧬', 100],
    [6, 'Evolution', '🦕', 100],
    [7, 'Human Health and Disease', '🦠', 100],
    [8, 'Microbes in Human Welfare', '🧫', 100],
    [9, 'Biotechnology: Principles and Processes', '✂️', 100],
    [10, 'Biotechnology and its Applications', '🌽', 100],
    [11, 'Organisms and Populations', '🐾', 81],
    [12, 'Ecosystem', '🌳', 81],
    [13, 'Biodiversity and Conservation', '🐅', 100]
  ];
  var INDEX1 = [
    [1, 'The Living World', '🌍', 75],
    [2, 'Biological Classification', '🍄', 91],
    [3, 'Plant Kingdom', '🌿', 112],
    [4, 'Animal Kingdom', '🐠', 114],
    [6, 'Anatomy of Flowering Plants', '🌱', 108],
    [7, 'Structural Organisation in Animals', '🐸', 54],
    [9, 'Biomolecules', '🧪', 64],
    [10, 'Cell Cycle and Cell Division', '🔬', 95],
    [11, 'Photosynthesis in Higher Plants', '☀️', 145],
    [12, 'Respiration in Plants', '🍃', 124],
    [13, 'Plant Growth and Development', '🌻', 111],
    [14, 'Breathing and Exchange of Gases', '🫁', 106],
    [15, 'Body Fluids and Circulation', '🫀', 137],
    [16, 'Excretory Products and their Elimination', '💧', 116],
    [17, 'Locomotion and Movement', '💪', 120],
    [18, 'Neural Control and Coordination', '🧠', 91],
    [19, 'Chemical Coordination and Integration', '⚗️', 115]
  ];
  /* Class sets: II PUC keeps its original storage keys ("ch-set"); I PUC keys start with "pu1:". */
  var SETS = {
    pu2: {dir: '', glob: 'DPUE_MCQ', index: INDEX, pre: '', label: 'II PUC', pdf: 'dpue-cet-mcq/dpue-cet-mcq'},
    pu1: {dir: 'pu1/', glob: 'DPUE_MCQ1', index: INDEX1, pre: 'pu1:', label: 'I PUC', pdf: 'dpue-cet-mcq-pu1/dpue-cet-mcq-pu1'}
  };
  function set(c){ return SETS[c] || SETS.pu2; }
  var CSS = '' +
    '.dq{--dq-ink:var(--text,var(--ink,#14231c));--dq-dim:var(--text-dim,var(--ink-dim,var(--dim,#5b6b63)));--dq-line:var(--border,var(--line,#d9e2dc));--dq-p:var(--panel,#fff);--dq-p2:var(--panel-2,var(--panel2,#f2f6f3));--dq-acc:var(--teal,#0f8a63);--dq-ok:#14894f;--dq-no:#c4314b;--dq-okbg:#e3f6ea;--dq-nobg:#fde7eb;color:var(--dq-ink);font-family:Inter,system-ui,sans-serif}' +
    '[data-theme="dark"] .dq,html:not([data-theme="light"]) .dq.dq-dk{--dq-ok:#45d38a;--dq-no:#ff8a9a;--dq-okbg:rgba(69,211,138,.14);--dq-nobg:rgba(255,138,154,.14)}' +
    '.dq *{box-sizing:border-box}' +
    '.dq-hd{display:flex;align-items:center;gap:10px;margin:0 0 4px}.dq-hd i{font-style:normal;font-size:24px}.dq-hd b{display:block;font:700 17px/1.25 "Space Grotesk",Inter,sans-serif}.dq-hd small{display:block;color:var(--dq-dim);font-size:12.5px;line-height:1.35}' +
    '.dq-note{margin:6px 0 10px;color:var(--dq-dim);font-size:13px;line-height:1.5}' +
    '.dq-seg{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.dq-seg button,.dq-btn{border:1.5px solid var(--dq-line);background:var(--dq-p);color:var(--dq-ink);border-radius:999px;padding:7px 13px;font:700 13px Inter,sans-serif;cursor:pointer;min-height:36px}' +
    '.dq-seg button.on{background:var(--dq-acc);border-color:var(--dq-acc);color:#fff}' +
    '.dq-stat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0 0 10px}.dq-stat div{background:var(--dq-p2);border-radius:12px;padding:8px 6px;text-align:center}.dq-stat b{display:block;font:700 19px/1.1 "Space Grotesk",Inter,sans-serif;font-variant-numeric:tabular-nums}.dq-stat span{font-size:11.5px;color:var(--dq-dim)}' +
    '.dq-acts{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.dq-btn.pri{background:var(--dq-acc);border-color:var(--dq-acc);color:#fff}.dq-btn[disabled]{opacity:.45;cursor:default}' +
    '.dq-card{background:var(--dq-p);border:1.5px solid var(--dq-line);border-radius:16px;padding:13px 13px 12px}' +
    '.dq-qn{display:flex;justify-content:space-between;gap:8px;font:700 12px Inter,sans-serif;color:var(--dq-dim);margin:0 0 6px;text-transform:uppercase;letter-spacing:.03em}' +
    '.dq-stem p{margin:0 0 6px;font-size:15px;line-height:1.5}.dq-stem p:first-child{font-weight:600}' +
    '.dq-tb{width:100%;border-collapse:collapse;margin:4px 0 8px;font-size:13.5px;line-height:1.35}.dq-tb td{border:1px solid var(--dq-line);padding:5px 7px;vertical-align:top}.dq-tb tr.dq-th td{background:var(--dq-p2);font-weight:600}' +
    '.dq-tw{overflow-x:auto}' +
    '.dq-fig{margin:6px 0 10px;background:#fff;border-radius:12px;padding:6px;text-align:center;border:1px solid var(--dq-line)}.dq-fig img{max-width:100%;height:auto;display:inline-block}' +
    '.dq-ch,.dq-o{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px;align-items:center}' +
    '.dq-ch{padding:0 11px 4px;font:700 12px Inter,sans-serif;color:var(--dq-dim)}' +
    '.dq-os{display:grid;gap:7px;margin-top:6px}' +
    '.dq-o{width:100%;text-align:left;border:1.5px solid var(--dq-line);background:var(--dq-p);color:var(--dq-ink);border-radius:12px;padding:9px 11px;font:500 14.5px/1.4 Inter,sans-serif;cursor:pointer;min-height:44px}' +
    '.dq-o:hover{border-color:var(--dq-acc)}.dq-o[disabled]{cursor:default}' +
    '.dq-l{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--dq-p2);font:700 13px Inter,sans-serif}' +
    '.dq-cells{display:grid;gap:6px}.dq-cells span{min-width:0;overflow-wrap:break-word;hyphens:auto;font-size:13.5px;line-height:1.35}' +
    '.dq-stk{display:grid;gap:2px}.dq-stk em{font-style:normal;font-weight:700;font-size:12px;color:var(--dq-dim);margin-right:2px}.dq-stk em:after{content:":"}' +
    '.dq-o.ok{border-color:var(--dq-ok);background:var(--dq-okbg)}.dq-o.ok .dq-l{background:var(--dq-ok);color:#fff}' +
    '.dq-o.no{border-color:var(--dq-no);background:var(--dq-nobg)}.dq-o.no .dq-l{background:var(--dq-no);color:#fff}' +
    '.dq-fb{margin:10px 0 0;font-size:14px;font-weight:700;min-height:1em}.dq-fb.ok{color:var(--dq-ok)}.dq-fb.no{color:var(--dq-no)}' +
    '.dq-nav{display:flex;justify-content:space-between;gap:8px;margin-top:12px}' +
    '.dq-grid{margin-top:12px}.dq-grid summary{cursor:pointer;font:700 13.5px Inter,sans-serif;padding:6px 0}' +
    '.dq-nums{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:5px;margin-top:6px}' +
    '.dq-nums button{border:1.5px solid var(--dq-line);background:var(--dq-p);color:var(--dq-ink);border-radius:9px;padding:6px 0;font:700 12.5px Inter,sans-serif;cursor:pointer}' +
    '.dq-nums button.ok{background:var(--dq-okbg);border-color:var(--dq-ok);color:var(--dq-ok)}.dq-nums button.no{background:var(--dq-nobg);border-color:var(--dq-no);color:var(--dq-no)}.dq-nums button.cur{outline:2.5px solid var(--dq-acc);outline-offset:1px}' +
    '.dq-msg{padding:14px;text-align:center;color:var(--dq-dim);font-size:14px}' +
    '.dq-syn{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--dq-p2);border:1.5px solid var(--dq-line);border-radius:14px;padding:9px 11px;margin:0 0 10px}.dq-syn>span:first-child{flex:1 1 170px;min-width:0;font-size:13px;line-height:1.35;color:var(--dq-dim)}.dq-syn>span:first-child b{display:block;color:var(--dq-ink);font:700 14px/1.3 "Space Grotesk",Inter,sans-serif}.dq-synb{display:flex;gap:6px;flex-wrap:wrap}.dq-syn a.dq-btn{text-decoration:none;display:inline-flex;align-items:center}' +
    '.dq-done{background:var(--dq-p2);border-radius:14px;padding:12px;margin:0 0 10px;font-size:14px;line-height:1.45}';
  function addCss(){
    if (document.getElementById('dqCss')) return;
    var s = document.createElement('style'); s.id = 'dqCss'; s.textContent = CSS; document.head.appendChild(s);
  }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function load(){ try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(st){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var pending = {};
  function getData(ch, cb, S){
    S = S || SETS.pu2;
    var D = window[S.glob] || {}, pk = S.pre + ch;
    if (D[ch]) return cb(D[ch]);
    if (pending[pk]) { pending[pk].push(cb); return; }
    pending[pk] = [cb];
    var s = document.createElement('script');
    s.src = BASE + S.dir + 'ch' + (ch < 10 ? '0' : '') + ch + '.js?v=' + VER;
    s.onload = function(){ var l = pending[pk]; delete pending[pk]; l.forEach(function(f){ f((window[S.glob] || {})[ch] || null); }); };
    s.onerror = function(){ var l = pending[pk]; delete pending[pk]; l.forEach(function(f){ f(null); }); };
    document.head.appendChild(s);
  }
  function chapterStats(ch, cls){
    var st = load(), a = 0, ok = 0, k, pre = set(cls).pre + ch + '-';
    for (k in st) if (k.indexOf(pre) === 0) { var m = st[k]; for (var n in m) { a++; if (m[n] && m[n][1]) ok++; } }
    return {a: a, ok: ok};
  }
  function isHead(r){
    return r.every(function(c){ c = String(c).trim(); return c.length <= 30 && /^[A-Za-z][A-Za-z ()\-\u2013]*$/.test(c) && !/^(\(?[ivx]+\)|\(?[a-zA-Z][.)])\s/.test(c); });
  }
  function stemHtml(blocks){
    var h = '', rows = [];
    function flush(){
      if (!rows.length) return;
      var hd = isHead(rows[0]);
      h += '<div class="dq-tw"><table class="dq-tb">' + rows.map(function(r, i){ return '<tr' + (i === 0 && hd ? ' class="dq-th"' : '') + '>' + r.map(function(c){ return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
      rows = [];
    }
    blocks.forEach(function(b){ if (Array.isArray(b)) rows.push(b); else { flush(); h += '<p>' + esc(b) + '</p>'; } });
    flush();
    return h;
  }
  function cellsHtml(cells){
    return '<span class="dq-cells" style="grid-template-columns:repeat(' + cells.length + ',minmax(0,1fr))">' + cells.map(function(c){ return '<span>' + esc(c) + '</span>'; }).join('') + '</span>';
  }

  /* Typed chapter synopsis PDF (BAIO-Media), opened in the in-app reader (notes/free/reader.js) */
  var MEDIA = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? BASE.replace(/dpue-mcq\/$/, '') + '../BAIO-Media/' : 'https://narendra-bio-sir.github.io/BAIO-Media/';
  function synFile(S, ch){ return S.pdf + '-synopsis-ch' + (ch < 10 ? '0' : '') + ch + '.pdf'; }
  function synUrl(S, ch){ return MEDIA + 'exam-corner/' + synFile(S, ch); }
  function openSyn(S, ch, title){
    var url = synUrl(S, ch), fname = 'BAIO-' + synFile(S, ch).split('/').pop();
    function show(){ window.baioPdfReader({url: url, title: 'DPUE CET synopsis · ' + S.label + ' · Chapter ' + ch, sub: title + ' · quick revision notes', fname: fname}); }
    if (window.baioPdfReader) return show();
    var s = document.createElement('script'); s.src = BASE.replace(/dpue-mcq\/$/, '') + 'notes/free/reader.js?v=1';
    s.onload = show; s.onerror = function(){ window.open(url, '_blank', 'noopener'); };
    document.head.appendChild(s);
  }
  function mount(el, opt){
    addCss();
    opt = opt || {};
    var S = set(opt.cls), ch = +opt.ch, info = S.index.filter(function(r){ return r[0] === ch; })[0];
    el.classList.add('dq');
    if (!info) { el.innerHTML = '<div class="dq-msg">This chapter is not in the DPUE ' + S.label + ' CET material.</div>'; return; }
    el.innerHTML = '<div class="dq-msg">Loading ' + info[3] + ' MCQs…</div>';
    getData(ch, function(D){
      if (!D) { el.innerHTML = '<div class="dq-msg">Could not load the questions. Check your connection and open this tab again.</div>'; return; }
      var sec = 0, pos = 0, filter = null;
      function sk(){ return S.pre + ch + '-' + sec; }
      function list(){ var qs = D.s[sec].q; return filter ? qs.filter(function(q){ return filter[q.n]; }) : qs; }
      function render(){
        var st = load(), my = st[sk()] || {}, qs = D.s[sec].q, L = list();
        if (pos >= L.length) pos = Math.max(0, L.length - 1);
        var att = 0, ok = 0; qs.forEach(function(q){ if (my[q.n]) { att++; if (my[q.n][1]) ok++; } });
        var wrong = att - ok;
        var h = '';
        if (!opt.hideHead) h += '<div class="dq-hd"><i>' + info[2] + '</i><div><b>DPUE CET MCQs · ' + S.label + ' Chapter ' + ch + '</b><small>' + esc(D.t) + ' · ' + info[3] + ' questions</small></div></div>' +
          '<p class="dq-note">Chapter-wise MCQs from the DPUE 2026-27 ' + S.label + ' Biology CET material, typed for practice. Tap an option to check it against the DPUE answer key. Your answers stay on this phone.</p>';
        h += '<div class="dq-syn"><span><b>📝 Chapter ' + ch + ' synopsis</b>Typed from the DPUE material. Read it before the MCQs.</span><span class="dq-synb"><button type="button" class="dq-btn pri" data-act="syn" aria-label="View Chapter ' + ch + ' synopsis PDF">View</button><a class="dq-btn" href="' + synUrl(S, ch) + '" download="BAIO-' + synFile(S, ch).split('/').pop() + '" target="_blank" rel="noopener" aria-label="Download Chapter ' + ch + ' synopsis PDF">⬇ Download</a></span></div>';
        if (D.s.length > 1) h += '<div class="dq-seg" role="group" aria-label="Question set">' + D.s.map(function(s, i){ return '<button type="button" data-sec="' + i + '" class="' + (i === sec ? 'on' : '') + '">' + esc(s.name) + ' · ' + s.q.length + '</button>'; }).join('') + '</div>';
        h += '<div class="dq-stat"><div><b>' + att + '/' + qs.length + '</b><span>Attempted</span></div><div><b>' + ok + '</b><span>Correct</span></div><div><b>' + (att ? Math.round(ok * 100 / att) : 0) + '%</b><span>Score</span></div></div>';
        h += '<div class="dq-acts">' + (filter ? '<button type="button" class="dq-btn pri" data-act="all">Show all questions</button>' : '<button type="button" class="dq-btn" data-act="wrong"' + (wrong ? '' : ' disabled') + '>Retry wrong (' + wrong + ')</button>') +
          '<button type="button" class="dq-btn" data-act="reset"' + (att ? '' : ' disabled') + '>Start again</button></div>';
        if (filter && !L.length) { h += '<div class="dq-done">All done. Every question you got wrong is now answered again.</div>'; el.innerHTML = h; return; }
        var q = L[pos], mine = my[q.n], up = q.u, lab = up ? 'ABCD' : 'abcd';
        h += '<div class="dq-card"><div class="dq-qn"><span>Question ' + q.n + (filter ? ' · retry ' + (pos + 1) + ' of ' + L.length : ' of ' + qs.length) + '</span><span>' + (mine ? (mine[1] ? 'Correct' : 'Wrong') : '') + '</span></div>';
        h += '<div class="dq-stem">' + stemHtml(q.q) + '</div>';
        if (q.img) h += '<div class="dq-fig"><img src="' + BASE + S.dir + 'img/' + q.img + '?v=' + VER + '" alt="Figure for question ' + q.n + '" loading="lazy"' + (q.wh ? ' width="' + q.wh[0] + '" height="' + q.wh[1] + '"' : '') + '></div>';
        var stack = q.c && q.c.length >= 3 && q.o.some(function(o){ return Array.isArray(o) && o.some(function(c){ return String(c).length > 13; }); });
        if (q.c && !stack) h += '<div class="dq-ch" aria-hidden="true"><span></span>' + cellsHtml(q.c) + '</div>';
        h += '<div class="dq-os">' + q.o.map(function(o, i){
          var cls = '';
          if (mine) { if (i === q.a) cls = ' ok'; else if (i === mine[0]) cls = ' no'; }
          return '<button type="button" class="dq-o' + cls + '" data-o="' + i + '"' + (mine ? ' disabled' : '') + '><span class="dq-l">' + lab[i] + '</span>' + (Array.isArray(o) ? (stack ? '<span class="dq-stk">' + o.map(function(c, j){ return '<span><em>' + esc(q.c[j]) + '</em> ' + esc(c) + '</span>'; }).join('') + '</span>' : cellsHtml(o)) : '<span>' + esc(o) + '</span>') + '</button>';
        }).join('') + '</div>';
        h += '<div class="dq-fb ' + (mine ? (mine[1] ? 'ok' : 'no') : '') + '" aria-live="polite">' + (mine ? (mine[1] ? '✓ Correct' : '✗ Not quite. The answer is (' + lab[q.a] + ').') : '') + '</div>';
        h += '<div class="dq-nav"><button type="button" class="dq-btn" data-act="prev"' + (pos ? '' : ' disabled') + '>‹ Previous</button><button type="button" class="dq-btn pri" data-act="next"' + (pos < L.length - 1 ? '' : ' disabled') + '>Next ›</button></div></div>';
        h += '<details class="dq-grid"' + (opt.openGrid ? ' open' : '') + '><summary>Jump to a question</summary><div class="dq-nums">' + L.map(function(x, i){
          var m = my[x.n], c = m ? (m[1] ? 'ok' : 'no') : '';
          return '<button type="button" data-go="' + i + '" class="' + c + (i === pos ? ' cur' : '') + '" aria-label="Question ' + x.n + (m ? (m[1] ? ', correct' : ', wrong') : '') + '">' + x.n + '</button>';
        }).join('') + '</div></details>';
        var gridOpen = el.querySelector('.dq-grid'); gridOpen = gridOpen && gridOpen.open;
        el.innerHTML = h;
        if (gridOpen) el.querySelector('.dq-grid').open = true;
      }
      function top(){ var c = el.querySelector('.dq-card'); if (c && c.getBoundingClientRect().top < 60) c.scrollIntoView({block: 'start', behavior: 'smooth'}); }
      el.onclick = function(e){
        var b = e.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
        var st = load(), k = sk();
        if (b.hasAttribute('data-o')) {
          var q = list()[pos], i = +b.getAttribute('data-o');
          st[k] = st[k] || {}; st[k][q.n] = [i, i === q.a ? 1 : 0]; save(st); render();
          if (opt.onChange) opt.onChange(ch, opt.cls);
          return;
        }
        if (b.hasAttribute('data-sec')) { sec = +b.getAttribute('data-sec'); pos = 0; filter = null; render(); return; }
        if (b.hasAttribute('data-go')) { pos = +b.getAttribute('data-go'); render(); top(); return; }
        var a = b.getAttribute('data-act');
        if (a === 'syn') { openSyn(S, ch, D.t || info[1]); return; }
        if (a === 'next') { pos++; render(); top(); }
        else if (a === 'prev') { pos--; render(); top(); }
        else if (a === 'all') { filter = null; pos = 0; render(); }
        else if (a === 'wrong') {
          var my = st[k] || {}; filter = {};
          for (var n in my) if (!my[n][1]) { filter[n] = 1; delete my[n]; }
          st[k] = my; save(st); pos = 0; render(); top();
          if (opt.onChange) opt.onChange(ch, opt.cls);
        } else if (a === 'reset') {
          if (!confirm('Clear your answers for this set and start again?')) return;
          delete st[k]; save(st); filter = null; pos = 0; render();
          if (opt.onChange) opt.onChange(ch, opt.cls);
        }
      };
      render();
    }, S);
  }
  /* Chapter pages: <div id="dpueMount" data-ch="N"></div> inside the panel, opened by the tab with data-tab="dpue". */
  function autoTab(){
    var host = document.getElementById('dpueMount'); if (!host) return;
    var done = false;
    host.classList.add('dq-dk');
    function go(){ if (done) return; done = true; mount(host, {ch: +host.getAttribute('data-ch'), cls: host.getAttribute('data-cls') || 'pu2'}); }
    var tab = document.querySelector('.tab-btn[data-tab="dpue"]');
    if (tab) tab.addEventListener('click', go);
    var panel = document.getElementById('panel-dpue');
    if (panel) {
      if (panel.classList.contains('active')) go();
      else if (window.MutationObserver) new MutationObserver(function(){ if (panel.classList.contains('active')) go(); }).observe(panel, {attributes: true, attributeFilter: ['class']});
    }
    if ((location.hash || '') === '#dpue' && tab) setTimeout(function(){ var ci = document.querySelector('#catDdMenu [data-cluster="test"]'); if (window.applyCategory) window.applyCategory('test'); else if (ci) ci.click(); tab.click(); var p = document.getElementById('panel-dpue'); if (p) p.scrollIntoView({block: 'start'}); }, 400);
  }
  window.DPUEMCQ = {mount: mount, index: INDEX, index1: INDEX1, sets: SETS, stats: chapterStats};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoTab); else autoTab();
})();
