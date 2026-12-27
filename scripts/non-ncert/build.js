/* Build pyq/pyq-non-ncert.js: NEET and KCET Biology PYQs (already in the app) that are not in the current NCERT book.
   decisions.txt: id|k|note, one per line. k = b (beyond NCERT: never in the NCERT textbook),
   d (deleted: in the NCERT book before the 2023 syllabus cut, removed since), or
   h:<where> (hidden in NCERT: the answer is printed only in a figure label (fig), a unit-opening
   biography (bio), a chapter summary (sum), a box (box) or an NCERT table (tab), not in the running text).
   Figure labels were found by OCR of the 2026-27 NCERT PDFs (tesseract --psm 11), since they are not in the text layer.
   How the list was made: every Biology PYQ was screened for words, terms and numbers that the
   2026-27 NCERT Class 11 and 12 text never uses, and for topics cut in 2023; each flagged question was then read by hand.
   Usage: node scripts/non-ncert/build.js */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', '..');
global.window = {};
for (const f of ['pyq-kcet', 'pyq-kcet-papers', 'pyq-neet', 'pyq-neet-papers', 'pyq-neet-old']) require(path.join(R, 'pyq', f + '.js'));
const byId = {};
for (const q of window.PYQ) if ((q.s || 'bio') === 'bio') byId[q.id] = q;
const out = [];
for (const line of fs.readFileSync(path.join(__dirname, 'decisions.txt'), 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const [id, kw, ...rest] = line.split('|'); const n = rest.join('|').trim();
  const [k, w] = kw.split(':');
  const q = byId[id];
  if (!q) throw new Error('unknown PYQ id ' + id);
  if (!/^[bdh]$/.test(k) || (k === 'h') !== /^(fig|bio|sum|box|tab)$/.test(w || '') || !n) throw new Error('bad line ' + line);
  const e = {id, k, n, ex: q.ex || 'KCET', y: q.y, pl: q.pl || ((q.ex || 'KCET') + ' ' + q.y), qn: q.n, ch: q.ch, q: q.q, o: q.o, a: q.a};
  for (const f of ['ol', 'img', 'x', 'src', 'qi', 'qw', 'qh']) if (q[f] != null) e[f] = q[f];
  if (w) e.w = w;
  out.push(e);
}
// Whole chapters removed from NCERT in 2023: their questions are left out of the PYQ practice (see
// scripts/neet-pyq/build_old.py) but belong in the Deleted syllabus section. Read from the typed papers (tag X-<topic>).
const DROPPED = {
  rio: ['del-rio', 'Reproduction in Organisms was a whole chapter of NCERT Class 12 until the 2023 syllabus cut, which removed it.'],
  food: ['del-food', 'Strategies for Enhancement in Food Production was a whole chapter of NCERT Class 12 until the 2023 syllabus cut, which removed it.'],
  env: ['del-env', 'Environmental Issues was a whole chapter of NCERT Class 12 until the 2023 syllabus cut, which removed it.'],
  tp: ['del-tp', 'Transport in Plants was a whole chapter of NCERT Class 11 until the 2023 syllabus cut, which removed it.'],
  mn: ['del-mn', 'Mineral Nutrition was a whole chapter of NCERT Class 11 until the 2023 syllabus cut, which removed it.'],
  dig: ['del-dig', 'Digestion and Absorption was a whole chapter of NCERT Class 11 until the 2023 syllabus cut, which removed it.']};
const OLD = path.join(R, 'scripts', 'neet-pyq', 'old');
for (const f of fs.readdirSync(OLD).filter(f => f.endsWith('.json')).sort()) {
  const P = JSON.parse(fs.readFileSync(path.join(OLD, f), 'utf8'));
  for (const r of P.qs) {
    const m = /^X-(\w+)$/.exec(r.tag); if (!m) continue;
    if (!DROPPED[m[1]]) throw new Error('unknown dropped topic ' + r.tag);
    const e = {id: P.pk + '-' + r.s[0] + r.n, k: 'd', n: DROPPED[m[1]][1], ex: P.ex, y: P.y, pl: P.pl, qn: r.n, ch: DROPPED[m[1]][0], q: r.q, o: r.o, a: r.a, src: 'baio', dropped: 1};
    if (r.img) e.img = r.img; if (r.x) e.x = r.x;
    out.push(e);
  }
}
// figs.txt: id|picture|caption. The NCERT figure (or biography page) behind a question, with the answer's label
// highlighted; pictures are pyq-assets/ncert-hl/<picture>.webp, made from the NCERT page renders.
for (const line of fs.readFileSync(path.join(__dirname, 'figs.txt'), 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const [id, pic, cap] = line.split('|').map(t => (t || '').trim());
  const e = out.find(x => x.id === id);
  if (!e || !pic || !cap) throw new Error('bad figs.txt line ' + line);
  if (!fs.existsSync(path.join(__dirname, '..', '..', 'pyq-assets', 'ncert-hl', pic + '.webp'))) throw new Error('missing picture ' + pic);
  e.nf = 'pyq-assets/ncert-hl/' + pic + '.webp?v=2';  /* bump v when the pictures are re-made */ e.nfc = cap;
}
const ORD = {KCET: 0, NEET: 1};
// Removed whole chapters go after the current ones, Class 11 before Class 12.
const DR = {'del-tp': 1, 'del-mn': 2, 'del-dig': 3, 'del-rio': 4, 'del-food': 5, 'del-env': 6};
out.sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : 0) || (DR[a.ch] || 0) - (DR[b.ch] || 0) || a.ch.localeCompare(b.ch, 'en', {numeric: true}) || ORD[a.ex] - ORD[b.ex] || a.y - b.y || a.qn - b.qn);
// Paper-wise source analysis (window.NONNCERT_PAPERS): every Biology question of each paper, sorted into
// paragraph text, figure label, unit biography, summary, beyond NCERT and deleted. Questions the app leaves out
// (topics dropped from the syllabus; for KCET also grace questions) count as deleted. dg = questions that show a
// diagram or graph, or are answered from a figure label.
const TOT = {'NEET 2013': 90, 'AIPMT 2014': 90, 'AIPMT 2015': 90, 'NEET-I 2016': 90, 'NEET-II 2016': 90, 'AIPMT 2015 (Re-exam)': 90, 'NEET 2017': 90, 'NEET 2018': 90, 'NEET 2019': 90,
  'NEET 2019 (Odisha)': 90, 'NEET 2020': 90, 'NEET 2021': 100, 'NEET 2022': 100,
  'NEET 2023': 100, 'NEET 2024': 100, 'NEET 2025': 90, 'NEET 2026': 90, 'RE-NEET 2026': 90};
const KIND = {}; for (const e of out) if (!e.dropped) KIND[e.id] = e.k + (e.w ? ':' + e.w : '');
const DIAG = /\b(figure|fig\.|diagram|diagrams|graph|curve)\b/i;
const PP = {};
for (const q of Object.values(byId)) {
  const ex = q.ex || 'KCET', pl = q.pl || (ex + ' ' + q.y);
  const p = PP[pl] = PP[pl] || {pl, ex, y: q.y, tot: TOT[pl] || (ex === 'KCET' ? 60 : 0), app: 0, para: 0, fig: 0, bio: 0, sum: 0, box: 0, tab: 0, b: 0, d: 0, dg: 0};
  if (!p.tot) throw new Error('no question count for ' + pl);
  const k = KIND[q.id] || '';
  p.app++;
  if (k === 'b' || k === 'd') p[k]++; else if (k) p[k.split(':')[1]]++; else p.para++;
  if (q.img || /class="qf"/.test(q.q) || DIAG.test(String(q.q).replace(/<[^>]+>/g, ' ')) || k === 'h:fig') p.dg++;
}
const papers = Object.values(PP).map(p => Object.assign(p, {left: p.tot - p.app}))
  .sort((a, b) => ORD[b.ex] - ORD[a.ex] || a.y - b.y || a.pl.localeCompare(b.pl));
if (papers.some(p => p.left < 0)) throw new Error('more questions than the paper has');
const js = '/* BAIO · NEET & KCET Biology PYQs that are not in the current NCERT book (2026-27 reprint).\n'
  + '   k = "b": beyond NCERT (never in the textbook) · k = "d": in NCERT before the 2023 syllabus cut, removed since.\n'
  + '   k = "h": hidden in NCERT, answer only in a figure label, unit biography, summary, box or table (w = fig/bio/sum/box/tab).\n'
  + '   n = what NCERT does and does not say; nf/nfc = NCERT figure with the answer highlighted, and its caption. Generated by scripts/non-ncert/build.js from scripts/non-ncert/decisions.txt. */\n'
  + 'window.NONNCERT = ' + JSON.stringify(out, null, 0).replace(/\},\{"id"/g, '},\n{"id"') + ';\n'
  + '/* One row per paper: tot = Biology questions in the paper, app = in BAIO, left = left out (dropped topics / grace),\n'
  + '   para = answered from NCERT paragraphs, fig/bio/sum/box/tab = hidden in NCERT, b = beyond NCERT, d = deleted topic, dg = diagram-based. */\n'
  + 'window.NONNCERT_PAPERS = ' + JSON.stringify(papers).replace(/\},\{"pl"/g, '},\n{"pl"') + ';\n';
fs.writeFileSync(path.join(R, 'pyq', 'pyq-non-ncert.js'), js);
console.log(out.length, 'questions (' + out.filter(e => e.dropped).length + ' from removed chapters):', out.filter(e => e.k === 'b').length, 'beyond NCERT,', out.filter(e => e.k === 'd').length, 'deleted topics,', out.filter(e => e.k === 'h').length, 'hidden in NCERT');
