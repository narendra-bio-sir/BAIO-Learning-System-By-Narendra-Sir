/* Renders the "Book vs BAIO app" NEET & KCET practice banners from banner.html.
   Usage: node scripts/practice-banner/render.js [outDir]
   Writes post (1080x1080), portrait (1080x1350) and story (1080x1920) PNGs in the cream and
   green palettes to outDir (default: this folder's out/). */
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const here = __dirname;
const out = path.resolve(process.argv[2] || path.join(here, 'out'));
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1400 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(here, 'banner.html'));
  await p.waitForTimeout(500);
  for (const pal of ['cream', 'green']) for (const f of ['post', 'portrait', 'story']) {
    const el = p.locator('#' + f + '-' + pal);
    // Flag anything that spills past the frame (text overflow, CTA overlapping the table).
    const clash = await el.evaluate(n => {
      const r = n.getBoundingClientRect(), vs = n.querySelector('.vs').getBoundingClientRect(), cta = n.querySelector('.cta').getBoundingClientRect();
      return vs.bottom > cta.top - 12 ? `table bottom ${Math.round(vs.bottom - r.top)} vs CTA top ${Math.round(cta.top - r.top)}` : '';
    });
    const file = path.join(out, `baio-mcq-book-vs-app-${f}-${pal}.png`);
    await el.screenshot({ path: file });
    console.log(file, clash ? 'OVERLAP: ' + clash : '');
  }
  await b.close();
})();
