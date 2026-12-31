/* Render the BAIO banner from share-banner.html (the in-app banner maker) for every size.
   node scripts/brand-banner/render.js [outDir] [colour] [photo 0|1] [sizes,comma,separated]
   Default: assets/social/baio-banner-<size>.jpg in Royal Indigo without the photo. */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const serve = require('../pu1-ch12/serve.js');
const OUT = process.argv[2] || path.join(__dirname, '..', '..', 'assets', 'social'); fs.mkdirSync(OUT, { recursive: true });
const C = process.argv[3] || 'indigo', P = process.argv[4] || '0';
const ALL = ['post', 'portrait', 'story', 'link', 'facebook', 'youtube', 'x', 'linkedin', 'poster'];
const list = process.argv[5] ? process.argv[5].split(',') : ALL;
(async () => {
  const srv = await serve(), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 900, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  for (const s of list) {
    await p.goto(`${srv.url}/share-banner.html?s=${s}&c=${C}&p=${P}`);
    await p.waitForFunction(() => window.__bannerDone === true, null, { timeout: 20000 });
    const data = await p.evaluate(() => document.getElementById('cv').toDataURL('image/jpeg', 0.92));
    const name = C === 'indigo' && P === '0' ? `baio-banner-${s}.jpg` : `baio-banner-${s}-${C}${P === '1' ? '-photo' : ''}.jpg`;
    fs.writeFileSync(path.join(OUT, name), Buffer.from(data.split(',')[1], 'base64'));
    console.log(s, name);
  }
  if (errs.length) console.log('PAGE ERRORS', errs);
  await b.close(); srv.close();
})();
