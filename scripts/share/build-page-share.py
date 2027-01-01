#!/usr/bin/env python3
"""Builds chapter-ui/page-share.js: a share sheet any page can open with BAIOPageShare.open({...}).
It has Share link and Copy link, plus a social media banner (square post or 9:16 status) in the Home banner colours,
with Share banner and Download. The sheet's CSS, HTML and banner drawing are copied from index.html (the #bhHoldShare
block), so the banner matches the Home and chapter share banners. Run this again after changing that block on Home.
Run from anywhere: python3 scripts/share/build-page-share.py

Options for BAIOPageShare.open:
  name   title on the banner and in the sheet       url    link that is shared (default: this page)
  icon   emoji in the icon tile                     badge  pill beside the icon ('FREE' is green)
  sub    gold line under the title                  feats  up to 3 tick lines
  find   text beside the QR code                    shot   picture shown in the phone frame (path from the app root)
  text   message sent with the link                 file   banner file name without extension
"""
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
html = re.sub(r'\n    <div class="hs-b" style="grid-template-columns:1fr;margin-top:8px"><button type="button" class="fv" id="bhHsFav">[^\n]*</div>', '', html)
assert 'bhHsFav' not in html
out = """/* Share sheet for any page: BAIOPageShare.open({ name, icon, url, badge, sub, feats, find, shot, text, file }).
   Share link, Copy link, and a social media banner (square post or 9:16 status) in the Home banner colours.
   Built by scripts/share/build-page-share.py from the #bhHoldShare block in index.html: do not edit by hand. */
(function(){
  if(window.BAIOPageShare) return;
  var SITE = 'https://narendra-bio-sir.github.io/BAIO-Learning-System-By-Narendra-Sir/';
  var me = document.currentScript, BASE = new URL('../', (me && me.src) || location.href).href;   /* the app root, for images */
  var st = document.createElement('style');
  st.textContent = __CSS__;
  document.head.appendChild(st);
  var box = null, cur = null, fmt = 'post', bnBlob = null, bnJob = 0, sch = 'purple', bnFull = '';
  try{ sch = localStorage.getItem('baio_banner_scheme') || 'purple'; }catch(e){}
  function $id(i){ return document.getElementById(i); }
  function msg(c){ return c.text || (c.name + ' · BAIO Learning System by Narendra Sir'); }
  function close(){ pvClose(); if(box) box.hidden = true; cur = null; bnBlob = null; }
  function pvClose(){ var v = $id('bhHsPv'); if(v){ v.hidden = true; $id('bhHsPvImg').removeAttribute('src'); } }
  function fan(){}
__ENGINE__
  function makeBanner(){
    var job = ++bnJob, c = cur; if(!c) return; bnBlob = null;
    $id('bhHsBnImg').removeAttribute('src'); bnFull = '';
    var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('800 80px Poppins'), document.fonts.load('500 30px Poppins'), document.fonts.load('700 26px Poppins')]).catch(function(){}) : Promise.resolve();
    Promise.all([img(BASE + 'zone/baio-logo.png'), img(BASE + 'qr-code.png?v=2'), fontsReady, c.shot ? img(BASE + c.shot) : Promise.resolve(null)]).then(function(r){
      if(job !== bnJob || !cur) return;
      var cv = draw(c, fmt, r[0], r[1], r[3], sch, null);
      $id('bhHsBnImg').src = cv.toDataURL('image/jpeg', .7);
      bnFull = cv.toDataURL('image/jpeg', .92);
      if(!$id('bhHsPv').hidden) $id('bhHsPvImg').src = bnFull;
      cv.toBlob(function(b){ if(job === bnJob) bnBlob = b; }, 'image/png');
    });
  }
  function fileName(){ return 'BAIO-' + (cur ? (cur.file || cur.name) : 'banner').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + (fmt === 'story' ? '-status' : '-post') + '.png'; }
  function withBlob(fn){ if(bnBlob) return fn(bnBlob); var n = 0, t = setInterval(function(){ if(bnBlob || ++n > 40){ clearInterval(t); if(bnBlob) fn(bnBlob); } }, 100); }
  function saveBlob(b){ var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); }
  function build(){
    var wrapEl = document.createElement('div'); wrapEl.innerHTML = __HTML__; box = wrapEl.firstElementChild; document.body.appendChild(box);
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
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && box && !box.hidden){ if(!$id('bhHsPv').hidden) pvClose(); else close(); } });
    $id('bhHsShare').onclick = function(){ if(cur && navigator.share) navigator.share({ title: cur.name, text: msg(cur), url: cur.url }).catch(function(){}); };
    $id('bhHsCopy').onclick = function(){
      if(!cur) return; var b = this;
      copy(msg(cur) + '\\n' + cur.url).then(function(ok){ b.textContent = ok ? '✅ Copied' : '⚠️ Copy failed'; setTimeout(function(){ b.textContent = '🔗 Copy link'; }, 1600); });
    };
  }
  window.BAIOPageShare = { open: function(o){
    if(!box) build();
    var u = o.url || (SITE + location.pathname.split('/').pop());
    cur = { url: u, name: o.name || document.title, head: o.head, icon: o.icon || '📘', badge: o.badge || '', sub: o.sub || '',
      feats: o.feats || [], line: o.line || '', find: o.find, shot: o.shot || '', text: o.text || '', file: o.file || '' };
    $id('bhHsTitle').textContent = cur.name;
    $id('bhHsIc').textContent = cur.icon;
    $id('bhHsUrl').textContent = cur.url;
    $id('bhHsShare').hidden = !navigator.share;
    box.hidden = false;
    makeBanner();
  }, close: close };
})();
"""
out = out.replace('__CSS__', json.dumps(css.strip(), ensure_ascii=False)).replace('__HTML__', json.dumps(html.strip(), ensure_ascii=False)).replace('__ENGINE__', eng)
open('chapter-ui/page-share.js', 'w', encoding='utf-8').write(out)
print('chapter-ui/page-share.js', len(out), 'bytes')
