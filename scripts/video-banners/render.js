/* Video-guide banners -> assets/social/<v>-video-{post,story,og}.jpg  (v = planner | scorer)
   NODE_PATH=/opt/node22/lib/node_modules node scripts/video-banners/shots.js   (page screenshots, once)
   NODE_PATH=/opt/node22/lib/node_modules node scripts/video-banners/render.js */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'assets', 'social');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  for (const v of ['planner', 'scorer']) for (const [f, w, h] of [['post', 1080, 1350], ['story', 1080, 1920], ['og', 1200, 630]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.route(/^https?:\/\/(?!localhost|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
    await p.goto(srv.url + 'scripts/video-banners/banner.html?v=' + v + '&f=' + f, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    const over = await p.evaluate(() => { const m = document.querySelector('.mid').getBoundingClientRect(), s = document.querySelector('.sub').getBoundingClientRect(), c = document.querySelector('.cta').getBoundingClientRect(); return [Math.round(s.bottom), Math.round(m.top), Math.round(m.bottom), Math.round(c.top)]; });
    console.log(v, f, 'sub bottom / mid top / mid bottom / cta top:', over.join(' / '));
    await p.screenshot({ path: path.join(OUT, v + '-video-' + f + '.jpg'), type: 'jpeg', quality: 88 });
    await p.close();
  }
  await b.close(); srv.close();
})();
