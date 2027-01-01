/* DPUE CET MCQs (PCM) practice widget: tap-to-answer quizzes typed from the DPUE 2026-27 CET material
   for I PUC and II PUC Physics, Chemistry and Maths. Used by dpue-pcm-mcq.html.
   Data: dpue-mcq/pcm/<cls>-<sub>-chNN.js sets window.DPUE_PCM["<cls>-<sub>-<n>"] =
     {ch, t, s:[{name, q:[{n, a, q:[lines], o:[4]} | {n, a, img, wh}]}]}
   Text may carry <sup>, <sub> and <frac><num>..</num><den>..</den></frac>; everything else is escaped.
   Image questions (equations or structures the PDF draws) show the crop from dpue-mcq/pcm/fig/ with a-d buttons. */
(function(){
  'use strict';
  if (window.DPUEPCM) return;
  var me = document.currentScript, BASE = me ? me.src.replace(/[^\/]*$/, '') : 'dpue-mcq/';
  var VER = (me && /[?&]v=(\d+)/.exec(me.src) || [0, '1'])[1];
  var KEY = 'baio_dpue_pcm_quiz_v1';
  var CSS = '' +
    '.dq{--dq-ink:var(--text,var(--ink,#14231c));--dq-dim:var(--text-dim,var(--ink-dim,var(--dim,#5b6b63)));--dq-line:var(--border,var(--line,#d9e2dc));--dq-p:var(--panel,#fff);--dq-p2:var(--panel-2,var(--panel2,#f2f6f3));--dq-acc:var(--teal,#0f8a63);--dq-ok:#14894f;--dq-no:#c4314b;--dq-okbg:#e3f6ea;--dq-nobg:#fde7eb;color:var(--dq-ink);font-family:Inter,system-ui,sans-serif}' +
    '[data-theme="dark"] .dq{--dq-ok:#45d38a;--dq-no:#ff8a9a;--dq-okbg:rgba(69,211,138,.14);--dq-nobg:rgba(255,138,154,.14)}' +
    '.dq *{box-sizing:border-box}' +
    '.dq-hd{display:flex;align-items:center;gap:10px;margin:0 0 8px}.dq-hd i{font-style:normal;font-size:24px}.dq-hd b{display:block;font:700 16px/1.25 "Space Grotesk",Inter,sans-serif}.dq-hd small{display:block;color:var(--dq-dim);font-size:12.5px;line-height:1.35}' +
    '.dq-seg{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.dq-seg button,.dq-btn{border:1.5px solid var(--dq-line);background:var(--dq-p);color:var(--dq-ink);border-radius:999px;padding:7px 13px;font:700 13px Inter,sans-serif;cursor:pointer;min-height:36px}' +
    '.dq-seg button.on{background:var(--dq-acc);border-color:var(--dq-acc);color:#fff}' +
    '.dq-stat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0 0 10px}.dq-stat div{background:var(--dq-p2);border-radius:12px;padding:8px 6px;text-align:center}.dq-stat b{display:block;font:700 19px/1.1 "Space Grotesk",Inter,sans-serif;font-variant-numeric:tabular-nums}.dq-stat span{font-size:11.5px;color:var(--dq-dim)}' +
    '.dq-acts{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.dq-btn.pri{background:var(--dq-acc);border-color:var(--dq-acc);color:#fff}.dq-btn[disabled]{opacity:.45;cursor:default}' +
    '.dq-card{scroll-margin-top:76px;background:var(--dq-p);border:1.5px solid var(--dq-line);border-radius:16px;padding:13px 13px 12px}' +
    '.dq-qn{display:flex;justify-content:space-between;gap:8px;font:700 12px Inter,sans-serif;color:var(--dq-dim);margin:0 0 6px;text-transform:uppercase;letter-spacing:.03em}' +
    '.dq-stem p{margin:0 0 6px;font-size:15px;line-height:1.55}.dq-stem p:first-child{font-weight:600}' +
    '.dq-fig{margin:2px 0 10px;background:#fff;border-radius:12px;padding:6px;text-align:center;border:1px solid var(--dq-line)}.dq-fig img{max-width:100%;height:auto;display:inline-block}' +
    '.dq-os{display:grid;gap:7px;margin-top:6px}.dq-os.g4{grid-template-columns:repeat(4,minmax(0,1fr))}' +
    '.dq-o{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px;align-items:center;width:100%;text-align:left;border:1.5px solid var(--dq-line);background:var(--dq-p);color:var(--dq-ink);border-radius:12px;padding:9px 11px;font:500 14.5px/1.45 Inter,sans-serif;cursor:pointer;min-height:44px}' +
    '.dq-os.g4 .dq-o{grid-template-columns:1fr;justify-items:center;padding:9px 4px}' +
    '.dq-o:hover{border-color:var(--dq-acc)}.dq-o[disabled]{cursor:default}.dq-o>span:last-child{min-width:0;overflow-wrap:anywhere}' +
    '.dq-l{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--dq-p2);font:700 13px Inter,sans-serif}' +
    '.dq-o.ok{border-color:var(--dq-ok);background:var(--dq-okbg)}.dq-o.ok .dq-l{background:var(--dq-ok);color:#fff}' +
    '.dq-o.no{border-color:var(--dq-no);background:var(--dq-nobg)}.dq-o.no .dq-l{background:var(--dq-no);color:#fff}' +
    '.dq-fb{margin:10px 0 0;font-size:14px;font-weight:700;min-height:1em}.dq-fb.ok{color:var(--dq-ok)}.dq-fb.no{color:var(--dq-no)}' +
    '.dq-nav{display:flex;justify-content:space-between;gap:8px;margin-top:12px}' +
    '.dq-grid{margin-top:12px}.dq-grid summary{cursor:pointer;font:700 13.5px Inter,sans-serif;padding:6px 0}' +
    '.dq-nums{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:5px;margin-top:6px}' +
    '.dq-nums button{border:1.5px solid var(--dq-line);background:var(--dq-p);color:var(--dq-ink);border-radius:9px;padding:6px 0;font:700 12.5px Inter,sans-serif;cursor:pointer}' +
    '.dq-nums button.ok{background:var(--dq-okbg);border-color:var(--dq-ok);color:var(--dq-ok)}.dq-nums button.no{background:var(--dq-nobg);border-color:var(--dq-no);color:var(--dq-no)}.dq-nums button.cur{outline:2.5px solid var(--dq-acc);outline-offset:1px}' +
    '.dq-msg{padding:14px;text-align:center;color:var(--dq-dim);font-size:14px}' +
    '.dq-done{background:var(--dq-p2);border-radius:14px;padding:12px;margin:0 0 10px;font-size:14px;line-height:1.45}' +
    '.dq sup,.dq sub{font-size:.72em;line-height:0}' +
    '.dq .fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.9em;line-height:1.2;margin:0 2px}.dq .fr>span{padding:0 3px}.dq .fr>.fn{border-bottom:1.3px solid currentColor}';
  function addCss(){
    if (document.getElementById('pqCss')) return;
    var s = document.createElement('style'); s.id = 'pqCss'; s.textContent = CSS; document.head.appendChild(s);
  }
  function esc(t){ return String(t == null ? '' : t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  /* Escape everything, then restore only the formula tags the data uses */
  var TAG = {sup: 'sup', sub: 'sub', frac: 'span class="fr"', num: 'span class="fn"', den: 'span class="fd"'};
  var CLOSE = {sup: 'sup', sub: 'sub', frac: 'span', num: 'span', den: 'span'};
  function rich(t){
    var h = esc(t).replace(/&lt;(\/?)(sup|sub|frac|num|den)&gt;/g, function(m, sl, tg){ return '<' + (sl ? '/' + CLOSE[tg] : TAG[tg]) + '>'; });
    /* keep the markup balanced even if a line was cut mid-formula */
    var box = document.createElement('div'); box.innerHTML = h; return box.innerHTML;
  }
  function load(){ try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(st){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function id(cls, sub, ch){ return cls + '-' + sub + '-' + ch; }
  function file(cls, sub, ch){ return BASE + 'pcm/' + cls + '-' + sub + '-ch' + (ch < 10 ? '0' : '') + ch + '.js?v=' + VER; }
  var pending = {};
  function getData(cls, sub, ch, cb){
    var k = id(cls, sub, ch), D = window.DPUE_PCM || {};
    if (D[k]) return cb(D[k]);
    if (pending[k]) { pending[k].push(cb); return; }
    pending[k] = [cb];
    var s = document.createElement('script'); s.src = file(cls, sub, ch);
    function done(){ var l = pending[k]; delete pending[k]; l.forEach(function(f){ f((window.DPUE_PCM || {})[k] || null); }); }
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }
  /* answered / correct across all sets of one chapter */
  function stats(cls, sub, ch){
    var st = load(), a = 0, ok = 0, pre = id(cls, sub, ch) + ':';
    for (var k in st) if (k.indexOf(pre) === 0) { var m = st[k]; for (var n in m) { a++; if (m[n] && m[n][1]) ok++; } }
    return {a: a, ok: ok};
  }
  function mount(el, opt){
    addCss();
    opt = opt || {};
    var cls = opt.cls, sub = opt.sub, ch = +opt.ch, nm = cls === 'pu1' ? 'I PUC' : 'II PUC';
    el.classList.add('dq');
    el.innerHTML = '<div class="dq-msg">Loading the MCQs…</div>';
    getData(cls, sub, ch, function(D){
      if (!D) { el.innerHTML = '<div class="dq-msg">Could not load the questions. Check your connection and tap the chapter again.</div>'; return; }
      var sec = 0, pos = 0, filter = null;
      function sk(){ return id(cls, sub, ch) + ':' + sec; }
      function list(){ var qs = D.s[sec].q; return filter ? qs.filter(function(q){ return filter[q.n]; }) : qs; }
      function render(){
        var st = load(), my = st[sk()] || {}, qs = D.s[sec].q, L = list();
        if (pos >= L.length) pos = Math.max(0, L.length - 1);
        var att = 0, ok = 0; qs.forEach(function(q){ if (my[q.n]) { att++; if (my[q.n][1]) ok++; } });
        var wrong = att - ok, total = D.s.reduce(function(a, s){ return a + s.q.length; }, 0);
        var h = '<div class="dq-hd"><i>' + (opt.icon || '✏️') + '</i><div><b>' + nm + ' ' + esc(opt.subName || '') + ' · Chapter ' + ch + '</b><small>' + esc(D.t) + ' · ' + total + ' questions</small></div></div>';
        if (D.s.length > 1) h += '<div class="dq-seg" role="group" aria-label="Question set">' + D.s.map(function(s, i){ return '<button type="button" data-sec="' + i + '" class="' + (i === sec ? 'on' : '') + '">' + esc(s.name || ('Set ' + (i + 1))) + ' · ' + s.q.length + '</button>'; }).join('') + '</div>';
        h += '<div class="dq-stat"><div><b>' + att + '/' + qs.length + '</b><span>Attempted</span></div><div><b>' + ok + '</b><span>Correct</span></div><div><b>' + (att ? Math.round(ok * 100 / att) : 0) + '%</b><span>Score</span></div></div>';
        h += '<div class="dq-acts">' + (filter ? '<button type="button" class="dq-btn pri" data-act="all">Show all questions</button>' : '<button type="button" class="dq-btn" data-act="wrong"' + (wrong ? '' : ' disabled') + '>Retry wrong (' + wrong + ')</button>') +
          '<button type="button" class="dq-btn" data-act="reset"' + (att ? '' : ' disabled') + '>Start again</button></div>';
        if (filter && !L.length) { h += '<div class="dq-done">All done. Every question you got wrong is now answered again.</div>'; el.innerHTML = h; return; }
        var q = L[pos], mine = my[q.n], lab = 'abcd';
        h += '<div class="dq-card"><div class="dq-qn"><span>Question ' + q.n + (filter ? ' · retry ' + (pos + 1) + ' of ' + L.length : ' of ' + qs.length) + '</span><span>' + (mine ? (mine[1] ? 'Correct' : 'Wrong') : '') + '</span></div>';
        if (q.img) {
          h += '<div class="dq-fig"><img src="' + BASE + 'pcm/fig/' + q.img + '?v=' + VER + '" alt="Question ' + q.n + ' with its four options, as printed in the DPUE material" loading="lazy"' + (q.wh ? ' width="' + q.wh[0] + '" height="' + q.wh[1] + '"' : '') + '></div>';
          h += '<div class="dq-os g4">' + [0, 1, 2, 3].map(function(i){
            var c = mine ? (i === q.a ? ' ok' : (i === mine[0] ? ' no' : '')) : '';
            return '<button type="button" class="dq-o' + c + '" data-o="' + i + '"' + (mine ? ' disabled' : '') + ' aria-label="Option ' + lab[i] + '"><span class="dq-l">' + lab[i] + '</span></button>';
          }).join('') + '</div>';
        } else {
          h += '<div class="dq-stem">' + q.q.map(function(p){ return '<p>' + rich(p) + '</p>'; }).join('') + '</div>';
          h += '<div class="dq-os">' + q.o.map(function(o, i){
            var c = mine ? (i === q.a ? ' ok' : (i === mine[0] ? ' no' : '')) : '';
            return '<button type="button" class="dq-o' + c + '" data-o="' + i + '"' + (mine ? ' disabled' : '') + '><span class="dq-l">' + lab[i] + '</span><span>' + rich(o) + '</span></button>';
          }).join('') + '</div>';
        }
        h += '<div class="dq-fb ' + (mine ? (mine[1] ? 'ok' : 'no') : '') + '" aria-live="polite">' + (mine ? (mine[1] ? '✓ Correct' : '✗ Not quite. The answer is (' + lab[q.a] + ').') : '') + '</div>';
        h += '<div class="dq-nav"><button type="button" class="dq-btn" data-act="prev"' + (pos ? '' : ' disabled') + '>‹ Previous</button><button type="button" class="dq-btn pri" data-act="next"' + (pos < L.length - 1 ? '' : ' disabled') + '>Next ›</button></div></div>';
        h += '<details class="dq-grid"><summary>Jump to a question</summary><div class="dq-nums">' + L.map(function(x, i){
          var m = my[x.n], c = m ? (m[1] ? 'ok' : 'no') : '';
          return '<button type="button" data-go="' + i + '" class="' + c + (i === pos ? ' cur' : '') + '" aria-label="Question ' + x.n + (m ? (m[1] ? ', correct' : ', wrong') : '') + '">' + x.n + '</button>';
        }).join('') + '</div></details>';
        var g = el.querySelector('.dq-grid'), open = g && g.open;
        el.innerHTML = h;
        if (open) el.querySelector('.dq-grid').open = true;
      }
      function top(){ var c = el.querySelector('.dq-card'); if (c && c.getBoundingClientRect().top < 60) c.scrollIntoView({block: 'start', behavior: 'smooth'}); }
      function changed(){ if (opt.onChange) opt.onChange(cls, sub, ch); }
      el.onclick = function(e){
        var b = e.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
        var st = load(), k = sk();
        if (b.hasAttribute('data-o')) {
          var q = list()[pos], i = +b.getAttribute('data-o');
          st[k] = st[k] || {}; st[k][q.n] = [i, i === q.a ? 1 : 0]; save(st); render(); changed();
          return;
        }
        if (b.hasAttribute('data-sec')) { sec = +b.getAttribute('data-sec'); pos = 0; filter = null; render(); return; }
        if (b.hasAttribute('data-go')) { pos = +b.getAttribute('data-go'); render(); top(); return; }
        var a = b.getAttribute('data-act');
        if (a === 'next') { pos++; render(); top(); }
        else if (a === 'prev') { pos--; render(); top(); }
        else if (a === 'all') { filter = null; pos = 0; render(); }
        else if (a === 'wrong') {
          var my = st[k] || {}; filter = {};
          for (var n in my) if (!my[n][1]) { filter[n] = 1; delete my[n]; }
          st[k] = my; save(st); pos = 0; render(); top(); changed();
        } else if (a === 'reset') {
          if (!confirm('Clear your answers for this chapter and start again?')) return;
          delete st[k]; save(st); filter = null; pos = 0; render(); changed();
        }
      };
      render();
    });
  }
  window.DPUEPCM = {mount: mount, stats: stats};
})();
