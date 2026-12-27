// Prints special-edition.html?ch=<id> to an A4 PDF in the BAIO-Media repo (served from GitHub Pages).
// Usage: NODE_PATH=/opt/node22/lib/node_modules node scripts/special-edition/make-pdf.js pu2-ch3
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const id = process.argv[2] || 'pu2-ch3';
(async () => {
  const srv = await require(path.join(__dirname, '..', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(srv.url + '/special-edition.html?ch=' + id); await p.waitForSelector('.pg');
  // the build prints the paid copy itself: mark it as owned so the print note for unpaid readers stays out
  await p.evaluate(() => { document.documentElement.classList.add('se-paid'); document.documentElement.classList.remove('se-veil', 'se-hide'); });
  await p.evaluate(async () => {   // print every PYQ with its full question, options and explanation
    document.querySelectorAll('.pq details').forEach(d => { d.open = true; });
    const im = [...document.querySelectorAll('.pq img')]; im.forEach(i => { i.loading = 'eager'; });
    await Promise.all(im.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  });
  await p.evaluate(() => document.fonts.ready); await p.emulateMedia({ media: 'print' });
  const data = await p.evaluate(i => window.SE_DATA[i], id);
  const out = path.join(__dirname, '..', '..', '..', 'BAIO-Media', 'special-edition', `${id}-${data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-special-edition.pdf`);
  if (path.basename(data.pdf.split('?')[0]) !== path.basename(out)) throw new Error('pdf link in the data does not match ' + path.basename(out));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await p.pdf({ path: out, format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '14mm', left: '12mm', right: '12mm' },
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;font:9px sans-serif;color:#888;text-align:center">Narendra Sir\'s Special Edition · BAIO Learning System · page <span class="pageNumber"></span> of <span class="totalPages"></span></div>' });
  console.log(out, fs.statSync(out).size);
  await b.close(); srv.close();
})();
