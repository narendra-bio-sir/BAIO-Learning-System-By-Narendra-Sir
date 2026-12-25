// Sample note pages fanned out on the Home "Special Edition" slide (share/se/<n>.jpg, 4:5).
// Usage (from the repo root): NODE_PATH=... node scripts/share/se-samples.js   (needs Playwright)
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..');
// [chapter id, NCERT page anchor]
const PAGES = [['pu2-ch1', 'p2'], ['pu2-mat-ch7', 'p253'], ['pu2-ch5', 'p70']];
(async () => {
  const srv = await require(path.join(ROOT, 'scripts/pu1-ch12/serve.js'))();
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 360, height: 450 }, deviceScaleFactor: 466 / 360 })).newPage();
  for (let i = 0; i < PAGES.length; i++) {
    const [id, pg] = PAGES[i];
    await p.goto(srv.url + '/special-edition.html?ch=' + id, { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('.pg');
    await p.evaluate((pg) => { const e = document.getElementById(pg) || document.querySelector('.pg'); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 62); }, pg);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(ROOT, 'share/se', (i + 1) + '.jpg'), type: 'jpeg', quality: 80 });
  }
  await b.close(); srv.close();
})();
