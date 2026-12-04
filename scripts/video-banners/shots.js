/* Phone screenshots (390x780 @2x) of the Board Exam Planner and Exam Scorer pages for the video banners.
   NODE_PATH=/opt/node22/lib/node_modules node scripts/video-banners/shots.js  -> scripts/video-banners/shot-*.png */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  const shots = [
    ['planner', 'pu1-board-planner.html', p => p.evaluate(() => { const v = document.getElementById('howVid'); if (v) v.remove(); window.scrollTo(0, 0); })],
    ['planner-bp', 'pu1-board-planner.html', p => p.evaluate(() => { document.getElementById('src').scrollIntoView(); window.scrollBy(0, -70); })],
    ['scorer', 'exam-scorer.html#ch4', p => p.evaluate(() => { const e = document.getElementById('paper') || document.body; e.scrollIntoView(); window.scrollBy(0, -70); })]
  ];
  for (const [name, url, prep] of shots) {
    const p = await b.newPage({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2 });
    await p.route(/^https?:\/\/(?!localhost|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
    await p.addInitScript(() => { try { localStorage.setItem('baio_theme', 'light'); localStorage.setItem('baio_lang', 'en'); } catch (e) {} });
    await p.goto(srv.url + url); await p.waitForTimeout(1200); await p.evaluate(() => document.fonts.ready);
    await prep(p); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(__dirname, 'shot-' + name + '.png') });
    await p.close();
  }
  await b.close(); srv.close(); console.log('shots done');
})();
