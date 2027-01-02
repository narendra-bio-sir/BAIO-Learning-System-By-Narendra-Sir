/* Renders one revision-class deck (decks/<id>.js) to <chap>-assets/revision/<id>/slide-NN.jpg (1920x1080) and writes deck.json there
   (titles, part times, speaker notes and page details for revision-class.html and pptx.js).
   Run from the repo root: NODE_PATH=/opt/node22/lib/node_modules node scripts/revision-class/render.js <id> [n,n,…] */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const id = process.argv[2]; if (!id) { console.error('usage: render.js <deck id>'); process.exit(1); }
const { META: M, PARTS, SLIDES } = require('./decks/' + id + '.js');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, M.chap + '-assets', 'revision', id);
const plain = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const CFG = { chap: M.chap, kick: 'PU-I BIOLOGY · CHAPTER ' + M.n + ' · REVISION CLASS' + (M.part ? ' · ' + M.part.toUpperCase() : ''), ref: M.ref || ('NCERT Biology Class XI, Chapter ' + M.n) };
(async () => {
  const only = process.argv[3] ? process.argv[3].split(',').map(Number) : null;
  fs.mkdirSync(OUT, { recursive: true });
  const srv = require('../pu1-ch19/serve.js')(), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const D = SLIDES.map((s, i) => Object.assign({}, s, { n: i + 1, total: SLIDES.length, parts: PARTS }));
  await p.goto(srv.url + 'scripts/revision-class/slides.html'); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(c => window.setCfg(c), CFG);
  const cover = { chap: M.chap, n: M.n, t1: M.t1, t2: M.t2, sub: M.coverSub, tag: M.coverTag, fig: M.coverFig, chips: M.chips, next: M.next, big: M.big };
  const log = [];
  for (const s of D){
    if (only && !only.includes(s.n)) continue;
    const file = path.join(OUT, 'slide-' + String(s.n).padStart(2, '0') + '.jpg');
    if (s.type === 'cover' || s.type === 'close'){
      const q = await b.newPage({ viewport: { width: 1920, height: 1080 } });
      await q.goto(srv.url + 'scripts/revision-class/cover.html?c=' + encodeURIComponent(JSON.stringify(cover)) + (s.type === 'close' ? '&close' : ''), { waitUntil: 'networkidle' });
      await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(300);
      await q.screenshot({ path: file, type: 'jpeg', quality: 86 }); await q.close();
      continue;
    }
    const r = await p.evaluate(s => window.renderSlide(s), s);
    await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
    log.push(s.n + ':' + r.f + (r.shrunk ? 'v' : ''));
  }
  await b.close(); srv.close();
  console.log(id + ': rendered', only ? only.length : D.length, 'slides. Font sizes: ' + log.join(' '));
  const title = s => s.type === 'cover' ? 'Cover' : s.type === 'close' ? 'Thank you' : s.type === 'part' ? 'Part ' + s.part + ': ' + s.pinfo.title
    : s.type === 'recall' ? 'Recall round ' + s.round + (s.ans ? ': answers' : '') : s.type === 'pyq' ? s.ex + ' PYQ' + (s.ans ? ': answer' : '')
    : s.type === 'rapid' ? 'Rapid fire' + (s.ans ? ': answers' : '') : plain(s.title + ' ' + (s.hl || ''));
  const notes = s => {
    let t = '[' + s.at + ' · ' + (s.min < 1 ? Math.round(s.min * 60) + ' sec' : s.min + ' min') + '] ' + s.note;
    if (s.type === 'pyq' && s.ans) t += ' Correct option: ' + 'ABCD'[s.a] + ' (' + plain(s.o[s.a]) + '). ' + plain(s.x);
    if ((s.type === 'recall' || s.type === 'rapid') && !s.ans) t += ' Answers: ' + D[s.n].as.map((a, i) => (i + 1) + ') ' + plain(a)).join('  ');
    return t;
  };
  fs.writeFileSync(path.join(OUT, 'deck.json'), JSON.stringify({ id, title: M.title, sub: M.sub, part: M.part || '', date: M.date, dateLabel: M.dateLabel, minutes: 60,
    chapter: { n: M.n, name: M.name, href: M.chap + '.html' }, desc: M.desc,
    pptx: 'https://narendra-bio-sir.github.io/BAIO-Media/' + M.chap + '-assets/revision/' + id + '.pptx?v=' + (M.pptxV || 1),
    parts: PARTS.map(p => ({ n: p.n, title: p.title, from: p.from, to: p.to, mins: p.mins, slide: D.findIndex(s => s.type === 'part' && s.part === p.n) })),
    slides: D.map(s => ({ t: title(s), at: s.at, notes: notes(s) })) }, null, 1));
})();
