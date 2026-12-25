// SRN Mehta PU College Kalaburagi · I PUC Biology revision-class tests (20 marks, 30 minutes, Section SHARP), one per class day.
// Each test is a data file in tests/<id>.js (questions, answers, marking scheme, model solutions, NCERT figures). The tests/ folder is kept out of git (it holds the answers); seal.py stores each source inside its sealed file and `seal.py recover` restores it.
// Builds four documents as HTML + PDF:
//   <id>-question-paper, <id>-answer-key (answers + scheme of valuation), <id>-solutions (full model answers with diagrams),
//   <id>-blueprint (public: chapter weightage, paper design, topic and difficulty tables, computed from the data).
// The paper, key and solutions are NOT published as they are: seal.py encrypts them into BAIO-Media, and they open for
// the teacher (passcode) at once and for students only when Sir releases the test (see class-test.html). Write them to a private folder.
// Run: NODE_PATH=<node_modules with playwright> node scripts/class-tests/session-test.js <id> <private-out-dir>
const fs = require('fs'), path = require('path');
const id = process.argv[2], OUT = process.argv[3];
if (!id || !OUT) { console.error('usage: session-test.js <id> <private-out-dir>'); process.exit(1); }
const T = require('./tests/' + id + '.js'), M = T.META;
fs.mkdirSync(OUT, { recursive: true });
const FIGROOT = path.join(__dirname, '..', 'revision-class', 'figs') + '/';
/* fig 'fig-3-2' is in the test's own chapter folder; 'pu1-ch1/fig-1-1' names another chapter (combined tests) */
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(FIGROOT + (f.indexOf('/') < 0 ? M.chap + '/' : '') + f + '.jpg').toString('base64');
const TITLE = 'SRN MEHTA PU COLLEGE KALABURAGI', TEACHER = 'Narendra Sir';
/* chapters in the test: one, or several for a combined class day ({ n, name, row } each) */
const CHS = M.chs || [{ n: M.n, name: M.name, row: M.bp.row }];

/* number the questions and check every marking scheme adds up to the question's marks */
let n = 0;
T.SECTIONS.forEach(s => s.qs.forEach(q => { q.n = ++n; q.mk = s.each; q.sec = s;
  if (q.p){ const t = q.p.reduce((a, p) => a + p[1], 0); if (t !== s.each) throw new Error('Q' + q.n + ' scheme adds up to ' + t); } }));
const total = T.SECTIONS.reduce((a, s) => a + s.each * (s.answer === 'all' ? s.qs.length : s.answer), 0);
if (total !== 20) throw new Error('paper totals ' + total);
const ALL = T.SECTIONS.flatMap(s => s.qs);

const css = `@page{size:A4}*{box-sizing:border-box}
body{font-family:'Noto Serif','DejaVu Serif',Georgia,serif;font-size:11.2pt;line-height:1.32;color:#111;margin:0;background:#fff}
.hd{text-align:center;border:2px solid #111;border-radius:6px;padding:7px 8px 6px;margin-bottom:7px}
.hd .t1{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:800;font-size:19pt;letter-spacing:1px}
.hd .t2{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:12.5pt;margin-top:3px;letter-spacing:.5px}
.hd .t3{font-size:11pt;margin-top:2px}
.hd .t4{font-size:9.6pt;margin-top:1px;font-style:italic}
.meta{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #111;border-radius:4px;font-weight:700;font-size:10.8pt;margin:0 0 6px}
.meta span{padding:4px 8px;border-right:1px solid #111;text-align:center}.meta span:last-child{border-right:0}
.who{display:flex;gap:18px;font-size:10.8pt;margin:8px 0 8px}
.who span{flex:1;border-bottom:1px dotted #555;padding-bottom:2px}
.ins{font-size:10pt;border:1px solid #999;border-radius:4px;padding:4px 9px;margin-bottom:6px}
.ins ol{margin:2px 0 0 18px;padding:0}
.sec{display:flex;justify-content:space-between;align-items:baseline;font-weight:700;margin:10px 0 4px;break-after:avoid}
.sec .mk{white-space:nowrap;margin-left:10px}
.q{display:flex;gap:6px;margin:4px 0;page-break-inside:avoid}.q .n{width:26px;flex:none;font-weight:700}.q .b{flex:1}
.op{display:grid;grid-template-columns:repeat(4,auto);justify-content:start;gap:1px 26px;margin:2px 0 0}
.op.w{grid-template-columns:repeat(2,minmax(0,80mm))}
.wb{text-align:center;font-weight:700;margin:2px 0 5px}
.end{text-align:center;margin-top:14px;font-size:10pt;letter-spacing:1px}
h2{font-family:'DejaVu Sans',Arial,sans-serif;font-size:12.3pt;margin:13px 0 6px;border-bottom:1.5px solid #333;padding-bottom:3px;break-after:avoid}
table{border-collapse:collapse;width:100%;font-size:10pt;margin:4px 0}th,td{border:1px solid #555;padding:4px 6px;text-align:center;vertical-align:middle}th{background:#eee}
td.l,th.l{text-align:left}table.dt td{text-align:left;vertical-align:top}
.ka{margin:6px 0 9px;page-break-inside:avoid}.ka .qq{font-weight:700}.ka ul{margin:2px 0 0 18px;padding:0}.ka p{margin:3px 0}
.sch{font-size:9.8pt;margin:3px 0 0;padding:3px 8px;border-left:3px solid #999;background:#f6f6f6}.sch b{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.8pt}
.pts{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.4pt;font-weight:700;background:#eee;border:1px solid #999;border-radius:3px;padding:0 4px;margin-left:3px;white-space:nowrap}
.note{font-size:9.8pt;color:#333}.fig{text-align:center;margin:4px 0}.fig img{max-width:110mm;max-height:62mm}.fig div{font-size:8.8pt;color:#333}
@media screen{body{padding:14px}.op,.op.w{grid-template-columns:1fr 1fr}.fig img{max-width:100%}}
@media screen and (max-width:600px){body{font-size:15px;padding:10px}.hd .t1{font-size:20px}.hd .t2{font-size:14px}.meta{grid-template-columns:1fr 1fr;font-size:13px}.meta span:nth-child(2){border-right:0}.meta span:nth-child(-n+2){border-bottom:1px solid #111}.who{flex-wrap:wrap;gap:8px 14px}.who span{flex:1 1 40%!important}.op,.op.w{grid-template-columns:1fr}table{font-size:12.5px}.sec{flex-wrap:wrap}}`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const chLine = CHS.map(c => `Chapter ${c.n}: ${c.name}`).join(' & ') + (M.part ? ' · ' + M.part : '');
const header = sub => `<div class="hd"><div class="t1">${TITLE}</div><div class="t2">I PUC BIOLOGY · REVISION TEST${sub ? ' · ' + sub : ''}</div><div class="t3">${esc(chLine)}</div><div class="t4">Lecturer name: ${TEACHER}</div></div>
<div class="meta"><span>Date: ${M.date}</span><span>Time: 30 Minutes</span><span>Max. Marks: 20</span><span>Section: ${M.section}</span></div>`;
const doc = (title, b) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${css}</style></head><body>${b}</body></html>`;
const qline = q => `<div class="q"><span class="n">${q.n}.</span><div class="b">${q.q}${q.o ? `<div class="op${q.wide ? ' w' : ''}">${q.o.map((o, i) => `<span>${'abcd'[i]}) ${o}</span>`).join('')}</div>` : ''}</div></div>`;
const secHead = s => `<div class="sec"><span>${s.code}. ${s.title}</span><span class="mk">${s.answer === 'all' ? s.qs.length : s.answer} × ${s.each} = ${(s.answer === 'all' ? s.qs.length : s.answer) * s.each}</span></div>`;
const and = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a.join('');
const choice = T.SECTIONS.filter(s => s.answer !== 'all').map(s => s.code), allSecs = T.SECTIONS.filter(s => s.answer === 'all').map(s => s.code);

const paper = doc('Question paper', `${header('')}
<div class="who"><span>Name:</span><span style="flex:.6">Reg. No.:</span><span style="flex:.75;white-space:nowrap">Marks obtained:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ 20</span></div>
<div class="ins"><b>Instructions:</b><ol><li>${[allSecs.length ? `Answer all questions in Section${allSecs.length > 1 ? 's' : ''} ${and(allSecs)}.` : '', choice.length ? `Follow the internal choice in Section${choice.length > 1 ? 's' : ''} ${and(choice)}.` : ''].filter(Boolean).join(' ')}</li><li>Draw neat, labelled diagrams wherever necessary.</li></ol></div>
${T.SECTIONS.map(s => secHead(s) + (s.words ? `<div class="wb">( ${s.words.join(', &nbsp;')} )</div>` : '') + s.qs.map(qline).join('\n')).join('\n')}
<div class="end">✦ ✦ ✦ &nbsp; ALL THE BEST &nbsp; ✦ ✦ ✦</div>`);

const objective = ALL.filter(q => q.sec.type === 'mcq' || q.sec.type === 'fib');
const ansOf = q => q.o ? `${'abcd'[q.a]}) ${q.o[q.a]}` : q.a;
const extra = T.SECTIONS.filter(s => s.words).map(s => s.words.filter(w => !s.qs.some(q => q.a === w))).flat();
const keyTable = `<table><tr>${objective.map(q => `<th>Q${q.n}</th>`).join('')}</tr><tr>${objective.map(q => `<td>${ansOf(q)}</td>`).join('')}</tr></table>`
  + (extra.length ? `<p class="note">"${extra.join('", "')}" in the word box is the extra word.</p>` : '');
const written = T.SECTIONS.filter(s => s.type === 'sa');
const schemeOf = q => `<div class="sch"><b>SCHEME OF VALUATION (${q.mk} marks):</b> ${q.p.map(p => `${p[0]} <span class="pts">${p[1]}</span>`).join(' · ')}</div>`;

const key = doc('Answer key', `${header('ANSWER KEY')}
<h2>Sections ${T.SECTIONS.filter(s => s.type !== 'sa').map(s => s.code).join(' &amp; ')}: answers (1 mark each)</h2>${keyTable}
${written.map(s => `<h2>Section ${s.code}: ${s.each} marks each (${s.answer === 'all' ? 'all' : 'any ' + s.answer})</h2>` + s.qs.map(q => `<div class="ka"><span class="qq">${q.n}. ${q.q}</span>${schemeOf(q)}</div>`).join('\n')).join('\n')}
<p class="note">Give marks for any correct point in the student's own words. Full model answers with diagrams are in the Solutions.</p>`);

const sol = doc('Solutions', `${header('SOLUTIONS')}
<h2>Sections ${T.SECTIONS.filter(s => s.type !== 'sa').map(s => s.code).join(' &amp; ')}: answers with explanation</h2>
${objective.map(q => `<div class="ka"><span class="qq">${q.n}. ${q.q}</span><p><b>Answer: ${ansOf(q)}.</b> ${q.e}</p></div>`).join('\n')}
${written.map(s => `<h2>Section ${s.code}: model answers (${s.each} marks each)</h2>` + s.qs.map(q => `<div class="ka"><span class="qq">${q.n}. ${q.q}</span>${q.m}${q.fig ? `<div class="fig"><img src="${img(q.fig)}"><div>${q.figT}</div></div>` : ''}${schemeOf(q)}</div>`).join('\n')).join('\n')}`);

/* blueprint tables computed from the data */
const lv = { E: 'Easy (recall)', A: 'Average (understanding)', D: 'Difficult (explain, diagram)' }, obj = { E: 'Knowledge', A: 'Understanding', D: 'Application and skill' };
const topics = []; ALL.forEach(q => { let t = topics.find(x => x.t === q.tp); if (!t) topics.push(t = { t: q.tp, q: [], m: 0 }); t.q.push(q.n); t.m += q.mk; });
topics.sort((a, b) => { const k = t => t.t.split(' ')[0].split('.').map(Number); const x = k(a), y = k(b); for (let i = 0; i < 4; i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; });
const setMarks = ALL.reduce((a, q) => a + q.mk, 0);
const B = M.bp;
const bp = doc('Blueprint', `<style>h2{margin:9px 0 4px}table{font-size:9.4pt}th,td{padding:3px 5px}</style>${header('BLUEPRINT')}
<h2>Chapter${CHS.length > 1 ? 's ' + CHS.map(c => c.n).join(' and ') : ' ' + CHS[0].n} in the I PUC Biology Blue Print 2026-27</h2>
<table><tr><th class="l">Chapter</th><th>1 mark</th><th>2 marks</th><th>3 marks</th><th>5 marks</th><th>Marks</th></tr>
${CHS.map(c => `<tr><td class="l">${c.n}. ${esc(c.name)}</td>${c.row.map(x => `<td>${x || '–'}</td>`).join('')}</tr>`).join('')}</table>
<p class="note">${B.note}</p>
<h2>Question paper design</h2>
<table><tr><th>Section</th><th class="l">Type of question</th><th>Marks each</th><th>Questions set</th><th>To answer</th><th>Marks</th></tr>
${T.SECTIONS.map(s => `<tr><td>${s.code}</td><td class="l">${s.kind}</td><td>${s.each}</td><td>${s.qs.length}</td><td>${s.answer === 'all' ? 'all' : 'any ' + s.answer}</td><td>${(s.answer === 'all' ? s.qs.length : s.answer) * s.each}</td></tr>`).join('')}
<tr><th></th><th class="l">Total</th><th></th><th>${ALL.length}</th><th>${T.SECTIONS.reduce((a, s) => a + (s.answer === 'all' ? s.qs.length : s.answer), 0)}</th><th>20</th></tr></table>
<h2>Topic coverage</h2>
<table><tr><th class="l">Topic (NCERT section)</th><th>Questions</th><th>Marks set</th></tr>
${topics.map(t => `<tr><td class="l">${esc(t.t)}</td><td>${t.q.map(x => 'Q' + x).join(', ')}</td><td>${t.m}</td></tr>`).join('')}
<tr><th class="l">Total marks set (with choice)</th><th>${ALL.length}</th><th>${setMarks}</th></tr></table>
<h2>Difficulty and objectives</h2>
<table><tr><th class="l">Level</th><th>Questions</th><th>Marks set</th><th class="l">Objective</th></tr>
${['E', 'A', 'D'].map(k => { const qs = ALL.filter(q => q.lv === k); return qs.length ? `<tr><td class="l">${lv[k]}</td><td>${qs.map(q => 'Q' + q.n).join(', ')}</td><td>${qs.reduce((a, q) => a + q.mk, 0)}</td><td class="l">${obj[k]}</td></tr>` : ''; }).join('')}</table>`);

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  for (const [name, html] of [['question-paper', paper], ['answer-key', key], ['solutions', sol], ['blueprint', bp]]){
    fs.writeFileSync(path.join(OUT, `${id}-${name}.html`), html);
    const p = await b.newPage(); await p.setContent(html, { waitUntil: 'load' });
    await p.pdf({ path: path.join(OUT, `${id}-${name}.pdf`), format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '15mm', right: '15mm' } });
    await p.close();
  }
  await b.close(); console.log(id + ': built 4 documents in', OUT);
})();
