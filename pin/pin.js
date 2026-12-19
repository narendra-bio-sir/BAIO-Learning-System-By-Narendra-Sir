/* Home screen icon pages (pin/<tool>.html): show how to add this tool to the phone's Home screen.
   The page's own manifest gives the icon its name and picture; its start_url (…?launch=1) sends a tap on the
   icon straight to the tool (the redirect is the small script at the top of each page). */
(function(){
  var B = document.body, short = B.getAttribute('data-short'), how = document.getElementById('how');
  var ua = navigator.userAgent || '';
  var ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /android/i.test(ua);
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var prompt = null;

  /* Safari and Chrome's "create shortcut" keep the address the page has now: mark it so the icon opens the tool */
  if(!/[?&]launch=1(&|$)/.test(location.search)){ try{ history.replaceState(null, '', location.pathname + '?launch=1'); }catch(e){} }

  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function steps(title, list, tip){
    return '<h2>' + title + '</h2><ol>' + list.map(function(l){ return '<li>' + l + '</li>'; }).join('') + '</ol>' + (tip ? '<p class="tip">' + tip + '</p>' : '');
  }
  var S = '<b>' + esc(short) + '</b>';
  var appTip = 'Quick way for a few tools: touch and hold the BAIO app icon, then drag a shortcut onto your Home screen.';

  function render(){
    var h = '';
    if(prompt) h += '<button type="button" class="btn" id="pinAdd">📌 Add ' + esc(short) + ' to Home screen</button>';
    if(ios && standalone){
      h += '<button type="button" class="btn" id="pinCopy">🔗 Copy this link</button>';
      h += steps('On iPhone or iPad', ['Copy this link (button above).', 'Open <b>Safari</b> and paste the link in the address bar.',
        'Tap the <b>Share</b> button ⬆️ at the bottom.', 'Tap <b>Add to Home Screen</b>, then <b>Add</b>.'],
        'The new ' + S + ' icon opens it straight away.');
    } else if(ios){
      h += steps('On iPhone or iPad', ['Tap the <b>Share</b> button ⬆️ (at the bottom in Safari, or in the address bar in Chrome).',
        'Scroll down and tap <b>Add to Home Screen</b>.', 'Keep the name ' + S + ' and tap <b>Add</b>.'],
        'Find the new ' + S + ' icon on your Home screen. One tap opens it.');
    } else if(android && standalone){
      var u = location.host + location.pathname + '?launch=1';
      h += '<a class="btn" href="intent://' + u + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent('https://' + u) + ';end">🌐 Open in Chrome to add</a>';
      h += steps('On Android', ['Tap <b>Open in Chrome to add</b> above.', 'In Chrome, tap <b>⋮</b> at the top right.',
        'Tap <b>Add to Home screen</b> (or <b>Install app</b>), then <b>Add</b>.'], appTip);
    } else if(android){
      h += steps('On Android', ['Tap <b>⋮</b> at the top right of Chrome.', 'Tap <b>Add to Home screen</b> (or <b>Install app</b>).',
        'Keep the name ' + S + ' and tap <b>Add</b> (or <b>Install</b>).'],
        'Samsung Internet: tap <b>☰</b>, then <b>Add page to</b>, then <b>Home screen</b>. ' + appTip);
    } else {
      h += steps('On a laptop or computer', ['Open this page in <b>Chrome</b> or <b>Edge</b>.',
        'Click the install icon at the right of the address bar, or open the browser menu and choose <b>Install</b> or <b>Create shortcut</b>.'],
        'On a phone it works best: open this page on your phone to add the icon there.');
    }
    how.innerHTML = h;
    var add = document.getElementById('pinAdd');
    if(add) add.onclick = function(){
      var p = prompt; prompt = null; p.prompt();
      (p.userChoice || Promise.resolve({})).then(function(r){ if(r && r.outcome === 'accepted') done(); else render(); });
    };
    var cp = document.getElementById('pinCopy');
    if(cp) cp.onclick = function(){
      var link = location.origin + location.pathname + '?launch=1', b = this;
      var ok = function(){ b.textContent = '✅ Link copied'; }, bad = function(){ b.textContent = link; };
      if(navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(link).then(ok, bad); else bad();
    };
  }
  function done(){
    how.insertAdjacentHTML('afterbegin', '<div class="done">✅ Added. Look for the ' + S + ' icon on your Home screen.</div>');
    var add = document.getElementById('pinAdd'); if(add) add.remove();
  }
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); prompt = e; render(); });
  window.addEventListener('appinstalled', function(){ prompt = null; render(); done(); });
  render();
})();
