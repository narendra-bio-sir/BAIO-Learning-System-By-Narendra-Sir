/* PU-I chapter kit: browser check of a built chapter page. Opens pu1-chNN.html on a phone-sized screen with Premium
   treated as unlocked (test flag only), visits every tab in EN/KN/HI, and reports page errors, failed requests,
   empty tabs and broken images. Screenshots go to the folder given (optional).
   node scripts/pu1-bio-kit/test-page.js 14 [shot-dir] */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const K = require('./load.js')(process.argv[2]); const OUT = process.argv[3];
(async () => {
  const srv = require('./serve.js')(); const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 412, height: 900 } });
  const errs = [], bad = new Set();
  p.on('pageerror', e => errs.push('PAGE ERROR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|fonts\.g/.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)); });
  p.on('requestfailed', r => { const u = r.url(); if (u.startsWith(srv.url)) bad.add('FAILED ' + u.replace(srv.url, '')); });
  p.on('response', r => { const u = r.url(); if (u.startsWith(srv.url) && r.status() >= 400) bad.add(r.status() + ' ' + u.replace(srv.url, '')); });
  const id = K.id.replace('-', '');
  await p.addInitScript(([id]) => { try {
    localStorage.setItem(id + '_premium_unlock', JSON.stringify({ unlocked: true, method: 'test', ts: Date.now() }));
    localStorage.setItem(id + '_student_profile', JSON.stringify({ name: 'Test Student', roll: '1', section: 'A', year: '2026-27' }));
    localStorage.setItem('baio_onboarded', '1'); } catch (e) {} }, [id]);
  await p.goto(srv.url + K.id + '.html'); await p.waitForTimeout(1500);
  const tabs = await p.evaluate(() => TABS.map(t => t.id));
  const report = [];
  for (const L of ['en', 'kn', 'hi']){
    await p.evaluate(L => { if (window.setLang) setLang(L); else { localStorage.setItem(document.title, L); } }, L).catch(() => {});
    for (const t of tabs){
      await p.evaluate(t => switchTab(t), t).catch(e => errs.push('switchTab ' + t + ': ' + e.message));
      await p.waitForTimeout(t === 'classppt' || t === 'oneshot' ? 900 : 250);
      const r = await p.evaluate(() => { const c = document.getElementById('content');
        return { len: c ? c.innerText.trim().length : 0, imgs: [...(c ? c.querySelectorAll('img') : [])].filter(i => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith('data:')).map(i => i.getAttribute('src')),
                 undef: c ? (c.innerHTML.match(/\bundefined\b|\[object Object\]|\bNaN\b/g) || []).length : 0 }; });
      if (r.len < 40 || r.imgs.length || r.undef) report.push(`${L} ${t}: text ${r.len}${r.imgs.length ? ' broken img ' + r.imgs.join(' ') : ''}${r.undef ? ' undefined/NaN x' + r.undef : ''}`);
      if (OUT && L === 'en'){ fs.mkdirSync(OUT, { recursive: true }); await p.screenshot({ path: path.join(OUT, t + '.jpg'), type: 'jpeg', quality: 70, fullPage: false }); }
    }
  }
  console.log(tabs.length, 'tabs x 3 languages');
  [...errs, ...bad, ...report].forEach(x => console.log(x));
  if (!errs.length && !bad.size && !report.length) console.log('ALL OK');
  await b.close(); srv.close();
})();
