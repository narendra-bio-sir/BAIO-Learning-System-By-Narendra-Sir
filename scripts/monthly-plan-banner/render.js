/* Renders the II PUC monthly plan banners from banner.html.
   Usage: node scripts/monthly-plan-banner/render.js [outDir]
   Writes post (1080x1080), portrait (1080x1350) and story (1080x1920) PNGs in the cream and green
   palettes to outDir (default: this folder's out/), and the two 4:5 announcement JPGs to exam-corner/. */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const here = __dirname, root = path.resolve(here, '../..');
const out = path.resolve(process.argv[2] || path.join(here, 'out'));
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1400 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(here, 'banner.html'));
  await p.waitForTimeout(500);
  for (const pal of ['cream', 'green']) for (const f of ['post', 'portrait', 'story']) {
    const file = path.join(out, `baio-pu2-monthly-${f}-${pal}.png`);
    await p.locator('#' + f + '-' + pal).screenshot({ path: file });
    console.log(file);
  }
  await p.locator('#portrait-green').screenshot({ path: path.join(root, 'exam-corner/baio-pu2-monthly-plan-2026.jpg'), type: 'jpeg', quality: 86 });
  await p.locator('#portrait-cream').screenshot({ path: path.join(root, 'exam-corner/baio-pu2-monthly-plan-2026-light.jpg'), type: 'jpeg', quality: 86 });
  console.log('exam-corner/baio-pu2-monthly-plan-2026{,-light}.jpg');
  await b.close();
})();
