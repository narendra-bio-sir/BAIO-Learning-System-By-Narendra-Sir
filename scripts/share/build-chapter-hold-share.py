#!/usr/bin/env python3
"""Builds chapter-ui/hold-share.js: press and hold a chapter in a chapter app's "Jump to Chapter" sheet to get its link and a
social media banner, the same sheet and banner as the Chapters sheet on Home. The sheet's CSS, HTML and banner drawing are
copied from index.html (the #bhHoldShare block), so run this again after changing that block on Home.
Run from anywhere: python3 scripts/share/build-chapter-hold-share.py"""
import os, re, json
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(ROOT)
s = open('index.html', encoding='utf-8').read()
def between(a, b, start=0):
    i = s.index(a, start); j = s.index(b, i); return s[i:j], j
css, _ = between('#bhHoldShare{', '</style>')
html, _ = between('<div id="bhHoldShare"', '\n<script>')
k0 = s.index("(function(){\n  var SITE = 'https://narendra-bio-sir.github.io/")
body = s[k0:s.index('\n})();', k0)]
def grab(a, b):
    i = body.index(a); j = body.index(b, i); return body[i:j]
eng = '\n'.join([
  grab('  function copy(text){', '\n  /* ---------- banner ---------- */'),
  grab('  var imgs = {};', '  /* three features per tool'),
  grab('  /* banner colour schemes', '  function fan('),
  grab('  function draw(', '  function makeBanner(){'),
])
# the chapter sheet has no Favourites: drop the button
html = re.sub(r'\n    <div class="hs-b" style="grid-template-columns:1fr;margin-top:8px"><button type="button" class="fv" id="bhHsFav">[^\n]*</div>', '', html)
assert 'bhHsFav' not in html
out = """/* Chapter apps: press and hold a chapter in the "Jump to Chapter" sheet (or the current chapter) to get its link and a social media
   banner (square post or 9:16 status) in six colours, like the Chapters sheet on Home. A quick tap still opens the chapter.
   Built by scripts/share/build-chapter-hold-share.py from the #bhHoldShare block in index.html: do not edit by hand. */
(function(){
  if(window.__baioChapHold) return; window.__baioChapHold = true;
  var SITE = 'https://narendra-bio-sir.github.io/BAIO-Learning-System-By-Narendra-Sir/';
  var me = document.currentScript, BASE = new URL('../', (me && me.src) || location.href).href;   /* the app root, for images */
  var SEL = '#chapterJumpOverlay .chapter-jump-item', HOLD = 550, timer = null, start = null, held = null, suppressUntil = 0;
  var st = document.createElement('style');
  st.textContent = __CSS__ + '\\n#chapterJumpOverlay .chapter-jump-item{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
    '\\n#chapterJumpOverlay .chapter-jump-item.bh-held{transform:scale(.97);transition:transform .15s}' +
    '\\n#bhHoldShare .hs-b{background:none}';   /* the chapter skin has its own .hs-b (a blue tile colour) */
  document.head.appendChild(st);
  var wrapEl = document.createElement('div'); wrapEl.innerHTML = __HTML__; var box = wrapEl.firstElementChild; document.body.appendChild(box);
  var cur = null, fmt = 'post', bnBlob = null, bnJob = 0, sch = 'purple', bnFull = '';
  try{ sch = localStorage.getItem('baio_banner_scheme') || 'purple'; }catch(e){}
  function $id(i){ return document.getElementById(i); }
  function msg(c){ return c.name + ' · BAIO Learning System by Narendra Sir'; }
  /* chapter details (topics line) from the shared catalogue, loaded on first use */
  var cat = null;
  function catalogue(){
    if(cat) return cat;
    cat = new Promise(function(res){
      if(window.BAIO_CHAPTERS) return res(window.BAIO_CHAPTERS);
      var sc = document.createElement('script'); sc.src = BASE + 'baio-chapters.js';
      sc.onload = function(){ res(window.BAIO_CHAPTERS || []); }; sc.onerror = function(){ res([]); }; document.head.appendChild(sc);
    });
    return cat;
  }
  function open(el){
    var g = el.previousElementSibling; while(g && !g.classList.contains('chapter-jump-group')) g = g.previousElementSibling;
    var two = !!(g && /PUC-2/i.test(g.textContent)), cls = two ? 'II PUC' : 'I PUC', pu = two ? 'pu2' : 'pu1';
    var b = el.querySelector('b'), t = el.querySelector('.chapter-jump-title'), ic = el.querySelector('.chapter-jump-icon');
    var no = ((b ? b.textContent : '').match(/\\d+/) || [''])[0];
    var href = el.getAttribute('href'), url = href ? new URL(href, location.href) : new URL(location.href);
    url.hash = ''; url.search = '';
    url = SITE + url.pathname.replace(/^.*?\\/(pu[12]-ch\\d+\\.html|ch\\d+\\/(index\\.html)?)$/, '$1').replace(/^\\/.*/, '');
    var name = (t ? t.textContent : 'BAIO chapter').replace(/\\s+/g, ' ').trim();
    cur = { url: url, name: name, icon: ic ? ic.textContent.trim() : '📘', key: 'ch-' + pu + '-' + no, chap: cls,
      badge: cls + ' · CHAPTER ' + no, sub: '📘 ' + cls + ' Biology · Board · NEET · KCET', line: name,
      feats: [name, 'Notes, mind map, flash cards and MCQs', 'Board questions and NEET & KCET PYQs'],
      find: 'Scan the QR to open the BAIO app, then tap Chapters → ' + cls + ' Biology → Chapter ' + no + '.' };
    var c0 = cur;
    catalogue().then(function(list){
      var hit = (list || []).filter(function(c){ return c.puc === (two ? 'PUC-2' : 'PUC-1') && ((c.num || '').match(/\\d+/) || [''])[0] === no; })[0];
      if(hit && hit.desc && cur === c0){ cur.feats[0] = hit.desc; makeBanner(); }
    });
    $id('bhHsTitle').textContent = cur.name;
    $id('bhHsIc').textContent = cur.icon;
    $id('bhHsUrl').textContent = cur.url;
    $id('bhHsShare').hidden = !navigator.share;
    box.hidden = false;
    makeBanner();
  }
  function close(){ pvClose(); box.hidden = true; cur = null; bnBlob = null; }
  function pvClose(){ var v = $id('bhHsPv'); if(v){ v.hidden = true; $id('bhHsPvImg').removeAttribute('src'); } }
  function fan(){}
__ENGINE__
  function makeBanner(){
    var job = ++bnJob, c = cur; if(!c) return; bnBlob = null;
    $id('bhHsBnImg').removeAttribute('src'); bnFull = '';
    var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('800 80px Poppins'), document.fonts.load('500 30px Poppins'), document.fonts.load('700 26px Poppins')]).catch(function(){}) : Promise.resolve();
    Promise.all([img(BASE + 'zone/baio-logo.png'), img(BASE + 'qr-code.png?v=2'), fontsReady, img(BASE + 'share/samples/' + c.key + '.jpg')]).then(function(r){
      if(job !== bnJob || !cur) return;
      var cv = draw(c, fmt, r[0], r[1], r[3], sch, null);
      $id('bhHsBnImg').src = cv.toDataURL('image/jpeg', .7);
      bnFull = cv.toDataURL('image/jpeg', .92);
      if(!$id('bhHsPv').hidden) $id('bhHsPvImg').src = bnFull;
      cv.toBlob(function(b){ if(job === bnJob) bnBlob = b; }, 'image/png');
    });
  }
  function fileName(){ return 'BAIO-' + (cur ? cur.name : 'banner').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + (fmt === 'story' ? '-status' : '-post') + '.png'; }
  function withBlob(fn){ if(bnBlob) return fn(bnBlob); var n = 0, t = setInterval(function(){ if(bnBlob || ++n > 40){ clearInterval(t); if(bnBlob) fn(bnBlob); } }, 100); }
  function saveBlob(b){ var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); }
  $id('bhHsBnSave').onclick = function(){ withBlob(saveBlob); };
  $id('bhHsBnShare').onclick = function(){
    var c = cur; if(!c) return;
    withBlob(function(b){
      var file = null; try{ file = new File([b], fileName(), { type: 'image/png' }); }catch(e){}
      if(file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: c.name, text: msg(c) + '\\n' + c.url }).catch(function(){});
      else saveBlob(b);   /* this phone cannot share images from a web page: save it instead */
    });
  };
  (function(){   /* colour swatches; the choice is remembered on this phone (shared with Home) */
    var row = $id('bhHsSch');
    SCHEMES.forEach(function(p){
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.title = p.name; b.setAttribute('aria-label', p.name); b.setAttribute('data-s', p.id);
      b.style.background = 'linear-gradient(135deg,' + p.bg[0] + ',' + p.bg[1] + ' 55%,' + p.bg[2] + ')';
      b.onclick = function(){ sch = p.id; try{ localStorage.setItem('baio_banner_scheme', sch); }catch(e){} mark(); makeBanner(); };
      row.appendChild(b);
    });
    function mark(){ row.querySelectorAll('button').forEach(function(o){ var on = o.getAttribute('data-s') === sch; o.classList.toggle('on', on); o.setAttribute('aria-checked', on ? 'true' : 'false'); }); }
    if(!SCHEMES.some(function(p){ return p.id === sch; })) sch = 'purple';
    mark();
  })();
  box.querySelectorAll('.hs-fmt button').forEach(function(b){ b.onclick = function(){
    fmt = b.getAttribute('data-f'); box.querySelectorAll('.hs-fmt button').forEach(function(o){ o.classList.toggle('on', o === b); }); makeBanner(); }; });
  $id('bhHsClose').onclick = close;
  box.addEventListener('click', function(e){ if(e.target === box) close(); });
  $id('bhHsBnView').onclick = function(){ if(!bnFull) return; $id('bhHsPvImg').src = bnFull; $id('bhHsPv').hidden = false; $id('bhHsPvClose').focus(); };
  $id('bhHsPv').onclick = pvClose;
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !box.hidden){ if(!$id('bhHsPv').hidden) pvClose(); else close(); } });
  $id('bhHsShare').onclick = function(){ if(cur && navigator.share) navigator.share({ title: cur.name, text: msg(cur), url: cur.url }).catch(function(){}); };
  $id('bhHsCopy').onclick = function(){
    if(!cur) return; var b = this;
    copy(cur.url).then(function(ok){ b.textContent = ok ? '✅ Copied' : '⚠️ Copy failed'; setTimeout(function(){ b.textContent = '🔗 Copy link'; }, 1600); });
  };
  /* press and hold */
  function cancel(){ clearTimeout(timer); timer = null; if(held){ held.classList.remove('bh-held'); held = null; } }
  document.addEventListener('pointerdown', function(e){
    var el = e.target.closest && e.target.closest(SEL); if(!el || (e.button && e.button !== 0)) return;
    cancel(); start = { x: e.clientX, y: e.clientY }; held = el; el.classList.add('bh-held');
    timer = setTimeout(function(){
      timer = null; el.classList.remove('bh-held'); held = null; suppressUntil = Date.now() + 800;
      try{ if(navigator.vibrate) navigator.vibrate(18); }catch(x){}
      open(el);
    }, HOLD);
  }, true);
  document.addEventListener('pointermove', function(e){ if(timer && start && (Math.abs(e.clientX - start.x) > 10 || Math.abs(e.clientY - start.y) > 10)) cancel(); }, true);
  ['pointerup', 'pointercancel'].forEach(function(ev){ document.addEventListener(ev, cancel, true); });
  document.addEventListener('scroll', function(e){ var t = e.target; if(held && (t === document || (t.contains && t.contains(held)))) cancel(); }, true);
  document.addEventListener('click', function(e){   /* the finger lifting after a hold must not also open the chapter */
    if(Date.now() < suppressUntil && e.target.closest && e.target.closest(SEL)){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); suppressUntil = 0; }
  }, true);
  document.addEventListener('contextmenu', function(e){ if(e.target.closest && e.target.closest(SEL)) e.preventDefault(); }, true);
})();
"""
out = out.replace('__CSS__', json.dumps(css.strip(), ensure_ascii=False)).replace('__HTML__', json.dumps(html.strip(), ensure_ascii=False)).replace('__ENGINE__', eng)
open('chapter-ui/hold-share.js', 'w', encoding='utf-8').write(out)
print('chapter-ui/hold-share.js', len(out), 'bytes')
