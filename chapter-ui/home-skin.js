/* BAIO chapter pages: home-screen look. Adds the floating chapter icon to the hero, a quick-start tile grid
   that opens the chapter's own tabs, and the home-style bottom nav. Everything else is the page's own. */
(function(){
  if(window.__hsDone) return; window.__hsDone = true;
  var me = document.currentScript, icon = (me && me.getAttribute('data-icon')) || '📗';
  var cid = (me && me.getAttribute('data-ch')) || '';
  /* 2026-27 board blueprint per chapter: [1M, 2M, 3M, 5M] question counts (same as BH_BP in index.html and worksheets/index.js) */
  var BP = {"1":{"1":[2,0,0,0],"2":[1,0,1,0],"3":[1,1,1,0],"4":[1,1,0,1],"5":[0,0,0,1],"6":[2,1,0,0],"7":[0,0,1,0],"8":[3,1,0,1],"9":[1,0,0,1],"10":[0,1,1,0],"11":[1,0,0,1],"12":[1,0,0,1],"13":[2,1,1,0],"14":[0,1,1,0],"15":[1,0,0,1],"16":[1,0,0,1],"17":[1,0,0,1],"18":[1,0,1,0],"19":[1,0,0,1]},
            "2":{"1":[1,1,1,1],"2":[2,0,1,1],"3":[1,1,1,0],"4":[1,1,0,2],"5":[1,1,0,2],"6":[2,1,1,0],"7":[3,0,1,1],"8":[2,1,1,0],"9":[2,0,0,1],"10":[1,0,0,1],"11":[1,0,0,1],"12":[1,0,1,0],"13":[2,1,0,0]}};
  var ROOT = me && me.src ? me.src.replace(/chapter-ui\/home-skin\.js.*$/, '') : '';
  /* two kinds of chapter page: static .tab-btn[data-tab] buttons (II PUC) or a rendered tab bar with switchTab() (I PUC) */
  var RENDERED = !document.querySelector('.tab-btn[data-tab]') && typeof window.switchTab === 'function';
  function has(id){
    if(!RENDERED) return !!tab(id);
    try{ return TABS.some(function(t){ return t.id === id; }); }catch(e){ return false; }
  }
  function tab(id){ return document.querySelector('.tab-btn[data-tab="' + id + '"]'); }
  function go(id){
    if(RENDERED){
      try{ if(typeof switchCategory === 'function' && TAB_CLUSTER_OF[id]) switchCategory(TAB_CLUSTER_OF[id]); }catch(e){}
      window.switchTab(id);
      var w = document.querySelector('.tabbar-wrap');
      setTimeout(function(){ if(w) w.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 30);
      return;
    }
    var b = tab(id); if(!b) return;
    /* the tab bar shows one category at a time: switch to the category that holds this tab */
    if(b.style.display === 'none'){
      var items = document.querySelectorAll('#catDdMenu [data-cluster]');
      for(var i = 0; i < items.length && b.style.display === 'none'; i++) items[i].click();
    }
    b.click();
    var bar = document.querySelector('.tabbar-wrap');
    setTimeout(function(){ (bar || b).scrollIntoView({behavior: 'smooth', block: 'start'}); }, 30);
  }
  function build(){
    var header = document.querySelector('.app > .header'); if(!header) return;
    /* board marks for this chapter (2026-27 blueprint, same table as the Home chapter list): total + question split, in place of the hidden "Topics & credentials" button */
    var bm = (cid.match(/^pu([12])-ch(\d+)$/) || []), q = bm.length ? (BP[bm[1]] || {})[bm[2]] : null, tg = header.querySelector('#headerDetailsToggle');
    if(q && tg && !header.querySelector('.hs-bq')){
      var M = [1, 2, 3, 5], tot = 0, out = [];
      q.forEach(function(k, i){ if(k){ tot += k * M[i]; out.push('<i class="m' + M[i] + '">' + k + ' × ' + M[i] + 'M</i>'); } });
      var bq = document.createElement('span'); bq.className = 'hs-bq';
      bq.setAttribute('aria-label', 'Board exam 2026-27: ' + tot + ' marks from this chapter');
      bq.innerHTML = '<i class="tot">Board ' + tot + ' marks</i>' + out.join('');
      tg.parentNode.insertBefore(bq, tg.nextSibling);
    }
    if(!header.querySelector('.hs-art')){ var a = document.createElement('span'); a.className = 'hs-art'; a.setAttribute('aria-hidden', 'true'); a.textContent = icon; header.appendChild(a); }
    RENDERED = !document.querySelector('.tab-btn[data-tab]') && typeof window.switchTab === 'function';
    var app = document.querySelector('.app');
    if(app && parseFloat(getComputedStyle(app).paddingLeft) < 4) document.documentElement.classList.add('hs-pad');
    if(RENDERED) document.documentElement.classList.add('hs-rendered');
    var tiles = [
      ['study', '📖', 'Study Notes', 'Topic by topic', 'hs-y'],
      [RENDERED ? 'mcq' : 'quiz', '📝', 'MCQ Quiz', 'Test yourself', 'hs-pk'],
      [RENDERED ? 'neet' : 'adv', '🎯', 'NEET Practice', 'NEET-level MCQs', 'hs-g'],
      ['kcet', '🎓', 'KCET Practice', 'KCET-style MCQs', 'hs-v'],
      [RENDERED ? 'flashcards' : 'flash', '🧠', 'Flashcards', 'Quick recall', 'hs-b'],
      ['podcast', '🎧', 'Audio Podcast', 'Listen & revise', 'hs-o']
    ].filter(function(t){ return has(t[0]); });
    var anchor = document.querySelector('.desktop-row') || document.querySelector('.tabbar-wrap');
    if(tiles.length && anchor && !document.getElementById('hsQuick')){
      var w = document.createElement('div'); w.id = 'hsQuick';
      w.innerHTML = '<div class="hs-sec"><h2>Start learning</h2><span>' + tiles.length + ' ways to study</span></div><div class="hs-grid">' +
        tiles.map(function(t){ return '<button type="button" class="hs-tile ' + t[4] + '" data-hs="' + t[0] + '"><span class="ic">' + t[1] + '</span><b>' + t[2] + '</b><small>' + t[3] + '</small></button>'; }).join('') + '</div>';
      anchor.parentNode.insertBefore(w, anchor);
      w.addEventListener('click', function(e){ var b = e.target.closest('[data-hs]'); if(b) go(b.getAttribute('data-hs')); });
    }
    if(!document.querySelector('.hs-nav')){
      var n = document.createElement('nav'); n.className = 'hs-nav'; n.setAttribute('aria-label', 'BAIO');
      n.innerHTML = '<a href="' + ROOT + 'index.html"><em>🏠</em>Home</a>' +
        '<button type="button" class="on" id="hsNavCh"><em>📚</em>Chapters</button>' +
        '<a href="' + ROOT + 'pyq.html' + (cid ? '#' + cid : '') + '"><em>📝</em>PYQs</a>' +
        '<a href="' + ROOT + 'store.html"><em>🛍️</em>Store</a>';
      document.body.appendChild(n);
      document.getElementById('hsNavCh').addEventListener('click', function(){ var j = document.getElementById('chapterJumpBtn'); if(j) j.click(); else location.href = ROOT + 'index.html#catalogSections'; });
    }
  }
  /* show the page once it is complete: after build() and every other DOMContentLoaded handler, two frames later */
  function reveal(){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ document.documentElement.classList.remove('hs-wait'); }); }); }
  /* The chapter scripts call window.scrollTo(top 0) after a topic pick (Study Mode dropdown, recommended
     topic) or a tab switch. With the big hero and tiles on top, that threw students to the very top of the
     page. After load, "scroll to top" now means "scroll to where the tab bar starts", and only if they are
     below it, so the new content begins right under the tabs and nothing jumps up. */
  var hsReady = false, nativeScrollTo = window.scrollTo.bind(window);
  window.scrollTo = function(a, b){
    var toTop = (a && typeof a === 'object') ? (Number(a.top || 0) === 0 && !a.left) : (Number(a) === 0 && Number(b || 0) === 0);
    var q = hsReady && toTop && document.getElementById('hsQuick');
    if(q){
      var y = Math.max(0, Math.round(q.getBoundingClientRect().bottom + window.pageYOffset - 2));
      if(window.pageYOffset <= y) return;
      return nativeScrollTo({top: y, behavior: (a && typeof a === 'object' && a.behavior) || 'auto'});
    }
    return nativeScrollTo.apply(window, arguments);
  };
  /* Chapter icon: the same gap on the right as the text has on the left (the header's left padding).
     An emoji has empty space at its sides that differs from phone to phone, so the visible glyph is measured
     on a canvas with the page's own font and the icon is moved until its visible right edge sits that far in. */
  function alignArt(){
    var header = document.querySelector('.app > .header'), a = header && header.querySelector('.hs-art');
    if(!a || !a.getBoundingClientRect().width) return;
    var gap = parseFloat(getComputedStyle(header).paddingLeft) || 18;
    var cs = getComputedStyle(a), fs = parseFloat(cs.fontSize) || 72;
    var W = Math.ceil(fs * 3), H = Math.ceil(fs * 2), x0 = Math.round(fs * 0.5);
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d', {willReadFrequently: true}); if(!g) return;
    g.font = fs + 'px ' + cs.fontFamily; g.textBaseline = 'top'; g.fillStyle = '#000';
    g.fillText(a.textContent, x0, Math.round(fs * 0.3));
    var d = g.getImageData(0, 0, W, H).data, R = -1;
    for(var i = W - 1; i >= 0 && R < 0; i--) for(var j = 0; j < H; j++) if(d[(j * W + i) * 4 + 3] > 24){ R = i; break; }
    if(R < 0) return;
    var empty = a.getBoundingClientRect().width - (R + 1 - x0);   /* blank space between the glyph and the box's right side */
    a.style.right = Math.round(gap - empty) + 'px';
  }
  function alignSoon(){ try{ alignArt(); }catch(e){} }
  window.addEventListener('resize', alignSoon);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(alignSoon);
  function boot(){ try{ build(); }catch(e){} alignSoon(); reveal(); setTimeout(function(){ hsReady = true; }, 600); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
