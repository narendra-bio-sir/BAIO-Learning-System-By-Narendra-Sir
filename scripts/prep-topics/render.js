/* Topics-to-practise sheet as an A4 PDF (no app branding: for the college app).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/prep-topics/render.js <out.pdf> [blueprint.pdf]
   With a blueprint, its pages are appended after the topics (needs pdfunite from poppler-utils). */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
(async () => {
  const b = await chromium.launch(), pg = await b.newPage();
  await pg.goto('file://' + path.join(__dirname, 'prep1-topics.html'), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  const out = process.argv[2], bp = process.argv[3], tmp = out + '.topics.pdf';
  await pg.pdf({ path: bp ? tmp : out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  if (bp) { execFileSync('pdfunite', [tmp, bp, out]); fs.unlinkSync(tmp); }
})();
