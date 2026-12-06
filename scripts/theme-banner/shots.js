/* Phone screenshots of the home page in each BAIO Theme, for the social banner.
   NODE_PATH=/opt/node22/lib/node_modules node scripts/theme-banner/shots.js  → scripts/theme-banner/shot-<theme>.png */
const { chromium } = require('playwright'); const path = require('path');
(async () => { const srv = require('../pu1-ch12/serve.js')(); const b = await chromium.launch();
  for (const t of ['original', 'winter', 'summer', 'monsoon', 'festive', 'picker']) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2 });
    await ctx.addInitScript(() => { try { localStorage.setItem('baio_user_name', 'Student'); localStorage.setItem('baio_theme', 'light'); } catch (e) {} });
    await ctx.route(/^https?:\/\/(?!localhost|127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
    const p = await ctx.newPage();
    await p.goto(srv.url + 'index.html?season=' + (t === 'picker' ? 'original' : t)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2000);
    for (let k = 0; k < 3; k++) { const x = p.getByText(/Remind me later|Maybe later/).first(); if (await x.isVisible().catch(() => false)) { await x.click(); await p.waitForTimeout(500); } }
    await p.addStyleTag({ content: '.faq-chat-btn{display:none!important}' });
    if (t === 'picker') { await p.click('#bhThemeChip'); await p.waitForTimeout(600); }
    await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(__dirname, 'shot-' + t + '.png') });
    await ctx.close(); console.log('shot', t);
  }
  await b.close(); srv.close(); })();
