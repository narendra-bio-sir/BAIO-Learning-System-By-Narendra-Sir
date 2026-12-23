// Sample screens for the Home "press and hold" share banners (share/samples/<key>.jpg, 360x720).
// <key> is the chip's id, or its page name (see keyOf in index.html). The banner shows it in a phone frame.
// Usage (from the repo root): node scripts/share/samples.js [key ...]   (needs Playwright)
const path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..', '..');
// key: [page, optional setup run in the page before the screenshot]
const SHOTS = {
  // first diagram of II PUC sheet 1, with four boxes filled in and checked (green ticks)
  bhDwsChip: ['diagram-worksheets.html#pu2-s1', () => {
    const f = window.DWS.filter(s => s.id === 'pu2-s1')[0].figs[0], a = {};
    f.labels.slice(0, 4).forEach((l, i) => { a['0.' + i] = l.t; });
    localStorage.setItem('baio_dws_pu2-s1', JSON.stringify(a)); location.reload();
  }, () => {
    document.getElementById('check').click(); document.querySelectorAll('.toast').forEach(t => t.remove());
    const bar = document.querySelector('.tools'), pn = document.querySelector('.pn');
    window.scrollTo(0, pn.getBoundingClientRect().top + scrollY - (bar ? bar.offsetHeight : 0) - 8);
  }],
  'expected-questions': ['expected-questions.html'],
  'guess-papers': ['guess-papers.html'],
};
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
(async () => {
  const { chromium } = require('playwright');
  const srv = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0].split('#')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }).listen(0);
  const url = 'http://localhost:' + srv.address().port + '/';
  const b = await chromium.launch();
  const keys = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SHOTS);
  for (const k of keys) {
    const [page, setup, after] = SHOTS[k];
    const ctx = await b.newContext({ viewport: { width: 360, height: 720 } });
    await ctx.addInitScript(() => { try { localStorage.setItem('baio_theme', 'light'); localStorage.setItem('baio_user_name', 'Student'); sessionStorage.setItem('baio_greeted', '1'); } catch (e) {} });
    const p = await ctx.newPage();
    await p.goto(url + page); await p.waitForTimeout(1500);
    if (setup) { await p.evaluate(setup).catch(() => {}); await p.waitForTimeout(1500); }
    if (after) { await p.evaluate(after); await p.waitForTimeout(500); }
    await p.screenshot({ path: path.join(ROOT, 'share/samples', k + '.jpg'), type: 'jpeg', quality: 70 });
    await ctx.close(); console.log('share/samples/' + k + '.jpg');
  }
  await b.close(); srv.close();
})();
