/* Render every ad poster to assets/social/ad-<id>-story.jpg (1080x1920).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/ad-posters/render.js [id] */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'assets', 'social');
global.window = {}; require('./posters.js'); const IDS = process.argv[2] ? [process.argv[2]] : Object.keys(window.POSTERS);
(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const id of IDS) {
    await pg.goto(srv.url + 'scripts/ad-posters/poster.html?p=' + id, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
    const over = await pg.evaluate(() => [...document.querySelectorAll('.hl .l')].map(e => e.scrollWidth > 1080 ? e.textContent : '').filter(Boolean));
    if (over.length) console.log(id, 'headline too wide:', over);
    await pg.screenshot({ path: path.join(OUT, 'ad-' + id + '-story.jpg'), type: 'jpeg', quality: 90 }); console.log('done', id);
  }
  await b.close(); srv.close();
})();
