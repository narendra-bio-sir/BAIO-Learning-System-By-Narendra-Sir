/* Browser test for the II PUC Colour Notes + One-Shot Revision tabs on all 13 chapter pages.
   Usage: node scripts/pu2-extras/test.js [pu2-ch1 ...]   Writes screenshots to $SHOTS (optional). */
const { chromium } = require('playwright'); const path = require('path');
const CH = require('./chapters.js'); const SHOTS = process.env.SHOTS;
(async () => {
  const srv = await require('../pu1-ch19/serve.js')(); const b = await chromium.launch();
  const want = process.argv.slice(2); let bad = 0;
  for (const c of CH.filter(c => !want.length || want.includes(c.id))) {
    const ctx = await b.newContext({ viewport: { width: 430, height: 900 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push('pageerror: ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/net::|Failed to load resource|ERR_|cloudflare|cdnjs|github\.io|fonts\.g/i.test(m.text())) errs.push('console: ' + m.text()); });
    const key = c.id === 'pu2-ch9' ? 'ch9' : 'pu2ch' + c.ch;
    await p.addInitScript(k => { try{ localStorage.setItem('baio_student', JSON.stringify({name:'Test Student', section:'A', roll:'1'})); localStorage.setItem(k + '_last_tab', 'study'); }catch(e){} }, key);
    await p.goto(srv.url + c.page, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500);
    const go = async t => p.evaluate(t => { if (typeof window.switchTab === 'function' && !document.querySelector('.tab-btn[data-tab="' + t + '"]')) window.switchTab(t); else document.querySelector('.tab-btn[data-tab="' + t + '"]').click(); }, t);
    /* Colour Notes: free to read */
    await go('colournotes'); await p.waitForTimeout(1200);
    const cn = await p.evaluate(() => { const imgs = [...document.querySelectorAll('.p2x-cnp img')]; return { n: imgs.length, cfg: window.PU2X_CFG.cn.pages, first: imgs[0] && imgs[0].naturalWidth, buy: !!document.querySelector('.p2x-buy'), h: (document.querySelector('.p2x-cn h3') || {}).textContent }; });
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, c.id + '-cn.jpg'), type: 'jpeg', quality: 70 });
    /* One-Shot: locked for free users */
    await go('oneshot'); await p.waitForTimeout(600);
    const lock = await p.evaluate(() => (window.BaioSample && BaioSample.allow('oneshot')) ? 'sample' : null) || await p.evaluate(() => { const o = document.getElementById('premLock_oneshot'); const box = document.getElementById('pu2xOs'); return o ? (o.innerHTML.length > 50 && (!box || box.style.display === 'none' || !box.querySelector('.p2x-wrap'))) : /Unlock|premium|Premium/.test(document.getElementById('content').textContent); });
    /* unlock premium and open again */
    await p.evaluate(k => { localStorage.setItem(k + '_premium_unlock', JSON.stringify({unlocked:true, method:'code', ts:Date.now()})); if (typeof applyPremiumGates === 'function') applyPremiumGates(); }, key);
    await go('study'); await p.waitForTimeout(200); await go('oneshot'); await p.waitForTimeout(1500);
    const os = await p.evaluate(() => { const s = PU2X._seq(); return { slides: s.length, parts: document.querySelectorAll('.p2x-seg').length, stage: !!document.querySelector('#p2xStage .x-kick2, #p2xStage .x-ttl'), time: (document.getElementById('p2xTime') || {}).textContent }; });
    /* walk every slide in all three languages: text must fit, figures must load, narration must exist */
    const issues = [];
    for (const L of ['en', 'kn', 'hi']) {
      await p.evaluate(L => PU2X.setLang(L), L); await p.waitForTimeout(150);
      const r = await p.evaluate(async L => {
        const out = []; const s = PU2X._seq();
        for (let i = 0; i < s.length; i++) {
          PU2X._goto(i); if (document.fonts.status !== 'loaded') { await document.fonts.ready; PU2X._goto(i); } const st = document.getElementById('p2xStage');
          const im = st.querySelector('img'); if (im && !im.complete) await new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 3000); });
          if (im && !im.naturalWidth) out.push(i + ' image missing');
          const body = st.querySelector('.x-body'), col = st.querySelector('.x-col');
          if (body && (col.scrollHeight > body.clientHeight + 4)) out.push(i + ' overflow ' + col.scrollHeight + '>' + body.clientHeight);
          const t = st.querySelector('.x-ttl'); if (t && t.scrollHeight > 180) out.push(i + ' title tall');
          const nar = PU2X._narr(i, L); if (!nar.length) out.push(i + ' no narration');
          if (nar.some(x => /undefined|\[object/.test(x.t))) out.push(i + ' bad narration');
          if (nar.some(x => x.cue !== undefined && x.cue !== 't' && !st.querySelector('[data-cue="' + x.cue + '"]'))) out.push(i + ' cue missing');
        }
        return out;
      }, L);
      r.forEach(x => issues.push(L + ' ' + x));
    }
    await p.evaluate(() => { PU2X.setLang('en'); PU2X.jump(1); }); await p.waitForTimeout(200);
    if (SHOTS) { await p.evaluate(() => { const s = PU2X._seq(); PU2X._goto(Math.min(3, s.length - 1)); PU2X._spot(0); }); await p.waitForTimeout(700); await (await p.$('.p2x-wrap')).screenshot({ path: path.join(SHOTS, c.id + '-os.jpg'), type: 'jpeg', quality: 80 }); }
    const ok = !errs.length && cn.n === cn.cfg && cn.first > 0 && cn.buy && lock && os.stage && os.parts > 0 && !issues.length;
    if (!ok) bad++;
    console.log((ok ? 'OK  ' : 'FAIL') + ' ' + c.id, JSON.stringify({ cn, lock, os, issues: issues.slice(0, 8), nIssues: issues.length, errs: errs.slice(0, 5) }));
    await ctx.close();
  }
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
