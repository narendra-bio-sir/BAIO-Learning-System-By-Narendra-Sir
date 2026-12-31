/* Render BAIO "Diagram Drill" carousels: 1080x1350 JPGs and one PDF per carousel.
   NODE_PATH=/opt/node22/lib/node_modules node scripts/diagram-carousel/render.js [id ...]   (no id = every file in data/)
   Writes <out>/<id>/NN.jpg and <out>/<id>/<id>-diagram-drill.pdf; <out> is DC_OUT, or ../BAIO-Media/diagram-carousels
   when that repo sits next to this one. Warns when a label block runs off the slide or into another label. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..');
const MEDIA = path.join(ROOT, '..', 'BAIO-Media');
const OUTROOT = process.env.DC_OUT || (fs.existsSync(MEDIA) ? path.join(MEDIA, 'diagram-carousels') : path.join(ROOT, 'assets', 'social', 'diagram-carousels'));
const IDS = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(__dirname, 'data')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  pg.on('pageerror', e => console.log('ERR', e.message));
  for (const id of IDS) {
    const OUT = path.join(OUTROOT, id); fs.mkdirSync(OUT, { recursive: true });
    let total = 1;
    for (let n = 1; n <= total; n++) {
      await pg.goto(srv.url + 'scripts/diagram-carousel/dc.html?c=' + id + '&s=' + n, { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
      const r = await pg.evaluate(() => {
        const C = Object.values(window.DC)[0], bad = [], R = el => el.getBoundingClientRect();
        const blocks = [...document.querySelectorAll('.lb,.pn,.note,table.cmp,h1.t,.ft')];
        blocks.forEach((el, i) => { const a = R(el);
          if (a.left < 30 || a.right > 1050 || a.top < 30 || a.bottom > 1320) bad.push('off slide: ' + el.textContent.slice(0, 30));
          blocks.slice(i + 1).forEach(o => { const c = R(o); if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 2 && c.top < a.bottom - 2) bad.push('overlap: ' + el.textContent.slice(0, 24) + ' / ' + o.textContent.slice(0, 24)); }); });
        return { total: C.slides.length, bad };
      });
      total = r.total; r.bad.forEach(x => console.log(id, 'slide', n, x));
      await pg.screenshot({ path: path.join(OUT, String(n).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 90 });
    }
    for (const f of fs.readdirSync(OUT)) if (/^\d+\.jpg$/.test(f) && +f.slice(0, -4) > total) fs.unlinkSync(path.join(OUT, f));
    /* PDF: one slide per page */
    const imgs = fs.readdirSync(OUT).filter(f => /^\d+\.jpg$/.test(f)).sort();
    const html = '<!DOCTYPE html><html><head><style>@page{size:1080px 1350px;margin:0}body{margin:0}img{display:block;width:1080px;height:1350px;page-break-after:always}</style></head><body>' +
      imgs.map(f => '<img src="data:image/jpeg;base64,' + fs.readFileSync(path.join(OUT, f)).toString('base64') + '">').join('') + '</body></html>';
    const pp = await b.newPage(); await pp.setContent(html, { waitUntil: 'load' });
    await pp.pdf({ path: path.join(OUT, id + '-diagram-drill.pdf'), width: '1080px', height: '1350px', printBackground: true }); await pp.close();
    console.log('rendered', id, total, 'slides + PDF');
  }
  await b.close(); srv.close();
})();
