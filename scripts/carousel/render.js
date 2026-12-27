/* Render BAIO study carousels (1080x1350 JPGs).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/carousel/render.js [id ...]   (no id = every file in data/)
   Writes <out>/<id>/NN.jpg; <out> is CAROUSEL_OUT, or ../BAIO-Media/carousels when that repo sits next to this one.
   Warns when a slide's content runs past the footer. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..');
const MEDIA = path.join(ROOT, '..', 'BAIO-Media');
const OUTROOT = process.env.CAROUSEL_OUT || (fs.existsSync(MEDIA) ? path.join(MEDIA, 'carousels') : path.join(ROOT, 'assets', 'social', 'carousel'));
const IDS = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(path.join(__dirname, 'data')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  pg.on('pageerror', e => console.log('ERR', e.message));
  for (const id of IDS) {
    const OUT = path.join(OUTROOT, id); fs.mkdirSync(OUT, { recursive: true });
    let n = 1, total = 1;
    for (; n <= total; n++) {
      await pg.goto(srv.url + 'scripts/carousel/carousel.html?c=' + id + '&s=' + n, { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(250);
      await pg.waitForFunction(() => !document.querySelector('.ct') || document.body.dataset.fit === '1', null, { timeout: 8000 }).catch(() => console.log(id, 'slide', n, 'fit timed out'));
      const r = await pg.evaluate(() => { const b = document.querySelector('.body'), C = Object.values(window.CAROUSELS)[0];
        return { total: C.slides.length, over: b ? Math.round(b.lastElementChild.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom) : 0 }; });
      total = r.total; if (r.over > 0) console.log(id, 'slide', n, 'runs', r.over, 'px past the footer');
      await pg.screenshot({ path: path.join(OUT, String(n).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 86 });
    }
    for (const f of fs.readdirSync(OUT)) if (/^\d+\.jpg$/.test(f) && +f.slice(0, -4) > total) fs.unlinkSync(path.join(OUT, f));
    console.log('rendered', id, total, 'slides');
  }
  /* slide counts for revision-slides.html */
  const IX = path.join(OUTROOT, 'index.json'), ix = fs.existsSync(IX) ? JSON.parse(fs.readFileSync(IX, 'utf8')) : {};
  for (const d of fs.readdirSync(OUTROOT)) { const p = path.join(OUTROOT, d); if (fs.statSync(p).isDirectory()) ix[d] = fs.readdirSync(p).filter(f => /^\d+\.jpg$/.test(f)).length; }
  fs.writeFileSync(IX, JSON.stringify(ix, Object.keys(ix).sort((x, y) => x.localeCompare(y, 'en', { numeric: true })), 1) + '\n');
  await b.close(); srv.close();
})();
