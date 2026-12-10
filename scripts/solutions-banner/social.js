/* Model Papers · Worked Solutions e-books social banner: post (1080x1350) and story (1080x1920)
   -> assets/social/model-paper-solutions-{post,story}.jpg (the post is also the store page banner)
   NODE_PATH=/opt/node22/lib/node_modules node scripts/solutions-banner/social.js */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'assets', 'social');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  for (const [f, h] of [['post', 1350], ['story', 1920]]) {
    const pg = await b.newPage({ viewport: { width: 1080, height: h }, deviceScaleFactor: 1 });
    await pg.goto(srv.url + 'scripts/solutions-banner/social.html?f=' + f, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
    const r = await pg.evaluate(() => { const g = document.querySelector('.sw').getBoundingClientRect(), c = document.querySelector('.cta').getBoundingClientRect(); return [Math.round(g.bottom), Math.round(c.top), Math.round(c.bottom)]; });
    console.log(f, 'list bottom / cta top / cta bottom', r.join(' / '), 'of', h);
    await pg.screenshot({ path: path.join(OUT, 'model-paper-solutions-' + f + '.jpg'), type: 'jpeg', quality: 88 });
  }
  await b.close(); srv.close();
})();
