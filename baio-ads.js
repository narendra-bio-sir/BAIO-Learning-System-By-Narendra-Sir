/* BAIO in-app ads: our own features, inside our own app.
   One small card per page, never a pop-up. A closed ad stays hidden for 3 days.
   Nothing the student already unlocked is shown. I PUC ads for I PUC, II PUC for II PUC.

   Usage
     <script src="baio-ads.js?v=1" data-after="#stats" defer></script>
       data-after / data-before : CSS selector of the element to place the card after / before
       data-ch                  : chapter id (pu1-ch4) on a chapter page
       data-result="1"          : also show one ad on the quiz / test report card (chapter pages)
       data-feature="scorer"    : show only the Exam Scorer e-book ad (Exam Centre)
       data-cls-from="#clsSw"   : take the class from this switch ([data-c][aria-selected="true"]) and follow it
   Chapter pages get this file from neet-tricks/nt-link.js, so they need no tag of their own.

   To add or change an ad, edit ADS below. Prices come from store/store-data.js. */
(function(){
  'use strict';
  var me = document.currentScript;
  if(!me || window.__baioAds) return;
  window.__baioAds = 1;

  var CH = me.getAttribute('data-ch') || '';
  var AFTER = me.getAttribute('data-after') || '';
  var BEFORE = me.getAttribute('data-before') || '';
  var RESULT = me.getAttribute('data-result') === '1';
  var FEATURE = me.getAttribute('data-feature') || '';
  var CLS_FROM = me.getAttribute('data-cls-from') || '';
  var HIDE_DAYS = 3;
  var HERE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function url(p){ try{ return new URL(p, me.src).href; }catch(e){ return p; } }
  function readJSON(k){ try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function rupee(n){ return '₹' + Number(n).toLocaleString('en-IN'); }

  /* class: from the chapter id, else the student's chosen class on Home */
  var CLS = CH.indexOf('pu1-') === 0 ? 'pu1' : CH.indexOf('pu2-') === 0 ? 'pu2' : '';
  if(!CLS){ var z = readJSON('baio_zone'); CLS = z && z.cls == 1 ? 'pu1' : 'pu2'; }
  var CLASS = CLS === 'pu1' ? 'I PUC' : 'II PUC';
  var PU = CLS === 'pu1' ? 'PU-I' : 'PU-II';
  var ALL = CLS + '-all';

  /* ---------- what the student already owns (same rules as the Store) ---------- */
  function bought(k){ var u = k && readJSON(k); return !!(u && u.unlocked && ['demo', 'masterdemo', 'trial'].indexOf(u.method) === -1); }
  function inStore(k, id){ var s = readJSON(k) || {}; return !!(s['*'] || s[ALL] || (id && s[id])); }
  function premOwned(D, id){ var c = D.ch[id]; return !!(c && c.prem && bought(c.prem[3])); }
  function ntOwned(D, id){ return inStore('baio_neettricks_unlock', id) || premOwned(D, id); }
  function clsIds(list){ return (list || []).filter(function(id){ return id.indexOf(CLS + '-') === 0; }); }

  /* ---------- hidden ads ---------- */
  function hidden(){ var h = readJSON('baio_ads_hide') || {}, now = Date.now(), out = {}; for(var k in h) if(h[k] > now) out[k] = h[k]; return out; }
  function hideAd(id){ var h = hidden(); h[id] = Date.now() + HIDE_DAYS * 864e5; try{ localStorage.setItem('baio_ads_hide', JSON.stringify(h)); }catch(e){} }
  function unhideAd(id){ var h = hidden(); delete h[id]; try{ localStorage.setItem('baio_ads_hide', JSON.stringify(h)); }catch(e){} }

  /* ---------- icons (stroke SVG) ---------- */
  var IC = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M9 7h6"/>',
    head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><path d="M4 15h3v5H4zM17 15h3v5h-3z"/>',
    map: '<circle cx="12" cy="12" r="3"/><circle cx="4.5" cy="5" r="2"/><circle cx="19.5" cy="5" r="2"/><circle cx="4.5" cy="19" r="2"/><circle cx="19.5" cy="19" r="2"/><path d="M6 6.5l3.8 3.6M18 6.5l-3.8 3.6M6 17.5l3.8-3.6M18 17.5l-3.8-3.6"/>',
    pin: '<path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    slides: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'
  };

  /* ---------- the ad list ----------
     kind 'paid' gets two turns in the rotation for every one 'free' turn.
     page:false keeps an ad off the page banner; result ads are built separately below. */
  function ads(D){
    var c = CH && D.ch[CH];
    var nt = clsIds(D.nt), pod = clsIds(D.pod), mm = clsIds(D.mm);
    var list = [];
    /* all NEET Tricks of the class */
    var ntB = D.ntB && D.ntB[ALL];
    if(ntB && nt.length && !inStore('baio_neettricks_unlock')){
      var ntWas = (D.ntPrice || 99) * nt.length;
      list.push({id: 'nt-all-' + CLS, kind: 'paid', tone: 'orange', ic: 'target', label: 'BAIO Store · offer',
        title: 'All ' + PU + ' NEET Tricks', sub: 'Shortcuts, memory tables and NEET traps for all ' + nt.length + ' ' + CLASS + ' chapters',
        price: ntB, was: ntWas > ntB ? ntWas : 0, cta: 'View offer', href: 'store.html#nt'});
    }
    /* this chapter's Premium */
    if(c && c.prem && !premOwned(D, CH)){
      list.push({id: 'prem-' + CH, kind: 'paid', tone: 'gold', ic: 'star', label: 'BAIO Store · this chapter',
        title: c.t + ' Premium', sub: 'Every Premium tab of this chapter: mind map, quizzes, board important and podcast',
        price: c.prem[0], was: c.prem[2] > c.prem[0] ? c.prem[2] : 0, cta: 'Unlock', href: 'store.html#prem'});
    }
    /* II PUC: all-chapter Premium bundle */
    if(CLS === 'pu2' && D.bundle && D.bundle[0]){
      var got = 0; clsIds(Object.keys(D.ch)).forEach(function(id){ if(premOwned(D, id)) got++; });
      if(got < 2) list.push({id: 'bundle-pu2', kind: 'paid', tone: 'gold', ic: 'star', label: 'BAIO Store · biggest saving',
        title: 'All II PUC Premium', sub: 'Premium for every II PUC Biology chapter in one go',
        price: D.bundle[0], was: D.bundle[2] > D.bundle[0] ? D.bundle[2] : 0, cta: 'View bundle', href: 'store.html#prem'});
    }
    /* podcasts */
    if(pod.length && !inStore('baio_pod_unlock', CH)){
      var podHere = CH && pod.indexOf(CH) !== -1;
      list.push({id: 'pod-' + (podHere ? CH : CLS), kind: 'paid', tone: 'violet', ic: 'head', label: 'BAIO Store · listen',
        title: podHere ? c.t + ' Audio Podcast' : CLASS + ' Biology Podcasts', sub: 'Revise the chapter by listening, on the bus or before you sleep',
        price: D.podPrice || 299, pre: podHere ? '' : 'from', cta: 'Listen', href: 'store.html#pod'});
    }
    /* mind maps */
    if(mm.length && !inStore('baio_mindmap_unlock', CH)){
      list.push({id: 'mm-' + CLS, kind: 'paid', tone: 'teal', ic: 'map', label: 'BAIO Store · revise fast',
        title: 'Mind Maps', sub: 'One page per chapter to see the whole chapter at a glance',
        price: D.mmPrice || 49, pre: 'from', cta: 'See mind maps', href: 'store.html#mm'});
    }
    /* Board Important */
    if(D.biPrice && !inStore('baio_boardimp_unlock', CH)){
      list.push({id: 'bi-' + CLS, kind: 'paid', tone: 'rose', ic: 'pen', label: 'BAIO Store · board exam',
        title: 'Board Important', sub: 'High-yield board questions with model answers',
        price: D.biPrice, pre: 'from', cta: 'View', href: 'store.html#bi'});
    }
    /* PYQ Analysis e-book */
    list.push({id: 'pyqa-' + CLS, kind: 'paid', tone: 'teal', ic: 'book', label: 'BAIO Store · e-book',
      title: 'NEET & KCET PYQ Analysis', sub: (CLS === 'pu1' ? '949 I PUC' : '1168 II PUC') + ' questions mapped to their NCERT topic and page',
      price: 100, cta: 'View book', href: 'store.html#book'});
    /* free features */
    list.push({id: 'free-rn', kind: 'free', tone: 'blue', ic: 'pin', label: 'From BAIO · free', title: 'Running Notes',
      sub: 'NCERT notebook-style notes for every chapter', cta: 'Open free', href: 'running-notes.html'});
    list.push({id: 'free-nn', kind: 'free', tone: 'blue', ic: 'search', label: 'From BAIO · free', title: 'Non-NCERT PYQs',
      sub: 'NEET and KCET questions that NCERT does not fully answer', cta: 'Open free', href: 'non-ncert-pyq.html'});
    list.push({id: 'free-rs', kind: 'free', tone: 'blue', ic: 'slides', label: 'From BAIO · free', title: 'Revision Slides',
      sub: 'Quick slides to revise a chapter in ten minutes', cta: 'Open free', href: 'revision-slides.html'});
    if(!CH) list.push({id: 'free-se', kind: 'free', tone: 'blue', ic: 'book', label: 'From BAIO · free', title: 'Narendra Sir\'s Special Edition',
      sub: 'NCERT page by page: what to mark, PYQ lines and Sir\'s notes', cta: 'Open free', href: 'special-edition.html'});
    var hid = hidden();
    return list.filter(function(a){ return !hid[a.id] && a.href.split('#')[0].toLowerCase() !== HERE; });
  }

  /* ---------- the card ---------- */
  var TONE = {orange: ['#3E2216', '#FFB38A', '#FFE3D3', '#B4501C'], gold: ['#3A3114', '#FCD34D', '#FFF1C2', '#8A6200'],
    teal: ['#123630', '#7FE0C4', '#D3F5EA', '#0F7A5C'], violet: ['#25204A', '#C8B6FF', '#ECE5FF', '#5B2EE0'],
    rose: ['#3D1A2A', '#FFA8C3', '#FFE0EA', '#B0285A'], blue: ['#152B45', '#9AD8FF', '#DDF0FF', '#1C64A8']};
  function card(a, where){
    var t = TONE[a.tone] || TONE.violet, price = '';
    if(a.price){
      var save = a.was ? Math.round((1 - a.price / a.was) * 100) : 0;
      price = '<span class="bad-pr">' + (a.was ? '<s>' + rupee(a.was) + '</s>' : '') + (a.pre ? '<small>' + a.pre + '</small>' : '')
        + '<b>' + rupee(a.price) + '</b>' + (save >= 5 ? '<em>SAVE ' + save + '%</em>' : '') + '</span>';
    }
    return '<aside class="bad bad-' + where + '" data-bad="' + esc(a.id) + '" aria-label="' + esc(a.label + ': ' + a.title) + '"'
      + ' style="--bt:' + t[0] + ';--bi:' + t[1] + ';--btl:' + t[2] + ';--bil:' + t[3] + '">'
      + '<div class="bad-top"><span class="bad-lb">' + esc(a.label) + '</span>'
      + '<button type="button" class="bad-x" data-bad-x="' + esc(a.id) + '" aria-label="Hide this ad"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
      + '<div class="bad-mid">' + (a.img ? '<img class="bad-cv" src="' + esc(url(a.img)) + '" alt="" width="56" height="79" loading="lazy">'
        : '<span class="bad-ic" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (IC[a.ic] || IC.star) + '</svg></span>')
      + '<span class="bad-tx"><b>' + esc(a.title) + '</b><span>' + esc(a.sub) + '</span></span></div>'
      + (a.points ? '<ul class="bad-pts">' + a.points.map(function(p){ return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '')
      + '<div class="bad-bot">' + price + '<a class="bad-go" href="' + esc(url(a.href)) + '">' + esc(a.cta) + '</a></div></aside>';
  }

  function css(){
    if(document.getElementById('badCss')) return;
    var s = document.createElement('style'); s.id = 'badCss';
    s.textContent = '.bad{position:relative;box-sizing:border-box;margin:14px 0;padding:14px;border-radius:18px;background:#271F55;border:1px solid #5B3B7A;color:#F1EEFF;font-family:inherit;text-align:left;display:flex;flex-direction:column;gap:12px}'
      + '.bad-top{display:flex;align-items:center;justify-content:space-between}'
      + '.bad-lb{font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#FFA8C3}'
      + '.bad-x{width:44px;height:32px;margin:-6px -8px -6px 0;border:0;background:transparent;color:#A9A3CF;display:grid;place-items:center;cursor:pointer;border-radius:10px}'
      + '.bad-x:hover,.bad-x:focus-visible{color:#FFFFFF;background:rgba(255,255,255,.08)}'
      + '.bad-mid{display:flex;align-items:center;gap:12px}'
      + '.bad-ic{flex:none;width:52px;height:52px;border-radius:16px;background:var(--bt);color:var(--bi);display:grid;place-items:center}'
      + '.bad-cv{flex:none;width:56px;height:79px;object-fit:cover;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.35)}'
      + '.bad-tx{display:flex;flex-direction:column;gap:2px;min-width:0}.bad-tx b{font-size:15px;font-weight:700;line-height:1.3}.bad-tx span{font-size:12px;line-height:1.45;color:#C9C3EA}'
      + '.bad-pts{margin:0;padding:10px 12px;list-style:none;border-radius:14px;background:rgba(255,255,255,.05);display:flex;flex-direction:column;gap:6px}'
      + '.bad-pts li{position:relative;padding-left:22px;font-size:12px;line-height:1.45;color:#D6D1F2}'
      + '.bad-pts li::before{content:"";position:absolute;left:3px;top:3px;width:9px;height:5px;border-left:2.4px solid #7FE0C4;border-bottom:2.4px solid #7FE0C4;transform:rotate(-45deg)}'
      + '.bad-bot{display:flex;align-items:center;gap:10px;flex-wrap:wrap}'
      + '.bad-pr{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}.bad-pr s{font-size:12px;color:#A9A3CF}.bad-pr small{font-size:11.5px;color:#A9A3CF}'
      + '.bad-pr b{font-size:20px;font-weight:800;color:#FFFFFF}.bad-pr em{font-style:normal;font-size:10.5px;font-weight:800;color:#1B1300;background:#FCD34D;padding:2px 7px;border-radius:99px}'
      + '.bad-go{margin-left:auto;min-height:44px;display:inline-flex;align-items:center;padding:0 18px;border-radius:99px;background:#7C4DFF;color:#FFFFFF!important;font-size:13.5px;font-weight:700;text-decoration:none!important;white-space:nowrap}'
      + '.bad-go:hover{background:#6A3BF0}'
      + '.bad-gone{margin:14px 0;padding:6px 6px 6px 14px;border-radius:18px;border:1px dashed #4A3F86;background:#1E1742;color:#C9C3EA;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;font-family:inherit}'
      + '.bad-gone button{min-height:44px;padding:0 14px;border-radius:99px;border:1px solid #5B4FA8;background:transparent;color:#E4DAFF;font:inherit;font-weight:600;cursor:pointer}'
      + '@media (prefers-reduced-motion:no-preference){.bad{animation:badIn .45s ease-out}@keyframes badIn{from{opacity:0;transform:translateY(8px)}}}'
      + '[data-theme="light"] .bad{background:#F6F1FF;border-color:#DCCFFF;color:#1E1742}'
      + '[data-theme="light"] .bad-lb{color:#B0285A}[data-theme="light"] .bad-x{color:#6B6590}[data-theme="light"] .bad-x:hover{color:#1E1742;background:rgba(30,23,66,.06)}'
      + '[data-theme="light"] .bad-ic{background:var(--btl);color:var(--bil)}[data-theme="light"] .bad-tx span{color:#5A5478}'
      + '[data-theme="light"] .bad-pts{background:#FFFFFF}[data-theme="light"] .bad-pts li{color:#3E3866}[data-theme="light"] .bad-pts li::before{border-color:#0F7A5C}'
      + '[data-theme="light"] .bad-pr s,[data-theme="light"] .bad-pr small{color:#6B6590}[data-theme="light"] .bad-pr b{color:#1E1742}'
      + '[data-theme="light"] .bad-go{background:#5B2EE0}'
      + '[data-theme="light"] .bad-gone{background:#FFFFFF;border-color:#CFC3F5;color:#5A5478}[data-theme="light"] .bad-gone button{border-color:#B9A8F0;color:#5B2EE0}';
    document.head.appendChild(s);
  }

  /* close and undo, for every card on the page (also the ones inside report cards) */
  document.addEventListener('click', function(e){
    var x = e.target.closest && e.target.closest('[data-bad-x]');
    if(!x) return;
    var el = x.closest('.bad'), id = x.getAttribute('data-bad-x');
    if(!el) return;
    hideAd(id);
    var g = document.createElement('div'); g.className = 'bad-gone'; g.setAttribute('role', 'status');
    g.innerHTML = '<span>Ad hidden. It won\'t show again for ' + HIDE_DAYS + ' days.</span><button type="button">Undo</button>';
    var keep = el; el.replaceWith(g);
    g.querySelector('button').addEventListener('click', function(){ unhideAd(id); g.replaceWith(keep); });
    setTimeout(function(){ if(g.isConnected) g.remove(); }, 8000);
  });

  /* ---------- page banner: one ad, rotating between page views ---------- */
  function pick(list){
    /* every ad once, then the paid ones again, so the same ad never shows twice in a row */
    var turns = list.concat(list.filter(function(a){ return a.kind === 'paid'; }));
    if(!turns.length) return null;
    var n = 0; try{ n = (parseInt(localStorage.getItem('baio_ads_n'), 10) || 0) + 1; localStorage.setItem('baio_ads_n', String(n)); }catch(e){}
    return turns[n % turns.length];
  }
  function banner(D, tries){
    var anchor = AFTER ? document.querySelector(AFTER) : BEFORE ? document.querySelector(BEFORE) : null;
    if(!anchor){ if((AFTER || BEFORE) && (tries || 0) < 10) setTimeout(function(){ banner(D, (tries || 0) + 1); }, 400); return; }
    if(document.querySelector('.bad-page')) return;
    var a = pick(ads(D).filter(function(x){ return x.page !== false; }));
    if(!a) return;
    css();
    var box = document.createElement('div'); box.innerHTML = card(a, 'page');
    var el = box.firstChild;
    if(CH) el.style.margin = '14px 12px 18px';
    if(AFTER) anchor.parentNode.insertBefore(el, anchor.nextSibling); else anchor.parentNode.insertBefore(el, anchor);
  }

  /* ---------- feature ads: one product only, for pages about that product ---------- */
  var FEATURES = {
    scorer: function(cls){
      var n = cls === 'pu1' ? 'I PUC' : 'II PUC';
      return {id: 'scorer-' + cls, tone: 'orange', ic: 'book', img: 'prep-books-assets/' + cls + '/cover.jpg', label: 'BAIO Store · e-book for the exam',
        title: n + ' Biology Exam Scorer', sub: 'Chapter notes, board blueprint, timed papers with worked solutions and every important NCERT diagram',
        points: ['Colour PDF for your phone and a print edition', 'Sent to you on WhatsApp'],
        price: 50, cta: 'Get the e-book', href: 'biology-prep-books.html#' + cls};
    }
  };
  function switchCls(){
    var b = CLS_FROM && document.querySelector(CLS_FROM + ' [data-c][aria-selected="true"]');
    var c = b && b.getAttribute('data-c');
    return c === 'pu1' || c === 'pu2' ? c : CLS;
  }
  function placeFeature(tries){
    var anchor = AFTER ? document.querySelector(AFTER) : BEFORE ? document.querySelector(BEFORE) : null;
    if(!anchor){ if((tries || 0) < 10) setTimeout(function(){ placeFeature((tries || 0) + 1); }, 400); return; }
    var old = document.querySelector('.bad-page');
    var a = FEATURES[FEATURE](switchCls());
    if(old && old.getAttribute('data-bad') === a.id) return;
    if(old) old.remove();
    if(hidden()[a.id]) return;
    css();
    var box = document.createElement('div'); box.innerHTML = card(a, 'page');
    var el = box.firstChild;
    if(AFTER) anchor.parentNode.insertBefore(el, anchor.nextSibling); else anchor.parentNode.insertBefore(el, anchor);
  }
  function feature(){
    placeFeature();
    var sw = CLS_FROM && document.querySelector(CLS_FROM);
    if(sw && window.MutationObserver) new MutationObserver(function(){ placeFeature(); }).observe(sw, {attributes: true, subtree: true, attributeFilter: ['aria-selected']});
  }

  /* ---------- report-card ad: matched to the chapter and the score ---------- */
  function resultAd(D, pct){
    var c = D.ch[CH]; if(!c) return null;
    var hid = hidden(), nt = clsIds(D.nt);
    if(nt.indexOf(CH) !== -1 && !ntOwned(D, CH) && !hid['r-nt-' + CH]){
      var low = pct < 80;
      return {id: 'r-nt-' + CH, tone: 'orange', ic: 'target', label: low ? 'Picked for your mistakes' : 'Keep this score in the exam',
        title: low ? 'Lost marks in ' + c.t + '?' : 'Scored ' + pct + '%? Make it stick',
        sub: 'NEET Tricks for this chapter: shortcuts, memory tables and the NEET traps that cost marks.',
        points: ['2 tricks free to try', 'NEET-style practice questions with shortcuts'],
        price: D.ntPrice || 99, cta: 'See free tricks', href: 'neet-tricks.html#' + CH};
    }
    if(c.prem && !premOwned(D, CH) && !hid['r-prem-' + CH]){
      return {id: 'r-prem-' + CH, tone: 'gold', ic: 'star', label: 'Next step for this chapter',
        title: c.t + ' Premium', sub: 'Mind map, board important, paper generator and the chapter podcast, all in one unlock.',
        price: c.prem[0], was: c.prem[2] > c.prem[0] ? c.prem[2] : 0, cta: 'Unlock', href: 'store.html#prem'};
    }
    if(!hid['r-rn']) return {id: 'r-rn', tone: 'blue', ic: 'pin', label: 'Free · revise next',
      title: 'Revise ' + c.t + ' with Running Notes', sub: 'NCERT notebook-style notes for this chapter, free.', cta: 'Open free', href: 'running-notes.html'};
    return null;
  }
  function wrapResult(D){
    var orig = window.personalBestBanner;
    if(typeof orig !== 'function' || orig.__bad) return;
    var wrapped = function(type, pct){
      var html = orig.apply(this, arguments);
      try{ var a = resultAd(D, Math.round(+pct || 0)); if(a){ css(); html += card(a, 'result'); } }catch(e){}
      return html;
    };
    wrapped.__bad = 1;
    window.personalBestBanner = wrapped;
  }

  /* ---------- start: load the Store prices, then place the ads ---------- */
  function start(){
    var D = window.STORE_DATA;
    if(!D || !D.ch) return;
    banner(D);
    if(RESULT && CH) wrapResult(D);
  }
  function ready(){
    if(FEATURES[FEATURE]) return feature();
    if(window.STORE_DATA) return start();
    var s = document.createElement('script');
    s.src = url('store/store-data.js?v=4');
    s.onload = start;
    document.head.appendChild(s);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
