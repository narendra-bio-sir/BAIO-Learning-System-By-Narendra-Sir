/* Chapter apps: press and hold a chapter in the "Jump to Chapter" sheet (or the current chapter) to get its link and a social media
   banner (square post or 9:16 status) in six colours, like the Chapters sheet on Home. A quick tap still opens the chapter.
   Built by scripts/share/build-chapter-hold-share.py from the #bhHoldShare block in index.html: do not edit by hand. */
(function(){
  if(window.__baioChapHold) return; window.__baioChapHold = true;
  var SITE = 'https://narendra-bio-sir.github.io/BAIO-Learning-System-By-Narendra-Sir/';
  var me = document.currentScript, BASE = new URL('../', (me && me.src) || location.href).href;   /* the app root, for images */
  var SEL = '#chapterJumpOverlay .chapter-jump-item', HOLD = 550, timer = null, start = null, held = null, suppressUntil = 0;
  var st = document.createElement('style');
  st.textContent = "#bhHoldShare{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,6,30,.55)}\n#bhHoldShare[hidden]{display:none}\n#bhHoldShare .hs{width:100%;max-width:480px;max-height:92vh;overflow:auto;background:var(--bh-card,#1E1742);color:var(--bh-ink,#F1EEFF);border-radius:22px 22px 0 0;padding:18px 16px 22px;box-shadow:0 -8px 30px rgba(0,0,0,.35)}\n#bhHoldShare .hs-h{display:flex;align-items:center;gap:12px;margin-bottom:12px}\n#bhHoldShare .hs-ic{font-size:28px;width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:rgba(124,77,255,.16);flex:none}\n#bhHoldShare .hs-h b{display:block;font-size:16px}\n#bhHoldShare .hs-h small{display:block;font-size:12px;color:var(--bh-muted,#A9A3CF)}\n#bhHoldShare .hs-url{font-size:12px;word-break:break-all;padding:10px 12px;border-radius:12px;background:rgba(124,77,255,.10);border:1px solid var(--bh-line,rgba(124,77,255,.22));margin-bottom:12px}\n#bhHoldShare .hs-b{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n#bhHoldShare .hs-b button,#bhHoldShare .hs-b a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;border-radius:14px;border:0;font:700 14px inherit;font-family:inherit;text-decoration:none;cursor:pointer;color:#fff;background:var(--bh-p1,#7C4DFF)}\n#bhHoldShare .hs-b [hidden]{display:none}\n#bhHoldShare #bhHsShare{background:#1FA855}  /* green, as the WhatsApp button was */\n#bhHoldShare #bhHsCopy{background:#2AA3DF}  /* blue, as the Telegram button was */\n#bhHoldShare #bhHsShare[hidden]+#bhHsCopy{grid-column:1/-1}  /* no share menu (desktop): Copy link takes the full row */\n#bhHoldShare .hs-b .fv{background:#F59E0B;color:#fff}\n#bhHoldShare .hs-b .fv.on{background:transparent;color:var(--bh-ink,#F1EEFF);border:1.5px solid #F59E0B}\n#bhHoldShare .hs-b .cl{background:transparent;color:var(--bh-ink,#F1EEFF);border:1px solid var(--bh-line,rgba(124,77,255,.22))}\n#bhHoldShare .hs-bn{display:flex;gap:12px;align-items:center;margin:14px 0 10px;padding:12px;border-radius:16px;background:rgba(124,77,255,.08);border:1px solid var(--bh-line,rgba(124,77,255,.22))}\n#bhHoldShare .hs-bn img{width:96px;height:96px;object-fit:contain;border-radius:10px;background:#1A0F3D;flex:none}\n#bhHoldShare .hs-bn b{display:block;font-size:14px;margin-bottom:2px}\n#bhHoldShare .hs-bn small{display:block;font-size:11.5px;color:var(--bh-muted,#A9A3CF);margin-bottom:8px}\n#bhHoldShare .hs-fmt{display:flex;gap:6px}\n#bhHoldShare .hs-fmt button{flex:1;min-height:34px;border-radius:999px;border:1px solid var(--bh-line,rgba(124,77,255,.22));background:transparent;color:var(--bh-ink,#F1EEFF);font:600 12px inherit;font-family:inherit;cursor:pointer}\n#bhHoldShare .hs-fmt button.on{background:var(--bh-p1,#7C4DFF);border-color:transparent;color:#fff}\n#bhHoldShare .hs-sch{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n#bhHoldShare .hs-sch button{width:30px;height:30px;border-radius:50%;border:2px solid var(--bh-line,rgba(124,77,255,.22));padding:0;cursor:pointer;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}\n#bhHoldShare .hs-sch button.on{border-color:var(--bh-p1,#7C4DFF);outline:2px solid var(--bh-p1,#7C4DFF);outline-offset:2px}\n#bhHoldShare .hs-b .bn{background:#E2A72E;color:#1E1442}\n/* tap the banner thumbnail to see it full size */\n#bhHoldShare .hs-th{position:relative;flex:none;padding:0;border:0;background:none;cursor:zoom-in;border-radius:10px}\n#bhHoldShare .hs-th em{position:absolute;right:4px;bottom:4px;font:700 10px/1 inherit;font-family:inherit;font-style:normal;padding:4px 7px;border-radius:99px;background:rgba(10,6,30,.72);color:#fff;pointer-events:none}\n#bhHoldShare .hs-pv{position:fixed;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px;background:rgba(6,3,20,.92)}\n#bhHoldShare .hs-pv[hidden]{display:none}\n#bhHoldShare .hs-pv img{max-width:100%;max-height:calc(100% - 70px);object-fit:contain;border-radius:12px;box-shadow:0 16px 40px rgba(0,0,0,.5)}\n#bhHoldShare .hs-pv button{min-height:40px;padding:0 22px;border-radius:999px;border:0;background:linear-gradient(135deg,#5B2EE0,#A47BFF);color:#fff;font:600 14px inherit;font-family:inherit;cursor:pointer}" + '\n#chapterJumpOverlay .chapter-jump-item{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
    '\n#chapterJumpOverlay .chapter-jump-item.bh-held{transform:scale(.97);transition:transform .15s}' +
    '\n#bhHoldShare .hs-b{background:none}';   /* the chapter skin has its own .hs-b (a blue tile colour) */
  document.head.appendChild(st);
  var wrapEl = document.createElement('div'); wrapEl.innerHTML = "<div id=\"bhHoldShare\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"bhHsTitle\">\n  <div class=\"hs\">\n    <div class=\"hs-h\"><span class=\"hs-ic\" id=\"bhHsIc\">🔗</span><span><b id=\"bhHsTitle\">Share</b><small>Send this link on WhatsApp, Instagram or any app</small></span></div>\n    <div class=\"hs-url\" id=\"bhHsUrl\"></div>\n    <div class=\"hs-b\">\n      <button type=\"button\" id=\"bhHsShare\">📤 Share link</button>\n      <button type=\"button\" id=\"bhHsCopy\">🔗 Copy link</button>\n    </div>\n    <div class=\"hs-bn\">\n      <button type=\"button\" class=\"hs-th\" id=\"bhHsBnView\" aria-label=\"See the banner full size\"><img id=\"bhHsBnImg\" alt=\"Social media banner preview\"><em>View</em></button>\n      <div style=\"flex:1;min-width:0\"><b>🖼️ Social media banner</b><small>For Instagram, WhatsApp Status and Facebook</small>\n        <div class=\"hs-fmt\"><button type=\"button\" data-f=\"post\" class=\"on\">Post 1:1</button><button type=\"button\" data-f=\"story\">Status 9:16</button></div>\n        <div class=\"hs-sch\" id=\"bhHsSch\" role=\"radiogroup\" aria-label=\"Banner colours\"></div></div>\n    </div>\n    <div class=\"hs-b\">\n      <button type=\"button\" class=\"bn\" id=\"bhHsBnShare\">📤 Share banner</button>\n      <button type=\"button\" class=\"bn\" id=\"bhHsBnSave\">⬇️ Download</button>\n    </div>\n    <div class=\"hs-b\" style=\"grid-template-columns:1fr;margin-top:8px\"><button type=\"button\" class=\"cl\" id=\"bhHsClose\">Close</button></div>\n  </div>\n  <div class=\"hs-pv\" id=\"bhHsPv\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"Banner full size\"><img id=\"bhHsPvImg\" alt=\"Social media banner, full size\"><button type=\"button\" id=\"bhHsPvClose\">Close preview</button></div>\n</div>"; var box = wrapEl.firstElementChild; document.body.appendChild(box);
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
    var no = ((b ? b.textContent : '').match(/\d+/) || [''])[0];
    var href = el.getAttribute('href'), url = href ? new URL(href, location.href) : new URL(location.href);
    url.hash = ''; url.search = '';
    url = SITE + url.pathname.replace(/^.*?\/(pu[12]-ch\d+\.html|ch\d+\/(index\.html)?)$/, '$1').replace(/^\/.*/, '');
    var name = (t ? t.textContent : 'BAIO chapter').replace(/\s+/g, ' ').trim();
    cur = { url: url, name: name, icon: ic ? ic.textContent.trim() : '📘', key: 'ch-' + pu + '-' + no, chap: cls,
      badge: cls + ' · CHAPTER ' + no, sub: '📘 ' + cls + ' Biology · Board · NEET · KCET', line: name,
      feats: [name, 'Notes, mind map, flash cards and MCQs', 'Board questions and NEET & KCET PYQs'],
      find: 'Scan the QR to open the BAIO app, then tap Chapters → ' + cls + ' Biology → Chapter ' + no + '.' };
    var c0 = cur;
    catalogue().then(function(list){
      var hit = (list || []).filter(function(c){ return c.puc === (two ? 'PUC-2' : 'PUC-1') && ((c.num || '').match(/\d+/) || [''])[0] === no; })[0];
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
  function copy(text){
    if(navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(function(){ return true; }, function(){ return false; });
    try{ var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta); return Promise.resolve(ok); }catch(e){ return Promise.resolve(false); }
  }

  var imgs = {};
  function img(src){
    if(!imgs[src]) imgs[src] = new Promise(function(res){ var i = new Image(); i.onload = function(){ res(i); }; i.onerror = function(){ res(null); }; i.src = src; });
    return imgs[src];
  }
  function rr(x, X, Y, W, H, R){ x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + H, R); x.arcTo(X + W, Y + H, X, Y + H, R); x.arcTo(X, Y + H, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath(); }
  function wrap(x, text, maxW, maxLines){
    var words = text.split(' '), lines = [], line = '';
    words.forEach(function(w){ var t = line ? line + ' ' + w : w; if(x.measureText(t).width > maxW && line){ lines.push(line); line = w; } else line = t; });
    if(line) lines.push(line);
    if(lines.length > maxLines){ lines = lines.slice(0, maxLines); lines[maxLines - 1] += '…'; }
    return lines;
  }
  var FONT = "Poppins, Inter, 'Noto Sans', sans-serif", EMOJI = "'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif";

  /* banner colour schemes: bg gradient, glows, accent, text, soft text, glass fill and line */
  var SCHEMES = [
    { id: 'purple', name: 'BAIO Purple', bg: ['#1A0F3D', '#2D1A6E', '#4A2BA8'], glow: ['rgba(255,196,64,.20)', 'rgba(45,212,191,.16)', 'rgba(255,90,160,.14)'], acc: '#F5C451' },
    { id: 'ocean', name: 'Ocean Blue', bg: ['#04203A', '#0B4A78', '#0E7490'], glow: ['rgba(252,211,77,.18)', 'rgba(56,189,248,.20)', 'rgba(45,212,191,.16)'], acc: '#FCD34D' },
    { id: 'forest', name: 'Forest Green', bg: ['#04241A', '#0A4A30', '#15803D'], glow: ['rgba(253,230,138,.18)', 'rgba(74,222,128,.16)', 'rgba(20,184,166,.16)'], acc: '#FDE68A' },
    { id: 'sunset', name: 'Sunset', bg: ['#3B0A24', '#9F1239', '#EA580C'], glow: ['rgba(253,224,71,.22)', 'rgba(244,114,182,.18)', 'rgba(251,146,60,.20)'], acc: '#FDE68A' },
    { id: 'gold', name: 'Black & Gold', bg: ['#050505', '#141414', '#262017'], glow: ['rgba(245,196,81,.18)', 'rgba(245,196,81,.08)', 'rgba(255,255,255,.06)'], acc: '#F5C451' },
    { id: 'cream', name: 'Light Cream', light: true, bg: ['#FFFBF2', '#FDEFD9', '#F8DDBE'], glow: ['rgba(124,77,255,.12)', 'rgba(45,212,191,.12)', 'rgba(255,90,160,.10)'], acc: '#7C3AED' }
  ];
  SCHEMES.forEach(function(p){
    p.ink = p.light ? '#1E1442' : '#FFFFFF'; p.soft = p.light ? 'rgba(30,20,66,.75)' : 'rgba(255,255,255,.85)';
    p.glass = p.light ? 'rgba(30,20,66,.06)' : 'rgba(255,255,255,.12)'; p.line = p.light ? 'rgba(30,20,66,.18)' : 'rgba(255,255,255,.28)';
  });
  var P = SCHEMES[0];
  function phone(x, X, Y, w, h, shot){   /* a phone frame with the tool's sample screen inside */
    var b = Math.round(w * .045), R = w * .16;
    x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 50; x.shadowOffsetY = 24; rr(x, X, Y, w, h, R); x.fillStyle = '#0B0820'; x.fill(); x.restore();
    rr(x, X, Y, w, h, R); x.strokeStyle = P.line; x.lineWidth = 3; x.stroke();
    var sw = w - 2 * b, sh = h - 2 * b, r = shot.width / shot.height, cw = sw, ch = sw / r;
    if(ch < sh){ ch = sh; cw = sh * r; }
    x.save(); rr(x, X + b, Y + b, sw, sh, R - b); x.clip(); x.fillStyle = '#fff'; x.fillRect(X + b, Y + b, sw, sh);
    x.drawImage(shot, X + b + (sw - cw) / 2, Y + b, cw, ch); x.restore();
  }
  function ticks(x, list, X, Y, w, fs, maxY){   /* the ✓ feature list; returns the y it ends at, or -1 if it does not fit */
    var lh = Math.round(fs * 1.3), d = Math.round(fs * 1.25), y = Y;
    x.font = '600 ' + fs + 'px ' + FONT;
    var rows = list.map(function(t){ return wrap(x, t, w - d - 20, 2); });
    var need = rows.reduce(function(s, l){ return s + l.length * lh + fs * .7; }, 0);
    if(maxY && Y + need > maxY) return -1;
    rows.forEach(function(lines){
      x.beginPath(); x.arc(X + d / 2, y + d / 2 - 2, d / 2, 0, Math.PI * 2); x.fillStyle = '#22C55E'; x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = Math.max(3, fs / 8); x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath();
      x.moveTo(X + d * .28, y + d * .5 - 2); x.lineTo(X + d * .44, y + d * .66 - 2); x.lineTo(X + d * .74, y + d * .34 - 2); x.stroke();
      x.fillStyle = P.ink; x.font = '600 ' + fs + 'px ' + FONT;
      lines.forEach(function(l, i){ x.fillText(l, X + d + 20, y + fs * .95 + i * lh); });
      y += lines.length * lh + fs * .7;
    });
    return y;
  }

  function draw(c, f, logo, qr, shot, sch, pics){
    P = SCHEMES.filter(function(s){ return s.id === sch; })[0] || SCHEMES[0];
    var W = 1080, H = f === 'story' ? 1920 : 1080, story = f === 'story';
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var x = cv.getContext('2d');
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, P.bg[0]); g.addColorStop(.55, P.bg[1]); g.addColorStop(1, P.bg[2]); x.fillStyle = g; x.fillRect(0, 0, W, H);
    [[W * .9, H * .08, 420, P.glow[0]], [W * .05, H * .7, 520, P.glow[1]], [W * .7, H * .95, 460, P.glow[2]]].forEach(function(b){
      var r = x.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]); r.addColorStop(0, b[3]); r.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = r; x.fillRect(0, 0, W, H); });
    var M = 64, y = story ? 110 : 56, L = story ? 96 : 84;
    /* brand row */
    if(logo){ x.save(); rr(x, M, y, L, L, L * .25); x.fillStyle = '#fff'; x.fill(); rr(x, M + 4, y + 4, L - 8, L - 8, L * .22); x.clip(); x.drawImage(logo, M + 4, y + 4, L - 8, L - 8); x.restore(); }
    x.textBaseline = 'alphabetic'; x.fillStyle = P.acc; x.font = '700 ' + (story ? 26 : 24) + 'px ' + FONT;
    if('letterSpacing' in x) x.letterSpacing = '5px';
    x.fillText('BAIO LEARNING SYSTEM', M + L + 24, y + L * .44); if('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillStyle = P.soft; x.font = '500 ' + (story ? 28 : 26) + 'px ' + FONT; x.fillText('by Narendra Sir · Biology Educator', M + L + 24, y + L * .84);
    /* footer card: QR to the app + where to find this tool */
    var CH = story ? 280 : 186, cy = H - CH - (story ? 130 : 40);
    /* the sample screen: right of the text on the post, below the name on the status */
    var pw = 0, ph = 0, top = y + L + (story ? 70 : 44);
    if(shot && !story){ ph = cy - 34 - top; pw = Math.round(ph * .52); }
    /* slide pictures: at the right of the text on the post; below the features on the status */
    var fanOn = !shot && pics && pics.filter(Boolean).length === 3, fw0 = fanOn && !story ? 430 : 0;
    if(fw0) fan(x, pics, W - M - fw0 + 50, top, fw0 - 30, cy - 30 - top);
    var colR = pw ? W - M - pw - 44 : (fw0 ? W - M - fw0 - 10 : W - M), colW = colR - M;
    /* icon tile + badge */
    var T = story ? 150 : 112; y = top;
    x.save(); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 36; x.shadowOffsetY = 14; rr(x, M, y, T, T, T * .24); x.fillStyle = P.glass; x.fill(); x.restore();
    rr(x, M, y, T, T, T * .24); x.strokeStyle = P.line; x.lineWidth = 3; x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = Math.round(T * .56) + 'px ' + EMOJI; x.fillStyle = '#fff'; x.fillText(c.icon, M + T / 2, y + T / 2 + 5);
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    if(c.badge){
      var bc = c.badge === 'FREE' ? '#22C55E' : (c.badge === 'SPECIAL' ? '#F59E0B' : '#EC4899');
      x.font = '800 ' + (story ? 30 : 26) + 'px ' + FONT; var bh = story ? 56 : 48, bw = x.measureText(c.badge).width + 44, bx = M + T + 28, by = y + (T - bh) / 2;
      rr(x, bx, by, bw, bh, bh / 2); x.fillStyle = bc; x.fill(); x.fillStyle = '#fff'; x.fillText(c.badge, bx + 22, by + bh * .7);
    }
    /* tool name */
    var fs = story ? 92 : 62; x.fillStyle = P.ink; x.font = '800 ' + fs + 'px ' + FONT;
    var title = c.head || c.name, lines = wrap(x, title, colW, 3);
    if(lines.length > 2){ fs = story ? 76 : 52; x.font = '800 ' + fs + 'px ' + FONT; lines = wrap(x, title, colW, 3); }
    y += T + fs * (story ? 1.25 : 1.15);
    lines.forEach(function(l, i){ x.fillText(l, M, y + i * fs * 1.12); });
    y += (lines.length - 1) * fs * 1.12 + (story ? 64 : 44);
    if(c.sub){   /* plan line under the heading */
      var ss = story ? 34 : 26; x.font = '700 ' + ss + 'px ' + FONT; x.fillStyle = '#F2B33D';
      var sl = wrap(x, c.sub, colW, 2); y -= story ? 4 : 2;
      sl.forEach(function(l, i){ x.fillText(l, M, y + i * ss * 1.3); });
      y += sl.length * ss * 1.3 + (story ? 30 : 20);
    }
    var feats = c.feats && c.feats.length ? c.feats : [c.line];
    if(story && shot){
      /* phone on the left, features beside it */
      ph = Math.min(840, cy - 50 - y); pw = Math.round(ph * .52);
      phone(x, M, y, pw, ph, shot);
      var fx = M + pw + 44, fw = W - M - fx, fy, fsz = 38;
      while(fsz > 26 && measure(fsz) > ph) fsz -= 2;
      fy = y + Math.max(0, (ph - measure(fsz)) / 2);
      ticks(x, feats, fx, fy, fw, fsz);
    } else {
      if(pw) phone(x, W - M - pw, top, pw, ph, shot);
      var limit = cy - 24, done = -1;
      for(var s = story ? 44 : 32; s >= 22 && done === -1; s -= 2) done = ticks(x, feats, M, y, colW, s, limit);
      /* no sample: the class and language pills fill the space */
      if(!pw && done !== -1){
        var PH = story ? 72 : 56, py = cy - PH - (story ? 60 : 30), px = M;
        if(fanOn && story && py - 40 - (done + 30) >= 320) fan(x, pics, M, done + 30, W - 2 * M, py - 40 - (done + 30));
        if(py > done + 10){
          x.font = '600 ' + (story ? 30 : 24) + 'px ' + FONT;
          ['📘 I PUC & II PUC', '🎯 NEET · KCET', '🗣️ English · ಕನ್ನಡ · हिंदी'].forEach(function(t){
            var w = x.measureText(t).width + (story ? 44 : 36); if(px + w > colR) return;
            rr(x, px, py, w, PH, PH / 2); x.fillStyle = P.glass; x.fill(); x.strokeStyle = P.line; x.lineWidth = 2; x.stroke();
            x.fillStyle = P.ink; x.fillText(t, px + (story ? 22 : 18), py + PH / 2 + (story ? 11 : 8)); px += w + 14; });
        }
      }
    }
    function measure(s){ x.font = '600 ' + s + 'px ' + FONT; var lh = Math.round(s * 1.3), d = Math.round(s * 1.25);
      return feats.reduce(function(t, f){ return t + wrap(x, f, fw - d - 20, 2).length * lh + s * .7; }, 0); }
    x.save(); if(P.light){ x.shadowColor = 'rgba(30,20,66,.16)'; x.shadowBlur = 30; x.shadowOffsetY = 10; }
    rr(x, M, cy, W - 2 * M, CH, 30); x.fillStyle = '#FFFFFF'; x.fill(); x.restore();
    var q = CH - (story ? 52 : 36), qp = (CH - q) / 2;
    if(qr) x.drawImage(qr, M + qp, cy + qp, q, q);
    var tx = M + qp + (qr ? q + 28 : 10), tw = W - M - 26 - tx;
    x.fillStyle = '#1E1442'; x.font = '800 ' + (story ? 44 : 34) + 'px ' + FONT;
    x.fillText(c.badge === 'FREE' ? 'Free on BAIO' : 'Now on BAIO', tx, cy + (story ? 80 : 56));
    x.fillStyle = '#4B4470'; x.font = '500 ' + (story ? 30 : 23) + 'px ' + FONT;
    wrap(x, c.find || ('Scan the QR to open the BAIO app, then find "' + c.name + '" on Home.'), tw, 3)
      .forEach(function(l, i){ x.fillText(l, tx, cy + (story ? 134 : 96) + i * (story ? 42 : 31)); });
    if(story){ x.fillStyle = P.soft; x.font = '600 32px ' + FONT; x.textAlign = 'center'; x.fillText('Tap the link in the caption to open it', W / 2, H - 60); x.textAlign = 'left'; }
    return cv;
  }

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
      if(file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: c.name, text: msg(c) + '\n' + c.url }).catch(function(){});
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
