/* Render BAIO Running Notes pages (1080x1350 JPGs).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/running-notes/render.js [id ...]   (no id = every file in data/)
   Writes ../BAIO-Media/running-notes/<id>/NN.jpg (or RN_OUT) and index.json with the page counts. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..');
const OUTROOT = process.env.RN_OUT || path.join(ROOT, '..', 'BAIO-Media', 'running-notes');
const IDS = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(__dirname, 'data')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1100, height: 1400 } });
  pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (/TOO TALL/.test(m.text())) console.log(m.text()); });
  for (const id of IDS) {
    const OUT = path.join(OUTROOT, id); fs.mkdirSync(OUT, { recursive: true });
    await pg.goto(srv.url + 'scripts/running-notes/notes.html?c=' + id, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready); await pg.waitForFunction(() => /^ready/.test(document.title));
    const pages = pg.locator('.page'), n = await pages.count();
    for (let i = 0; i < n; i++) await pages.nth(i).screenshot({ path: path.join(OUT, String(i + 1).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 86 });
    for (const f of fs.readdirSync(OUT)) if (/^\d+\.jpg$/.test(f) && +f.slice(0, -4) > n) fs.unlinkSync(path.join(OUT, f));
    console.log('rendered', id, n, 'pages');
  }
  const IX = path.join(OUTROOT, 'index.json'), ix = fs.existsSync(IX) ? JSON.parse(fs.readFileSync(IX, 'utf8')) : {};
  for (const d of fs.readdirSync(OUTROOT)) { const p = path.join(OUTROOT, d); if (fs.statSync(p).isDirectory()) ix[d] = fs.readdirSync(p).filter(f => /^\d+\.jpg$/.test(f)).length; }
  fs.writeFileSync(IX, JSON.stringify(ix, Object.keys(ix).sort((x, y) => x.localeCompare(y, 'en', { numeric: true })), 1) + '\n');
  await b.close(); srv.close();
})();
