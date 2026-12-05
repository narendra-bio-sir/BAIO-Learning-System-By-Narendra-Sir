/* Screenshots of the BAIO home page used inside the install video's phone and laptop mock-ups.
   node scripts/install-video/shots.js  → scripts/install-video/shot-phone.jpg, shot-laptop.jpg */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const srv = require('../pu1-ch12/serve.js')(); const b = await chromium.launch();
  for (const [name, vp, dpr] of [['phone', { width: 390, height: 1400 }, 2], ['laptop', { width: 1280, height: 800 }, 1.5]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dpr });
    await ctx.addInitScript(() => { try { localStorage.setItem('baio_lang', 'en'); localStorage.setItem('baio_user_name', 'Student'); } catch (e) {} });
    await ctx.route(/^https?:\/\/(?!localhost|127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
    const p = await ctx.newPage(); await p.goto(srv.url + 'index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2500);
    for (let k = 0; k < 3; k++) { const b2 = p.getByText(/Remind me later|Maybe later/).first(); if (await b2.isVisible().catch(() => false)) { await b2.click(); await p.waitForTimeout(700); } }
    await p.screenshot({ path: path.join(__dirname, 'shot-' + name + '.jpg'), type: 'jpeg', quality: 86 });
    await ctx.close(); }
  await b.close(); srv.close(); })();
