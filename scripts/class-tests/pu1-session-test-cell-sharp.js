// SRN Mehta College Kalaburagi · I PUC Biology Session Test (20 marks, 30 min), Section SHARP, Ch 8 Cell: The Unit of Life.
// Pattern follows the I PUC Biology Blue Print 2026-27: Ch 8 = 2 × 1 + 2 × 2 + 3 × 5 (no 3-mark questions), scaled to 20 marks:
//   A 4 MCQ × 1 · B 2 fill-ups × 1 · C any 2 of 3 × 2 · D any 2 of 3 × 5 = 20. Questions follow the I PUC Question Bank style
//   (most from exam-corner/cell-mock-data.js); answers follow the NCERT text; diagrams are the NCERT crops in scripts/pu1-ch8-revision/figs.
// Builds 4 PDFs (question paper, answer key, solutions, blueprint) into BAIO-Media/exam-corner/pu-board-2026-27/ (PDFs are not kept in this repo).
// Run: NODE_PATH=<global node_modules with playwright> node scripts/class-tests/pu1-session-test-cell-sharp.js [out-dir]
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', 'pu1-ch8-revision', 'figs') + '/';
const OUT = (process.argv[2] || path.join(__dirname, '..', '..', '..', 'BAIO-Media', 'exam-corner', 'pu-board-2026-27')) + '/';
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(R + f + '.jpg').toString('base64');
const BASE = 'biology-i-puc-session-test-cell-sharp-20m';
const DATE = '24-12-2026', TITLE = 'SRN MEHTA COLLEGE KALABURAGI';
const MCQ = [
  {q: 'Plastids which store proteins are called', o: ['Aleuroplasts', 'Chromoplasts', 'Chloroplasts', 'Amyloplasts'], a: 0, e: 'Leucoplasts store food: amyloplasts starch, elaioplasts oils and fats, aleuroplasts proteins.'},
  {q: 'The fluid mosaic model of plasma membrane was proposed by', o: ['Robert Brown', 'Theodore Schwann', 'Singer and Nicolson', 'Matthias Schleiden'], a: 2, e: 'Singer and Nicolson (1972).', wide: true},
  {q: 'Which one of the following is not included under the endomembrane system?', o: ['Endoplasmic reticulum', 'Mitochondria', 'Lysosome', 'Vacuole'], a: 1, e: 'ER, Golgi complex, lysosomes and vacuoles form the endomembrane system; the functions of mitochondria are not coordinated with them.', wide: true},
  {q: 'In prokaryotes, the glycocalyx when it is thick and tough is called', o: ['Slime layer', 'Mesosome', 'Capsule', 'Cell wall'], a: 2, e: 'A loose sheath is the slime layer; a thick and tough glycocalyx is the capsule.'}
];
const WORDS = ['Polysomes', 'Cisternae', 'Tonoplast'];   /* Cisternae is the extra word */
const FIB = [
  {q: 'The vacuole in a plant cell is bound by a single membrane called ____________.', a: 'Tonoplast', e: 'The vacuole is bound by a single membrane, the tonoplast.'},
  {q: 'Many ribosomes attached to a single mRNA are called ____________.', a: 'Polysomes', e: 'Several ribosomes on one mRNA form a polyribosome or polysome.'}
];
const B = [
  {q: 'State the cell theory.',
   p: [['All living organisms are composed of cells and products of cells', 1], ['All cells arise from pre-existing cells (Omnis cellula-e cellula)', 1]],
   m: '<p>Cell theory (Schleiden and Schwann, modified by Rudolf Virchow, 1855):</p><ul><li>All living organisms are composed of <b>cells and products of cells</b>.</li><li>All cells arise from <b>pre-existing cells</b> (<i>Omnis cellula-e cellula</i>).</li></ul>'},
  {q: 'Differentiate smooth endoplasmic reticulum from rough endoplasmic reticulum.',
   p: [['RER bears ribosomes on its outer surface; SER has no ribosomes', 1], ['RER: protein synthesis and secretion; SER: major site of lipid synthesis (steroidal hormones in animal cells)', 1]],
   m: '<table class="dt"><tr><th>Rough ER (RER)</th><th>Smooth ER (SER)</th></tr><tr><td>Ribosomes attached to its outer surface</td><td>No ribosomes</td></tr><tr><td>Protein synthesis and secretion</td><td>Major site of lipid synthesis; steroidal hormones in animal cells</td></tr></table>'},
  {q: 'What are mesosomes? Mention any two of their functions.',
   p: [['Mesosome: infoldings of the plasma membrane in the form of vesicles, tubules and lamellae (in prokaryotes)', 1], ['Any two functions: cell wall formation, DNA replication and distribution to daughter cells, respiration, secretion, increasing the surface area and enzyme content of the membrane', 1]],
   m: '<ul><li><b>Mesosomes</b> are special membranous structures of prokaryotes formed by extensions (infoldings) of the plasma membrane into the cell, in the form of vesicles, tubules and lamellae.</li><li><b>Functions (any two):</b> help in cell wall formation, DNA replication and distribution to daughter cells, respiration, secretion, and increase the surface area of the plasma membrane and its enzyme content.</li></ul>'}
];
const D = [
  {q: 'Explain the structure of mitochondria with a neat labelled diagram.', fig: 'fig-8-7', figT: 'NCERT Figure 8.7: Structure of mitochondrion (longitudinal section)',
   p: [['Neat diagram with at least four correct labels (outer membrane, inner membrane, inter-membrane space, matrix, crista)', 2], ['Shape and size; double membrane: outer smooth, inner folded into cristae that increase surface area', 1], ['Matrix: single circular DNA, a few RNA molecules, 70S ribosomes; divide by fission', 1], ['Function: site of aerobic respiration, produce ATP ("power houses" of the cell)', 1]],
   m: '<ul><li>Sausage-shaped or cylindrical; diameter 0.2–1.0 µm (average 0.5 µm), length 1.0–4.1 µm.</li><li><b>Double-membrane-bound</b>: the outer membrane is smooth; the inner membrane forms infoldings called <b>cristae</b> towards the matrix, which increase the surface area.</li><li>The two membranes divide the lumen into an outer compartment and the inner compartment, the <b>matrix</b>.</li><li>The matrix has a single <b>circular DNA</b>, a few RNA molecules, <b>70S ribosomes</b> and the components needed for protein synthesis; mitochondria divide by <b>fission</b>.</li><li><b>Function:</b> sites of <b>aerobic respiration</b>; they produce cellular energy as <b>ATP</b>, so they are the "power houses" of the cell.</li></ul>'},
  {q: 'Describe the fluid mosaic model of plasma membrane with a neat labelled diagram.', fig: 'fig-8-4', figT: 'NCERT Figure 8.4: Fluid mosaic model of plasma membrane',
   p: [['Neat diagram with at least four correct labels (phospholipid bilayer, integral protein, peripheral protein, cholesterol, sugar)', 2], ['Proposed by Singer and Nicolson (1972); lipid bilayer with polar heads outside and hydrophobic tails inside', 1], ['Integral proteins partly or totally buried, peripheral proteins on the surface; quasi-fluid nature allows lateral movement of proteins (fluidity)', 1], ['Importance of fluidity: cell growth, intercellular junctions, secretion, endocytosis, cell division', 1]],
   m: '<ul><li>Proposed by <b>Singer and Nicolson (1972)</b>; widely accepted model of the cell membrane.</li><li>The membrane is mainly <b>lipids</b> (phospholipids in a <b>bilayer</b>, with the polar heads towards the outer sides and the hydrophobic tails towards the inner part) and <b>proteins</b>; it also contains cholesterol and carbohydrates.</li><li><b>Integral proteins</b> are partially or totally buried in the membrane; <b>peripheral proteins</b> lie on its surface.</li><li>The <b>quasi-fluid</b> nature of the lipid enables <b>lateral movement</b> of proteins within the bilayer; this is the <b>fluidity</b> of the membrane.</li><li>Fluidity is important for cell growth, formation of intercellular junctions, secretion, endocytosis and cell division.</li></ul>'},
  {q: 'Describe the structure of chromosome. Classify chromosomes based on the position of centromere.', fig: 'fig-8-13', figT: 'NCERT Figure 8.13: Types of chromosomes based on the position of centromere',
   p: [['Chromatin: DNA, histones, non-histone proteins and RNA; centromere (primary constriction) holds two chromatids, kinetochores on its sides', 1], ['Metacentric: middle centromere, two equal arms', 1], ['Sub-metacentric: centromere slightly away from the middle, one shorter and one longer arm', 1], ['Acrocentric: close to one end, one extremely short and one very long arm; Telocentric: terminal centromere', 1], ['Satellite (secondary constriction) or neat labelled diagram of the types', 1]],
   m: '<ul><li><b>Chromatin</b> contains DNA, basic proteins called <b>histones</b>, non-histone proteins and RNA; a human cell has about <b>2 m of DNA</b> in its <b>46 chromosomes</b>.</li><li>Every chromosome has a <b>primary constriction</b> or <b>centromere</b>, which holds the two chromatids; disc-shaped <b>kinetochores</b> lie on its sides.</li><li><b>Metacentric</b>: centromere in the middle, two equal arms.</li><li><b>Sub-metacentric</b>: centromere slightly away from the middle, one shorter and one longer arm.</li><li><b>Acrocentric</b>: centromere close to one end, one extremely short and one very long arm.</li><li><b>Telocentric</b>: terminal centromere.</li><li>Some chromosomes have a non-staining <b>secondary constriction</b> at a constant location, giving a small fragment called the <b>satellite</b>.</li></ul>'}
];
const ALL = [...MCQ.map(q => ({...q, t: 'mcq', mk: 1})), ...FIB.map(q => ({...q, t: 'fib', mk: 1})), ...B.map(q => ({...q, t: 'B', mk: 2})), ...D.map(q => ({...q, t: 'D', mk: 5}))];
ALL.forEach((q, i) => { q.n = i + 1; if (q.p){ const s = q.p.reduce((a, p) => a + p[1], 0); if (s !== q.mk) throw new Error('Q' + q.n + ' scheme ' + s); } });
const by = t => ALL.filter(q => q.t === t);
const css = `@page{size:A4}*{box-sizing:border-box}
body{font-family:'Noto Serif','DejaVu Serif',Georgia,serif;font-size:11.2pt;line-height:1.32;color:#111;margin:0}
.hd{text-align:center;border:2px solid #111;border-radius:6px;padding:7px 8px 6px;margin-bottom:7px}
.hd .t1{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:800;font-size:19pt;letter-spacing:1px}
.hd .t2{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:12.5pt;margin-top:3px;letter-spacing:.5px}
.hd .t3{font-size:11pt;margin-top:2px}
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
.sch{font-size:9.6pt;margin:3px 0 0;padding:3px 8px;border-left:3px solid #999;background:#f6f6f6}.sch b{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.8pt}
.pts{font-family:'DejaVu Sans',Arial,sans-serif;font-size:8.4pt;font-weight:700;background:#eee;border:1px solid #999;border-radius:3px;padding:0 4px;margin-left:3px;white-space:nowrap}
.note{font-size:9.8pt;color:#333}.fig{text-align:center;margin:4px 0}.fig img{max-width:110mm;max-height:62mm}.fig div{font-size:8.8pt;color:#333}`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const header = sub => `<div class="hd"><div class="t1">${TITLE}</div><div class="t2">I PUC BIOLOGY · SESSION TEST${sub ? ' · ' + sub : ''}</div><div class="t3">Chapter 8: Cell: The Unit of Life</div></div>
<div class="meta"><span>Date: ${DATE}</span><span>Time: 30 Minutes</span><span>Max. Marks: 20</span><span>Section: SHARP</span></div>`;
const doc = b => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${b}</body></html>`;
const qline = q => `<div class="q"><span class="n">${q.n}.</span><div class="b">${esc(q.q)}${q.o ? `<div class="op${q.wide ? ' w' : ''}">${q.o.map((o, i) => `<span>${'abcd'[i]}) ${esc(o)}</span>`).join('')}</div>` : ''}</div></div>`;
const sec = (t, mk) => `<div class="sec"><span>${t}</span><span class="mk">${mk}</span></div>`;
const paper = doc(`${header('')}
<div class="who"><span>Name:</span><span style="flex:.6">Reg. No.:</span><span style="flex:.75;white-space:nowrap">Marks obtained:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ 20</span></div>
<div class="ins"><b>Instructions:</b><ol><li>Answer all questions in Sections A and B. Follow the internal choice in Sections C and D.</li><li>Draw neat, labelled diagrams wherever necessary.</li></ol></div>
${sec('A. Select the correct alternative from the choices given below.', '4 × 1 = 4')}
${by('mcq').map(qline).join('\n')}
${sec('B. Fill in the blanks by choosing the appropriate word given in the brackets.', '2 × 1 = 2')}
<div class="wb">( ${WORDS.join(', &nbsp;')} )</div>
${by('fib').map(qline).join('\n')}
${sec('C. Answer any TWO of the following in 3–5 sentences each.', '2 × 2 = 4')}
${by('B').map(qline).join('\n')}
${sec('D. Answer any TWO of the following in 200–250 words each.', '2 × 5 = 10')}
${by('D').map(qline).join('\n')}
<div class="end">✦ ✦ ✦ &nbsp; ALL THE BEST &nbsp; ✦ ✦ ✦</div>`);
const one = [...by('mcq'), ...by('fib')];
const longKey = (t, mk) => by(t).map(q => `<div class="ka"><span class="qq">${q.n}. ${esc(q.q)}</span>${q.m}${q.fig ? `<div class="fig"><img src="${img(q.fig)}"><div>${q.figT}</div></div>` : ''}
<div class="sch"><b>SCHEME OF VALUATION (${mk} marks):</b> ${q.p.map(p => `${esc(p[0])} <span class="pts">${p[1]}</span>`).join(' · ')}</div></div>`).join('\n');
const key = doc(`${header('ANSWER KEY')}
<h2>Sections A &amp; B: Answer key (1 mark each)</h2>
<table><tr>${one.map(q => `<th>Q${q.n}</th>`).join('')}</tr><tr>${one.map(q => `<td>${q.o ? `${'abcd'[q.a]}) ${esc(q.o[q.a])}` : esc(q.a)}</td>`).join('')}</tr></table>
<p class="note">${one.map(q => `<b>Q${q.n}:</b> ${esc(q.e)}`).join(' ')} "${WORDS[1]}" in the word box is the extra word.</p>
<h2>Section C: 2 marks each (any two)</h2>${longKey('B', 2)}
<h2>Section D: 5 marks each (any two)</h2>${longKey('D', 5)}`);
/* solutions: every question with its full model answer and NCERT diagram, without the marking scheme (for students to revise from) */
const solOne = q => `<div class="ka"><span class="qq">${q.n}. ${esc(q.q)}</span>${q.o ? `<div class="op${q.wide ? ' w' : ''}">${q.o.map((o, i) => `<span>${'abcd'[i]}) ${esc(o)}</span>`).join('')}</div>` : ''}
<p><b>Answer: ${q.o ? `${'abcd'[q.a]}) ${esc(q.o[q.a])}` : esc(q.a)}</b></p><p class="note">${esc(q.e)}</p></div>`;
const solLong = t => by(t).map(q => `<div class="ka"><span class="qq">${q.n}. ${esc(q.q)}</span>${q.m}${q.fig ? `<div class="fig"><img src="${img(q.fig)}"><div>${q.figT}</div></div>` : ''}</div>`).join('\n');
const sol = doc(`${header('SOLUTIONS')}
<h2>Section A: Multiple choice questions</h2>${by('mcq').map(solOne).join('\n')}
<h2>Section B: Fill in the blanks</h2><div class="wb">( ${WORDS.join(', &nbsp;')} )</div>${by('fib').map(solOne).join('\n')}<p class="note">"${WORDS[1]}" in the word box is the extra word.</p>
<h2>Section C: Short answers (2 marks each)</h2>${solLong('B')}
<h2>Section D: Long answers (5 marks each)</h2>${solLong('D')}
<div class="end">✦ ✦ ✦ &nbsp; Narendra Sir · BAIO &nbsp; ✦ ✦ ✦</div>`);
const bp = doc(`<style>h2{margin:9px 0 4px}table{font-size:9.4pt}th,td{padding:3px 5px}</style>${header('BLUEPRINT')}
<h2>Chapter 8 in the I PUC Biology Blue Print 2026-27</h2>
<table><tr><th class="l">Chapter</th><th>1 mark</th><th>2 marks</th><th>3 marks</th><th>5 marks</th><th>Marks</th><th>Weightage</th></tr>
<tr><td class="l">8. Cell: The Unit of Life</td><td>2</td><td>2</td><td>–</td><td>3</td><td>21</td><td>20%</td></tr></table>
<p class="note">Chapter 8 has <b>no 3-mark questions</b> in the blueprint, so this test has no 3-mark section; the 1-, 2- and 5-mark questions are kept in the board pattern and scaled to 20 marks for a 30-minute session test.</p>
<h2>Question paper design</h2>
<table><tr><th>Section</th><th class="l">Type of question</th><th>Marks each</th><th>Questions set</th><th>To answer</th><th>Marks</th></tr>
<tr><td>A</td><td class="l">Multiple choice questions</td><td>1</td><td>4</td><td>all</td><td>4</td></tr>
<tr><td>B</td><td class="l">Fill in the blanks (choose from the words given)</td><td>1</td><td>2</td><td>all</td><td>2</td></tr>
<tr><td>C</td><td class="l">Short answer (3–5 sentences)</td><td>2</td><td>3</td><td>any 2</td><td>4</td></tr>
<tr><td>D</td><td class="l">Long answer with diagram (200–250 words)</td><td>5</td><td>3</td><td>any 2</td><td>10</td></tr>
<tr><th></th><th class="l">Total</th><th></th><th>12</th><th>10</th><th>20</th></tr></table>
<h2>Topic coverage</h2>
<table><tr><th class="l">Topic (NCERT section)</th><th>Questions</th><th>Marks set</th></tr>
<tr><td class="l">8.2 Cell theory</td><td>Q7</td><td>2</td></tr>
<tr><td class="l">8.4 Prokaryotic cells (cell envelope, mesosome)</td><td>Q4, Q9</td><td>3</td></tr>
<tr><td class="l">8.5.1 Cell membrane (fluid mosaic model)</td><td>Q2, Q11</td><td>6</td></tr>
<tr><td class="l">8.5.3 Endomembrane system (ER, vacuole)</td><td>Q3, Q5, Q8</td><td>4</td></tr>
<tr><td class="l">8.5.4 Mitochondria</td><td>Q10</td><td>5</td></tr>
<tr><td class="l">8.5.5–8.5.6 Plastids and ribosomes</td><td>Q1, Q6</td><td>2</td></tr>
<tr><td class="l">8.5.10 Nucleus: chromosomes</td><td>Q12</td><td>5</td></tr>
<tr><th class="l">Total marks set (with choice)</th><th>12</th><th>27</th></tr></table>
<h2>Difficulty and objectives</h2>
<table><tr><th class="l">Level</th><th>Questions</th><th>Marks set</th><th class="l">Objective</th></tr>
<tr><td class="l">Easy (recall)</td><td>Q1, Q2, Q4, Q5, Q6, Q7</td><td>7</td><td class="l">Knowledge</td></tr>
<tr><td class="l">Average (understanding)</td><td>Q3, Q8, Q9</td><td>5</td><td class="l">Understanding</td></tr>
<tr><td class="l">Difficult (explain + diagram)</td><td>Q10, Q11, Q12</td><td>15</td><td class="l">Application and skill (diagrams)</td></tr></table>`);
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  for (const [name, html] of [[BASE, paper], [BASE + '-answer-key', key], [BASE + '-solutions', sol], [BASE + '-blueprint', bp]]){
    const p = await b.newPage(); await p.setContent(html, { waitUntil: 'load' });
    await p.pdf({ path: OUT + name + '.pdf', format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '15mm', right: '15mm' } });
    await p.close();
  }
  await b.close(); console.log('done');
})();
