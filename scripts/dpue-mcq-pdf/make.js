// DPUE CET MCQs as BAIO-branded PDFs: one per chapter plus one with all chapters.
// Questions come from dpue-mcq/chNN.js (the same data as dpue-cet-mcq.html), figures from dpue-mcq/img/.
// Each PDF has the questions, then the DPUE answer key.
// Writes to $OUT, default ../BAIO-Media/exam-corner/dpue-cet-mcq (publish them in the BAIO-Media repo; PDFs are gitignored here).
// Run: node scripts/dpue-mcq-pdf/make.js          (II PUC)
//      CLS=pu1 node scripts/dpue-mcq-pdf/make.js  (I PUC: dpue-mcq/pu1/, writes exam-corner/dpue-cet-mcq-pu1/dpue-cet-mcq-pu1-*.pdf)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const PU1 = process.env.CLS === 'pu1';
const DIR = PU1 ? 'dpue-mcq/pu1' : 'dpue-mcq', CLASS = PU1 ? 'I PUC' : 'II PUC', FP = PU1 ? 'dpue-cet-mcq-pu1' : 'dpue-cet-mcq';
const MISSING = PU1 ? 'Chapters 5 (Morphology of Flowering Plants) and 8 (Cell: The Unit of Life) are not in the material yet.' : 'Chapter 5 (Molecular Basis of Inheritance) is not in the material yet.';
const OUT = process.env.OUT || path.join(ROOT, '..', 'BAIO-Media', 'exam-corner', FP);
const ctx = {window: {}};
const files = fs.readdirSync(path.join(ROOT, DIR)).filter(f => /^ch\d\d\.js$/.test(f)).sort();
files.forEach(f => vm.runInNewContext(fs.readFileSync(path.join(ROOT, DIR, f), 'utf8'), ctx));
const D = ctx.window[PU1 ? 'DPUE_MCQ1' : 'DPUE_MCQ'], CHS = Object.keys(D).map(Number).sort((a, b) => a - b);
const b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const LOGO = b64('icon-192.png', 'image/png'), APPQR = b64('qr-code.png', 'image/png');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LINK = 'narendra-bio-sir.github.io/BAIO-Learning-System-By-Narendra-Sir/dpue-cet-mcq.html' + (PU1 ? '?class=pu1' : '');

const css = `
@page{size:A4}
*{box-sizing:border-box}
body{font-family:'Noto Serif','DejaVu Serif',Georgia,serif;font-size:10.2pt;line-height:1.3;color:#111;margin:0}
.wm{position:fixed;left:0;top:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:50}
.wm div{transform:rotate(-38deg);text-align:center;font-family:'DejaVu Sans',Arial,sans-serif;font-weight:800;color:rgba(14,107,79,.08);white-space:nowrap;line-height:1.05}
.wm b{display:block;font-size:92pt;letter-spacing:10px}.wm span{display:block;font-size:34pt;letter-spacing:5px}
.brand{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:9px;background:linear-gradient(120deg,#0B6F5E,#0F8F7A 60%,#14B8A6);color:#fff;margin-bottom:7px}
.brand img{width:38px;height:38px;border-radius:9px;flex:none;border:2px solid rgba(255,255,255,.7)}
.brand .bt{flex:1;min-width:0;font-family:'DejaVu Sans',Arial,sans-serif}
.brand .bt b{display:block;font-size:13.5pt;letter-spacing:.3px}.brand .bt small{display:block;font-size:8.6pt;opacity:.92}
.brand .tg{font:800 9pt 'DejaVu Sans',Arial,sans-serif;background:#FFD23F;color:#3A2600;border-radius:99px;padding:4px 10px;white-space:nowrap}
.hd{text-align:center;border-bottom:2px solid #111;padding-bottom:5px;margin-bottom:7px}
.hd .t0{font-size:9.2pt;letter-spacing:.3px}
.hd .t1{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:14pt;margin-top:2px}
.hd .t2{font-weight:700;font-size:11pt;margin-top:1px}
.ch{break-before:page}
.set{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:11pt;color:#0B6F5E;margin:8px 0 3px;border-bottom:1.5px solid #0B6F5E;padding-bottom:2px;break-after:avoid}
.q{display:flex;gap:6px;margin:3px 0 6px;page-break-inside:avoid;position:relative;z-index:1}
.q .n{width:28px;flex:none;font-weight:700}
.q .b{flex:1;min-width:0}
.q p{margin:0 0 2px}
.op{display:grid;gap:1px 18px;margin:2px 0 0}
.op.c4{grid-template-columns:repeat(4,minmax(0,1fr))}.op.c2{grid-template-columns:repeat(2,minmax(0,1fr))}.op.c1{grid-template-columns:1fr}
.op span{min-width:0}
.fig{text-align:center;margin:3px 0 4px}.fig img{max-width:110mm;max-height:56mm}
table{border-collapse:collapse;font-size:9.2pt;margin:3px 0}
td,th{border:1px solid #666;padding:2px 6px;vertical-align:top;text-align:left}
th{background:#E8F3EF}
table.ak{width:100%;page-break-inside:auto}table.ak td{text-align:center;padding:2px 3px;font-size:9.2pt;width:10%}table.ak b{color:#0B6F5E}
h2{font-family:'DejaVu Sans',Arial,sans-serif;font-size:12pt;margin:12px 0 5px;color:#0B6F5E;border-bottom:1.5px solid #0B6F5E;padding-bottom:3px;break-after:avoid}
.key{break-before:page}
.src{font-size:8.6pt;color:#444;margin-top:6px}
.toc{width:100%}.toc td{font-size:10pt}
.promo{margin-top:10px;display:flex;gap:12px;align-items:center;border:2px solid #0F8F7A;border-radius:10px;padding:9px 12px;page-break-inside:avoid;font-family:'DejaVu Sans',Arial,sans-serif}
.promo img{width:74px;height:74px;flex:none}
.promo b{font-size:12pt;color:#0B6F5E;display:block}
.promo p{margin:2px 0 0;font-size:8.6pt;line-height:1.38}
`;
const L = (q) => q.u ? 'ABCD' : 'abcd';
// Bold the first row only when it reads like a header (short plain words, no item markers).
const isHead = r => r.every(c => { c = String(c).trim(); return c.length <= 30 && /^[A-Za-z][A-Za-z ()\-\u2013]*$/.test(c) && !/^(\(?[ivx]+\)|\(?[a-zA-Z][.)])\s/.test(c); });
function stem(blocks) {
  let h = '', rows = [];
  const flush = () => { if (rows.length) { const hd = isHead(rows[0]); h += '<table>' + rows.map((r, i) => '<tr>' + r.map(c => `<td${i === 0 && hd ? ' style="font-weight:700;background:#E8F3EF"' : ''}>${esc(c)}</td>`).join('') + '</tr>').join('') + '</table>'; rows = []; } };
  blocks.forEach(b => { if (Array.isArray(b)) rows.push(b); else { flush(); h += `<p>${esc(b)}</p>`; } });
  flush();
  return h;
}
function opts(q) {
  const lab = L(q);
  if (q.c) return '<table><tr><th></th>' + q.c.map(c => `<th>${esc(c)}</th>`).join('') + '</tr>' +
    q.o.map((o, i) => `<tr><td><b>(${lab[i]})</b></td>${o.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') + '</table>';
  const m = Math.max(...q.o.map(o => String(o).length));
  const cls = m <= 16 ? 'c4' : m <= 40 ? 'c2' : 'c1';
  return `<div class="op ${cls}">${q.o.map((o, i) => `<span>(${lab[i]}) ${esc(o)}</span>`).join('')}</div>`;
}
const qHtml = (q) => `<div class="q"><span class="n">${q.n}.</span><div class="b">${stem(q.q)}${q.img ? `<div class="fig"><img src="${b64(DIR + '/img/' + q.img, 'image/jpeg')}"></div>` : ''}${opts(q)}</div></div>`;
function keyTable(qs) {
  const rows = [];
  for (let i = 0; i < qs.length; i += 10) {
    const s = qs.slice(i, i + 10);
    rows.push('<tr>' + s.map(q => `<td>${q.n}. <b>${L(q)[q.a]}</b></td>`).join('') + '<td></td>'.repeat(10 - s.length) + '</tr>');
  }
  return `<table class="ak">${rows.join('')}</table>`;
}
const total = (c) => D[c].s.reduce((a, s) => a + s.q.length, 0);
const brand = (tag) => `<div class="brand"><img src="${LOGO}"><div class="bt"><b>BAIO Learning System</b><small>Biology by Narendra Sir · DPUE CET MCQs · free in the BAIO app</small></div><span class="tg">${tag}</span></div>`;
const head = (c) => `<div class="hd"><div class="t0">DPUE Karnataka · 2026-27 Biology CET material · ${CLASS}</div><div class="t1">Chapter ${c}: ${esc(D[c].t)}</div><div class="t2">Chapter-wise MCQs · ${total(c)} questions</div></div>`;
const promo = `<div class="promo"><img src="${APPQR}"><div><b>Practise these MCQs in the BAIO app</b><p>Tap an answer and see right away if it is correct, track your score for every chapter and retry the ones you got wrong. Free, with notes, NEET and KCET PYQs and mock tests by Narendra Sir.<br>${LINK}</p></div></div>`;
const src = `<p class="src">Typed from the DPUE Karnataka 2026-27 ${CLASS} Biology CET material (chapter-wise MCQs) for practice. Answers follow the DPUE answer key${PU1 ? " (a few clear key errors are corrected)" : ""}. Questions the material marks as rationalised (no longer in the syllabus) are left out; numbers follow the material.</p>`;
function chapter(c, first) {
  const sets = D[c].s;
  const body = sets.map(s => (s.name ? `<div class="set">${esc(s.name)}</div>` : '') + s.q.map(qHtml).join('\n')).join('');
  const keys = sets.map(s => (s.name ? `<div class="set">${esc(s.name)}</div>` : '') + keyTable(s.q)).join('');
  return `<div class="${first ? '' : 'ch'}">${brand('DPUE CET · CH ' + c)}${head(c)}${body}</div><div class="key">${brand('ANSWER KEY · CH ' + c)}<h2>Answer key · Chapter ${c}: ${esc(D[c].t)}</h2>${keys}${src}${promo}</div>`;
}
const doc = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wm"><div><b>BAIO</b><span>NARENDRA SIR</span></div></div>${body}</body></html>`;
const pad = (c) => (c < 10 ? '0' : '') + c;

(async () => {
  const {chromium} = require('playwright');
  fs.mkdirSync(OUT, {recursive: true});
  const b = await chromium.launch();
  const jobs = CHS.map(c => ({file: `${FP}-ch${pad(c)}.pdf`, html: doc(chapter(c, true)), label: `Chapter ${c}: ${D[c].t}`}));
  const all = CHS.reduce((a, c) => a + total(c), 0);
  const toc = `${brand('DPUE CET · ALL CHAPTERS')}<div class="hd"><div class="t0">DPUE Karnataka · 2026-27 Biology CET material · ${CLASS}</div><div class="t1">DPUE CET MCQs · All chapters</div><div class="t2">${all.toLocaleString('en-IN')} chapter-wise MCQs with answer keys</div></div>
<table class="toc"><tr><th>Ch</th><th>Chapter</th><th>MCQs</th></tr>${CHS.map(c => `<tr><td>${c}</td><td>${esc(D[c].t)}</td><td>${total(c)}</td></tr>`).join('')}</table>
<p class="src">${MISSING} Each chapter has its questions and then its answer key.</p>${src}${promo}`;
  jobs.push({file: `${FP}-all-chapters.pdf`, html: doc(toc + CHS.map(c => chapter(c, false)).join('')), label: 'All chapters'});
  for (const j of jobs) {
    const p = await b.newPage();
    await p.setContent(j.html, {waitUntil: 'load'});
    const file = path.join(OUT, j.file);
    await p.pdf({path: file, format: 'A4', printBackground: true, margin: {top: '10mm', bottom: '13mm', left: '13mm', right: '13mm'},
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:8px Arial,sans-serif;color:#0B6F5E;padding:0 13mm;display:flex;justify-content:space-between"><span><b>BAIO Learning System · Narendra Sir</b> · DPUE CET MCQs · ${CLASS} · ${esc(j.label)}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`});
    await p.close();
    console.log('wrote', j.file, Math.round(fs.statSync(file).size / 1024) + ' KB');
  }
  await b.close();
})();
