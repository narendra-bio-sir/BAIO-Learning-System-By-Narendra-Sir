/* Render the BAIO brand banner in every size to assets/social/baio-banner-<format>.jpg
   node scripts/brand-banner/render.js [outDir] [formats,comma,separated] */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const serve = require('../pu1-ch12/serve.js');
const OUT = process.argv[2] || path.join(__dirname, '..', '..', 'assets', 'social'); fs.mkdirSync(OUT, { recursive: true });
const SIZES = { post: [1080, 1080], story: [1080, 1920], facebook: [1640, 624], youtube: [2560, 1440], x: [1500, 500], link: [1200, 630] };
const list = process.argv[3] ? process.argv[3].split(',') : Object.keys(SIZES);
(async () => {
  const srv = await serve(), b = await chromium.launch();
  for (const f of list) {
    const [w, h] = SIZES[f], p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto(`${srv.url}/scripts/brand-banner/banner.html?f=${f}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    const over = await p.evaluate(() => { const W = innerWidth, H = innerHeight; return [...document.querySelectorAll('.text, .tag, .chip, .lk, .qr')].filter(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.top < 0 || r.right > W + 1 || r.bottom > H + 1; }).map(e => e.className + ':' + e.textContent.slice(0, 20)); });
    await p.screenshot({ path: path.join(OUT, `baio-banner-${f}.jpg`), type: 'jpeg', quality: 90 });
    console.log(f, w + 'x' + h, over.length ? 'OFF-CANVAS ' + over.join(' | ') : 'ok'); await p.close();
  }
  await b.close(); srv.close();
})();
