/* Topics-to-practise sheet as an A4 PDF (no app branding: for the college app).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/prep-topics/render.js <out.pdf> */
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), pg = await b.newPage();
  await pg.goto('file://' + path.join(__dirname, 'prep1-topics.html'), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: process.argv[2], format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
