/* App screenshots for the ad posters (light theme, 390-px phone width, 3x).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/ad-posters/shots.js */
const { chromium } = require('playwright'), path = require('path');
const SHOTS = [
  ['shot-board-pyq.png', 'board-pyq-analysis.html'],
  ['shot-pyq.png', 'pyq-analysis.html']
];
(async () => {
  const srv = require(path.join(__dirname, '..', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 3 });
  await ctx.addInitScript(() => { localStorage.setItem('baio_lang', 'en'); localStorage.setItem('baio_theme', 'light'); localStorage.setItem('baio_name', 'Student'); });
  for (const [f, url] of SHOTS) {
    const pg = await ctx.newPage(); await pg.goto(srv.url + url); await pg.waitForTimeout(1500);
    await pg.evaluate(() => { document.fonts.ready; document.querySelectorAll('body *').forEach(x => { const c = getComputedStyle(x); if (c.position === 'fixed' && (parseInt(c.zIndex) || 0) >= 50) x.style.display = 'none'; }); });
    await pg.screenshot({ path: path.join(__dirname, f) }); await pg.close();
  }
  await b.close(); srv.close(); console.log('shots done');
})();
