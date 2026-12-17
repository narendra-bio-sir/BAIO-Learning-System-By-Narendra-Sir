/* Renders the DPUE CET MCQs (I PUC + II PUC Biology) banners from banner.html.
   Usage: NODE_PATH=/opt/node22/lib/node_modules node scripts/dpue-mcq-banner/render.js [outDir]
   Writes post (1080x1080), portrait (1080x1350) and story (1080x1920) PNGs in the light and dark
   palettes to outDir (default: this folder's out/). */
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
  for (const pal of ['light', 'dark']) for (const f of ['post', 'portrait', 'story']) {
    const file = path.join(out, `baio-dpue-cet-mcqs-${f}-${pal}.png`);
    await p.locator('#' + f + '-' + pal).screenshot({ path: file });
    console.log(file);
  }
  await b.close();
})();
