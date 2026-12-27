/* Renders the "Every NEET / KCET paper" pictures from papers.html (data: pyq/pyq-non-ncert.js).
   Usage: node scripts/non-ncert-banner/papers.js [outDir]
   Writes 1080x1350 PNGs for NEET and KCET in the light and dark palettes (default: this folder's out/). */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const here = __dirname;
const out = path.resolve(process.argv[2] || path.join(here, 'out'));
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1400 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(here, 'papers.html'));
  await p.waitForTimeout(500);
  for (const ex of ['neet', 'kcet']) for (const pal of ['light', 'dark']) {
    const file = path.join(out, `baio-${ex}-paper-by-paper-${pal}.png`);
    await p.locator('#' + ex + '-' + pal).screenshot({ path: file });
    console.log(file);
  }
  await b.close();
})();
