/* BAIO · one zoom for every mind map (chapter pages, Biotechnology app, Mind Maps store).
   BaioZoom.attach(wrap, target, opts) turns a scrolling box into a zoomable viewer:
   - pinch with two fingers (zooms where the fingers are), double-tap / double-click to zoom in or back out,
   - + / − / Fit / Full screen toolbar (opts.toolbar === false to wire your own buttons to the returned controller),
   - Ctrl + mouse wheel, +, − and 0 keys, mouse drag to move around; one finger scrolls as usual.
   target is either an <img> (zoomed by its width) or any element (zoomed with CSS zoom), so the box
   always scrolls to every part of the zoomed map. Listeners already on wrap/target are dropped by
   cloning them, so an older zoom on the same map cannot fight this one. */
(function(){
  if(window.BaioZoom) return;
  var CSS = '.bz-wrap{position:relative;overflow:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;overscroll-behavior:contain;cursor:grab}'
    + '.bz-wrap.bz-drag{cursor:grabbing}.bz-wrap img.bz-t{display:block;max-width:none!important;height:auto!important}'
    + '.bz-bar{display:flex;align-items:center;gap:6px;margin:0 0 8px;flex-wrap:wrap}'
    + '.bz-bar button{flex:none;min-width:40px;height:38px;padding:0 12px;border-radius:10px;border:1.5px solid rgba(128,128,128,.35);background:rgba(128,128,128,.12);color:inherit;font:700 15px/1 system-ui,sans-serif;cursor:pointer}'
    + '.bz-bar button:active{transform:scale(.96)}.bz-bar .bz-pct{min-width:52px;text-align:center;font:800 13px system-ui,sans-serif;opacity:.85}'
    + '.bz-bar .bz-sp{flex:1}.bz-bar .bz-fs{font-size:13px}'
    + '.bz-full{position:fixed!important;inset:0!important;z-index:2147483000!important;max-height:none!important;height:100%!important;width:100%!important;margin:0!important;border-radius:0!important;background:#fff}'
    + '.bz-close{position:fixed;top:max(10px,env(safe-area-inset-top));right:12px;z-index:2147483001;width:44px;height:44px;border-radius:50%;border:0;background:rgba(0,0,0,.72);color:#fff;font:700 20px system-ui;cursor:pointer}'
    + '.bz-fbar{position:fixed;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom));z-index:2147483001;display:flex;gap:8px;background:rgba(0,0,0,.72);padding:6px;border-radius:999px}'
    + '.bz-fbar button{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font:800 20px system-ui;cursor:pointer}';
  function addCss(){ if(document.getElementById('bzCss')) return; var s = document.createElement('style'); s.id = 'bzCss'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }

  function attach(wrap, target, opts){
    opts = opts || {}; addCss();
    if(!wrap || !target || !wrap.contains(target)) return null;
    /* drop any older zoom listeners on the box and the map */
    var path = []; for(var n = target; n && n !== wrap; n = n.parentNode){ var p = n.parentNode; path.unshift(Array.prototype.indexOf.call(p.children, n)); }
    var w2 = wrap.cloneNode(true); wrap.parentNode.replaceChild(w2, wrap); wrap = w2;
    target = wrap; path.forEach(function(i){ target = target.children[i]; });
    var isImg = target.tagName === 'IMG';
    var MIN = opts.min || (isImg ? 1 : 0.3), MAX = opts.max || (isImg ? 5 : 3), BASE = 1, scale = 1;
    wrap.classList.add('bz-wrap'); if(isImg){ target.classList.add('bz-t'); target.style.transform = ''; }
    else { target.style.transform = ''; }
    wrap.setAttribute('tabindex', '0');

    var pct = null;
    function paint(){ if(isImg) target.style.width = (scale * 100) + '%'; else target.style.zoom = scale; if(pct) pct.textContent = Math.round(scale * 100) + '%'; if(opts.onChange) opts.onChange(scale); }
    /* keep the box the size it has at "fit" while zoomed, so only the map grows inside it, not the page */
    function lock(){ if(full || wrap.style.height) return; var h = wrap.getBoundingClientRect().height; if(h > 40){ wrap.style.boxSizing = 'border-box'; wrap.style.height = h + 'px'; } }
    function unlock(){ wrap.style.height = ''; }
    /* zoom to s, keeping the point (cx, cy) of the box (client coordinates) where it is */
    function zoomTo(s, cx, cy){
      s = Math.max(MIN, Math.min(MAX, s)); if(Math.abs(s - scale) < 0.001) return;
      lock();
      var r = wrap.getBoundingClientRect(); if(cx == null){ cx = r.left + wrap.clientWidth / 2; cy = r.top + wrap.clientHeight / 2; }
      var fx = cx - r.left, fy = cy - r.top, k = s / scale;
      var px = (wrap.scrollLeft + fx) * k - fx, py = (wrap.scrollTop + fy) * k - fy;
      scale = s; paint(); wrap.scrollLeft = px; wrap.scrollTop = py;
    }
    function step(d, cx, cy){ zoomTo(scale * (d > 0 ? 1.4 : 1 / 1.4), cx, cy); }
    function fit(){ unlock(); scale = isImg ? 1 : Math.max(MIN, Math.min(1, wrap.clientWidth / Math.max(1, wrap.scrollWidth / scale))); paint(); wrap.scrollLeft = 0; wrap.scrollTop = 0; }

    /* toolbar */
    var full = false, closeBtn = null, fbar = null;
    function setFull(on){
      if(on === full) return; unlock(); full = on; wrap.classList.toggle('bz-full', on);
      document.documentElement.style.overflow = on ? 'hidden' : '';
      if(on){
        closeBtn = document.createElement('button'); closeBtn.className = 'bz-close'; closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', 'Close full screen'); closeBtn.textContent = '✕'; closeBtn.onclick = function(){ setFull(false); };
        fbar = document.createElement('div'); fbar.className = 'bz-fbar';
        fbar.innerHTML = '<button type="button" aria-label="Zoom out">−</button><button type="button" aria-label="Fit">⤢</button><button type="button" aria-label="Zoom in">+</button>';
        fbar.children[0].onclick = function(){ step(-1); }; fbar.children[1].onclick = fit; fbar.children[2].onclick = function(){ step(1); };
        document.body.appendChild(closeBtn); document.body.appendChild(fbar);
      } else { if(closeBtn) closeBtn.remove(); if(fbar) fbar.remove(); closeBtn = fbar = null; }
      fit(); wrap.focus({ preventScroll:true });
    }
    if(opts.toolbar !== false){
      var bar = document.createElement('div'); bar.className = 'bz-bar';
      bar.innerHTML = '<button type="button" data-a="out" aria-label="Zoom out">−</button><span class="bz-pct">100%</span><button type="button" data-a="in" aria-label="Zoom in">+</button>'
        + '<button type="button" data-a="fit">Fit</button><span class="bz-sp"></span><button type="button" class="bz-fs" data-a="full">⛶ Full screen</button>';
      pct = bar.querySelector('.bz-pct');
      bar.addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b) return; var a = b.dataset.a;
        if(a === 'in') step(1); else if(a === 'out') step(-1); else if(a === 'fit') fit(); else if(a === 'full') setFull(true); });
      wrap.parentNode.insertBefore(bar, wrap);
    }
    document.addEventListener('keydown', function(e){ if(full && e.key === 'Escape') setFull(false); });

    /* pinch (two fingers) and double-tap */
    var pin = null, lastTap = 0, tapX = 0, tapY = 0, moved = false;
    function mid(t){ return [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2]; }
    function dist(t){ return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1; }
    wrap.addEventListener('touchstart', function(e){
      if(e.touches.length === 2){ var m = mid(e.touches), r = wrap.getBoundingClientRect();
        pin = { d:dist(e.touches), s:scale, x:(wrap.scrollLeft + m[0] - r.left) / scale, y:(wrap.scrollTop + m[1] - r.top) / scale }; moved = true; }
      else if(e.touches.length === 1){ moved = false; tapX = e.touches[0].clientX; tapY = e.touches[0].clientY; }
    }, { passive:true });
    wrap.addEventListener('touchmove', function(e){
      if(pin && e.touches.length === 2){ e.preventDefault();
        var m = mid(e.touches), r = wrap.getBoundingClientRect(), s = Math.max(MIN, Math.min(MAX, pin.s * dist(e.touches) / pin.d));
        lock(); scale = s; paint(); wrap.scrollLeft = pin.x * s - (m[0] - r.left); wrap.scrollTop = pin.y * s - (m[1] - r.top); }
      else if(e.touches.length === 1 && Math.hypot(e.touches[0].clientX - tapX, e.touches[0].clientY - tapY) > 10) moved = true;
    }, { passive:false });
    wrap.addEventListener('touchend', function(e){
      if(e.touches.length < 2) pin = null;
      if(e.touches.length || moved) return;
      var now = Date.now();
      if(now - lastTap < 320){ lastTap = 0; e.preventDefault(); if(scale > BASE + 0.05) zoomTo(BASE, tapX, tapY); else zoomTo(Math.min(MAX, 2.5), tapX, tapY); }
      else lastTap = now;
    }, { passive:false });
    wrap.addEventListener('dblclick', function(e){ e.preventDefault(); if(scale > BASE + 0.05) zoomTo(BASE, e.clientX, e.clientY); else zoomTo(Math.min(MAX, 2.5), e.clientX, e.clientY); });
    /* mouse: Ctrl + wheel zooms at the pointer, drag moves */
    wrap.addEventListener('wheel', function(e){ if(!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); zoomTo(scale * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY); }, { passive:false });
    var drag = null;
    wrap.addEventListener('pointerdown', function(e){ if(e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x:e.clientX, y:e.clientY, l:wrap.scrollLeft, t:wrap.scrollTop }; wrap.classList.add('bz-drag'); });
    window.addEventListener('pointermove', function(e){ if(!drag) return; wrap.scrollLeft = drag.l - (e.clientX - drag.x); wrap.scrollTop = drag.t - (e.clientY - drag.y); });
    window.addEventListener('pointerup', function(){ if(drag){ drag = null; wrap.classList.remove('bz-drag'); } });
    target.addEventListener('dragstart', function(e){ e.preventDefault(); });
    wrap.addEventListener('keydown', function(e){
      if(e.key === '+' || e.key === '='){ step(1); e.preventDefault(); } else if(e.key === '-' || e.key === '_'){ step(-1); e.preventDefault(); } else if(e.key === '0'){ fit(); e.preventDefault(); }
    });
    paint();
    return { wrap:wrap, target:target, zoomIn:function(){ step(1); }, zoomOut:function(){ step(-1); }, fit:fit, full:function(){ setFull(true); }, exitFull:function(){ setFull(false); }, scale:function(){ return scale; } };
  }
  window.BaioZoom = { attach:attach };
})();
