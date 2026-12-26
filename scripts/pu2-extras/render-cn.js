/* II PUC Colour Notes: lay out each chapter (colour-notes.html?id=...) and save pu2-extras/<id>/cn/page-NN.jpg (1100x1448).
   Usage: node scripts/pu2-extras/render-cn.js [pu2-ch1 ...]
   Page counts go to scripts/pu2-extras/cn-pages.json (wire.py copies them into each page's CN config). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const CH = require('./chapters.js');
(async () => {
  const srv = await require('../pu1-ch19/serve.js')(); const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 1448 } });
  const want = process.argv.slice(2), jf = path.join(__dirname, 'cn-pages.json');
  const out = fs.existsSync(jf) ? JSON.parse(fs.readFileSync(jf, 'utf8')) : {};
  for (const c of CH.filter(c => !want.length || want.includes(c.id))) {
    await p.goto(srv.url + 'scripts/pu2-extras/colour-notes.html?id=' + c.id);
    await p.evaluate(() => window.READY); await p.evaluate(() => document.fonts.ready);
    await p.waitForFunction(() => [...document.images].every(im => im.complete)); await p.waitForTimeout(150);
    /* lay out again now that images and fonts have their real sizes */
    const n = await p.evaluate(() => { document.getElementById('book').innerHTML = ''; return fetch('../../pu2-extras/' + new URLSearchParams(location.search).get('id') + '.json').then(r => r.json()).then(D => build(D)); });
    await p.waitForFunction(() => [...document.images].every(im => im.complete)); await p.waitForTimeout(150);
    const dir = path.join(__dirname, '..', '..', 'pu2-extras', c.id, 'cn'); fs.mkdirSync(dir, { recursive: true });
    const pages = await p.$$('.page');
    for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: path.join(dir, 'page-' + String(i + 1).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 84 });
    out[c.id] = n; console.log(c.id, n, 'pages');
  }
  fs.writeFileSync(jf, JSON.stringify(out, null, 1));
  await b.close(); srv.close();
})();
