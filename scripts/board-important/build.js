/* Builds the standalone Board Important product (board-important.html) from each chapter page's own
   Board Important tab: opens the page with Premium unlocked, renders the tab and saves it as page images in
   board-important/pages/<chapter>/p<N>.jpg plus board-important/bi-data.js. Run after editing a chapter's
   Board Important:  node scripts/board-important/build.js [chapter-id ...] */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'board-important');
global.window = {}; require(path.join(ROOT, 'store', 'store-data.js')); const D = window.STORE_DATA;
const ord = id => (id.startsWith('pu1') ? 0 : 100) + +id.split('-ch')[1];
const ALL = Object.keys(D.ch).filter(id => D.ch[id].prem && D.ch[id].h).sort((a, b) => ord(a) - ord(b));
const want = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const W = 440, PAGE_H = 1300, DPR = 2;   /* phone-width pages, cut at ~1300 CSS px */
(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  const dataFile = path.join(OUT, 'bi-data.js');
  let data = {}; try { const t = fs.readFileSync(dataFile, 'utf8'); data = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); } catch (e) {}
  const premKeys = ALL.map(id => D.ch[id].prem[3]);
  for (const id of want) {
    const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: DPR });
    await ctx.addInitScript(keys => { try { keys.forEach(k => localStorage.setItem(k, JSON.stringify({ unlocked: true, method: 'master', ts: Date.now() })));
      localStorage.setItem('baio_student', JSON.stringify({ name: 'BAIO', roll: '0', section: 'X', cls: 'PU' })); } catch (e) {} }, premKeys);
    const p = await ctx.newPage();
    const url = srv.url + D.ch[id].h + (D.ch[id].h.endsWith('/') ? 'index.html' : '') + '#boardimp';
    await p.goto(url); await p.waitForTimeout(2500);
    const box = await p.evaluate(() => {
      const panel = document.getElementById('panel-boardimp');
      const el = (panel && getComputedStyle(panel).display !== 'none') ? panel : document.getElementById('content');
      /* print-clean: hide fixed bars, modals, lock overlays and the quick-card share buttons */
      document.querySelectorAll('body *').forEach(n => { const cs = getComputedStyle(n); if ((cs.position === 'fixed' || cs.position === 'sticky') && !el.contains(n)) n.style.display = 'none'; });
      el.querySelectorAll('.premium-lock-overlay, button, .btn-row, .dl-btns').forEach(n => n.style.display = 'none');
      el.querySelectorAll('a').forEach(a => { if (/download|all chapters|share/i.test(a.textContent)) a.style.display = 'none'; });
      /* chapters whose Board Important is ready-made blueprint pages (large images): hide them here, the originals are
         added as full pages so their small print stays sharp */
      const imgs = [];
      el.querySelectorAll('img').forEach(im => { if (im.naturalWidth >= 800 && im.naturalHeight >= 600 && (im.getAttribute('src') || '').indexOf('important-cards/') === -1) { imgs.push(im.getAttribute('src')); const w = im.closest('.board-page-wrap, .bi-page, figure') || im; w.style.display = 'none'; } });
      window.__biImgs = imgs;
      document.body.style.paddingBottom = '0';
      el.style.margin = '0'; el.style.paddingBottom = '12px';
      const r = el.getBoundingClientRect(); return { y: r.top + scrollY, h: Math.ceil(el.scrollHeight), x: r.left, w: r.width, txt: el.innerText.length };
    });
    if (box.txt < 200) { console.log('SKIP (no content)', id, box); await ctx.close(); continue; }
    const dir = path.join(OUT, 'pages', id); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    /* cut into pages at section boundaries where possible */
    const cuts = await p.evaluate(({ y0, h, PAGE_H }) => {
      const panel = document.getElementById('panel-boardimp'); const el = (panel && getComputedStyle(panel).display !== 'none') ? panel : document.getElementById('content');
      const blocks = [...el.querySelectorAll('.card, .dl-topic-block, .section, .rev-block, li, img, h3, h4, p, .quickfact')].map(n => { const r = n.getBoundingClientRect(); return [r.top + scrollY - y0, r.bottom + scrollY - y0]; });
      const out = [0]; let start = 0;
      while (h - start > PAGE_H) {
        let best = start + PAGE_H;
        const ends = blocks.map(b => b[1]).filter(e => e > start + PAGE_H * 0.55 && e <= start + PAGE_H).sort((a, b) => b - a);
        if (ends.length) best = Math.ceil(ends[0]) + 6;
        out.push(best); start = best;
      }
      out.push(h); return out;
    }, { y0: box.y, h: box.h, PAGE_H });
    const pages = [];
    for (let i = 0; i < cuts.length - 1; i++) {
      const f = path.join(dir, 'p' + (i + 1) + '.jpg');
      await p.screenshot({ path: f, type: 'jpeg', quality: 72, fullPage: true, clip: { x: Math.max(0, box.x - 2), y: box.y + cuts[i], width: Math.min(W, box.w + 4), height: cuts[i + 1] - cuts[i] } });
      pages.push('board-important/pages/' + id + '/p' + (i + 1) + '.jpg');
    }
    const extra = await p.evaluate(() => window.__biImgs || []);
    const base = D.ch[id].h.endsWith('/') ? D.ch[id].h : '';
    extra.forEach(f => pages.push(/^https?:/.test(f) ? f : base + f.replace(/^\.\//, '').replace(/\?.*$/, '')));   /* original full-size blueprint pages (e.g. ch3/assets/board-01.jpg) */
    data[id] = { pages, w: Math.round(Math.min(W, box.w + 4) * DPR) };
    console.log(id, pages.length, 'pages' + (extra.length ? ' (' + extra.length + ' blueprint images)' : ''), Math.round(pages.reduce((a, f) => a + fs.statSync(path.join(ROOT, f)).size, 0) / 1024) + ' KB');
    await ctx.close();
  }
  const ordered = {}; ALL.forEach(id => { if (data[id]) ordered[id] = data[id]; });
  fs.writeFileSync(dataFile, '/* Board Important page images per chapter: built by scripts/board-important/build.js. Do not edit by hand. */\nwindow.BI_PAGES = ' + JSON.stringify(ordered) + ';\n');
  await b.close(); srv.close();
})();
