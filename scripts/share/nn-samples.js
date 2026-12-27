// Sample screens fanned out on the Home "Non-NCERT PYQs" slide and share banner (share/nn/<n>.jpg, 4:5).
// 1 = a Hidden in NCERT question answered, with the NCERT figure and the answer highlighted;
// 2 = the Paper analysis chart; 3 = a Deleted syllabus question with its older NCERT figure.
// Usage (from the repo root): node scripts/share/nn-samples.js   (needs Playwright)
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..');
const SHOTS = [
  ['h', 'n2025-b141', '.nc', -6],   // section, question, element to put near the top, offset
  ['a', null, '#abars', -104],
  ['d', 'k2020-13', null, -8],
];
(async () => {
  const srv = await require(path.join(ROOT, 'scripts/pu1-ch12/serve.js'))();
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 360, height: 450 }, deviceScaleFactor: 480 / 360 })).newPage();
  for (let i = 0; i < SHOTS.length; i++) {
    const [k, id, el, off] = SHOTS[i];
    await p.goto(srv.url + '/non-ncert-pyq.html', { waitUntil: 'load' });
    await p.evaluate(() => { document.documentElement.setAttribute('data-theme', 'light'); document.documentElement.style.scrollBehavior = 'auto'; });
    await p.click('button[data-k="' + k + '"]'); await p.waitForTimeout(400);
    if (id) await p.click('.q[data-id="' + id + '"] button[data-i="0"]');
    await p.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }));
    await p.evaluate(([id, el, off]) => {
      const q = id ? document.querySelector('.q[data-id="' + id + '"]') : document;
      const e = el ? q.querySelector(el) : q;
      const top = document.querySelector('.topnav, header, .nav');
      const h = top && getComputedStyle(top).position.match(/fixed|sticky/) ? top.getBoundingClientRect().height : 0;
      window.scrollTo(0, e.getBoundingClientRect().top + scrollY - h + off);
    }, [id, el, off]);
    await p.waitForTimeout(1200);
    await p.screenshot({ path: path.join(ROOT, 'share/nn', (i + 1) + '.jpg'), type: 'jpeg', quality: 80 });
  }
  await b.close(); srv.close();
})();
