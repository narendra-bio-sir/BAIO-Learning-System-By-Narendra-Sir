const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
/* Topics-to-practise sheets for the Sharp revision tests: node build.js <out-dir>
   Reads only the section counts and choices from ../tests/<id>.js (gitignored) for the blueprint tables; no question text.
   Publish: copy the PDFs (booklet sharp-revision-tests-topics.pdf and <id>-topics.pdf) to BAIO-Media/class-tests/topics/ */
const OUT = path.resolve(process.argv[2] || path.join(__dirname, 'out')); fs.mkdirSync(OUT, { recursive: true });
const TESTS = path.join(__dirname, '..', 'tests') + '/';
const D = require('./data.js');

/* blueprint rows from the paper structure only (counts and choices, never question text) */
function bp(id) {
  const T = require(TESTS + id + '.js');
  return T.SECTIONS.map(s => {
    const ans = s.answer === 'all' ? s.qs.length : s.answer;
    const kind = s.type === 'mcq' ? 'Multiple choice questions (MCQ)' : s.type === 'fib' ? 'Fill in the blanks' :
      s.each === 2 ? 'Short answer: 3 to 5 sentences' : s.each === 3 ? 'Short answer: 40 to 80 words' : 'Long answer';
    return { m: s.each, kind, given: s.qs.length, ans, tot: ans * s.each, all: s.answer === 'all' };
  });
}
const mk = m => m === 1 ? '1 mark' : m + ' marks';
const table = rows => {
  const g = rows.reduce((a, r) => a + r.given, 0), a = rows.reduce((x, r) => x + r.ans, 0), t = rows.reduce((x, r) => x + r.tot, 0);
  return `<table class="bp"><tr><th>Question type</th><th>Marks each</th><th>Questions given</th><th>You answer</th><th>Marks</th></tr>
${rows.map(r => `<tr><td class="l">${r.kind}</td><td><span class="pill m${r.m}">${mk(r.m)}</span></td><td>${r.given}</td><td>${r.all ? 'All ' + r.ans : 'Any ' + r.ans}</td><td><b>${r.ans} × ${r.m} = ${r.tot}</b></td></tr>`).join('')}
<tr class="tot"><td class="l">Total</td><td></td><td>${g}</td><td>${a}</td><td>${t} marks</td></tr></table>`;
};
const CSS = fs.readFileSync(path.join(__dirname, 'style.css'), 'utf8');
const QB = (qb, five = true, cov = false) => `<div class="qb"><div class="ic">📘</div><div><b>All questions come from the PUE Question Bank.</b> Every question in ${cov ? 'these tests' : 'this test'} is taken from the
<b>I PUC Biology Question Bank 2026-27 (Department of PUE)</b>. So solve the question bank questions of <b>${qb}</b>: ${five ? 'MCQs, fill in the blanks, 2-mark, 3-mark and 5-mark questions' : 'MCQs, fill in the blanks, 2-mark and 3-mark questions'}.</div></div>`;
const foot = n => `<div class="ft"><span>BAIO Learning System by Narendra Sir</span><span>Section Sharp · I PUC Biology · 2026-27${n ? ' · ' + n : ''}</span></div>`;

function page(t, i) {
  const rows = bp(t.id);
  const five = rows.some(r => r.m === 5);
  return `<div class="pg">
<div class="hd"><div><div class="k">REVISION TEST ${t.rn} · I PUC BIOLOGY · SECTION SHARP</div><h1>${t.em} ${t.title}</h1><div class="s">Topics to practise · ${t.portion}</div></div>
<div class="bd">📅 ${t.short}<small>2027</small></div></div>
<div class="meta"><span>📅 ${t.date}</span><span>⏱ Time: 30 minutes</span><span>🎯 Max. marks: 20</span></div>
${QB(t.qb, five)}
<h2>📝 Question paper at a glance</h2>
${table(rows)}
<div class="bpn">Part A (1-mark questions) is compulsory. ${five ? 'Then answer any 2 of the 2-mark, any 2 of the 3-mark and any 1 of the 5-mark questions.' : 'This chapter has no 5-mark question: answer any 3 of the 2-mark and any 3 of the 3-mark questions.'}</div>
<h2>📚 Topics to practise</h2>
<div class="grid">${t.topics.map((x, k) => `<div class="t${t.topics.length % 2 && k === t.topics.length - 1 ? ' w' : ''}"><span class="n">${k + 1}</span><div><b>${x[0]} ${x[1]}</b><p>${x[2]}</p></div></div>`).join('')}</div>
<div class="row"><div class="box g">✍️ <b>How to prepare:</b> solve the question bank questions first, then practise these diagrams with labels: ${t.figs}.</div>
<div class="box ${t.all ? 'b' : 'r'}">${t.all ? '📖 <b>Portion:</b> ' + t.portion + '. Revise it in the 1-hour revision class before the test.' : '❌ <b>Not in this test:</b> ' + t.not}</div></div>
${foot('Page ' + (i + 2))}</div>`;
}

function cover() {
  const A = bp('pu1-ch9-p1'), B = bp('pu1-ch10');
  return `<div class="pg cv">
<div class="hd big"><div><div class="k">I PUC BIOLOGY · SECTION SHARP · 2026-27</div><h1>📚 Revision Tests ${D[0].rn} to ${D[D.length - 1].rn}</h1><div class="s">Topics to practise · Question bank · Simple blueprint · Dates</div></div><div class="bd">📅 2 to 30<small>January 2027</small></div></div>
<div class="meta"><span>⏱ 30 minutes each</span><span>🎯 20 marks each</span><span>📘 From the PUE Question Bank</span></div>
${QB('each chapter', true, true)}
<h2>🗓️ Test dates</h2>
<table class="sc"><tr><th>Test</th><th>Date</th><th>Chapter and portion</th><th>Pattern</th></tr>
${D.map(t => `<tr><td><b>${t.rn}</b></td><td class="l nw">${t.date.replace(/ 2027$/, '')}</td><td class="l">${t.title.replace(/^.*? · /, s => s)}</td><td>${bp(t.id).some(r => r.m === 5) ? 'A' : 'B'}</td></tr>`).join('')}</table>
<h2>📝 Blueprint (the same for every test of a pattern)</h2>
<div class="two"><div><div class="pt">Pattern A · Ch 9, 11, 12, 19, 5</div>${table(A)}</div><div><div class="pt">Pattern B · Ch 10, 2, 6, 18 + 1</div>${table(B)}</div></div>
<div class="msg"><div class="h">📲 How to use this booklet</div>Each test has its own page with the topics to practise. Solve the question bank questions of that chapter, practise the labelled diagrams, and revise in the 1-hour class before the test. Draw neat, labelled diagrams: unlabelled diagrams get no marks.<br>💪 <b>All the best!</b> – Narendra Sir</div>
${foot('Page 1')}</div>`;
}

const html = b => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${b}</body></html>`;
(async () => {
  const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 794, height: 1123 } });
  const all = [cover(), ...D.map(page)];
  const check = async label => { const o = await p.evaluate(() => [...document.querySelectorAll('.pg')].map(g => g.scrollHeight - g.clientHeight)); if (o.some(v => v > 1)) console.log('OVERFLOW', label, o); };
  fs.writeFileSync(path.join(OUT, 'all.html'), html(all.join('\n')));
  await p.goto('file://' + path.join(OUT, 'all.html')); await p.waitForTimeout(500); await check('all');
  await p.pdf({ path: path.join(OUT, 'sharp-revision-tests-topics.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  for (let i = 0; i < D.length; i++) {
    const t = D[i], f = path.join(OUT, t.id + '.html');
    fs.writeFileSync(f, html(page(t, i).replace(/ · Page \d+/, '')));
    await p.goto('file://' + f); await p.waitForTimeout(250); await check(t.id);
    await p.pdf({ path: path.join(OUT, t.id + '-topics.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
    if (i === 0 || i === 8) await p.screenshot({ path: path.join(OUT, 'shot-' + t.id + '.png'), fullPage: false });
  }
  await p.goto('file://' + path.join(OUT, 'all.html')); await p.screenshot({ path: path.join(OUT, 'shot-cover.png'), clip: { x: 0, y: 0, width: 794, height: 1123 } });
  await br.close(); console.log('done');
})();
