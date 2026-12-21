/* Render a BAIO study carousel to assets/social/carousel/<id>/NN.jpg (1080x1350).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/carousel/render.js <id>
   Warns when a slide's content runs past the footer. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..');
global.window = {}; require('./carousels.js');
const ID = process.argv[2] || Object.keys(window.CAROUSELS)[0], N = window.CAROUSELS[ID].slides.length;
const OUT = path.join(ROOT, 'assets', 'social', 'carousel', ID); fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  pg.on('pageerror', e => console.log('ERR', e.message));
  for (let s = 1; s <= N; s++) {
    await pg.goto(srv.url + 'scripts/carousel/carousel.html?c=' + ID + '&s=' + s, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    const over = await pg.evaluate(() => { const b = document.querySelector('.body'); if (!b) return 0; const last = b.lastElementChild.getBoundingClientRect().bottom; return Math.round(last - b.getBoundingClientRect().bottom); });
    if (over > 0) console.log('slide', s, 'runs', over, 'px past the footer');
    await pg.screenshot({ path: path.join(OUT, String(s).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 90 });
  }
  console.log('rendered', N, 'slides to', path.relative(ROOT, OUT));
  await b.close(); srv.close();
})();
