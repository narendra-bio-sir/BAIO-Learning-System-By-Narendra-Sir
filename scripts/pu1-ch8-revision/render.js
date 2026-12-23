/* Renders the Ch8 revision-class deck to pu1-ch8-assets/revision/slide-NN.jpg (1920x1080) and writes deck.json
   (slide titles, part times and speaker notes for the app and pptx.js).
   Run from the repo root: NODE_PATH=/opt/node22/lib/node_modules node scripts/pu1-ch8-revision/render.js [n,n,…] */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const { PARTS, SLIDES } = require('./deck.js');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'pu1-ch8-assets', 'revision');
const plain = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
(async () => {
  const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
  fs.mkdirSync(OUT, { recursive: true });
  const srv = require('../pu1-ch19/serve.js')(), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const D = SLIDES.map((s, i) => Object.assign({}, s, { n: i + 1, total: SLIDES.length, parts: PARTS }));
  await p.goto(srv.url + 'scripts/pu1-ch8-revision/slides.html'); await p.evaluate(() => document.fonts.ready);
  const log = [];
  for (const s of D){
    if (only && !only.includes(s.n)) continue;
    const file = path.join(OUT, 'slide-' + String(s.n).padStart(2, '0') + '.jpg');
    if (s.type === 'cover' || s.type === 'close'){
      const q = await b.newPage({ viewport: { width: 1920, height: 1080 } });
      await q.goto(srv.url + 'scripts/pu1-ch8-revision/cover.html' + (s.type === 'close' ? '?close' : ''), { waitUntil: 'networkidle' });
      await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(300);
      await q.screenshot({ path: file, type: 'jpeg', quality: 86 }); await q.close();
      continue;
    }
    const r = await p.evaluate(s => window.renderSlide(s), s);
    await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
    await p.screenshot({ path: file, type: 'jpeg', quality: 86 });
    log.push(s.n + ':' + r.f + (r.shrunk ? 'v' : ''));
  }
  await b.close(); srv.close();
  console.log('rendered', only ? only.length : D.length, 'slides.', log.length ? 'Shrunk: ' + log.join('; ') : 'No text shrinking.');
  const title = s => s.type === 'cover' ? 'Cover' : s.type === 'close' ? 'Thank you' : s.type === 'part' ? 'Part ' + s.part + ': ' + s.pinfo.title
    : s.type === 'recall' ? 'Recall round ' + s.round + (s.ans ? ': answers' : '') : s.type === 'pyq' ? s.ex + ' PYQ' + (s.ans ? ': answer' : '')
    : s.type === 'rapid' ? 'Rapid fire' + (s.ans ? ': answers' : '') : plain(s.title + ' ' + (s.hl || ''));
  const notes = s => {
    let t = '[' + s.at + ' · ' + (s.min < 1 ? Math.round(s.min * 60) + ' sec' : s.min + ' min') + '] ' + s.note;
    if (s.type === 'pyq' && s.ans) t += ' Correct option: ' + 'ABCD'[s.a] + ' (' + plain(s.o[s.a]) + '). ' + plain(s.x);
    if ((s.type === 'recall' || s.type === 'rapid') && !s.ans) t += ' Answers: ' + D[s.n].as.map((a, i) => (i + 1) + ') ' + plain(a)).join('  ');
    return t;
  };
  fs.writeFileSync(path.join(OUT, 'deck.json'), JSON.stringify({ title: 'Cell: The Unit of Life · 1-hour revision class', minutes: 60,
    parts: PARTS.map(p => ({ n: p.n, title: p.title, from: p.from, to: p.to, mins: p.mins, slide: D.findIndex(s => s.type === 'part' && s.part === p.n) })),
    slides: D.map(s => ({ t: title(s), at: s.at, notes: notes(s) })) }, null, 1));
})();
