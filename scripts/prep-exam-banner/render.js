/* Renders the II PUC Preparatory Exam I announcement banner (dark + light, 1080x1350) into exam-corner/.
   NODE_PATH=/opt/node22/lib/node_modules node scripts/prep-exam-banner/render.js */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
(async () => {
  const srv = await require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  for (const t of ['dark', 'light']) {
    const pg = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
    await pg.goto(srv.url + '/scripts/prep-exam-banner/banner.html?t=' + t, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
    const info = await pg.evaluate(() => { const w = document.querySelector('.wrap'), f = w.lastElementChild.getBoundingClientRect(), tp = document.querySelector('.tips').getBoundingClientRect(), c = document.querySelector('.cta').getBoundingClientRect(); return [Math.round(f.bottom), Math.round(tp.bottom), Math.round(c.top)]; });
    console.log(t, 'footer bottom / tips bottom / cta top', info.join(' / '));
    await pg.screenshot({ path: path.join(ROOT, 'exam-corner', 'baio-pu2-prep-exam-1-2026' + (t === 'light' ? '-light' : '') + '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close(); srv.close();
})();
