// Sample screens for the Home "press and hold" share banners (share/samples/<key>.jpg, 360x720).
// <key> is the chip's id, or its page name (see keyOf in index.html). The banner shows it in a phone frame.
// Also the sample sheets fanned out on the Diagram Worksheets slide and banner (share/dws/<n>.jpg, 4:5).
// Usage (from the repo root): node scripts/share/samples.js [key ...]   (needs Playwright)
const path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..', '..');
// key: [page, optional setup run in the page before the screenshot]
const SHOTS = {
  // a tool listed in FAN in index.html (Revision Slides, Diagram Worksheets) shows its slide pictures instead
  'expected-questions': ['expected-questions.html'],
  'guess-papers': ['guess-papers.html'],
};
// share/dws/<n>.jpg: the top of a worksheet with its whole first diagram, 4:5 (answers shown on the third)
const SHEETS = { 'dws/1': ['pu2-s1', false], 'dws/2': ['pu1-s1', false], 'dws/3': ['pu1-s2', true] };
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
  const keys = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SHOTS).concat(Object.keys(SHEETS));
  for (const k of keys) {
    if (SHEETS[k]) {
      const [id, ans] = SHEETS[k];
      const ctx = await b.newContext({ viewport: { width: 420, height: 900 }, deviceScaleFactor: 1.2 });
      await ctx.addInitScript(() => { try { localStorage.setItem('baio_theme', 'light'); } catch (e) {} });
      const p = await ctx.newPage();
      await p.goto(url + 'diagram-worksheets.html#' + id); await p.waitForTimeout(1500);
      if (ans) { await p.click('#showAns'); await p.waitForTimeout(300); }
      const box = await p.evaluate(() => {
        document.querySelectorAll('.tools,.toast,header,nav,.topnav').forEach(e => { e.style.display = 'none'; });
        // the whole first diagram must fit the 4:5 picture: no instructions, word bank or later diagrams; diagram at most 250px tall
        const st = document.createElement('style');
        st.textContent = '.paper .ins,.paper .pn .wb,.paper .pn ~ .pn,.paper .foot{display:none!important}.paper .pn .fig{width:min(100%,calc(250px * var(--ar)))!important;margin:0 auto!important}';
        document.head.appendChild(st);
        const pp = document.querySelector('.paper'); pp.style.minHeight = Math.round(pp.offsetWidth * 1.25 + 30) + 'px';  // paper fills the picture
        const r = pp.getBoundingClientRect();
        window.scrollTo(0, r.top + scrollY - 10); const q = document.querySelector('.paper').getBoundingClientRect();
        const pn = document.querySelector('.paper .pn').getBoundingClientRect();
        if (pn.bottom > q.top + q.width * 1.25) throw new Error('first diagram does not fit the 4:5 picture');
        return { x: q.left, y: q.top, width: q.width, height: Math.round(q.width * 1.25) };
      });
      await p.waitForTimeout(300);
      fs.mkdirSync(path.join(ROOT, 'share/dws'), { recursive: true });
      await p.screenshot({ path: path.join(ROOT, 'share', k + '.jpg'), type: 'jpeg', quality: 72, clip: box });
      await ctx.close(); console.log('share/' + k + '.jpg'); continue;
    }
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
