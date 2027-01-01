// Sample screens for the Home "press and hold" share banners (share/samples/<key>.jpg, 360x720).
// <key> is the chip's id, or its page name (see keyOf in index.html); chapters use ch-pu1-<n> / ch-pu2-<n>. The banner shows it in a phone frame.
// Also the sample sheets fanned out on the Diagram Worksheets slide and banner (share/dws/<n>.jpg, 4:5).
// Usage (from the repo root): node scripts/share/samples.js [key ...]   (needs Playwright)
const path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..', '..');
// key: [page, optional setup run in the page before the screenshot]
// Home chip that opens a sheet or jumps to a Home slide: hide the start-up popups, then tap it
const HOME = (id) => `(function(){ var o = document.getElementById('announcementModalOverlay'); if (o) o.style.display = 'none';
  var c = document.getElementById('${id}'); c.scrollIntoView({ block: 'center', behavior: 'instant' }); c.click(); })()`;
const SHOTS = {
  // a tool listed in FAN in index.html (Revision Slides, Diagram Worksheets) shows its slide pictures instead
  // pages: the tool's own page
  'bhGmChip': ['guru-mantra.html'],
  'bhStoreChip': ['store.html'],
  // pages opened by BAIOPageShare (chapter-ui/page-share.js): the page itself, scrolled to its main content
  'neet-3-steps': ['neet-3-steps.html', "window.scrollTo(0, document.querySelector('video').offsetTop + 150)"],
  'bhSolChip': ['model-paper-solutions.html'],
  'bhBookChip': ['biology-prep-books.html'],
  'bhMmChip': ['mind-maps.html'],
  'bhHwChip': ['handwritten-notes.html'],
  'bhNtChip': ['neet-tricks.html'],
  'bhPyqaBook': ['pyq-analysis-book.html'],
  'bhPyqaBook1': ['pyq-analysis-book-pu1.html'],
  'podcasts': ['podcasts.html'],
  'timetable': ['pu1-revision-schedule.html?today=2026-12-26'],
  // a class day, so the sample shows a class with its presentation and test (not a holiday)
  'pu1-revision-schedule': ['pu1-revision-schedule.html?today=2026-12-26'],
  'analytics': ['analytics.html'],
  'pyq': ['pyq.html'],
  'pyq-analysis': ['pyq-analysis.html'],
  'expected-questions': ['expected-questions.html'],
  'guess-papers': ['guess-papers.html'],
  'board-pyq-analysis': ['board-pyq-analysis.html'],
  'dpue-cet-mcq': ['dpue-cet-mcq.html'],
  'exam-corner': ['exam-corner.html'],
  'careers': ['careers.html'],
  'games-microscope': ['games/microscope.html'],
  'diagram-mcq': ['diagram-mcq.html'],
  'bhGalChip': ['gallery.html'],
  'bhProgChip': ['my-progress.html'],
  'bhBadgeChip': ['badges.html'],
  'bhTipsChip': ['study-tips.html'],
  'bhWsChip': ['worksheets.html'],
  'bhRfChip': ['rapid-fire.html'],
  'bhWidChip': ['widgets.html'],
  'bhPaChip': ['activities.html'],
  'bhLecChip': ['lecturers.html'],
  'bhGzChip': ['games.html'],
  'bhStoryChip': ['stories.html'],
  'bhInChip': ['notes.html'],
  'bhArtChip': ['pyq-insights.html'],
  'assistant': ['assistant.html'],
  'bhLibChip': ['ncert-library.html'],
  'bhQbChip': ['ncert-library.html#bio-exam-papers'],
  'ncert-library-bio-exam-papers': ['ncert-library.html#bio-exam-papers'],
  'bhBpChip': ['ncert-library.html#bio-exam-papers'],
  'important-cards': ['important-cards.html'],
  'reels': ['reels.html'],
  'tricks': ['tricks.html'],
  'offline': ['offline.html'],
  'reels-updates': ['reels.html#updates'],
  'install-guide': ['install-guide.html'],
  'guide': ['guide.html'],
  'download-notes-guide': ['download-notes-guide.html'],
  'ncert-library-kcet': ['ncert-library.html#kcet'],
  'app-walkthrough': ['app-walkthrough.html'],
  'practical-plasmolysis': ['practical-plasmolysis.html'],
  'call-whatsapp-help': ['call-whatsapp-help.html'],
  'about': ['about.html'],
  'bhFcChip': ['flashcards.html'],
  'pcm': ['pcm.html'],
  // Special Edition: one NCERT page card (Ch 5, p. 101 lac operon) with marks, PYQ lines and notes
  'bhSeChip': ['special-edition.html?ch=pu2-ch5', `(function(){ var c = [].slice.call(document.querySelectorAll('.pg')).filter(function(e){ return e.querySelector('.hd').textContent.indexOf('p. 101') > -1; })[0];
    document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, c.getBoundingClientRect().top + scrollY - 58); })()`],
  // Home tools that open a sheet or a Home slide: tap the chip on Home
  'bhFreeNotes': ['index.html', HOME('bhFreeNotes')],
  'bhUpiChip': ['index.html', HOME('bhUpiChip')],
  'bhQpChip': ['index.html', HOME('bhQpChip')],
  'bhThemeChip': ['index.html', HOME('bhThemeChip')],
  'bhPlanChip': ['index.html', HOME('bhPlanChip')],
  'bhCdChip': ['index.html', HOME('bhCdChip')],
  'bhFactChip': ['index.html', HOME('bhFactChip')],
  'bhQuoteChip': ['index.html', HOME('bhQuoteChip')],
  'bhFreeNotesChip': ['index.html', HOME('bhFreeNotesChip')],
};
// chapters (press and hold a chapter in the Chapters sheet): ch-pu1-<n> / ch-pu2-<n>, each live chapter app scrolled to its "Start learning" grid
const CHAP_SETUP = `(function(){ var st = document.createElement('style');
  st.textContent = '#studentModalOverlay,#announcementModalOverlay,.modal-overlay,[id$="ModalOverlay"],#whatsNewBanner{display:none!important}body{overflow:auto!important}';
  document.head.appendChild(st); document.documentElement.style.scrollBehavior = 'auto';
  /* the "Start learning" grid (6 ways to study) fills the lower screen, just above the bottom bar, with the cards above it */
  var g = document.querySelector('.hs-grid'), nav = document.querySelector('.hs-nav, .bottom-nav, nav');
  if (g) { var nb = nav && getComputedStyle(nav).position === 'fixed' ? nav.getBoundingClientRect().height : 0;
    window.scrollTo(0, Math.max(0, g.getBoundingClientRect().bottom + scrollY - (innerHeight - nb - 14))); }
  else window.scrollTo(0, 0); })()`;
(function(){
  const vm = require('vm'), box = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'baio-chapters.js'), 'utf8'), box);
  (box.window.BAIO_CHAPTERS || []).forEach(c => {
    if (!c.live || !/^PUC-[12]$/.test(c.puc)) return;
    const n = (String(c.num).match(/\d+/) || [''])[0];
    SHOTS['ch-' + (c.puc === 'PUC-1' ? 'pu1' : 'pu2') + '-' + n] = [c.href + (c.href.endsWith('/') ? 'index.html' : ''), CHAP_SETUP];
  });
})();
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
