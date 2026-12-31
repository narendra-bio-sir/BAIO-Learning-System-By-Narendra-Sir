// SRN Mehta PU College Kalaburagi · I PUC Biology revision-class tests (20 marks, 30 minutes; Section SHARP, and the Prime section's revision-session papers), one per class day.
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
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(f[0] === '/' ? f : FIGROOT + (f.indexOf('/') < 0 ? M.chap + '/' : '') + f + '.jpg').toString('base64');
/* diagram-based questions: q.qfig is an NCERT crop with labels replaced by letters (qfig.py; needs NCERT_DIR = folder with keboNNN.pdf).
   The lettered figure goes in the question paper; the clean crop goes in the solutions unless q.fig names another figure. */
const QF = path.join(OUT, 'qfigs');
function makeQfig(q){
  const { execFileSync } = require('child_process');
  if (!process.env.NCERT_DIR) throw new Error('set NCERT_DIR (folder with the NCERT keboNNN.pdf files) to build figure questions');
  fs.mkdirSync(QF, { recursive: true });
  const spec = path.join(QF, q.qfig.name + '.json'); fs.writeFileSync(spec, JSON.stringify(q.qfig));
  execFileSync('python3', [path.join(__dirname, 'qfig.py'), spec, process.env.NCERT_DIR, QF]);
  fs.unlinkSync(spec);
  q.qimg = path.join(QF, q.qfig.name + '-q.jpg');
  if (!q.fig) q.fig = path.join(QF, q.qfig.name + '.jpg');
}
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
/* q.qbfig: a diagram cropped from the question bank (jpg in $QB_FIGS, never committed); shown in the paper and, unless q.fig names another figure, in the solutions */
ALL.forEach(q => { if (q.qfig) makeQfig(q);
  else if (q.qbfig){ if (!process.env.QB_FIGS) throw new Error('set QB_FIGS (folder with the question bank figure crops)'); q.qimg = path.join(process.env.QB_FIGS, q.qbfig + '.jpg'); if (!q.fig) q.fig = q.qimg; } });
/* diagram-based questions: a figure in the paper (identify / interpret), or a question that asks for a diagram, graph or flow chart */
/* optional sub-questions: q.sub = [[label, text, marks?], ...], printed one below the other (after the figure) with the marks at the right */
const subs = q => q.sub ? `<div class="sqs">${q.sub.map(([l, t, mk]) => `<div class="sq"><span class="sl">${l}</span><span class="st">${t}</span>${mk != null ? `<span class="sm">(${mk})</span>` : ''}</div>`).join('')}</div>` : '';
const qtext = q => q.q + (q.sub ? ' ' + q.sub.map(x => x[1]).join(' ') : '');
ALL.forEach(q => { q.dg = q.qimg ? 'fig' : /diagram|flow ?chart|graph/i.test(qtext(q)) ? 'draw' : ''; });
if (!ALL.some(q => q.dg)) throw new Error('no diagram question (figure to identify, or diagram to draw) in the paper');

/* annual (board) exam pattern: Part A = I (MCQ) + II (fill in the blanks), Part B = III (2 marks), Part C = IV (3 marks), Part D = V (5 marks) */
const NUM = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX'];
const LAB = s => s.type === 'mcq' ? { part: 'A', r: 'I', t: 'Select the correct alternative from the choices given below:' }
  : s.type === 'fib' ? { part: 'A', r: 'II', t: 'Fill in the blanks by choosing the appropriate word/words from those given in the brackets:' }
  : s.each === 2 ? { part: 'B', r: 'III', t: `Answer any ${NUM[s.answer]} of the following questions in 3–5 sentences each, wherever applicable:` }
  : s.each === 3 ? { part: 'C', r: 'IV', t: `Answer any ${NUM[s.answer]} of the following questions in 40–80 words each, wherever applicable:` }
  : { part: 'D', r: 'V', t: `Answer any ${NUM[s.answer]} of the following questions in about 200–250 words each, wherever applicable:` };
T.SECTIONS.forEach(s => { s.L = LAB(s); if (s.answer === 'all' && s.type === 'sa') throw new Error('written sections are answer-any in the board pattern'); });
const PARTS = [...new Set(T.SECTIONS.map(s => s.L.part))];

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
.pt{text-align:center;font-family:'DejaVu Sans',Arial,sans-serif;font-weight:800;letter-spacing:1px;margin:9px 0 2px;break-after:avoid}
.qf{margin:3px 0 1px}.qf img{display:block;max-width:100%}
.sqs{margin:2px 0 1px}.sq{display:flex;align-items:baseline;gap:4px;margin:1px 0}.sq .sl{width:20px;flex:none}.sq .st{flex:1}.sq .sm{flex:none;padding-left:8px;white-space:nowrap}.ka .qq .sqs{font-weight:700}
.end{text-align:center;margin-top:14px;font-size:10pt;letter-spacing:1px}
h2{font-family:'DejaVu Sans',Arial,sans-serif;font-size:12.3pt;margin:13px 0 6px;border-bottom:1.5px solid #333;padding-bottom:3px;break-after:avoid}
table{border-collapse:collapse;width:100%;font-size:10pt;margin:4px 0}th,td{border:1px solid #555;padding:4px 6px;text-align:center;vertical-align:middle}th{background:#eee}
td.l,th.l{text-align:left}table.dt td{text-align:left;vertical-align:top}table.mt{border-collapse:collapse;width:auto;margin:3px 0 2px;font-size:10pt}table.mt td,table.mt th{border:1px solid #999;padding:1px 8px;text-align:left}
.ka{margin:6px 0 9px;page-break-inside:avoid}.ka .qq{font-weight:700}.ka ul{margin:2px 0 0 18px;padding:0}.ka p{margin:3px 0}
.sch{font-size:9.8pt;margin:3px 0 0;padding:3px 8px;border-left:3px solid #999;background:#f6f6f6}.sch b{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.8pt}
.pts{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.4pt;font-weight:700;background:#eee;border:1px solid #999;border-radius:3px;padding:0 4px;margin-left:3px;white-space:nowrap}
.note{font-size:9.8pt;color:#333}.qbs{font-size:8.6pt;color:#555;font-style:italic;margin:1px 0 2px}.fig{text-align:center;margin:4px 0}.fig img{max-width:110mm;max-height:62mm}.fig div{font-size:8.8pt;color:#333}
@media screen{body{padding:14px}.op,.op.w{grid-template-columns:1fr 1fr}.fig img{max-width:100%}}
@media screen and (max-width:600px){body{font-size:15px;padding:10px}.hd .t1{font-size:20px}.hd .t2{font-size:14px}.meta{grid-template-columns:1fr 1fr;font-size:13px}.meta span:nth-child(2){border-right:0}.meta span:nth-child(-n+2){border-bottom:1px solid #111}.who{flex-wrap:wrap;gap:8px 14px}.who span{flex:1 1 40%!important}.op,.op.w{grid-template-columns:1fr}table{font-size:12.5px}.sec{flex-wrap:wrap}}`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const chLine = CHS.map(c => `Chapter ${c.n}: ${c.name}`).join(' & ') + (M.part ? ' · ' + M.part : '');
/* Revision Test II, III, ... XVII in time-table order (the same order as TESTS in class-test.html) */
const ORDER = ['pu1-ch13-p1', 'pu1-ch13-p2', 'pu1-ch3-p1', 'pu1-ch3-p2', 'pu1-ch9-p1', 'pu1-ch9-p2', 'pu1-ch11-p1', 'pu1-ch11-p2',
  'pu1-ch12-p1', 'pu1-ch12-p2', 'pu1-ch19', 'pu1-ch5', 'pu1-ch10', 'pu1-ch2', 'pu1-ch6', 'pu1-ch18-ch1'];
const roman = n => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((r, [v, l]) => { while (n >= v) { r += l; n -= v; } return r; }, '');
/* Ch 13 became one full-chapter class and test on Tue 29 Dec (no class on 26 Dec): it is Revision Test II. The other tests keep
   their printed numbers (Ch 3 Part 1 stays IV, ...) until Sir asks for them to be renumbered, so III is unused for now. */
const FIXED = { 'pu1-ch13': 'II' };
const RN = FIXED[M.id] || (ORDER.indexOf(M.id) > -1 ? roman(ORDER.indexOf(M.id) + 2) : '');   /* Test I was Ch 8 on 24 Dec, so 26 Dec is II */
/* optional per-test header (e.g. the Prime section's revision-session papers): M.heading replaces 'REVISION TEST – N',
   M.staff replaces the 'Lecturer name' line */
const HEAD = M.heading || 'REVISION TEST' + (RN ? ' – ' + RN : ''), STAFF = M.staff || 'Lecturer name: ' + TEACHER;
const header = sub => `<div class="hd"><div class="t1">${TITLE}</div><div class="t2">I PUC BIOLOGY · ${HEAD}${sub ? ' · ' + sub : ''}</div><div class="t3">${esc(chLine)}</div><div class="t4">${esc(STAFF)}</div></div>
<div class="meta"><span>Date: ${M.date}</span><span>Time: 30 Minutes</span><span>Max. Marks: 20</span><span>Section: ${M.section}</span></div>`;
const doc = (title, b) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${css}</style></head><body>${b}</body></html>`;
const qline = q => `<div class="q"><span class="n">${q.n}.</span><div class="b">${q.q}${q.qimg ? `<div class="qf"><img src="${img(q.qimg)}" style="height:${q.qfigH || 34}mm"></div>` : ''}${subs(q)}${q.o ? `<div class="op${q.wide ? ' w' : ''}">${q.o.map((o, i) => `<span>${'abcd'[i]}) ${o}</span>`).join('')}</div>` : ''}</div></div>`;
const secHead = s => (s === T.SECTIONS.find(x => x.L.part === s.L.part) ? `<div class="pt">PART – ${s.L.part}</div>` : '') + `<div class="sec"><span>${s.L.r}. ${s.L.t}</span><span class="mk">${s.answer === 'all' ? s.qs.length : s.answer} × ${s.each} = ${(s.answer === 'all' ? s.qs.length : s.answer) * s.each}</span></div>`;
const half = v => v % 1 ? (Math.floor(v) || '') + '½' : v;
const and = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a.join('');

const paper = doc('Question paper', `${header('')}
<div class="who"><span>Name:</span><span style="flex:.6">Reg. No.:</span><span style="flex:.75;white-space:nowrap">Marks obtained:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ 20</span></div>
<div class="ins"><b>Instructions:</b><ol><li>The question paper has ${NUM[PARTS.length].toLowerCase()} parts: ${and(PARTS)}. Part A has two sections, I and II.</li><li>Part A is compulsory. Answer the number of questions asked in Part${PARTS.length > 2 ? 's' : ''} ${and(PARTS.slice(1))}.</li><li>Draw neat, labelled diagrams wherever necessary. Unlabelled diagrams or illustrations do not attract any marks.</li></ol></div>
${T.SECTIONS.map(s => secHead(s) + (s.words ? `<div class="wb">( ${s.words.join(', &nbsp;')} )</div>` : '') + s.qs.map(qline).join('\n')).join('\n')}
<div class="end">✦ ✦ ✦ &nbsp; ALL THE BEST &nbsp; ✦ ✦ ✦</div>`);

const objective = ALL.filter(q => q.sec.type === 'mcq' || q.sec.type === 'fib');
const ansOf = q => q.o ? `${'abcd'[q.a]}) ${q.o[q.a]}` : q.a;
const extra = T.SECTIONS.filter(s => s.words).map(s => s.words.filter(w => !s.qs.some(q => q.a === w))).flat();
const keyTable = `<table><tr>${objective.map(q => `<th>Q${q.n}</th>`).join('')}</tr><tr>${objective.map(q => `<td>${ansOf(q)}</td>`).join('')}</tr></table>`
  + (extra.length ? `<p class="note">"${extra.join('", "')}" in the word box is the extra word.</p>` : '');
const written = T.SECTIONS.filter(s => s.type === 'sa');
/* q.qb: where the question comes from in the DPUE I PUC Biology Question Bank 2026-27 */
const qbs = q => q.qb ? `<div class="qbs">I PUC Question Bank 2026-27: ${q.qb}</div>` : '';
const schemeOf = q => `<div class="sch"><b>SCHEME OF VALUATION (${q.mk} marks):</b> ${q.p.map(p => `${p[0]} <span class="pts">${half(p[1])}</span>`).join(' · ')}</div>`;

const key = doc('Answer key', `${header('ANSWER KEY')}
<h2>Part A (I and II): answers (1 mark each)</h2>${keyTable}
${written.map(s => `<h2>Part ${s.L.part} (${s.L.r}): ${s.each} marks each (any ${s.answer})</h2>` + s.qs.map(q => `<div class="ka"><div class="qq">${q.n}. ${q.q}${subs(q)}</div>${schemeOf(q)}</div>`).join('\n')).join('\n')}
<p class="note">Give marks for any correct point in the student's own words. Full model answers with diagrams are in the Solutions.</p>`);

const sol = doc('Solutions', `${header('SOLUTIONS')}
<h2>Part A (I and II): answers with explanation</h2>
${objective.map(q => `<div class="ka"><div class="qq">${q.n}. ${q.q}${subs(q)}</div><p><b>Answer: ${String(ansOf(q)).replace(/\.$/, '')}.</b> ${q.e}</p>${qbs(q)}</div>`).join('\n')}
${written.map(s => `<h2>Part ${s.L.part} (${s.L.r}): model answers (${s.each} marks each)</h2>` + s.qs.map(q => `<div class="ka"><div class="qq">${q.n}. ${q.q}${subs(q)}</div>${q.m}${q.fig ? `<div class="fig"><img src="${img(q.fig)}"><div>${q.figT}</div></div>` : ''}${schemeOf(q)}${qbs(q)}</div>`).join('\n')).join('\n')}`);

/* blueprint tables computed from the data */
const lv = { E: 'Easy (recall)', A: 'Average (understanding)', D: 'Difficult (explain, diagram)' }, obj = { E: 'Knowledge', A: 'Understanding', D: 'Application and skill' };
const topics = []; ALL.forEach(q => { let t = topics.find(x => x.t === q.tp); if (!t) topics.push(t = { t: q.tp, q: [], m: 0 }); t.q.push(q.n); t.m += q.mk; });
topics.sort((a, b) => { const k = t => t.t.split(' ')[0].split('.').map(Number); const x = k(a), y = k(b); for (let i = 0; i < 4; i++){ const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; });
const setMarks = ALL.reduce((a, q) => a + q.mk, 0);
const B = M.bp;
const bp = doc('Blueprint', `<style>h2{margin:7px 0 3px;font-size:11.6pt}table{font-size:9pt;margin:2px 0}th,td{padding:2px 5px}.note{font-size:9pt;margin:3px 0}</style>${header('BLUEPRINT')}
<h2>Chapter${CHS.length > 1 ? 's ' + CHS.map(c => c.n).join(' and ') : ' ' + CHS[0].n} in the I PUC Biology Blue Print 2026-27</h2>
<table><tr><th class="l">Chapter</th><th>1 mark</th><th>2 marks</th><th>3 marks</th><th>5 marks</th><th>Marks</th></tr>
${CHS.map(c => `<tr><td class="l">${c.n}. ${esc(c.name)}</td>${c.row.map(x => `<td>${x || '–'}</td>`).join('')}</tr>`).join('')}</table>
<p class="note">${B.note}</p>
<h2>Question paper design</h2>
<table><tr><th>Part</th><th class="l">Type of question</th><th>Marks each</th><th>Questions set</th><th>To answer</th><th>Marks</th></tr>
${T.SECTIONS.map(s => `<tr><td>${s.L.part} – ${s.L.r}</td><td class="l">${s.kind}</td><td>${s.each}</td><td>${s.qs.length}</td><td>${s.answer === 'all' ? 'all' : 'any ' + s.answer}</td><td>${(s.answer === 'all' ? s.qs.length : s.answer) * s.each}</td></tr>`).join('')}
<tr><th></th><th class="l">Total</th><th></th><th>${ALL.length}</th><th>${T.SECTIONS.reduce((a, s) => a + (s.answer === 'all' ? s.qs.length : s.answer), 0)}</th><th>20</th></tr></table>
<p class="note">Pattern of the annual (board) examination: Part A (I multiple choice, II fill in the blanks) is compulsory; Parts B to ${PARTS[PARTS.length - 1]} have internal choice. Diagram-based questions: ${ALL.filter(q => q.dg).map(q => 'Q' + q.n + (q.dg === 'fig' ? ' (figure in the paper)' : ' (draw)')).join(', ')}.</p>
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
