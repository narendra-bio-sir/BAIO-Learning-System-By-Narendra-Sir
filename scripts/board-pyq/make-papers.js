// II PUC Biology (36) KSEAB board papers of March 2024, 2025 and 2026 as BAIO-branded PDFs:
// the full question paper in the board layout, then an answer key with key points, colour NCERT figures
// and the chapter-wise marks against the 2026-27 blueprint.
// Questions come from board-pyq/board-pyq-pu2.js (the same data as board-pyq-analysis.html); figures from board-pyq/fig/.
// Writes two PDFs per year:
//   exam-corner/pu-board-2026-27/biology-ii-puc-board-paper-<year>.pdf : the question paper, free (gitignored here; publish it in the BAIO-Media repo)
//   <PAID_OUT>/biology-ii-puc-board-paper-<year>-solutions.pdf : the solutions, sold for ₹50 (board-pyq-solutions.html).
//     PAID_OUT defaults to ../baio-paid/board-pyq, outside this repo. NEVER commit these or put them on the public site:
//     upload them to Narendra Sir's private Drive e-book folder (store/owner-books.js) and send them on WhatsApp after payment.
// Run: node scripts/board-pyq/make-papers.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.join(ROOT, 'exam-corner', 'pu-board-2026-27');
const PAID = process.env.PAID_OUT || path.join(ROOT, '..', 'baio-paid', 'board-pyq');
const ctx = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'board-pyq', 'board-pyq-pu2.js'), 'utf8'), ctx);
const D = ctx.window.BPYQ;
const CH = {}; D.ch.forEach(c => { CH[c[0]] = c; });
const b64 = (f, t) => `data:${t};base64,` + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const FIG = (k) => b64('board-pyq/fig/' + k + '.webp', 'image/webp');
/* WebP width in pixels (VP8, VP8L or VP8X header): figures are cropped at 3× NCERT print size, so every figure is
   shown at the same scale (half its pixel width, about 1.5× the book) and a small crop such as one pedigree symbol stays small */
const figW = (k) => { const b = fs.readFileSync(path.join(ROOT, 'board-pyq/fig/' + k + '.webp')), t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') return 1 + b.readUIntLE(24, 3);
  if (t === 'VP8L') return 1 + (b.readUInt32LE(21) & 0x3FFF);
  return b.readUInt16LE(26) & 0x3FFF; };
const LOGO = b64('icon-192.png', 'image/png'), APPQR = b64('qr-code.png', 'image/png');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ---------- drawings for questions whose options or stems are pictures ---------- */
const sym = (inner) => `<svg width="74" height="30" viewBox="0 0 74 30">${inner}</svg>`;
const SQ = (x) => `<rect x="${x}" y="4" width="20" height="20" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
const CI = (x) => `<circle cx="${x}" cy="14" r="10.5" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
const PED_OPTS = [sym(SQ(4) + '<line x1="24" y1="14" x2="48" y2="14" stroke="#111" stroke-width="1.6"/>' + CI(59)),
  sym(SQ(4) + '<line x1="24" y1="11" x2="48" y2="11" stroke="#111" stroke-width="1.6"/><line x1="24" y1="17" x2="48" y2="17" stroke="#111" stroke-width="1.6"/>' + CI(59)),
  sym(SQ(4)), sym(CI(15))];
/* PCR primer annealing: two template strands, primers drawn as short lines next to them */
const pcr = (top, bot, pTop, pBot) => {
  const L = 22, R = 190;
  const lab = (y, l, r) => `<text x="4" y="${y + 4}" font-size="10">${l}</text><text x="${R + 4}" y="${y + 4}" font-size="10">${r}</text><line x1="${L}" y1="${y}" x2="${R}" y2="${y}" stroke="#111" stroke-width="1.6"/>`;
  const pr = (side, y) => `<line x1="${side === 'L' ? L + 2 : R - 34}" y1="${y}" x2="${side === 'L' ? L + 34 : R - 2}" y2="${y}" stroke="#C0392B" stroke-width="2.4"/>`;
  return `<svg width="214" height="52" viewBox="0 0 214 52" font-family="DejaVu Sans, Arial">${lab(12, top[0], top[1])}${pr(pTop, 19)}${pr(pBot, 33)}${lab(42, bot[0], bot[1])}</svg>`;
};
const PCR_OPTS = [pcr(["5'", "3'"], ["5'", "3'"], 'R', 'L'), pcr(["3'", "5'"], ["3'", "5'"], 'L', 'R'),
  pcr(["5'", "3'"], ["3'", "5'"], 'L', 'R'), pcr(["3'", "5'"], ["5'", "3'"], 'L', 'R')];
const TU = `<svg width="430" height="128" viewBox="0 0 430 128" font-family="DejaVu Sans, Arial" font-size="11">
<text x="8" y="44">3'</text><text x="402" y="44">5'</text><text x="8" y="112">5'</text><text x="402" y="112">3'</text>
<line x1="24" y1="50" x2="398" y2="50" stroke="#111" stroke-width="1.8"/><polygon points="24,50 34,45 34,55" fill="#111"/>
<line x1="24" y1="96" x2="398" y2="96" stroke="#111" stroke-width="1.8"/><polygon points="398,96 388,91 388,101" fill="#111"/>
<rect x="64" y="34" width="58" height="78" fill="none" stroke="#111" stroke-width="1.6"/><rect x="306" y="34" width="58" height="78" fill="none" stroke="#111" stroke-width="1.6"/>
<polyline points="122,34 122,18 138,18" fill="none" stroke="#111" stroke-width="1.6"/><polygon points="142,18 134,14 134,22" fill="#111"/><text x="146" y="22">Transcription start site</text>
<text x="190" y="40">Template</text><text x="328" y="28" font-weight="700">B</text><text x="210" y="116" font-weight="700">A</text>
<text x="140" y="74" font-size="13" letter-spacing="6">A T G C A C G A C</text>
${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<line x1="${145 + i * 15.6}" y1="51" x2="${145 + i * 15.6}" y2="60" stroke="#111"/>`).join('')}
</svg>`;

/* ---------- question HTML ---------- */
const subparts = (t) => {
  /* split "stem a) … (2) b) … (3)" into lines, marks of each sub-part on the right */
  const parts = t.split(/\s(?=[a-e]\)\s)/);
  const mk = (s) => s.replace(/\s\((\d)\)\s*$/, (m, n) => ` <span class="sm">(${n})</span>`);
  if (parts.length === 1) return mk(t);
  const stem = /^[a-e]\)\s/.test(parts[0]) ? '' : parts.shift();
  return (stem ? mk(stem) : '') + `<div class="sub">${parts.map(p => `<div>${mk(p)}</div>`).join('')}</div>`;
};
const OVR = {
  '2024-12': 'Which of the following statements are correct for the enzyme Taq polymerase?<div class="sub"><div>I. Taq polymerase is thermally unstable.</div><div>II. It requires primers for carrying out the process of polymerisation.</div><div>III. Taq polymerase is thermally stable.</div></div>Choose the correct option.',
  '2026-9': 'Match List-I with List-II:<table class="mt"><tr><th>List-I</th><th>List-II</th></tr><tr><td>A. <i>Rhizobium</i></td><td>1. Citric acid</td></tr><tr><td>B. <i>Clostridium</i></td><td>2. Gobar gas</td></tr><tr><td>C. <i>Aspergillus</i></td><td>3. N<sub>2</sub> fixation symbiotically</td></tr><tr><td>D. Methanogens</td><td>4. Butyric acid</td></tr></table>',
  '2026-10': 'Which of the following is the correct representation of the primer annealing step in PCR?',
  '2025-24': 'Analyse the table given in relation to human evolution and write the scientific names for A and B respectively.<table class="mt"><tr><th>Features of evolutionary man</th><th>Scientific name</th></tr><tr><td>First human-like being, the hominid, with brain capacity between 650 cc – 800 cc</td><td>A</td></tr><tr><td>Large brain capacity around 900 cc and probably ate meat</td><td>B</td></tr></table>',
  '2025-43': `Analyse the transcription unit diagram given below and answer the questions.<div class="qf">${TU}</div><div class="sub"><div>a) Name the parts A and B in the diagram. <span class="sm">(2)</span></div><div>b) Which site of the transcription unit provides the binding site for RNA polymerase? <span class="sm">(1)</span></div><div>c) Write the sequence of bases of the mRNA transcribed from the template given in the diagram. <span class="sm">(2)</span></div></div>`,
  '2026-43': `Refer to the schematic representation of DNA fingerprinting thoroughly and answer the given questions:<div class="qf"><img src="${FIG('fp')}" style="max-height:58mm"></div><div class="sub"><div>a) How many short tandem repeats are shown in the 7<sup>th</sup> maternal and paternal chromosomes of individual A and B? <span class="sm">(2)</span></div><div>b) How many short tandem repeats are separated on gel from individual A and B? <span class="sm">(1)</span></div><div>c) Identify and mention the numbers of short tandem repeats that are common to both individuals A and B. <span class="sm">(1)</span></div><div>d) DNA from crime scene matches with which individual? <span class="sm">(1)</span></div></div>`,
  '2026-44': `Refer to the given diagram and answer the questions that follow:<div class="qf"><img src="${FIG('pbr')}" style="max-height:44mm"></div><div class="sub"><div>a) Which enzymes can be used for insertional inactivation of selectable marker genes? <span class="sm">(2)</span></div><div>b) Vector should not have more than one cloning site for the same restriction enzyme. Give reason. <span class="sm">(1)</span></div><div>c) What is the significance of <i>rop</i>? <span class="sm">(1)</span></div><div>d) Which region of the plasmid controls copy number? <span class="sm">(1)</span></div></div>`,
  '2025-41': 'Give suitable terms for the following examples/statements with respect to population interactions.<div class="sub"><div>a) The method Mediterranean orchid <i>Ophrys</i> employs to get pollinated.</div><div>b) Species facing competition might evolve mechanisms that promote co-existence rather than exclusion.</div><div>c) The parasitic bird lays eggs in the nest of its host and lets the host bird incubate them.</div><div>d) The interaction between cattle egret and grazing cattle.</div><div>e) The interaction in which one species is harmed while the other is unaffected.</div></div>',
  '2025-42': '"A breeder is interested in crossing different species of plants to combine desirable characters to produce commercially superior varieties."<div class="sub"><div>a) What major approach in "Crop improvement programme" would you suggest to the breeder to achieve this goal? <span class="sm">(1)</span></div><div>b) Discuss in detail the techniques involved in the process. <span class="sm">(4)</span></div></div>'
};
const OPT_SVG = {'2025-7': PED_OPTS, '2026-10': PCR_OPTS};
const qText = (y, q) => {
  const k = y + '-' + q.no;
  if (OVR[k]) return OVR[k];
  let t = esc(q.t).replace(/\s(Statement I{1,2}:)/g, '<br>$1').replace(/^("[^"]+" because[^.]*?as)\s/, '$1<br>');
  return subparts(t);
};
const opts = (y, q) => {
  const k = y + '-' + q.no;
  if (OPT_SVG[k]) return `<div class="op pic">${OPT_SVG[k].map((s, i) => `<span>${'abcd'[i]}) ${s}</span>`).join('')}</div>`;
  if (!q.o) return '';
  const long = q.o.some(o => o.length > 30);
  return `<div class="op${long ? ' w' : ''}">${q.o.map((o, i) => `<span>${'abcd'[i]}) ${esc(o)}</span>`).join('')}</div>`;
};

/* ---------- per-year layout ---------- */
const INS = {
  2024: ['The question paper consists of four Parts A, B, C and D.', 'Part-A consists of I &amp; II and Part-D consists of Section I and Section II.', 'All the Parts are compulsory.',
    'Draw diagrams wherever necessary; unlabelled diagrams or illustrations do not attract any marks.', 'For Part-A questions, only the first written answers will be considered for evaluation.'],
  2025: ['This question paper contains five Parts – A, B, C, D and E.', 'PART-A consists of I and II and Part-D consists of V and VI.', 'All Parts are compulsory.',
    'For PART-A questions, only the first written answers will be considered for evaluation.', 'Draw diagrams wherever necessary. Unlabelled diagrams do not attract any marks.', 'PART-E consists of questions for Visually Challenged students only.'],
  2026: ['The question paper consists of Parts – A, B, C, D and E.', 'PART-A consists of I and II and Part-D consists of V and VI.', 'All Parts are compulsory.',
    'For PART-A questions, only the first written answers will be considered for evaluation.', 'Draw diagrams wherever necessary. Unlabelled diagrams do not attract any marks.', 'PART-E consists of questions for Visually Challenged students only.']
};
/* Part E (for visually challenged students) replaces the picture-based questions */
const PART_E = {
  2025: [['7', 'Failure of segregation of chromatids during cell division cycle results in', ['Haploidy', 'Diploidy', 'Aneuploidy', 'Polyploidy'], '(1)', 'c) Aneuploidy'],
    ['43', 'List the salient features of genetic code.', null, '(5)', 'Triplet codons; 61 code for amino acids, 3 are stop codons; one codon codes for only one amino acid (unambiguous, specific); degenerate (some amino acids have more than one codon); read in a contiguous fashion (no punctuation); nearly universal; AUG has dual function (methionine and initiator codon).']],
  2026: [['10', 'Amplification of DNA is carried out by', ['DNA fingerprinting', 'Gel electrophoresis', 'Transformation', 'Polymerase chain reaction'], '(1)', 'd) Polymerase chain reaction'],
    ['43', 'Explain the steps of DNA fingerprinting.', null, '(5)', 'Isolation of DNA; digestion of DNA by restriction endonucleases; separation of DNA fragments by electrophoresis; transferring (blotting) separated fragments to nitrocellulose or nylon membranes (Southern blotting); hybridisation using labelled VNTR probe; detection of hybridised fragments by autoradiography.'],
    ['44', 'Describe the salient features of cloning vector.', null, '(5)', 'Origin of replication (ori) controls copy number; selectable marker (e.g. ampicillin or tetracycline resistance genes) to pick transformants; single recognition (cloning) sites for the commonly used restriction enzymes; insertional inactivation of a marker (e.g. β-galactosidase, blue-white selection) to identify recombinants; small size; vectors for plants and animals (Ti plasmid, retroviruses).']]
};

const css = `
@page{size:A4}
*{box-sizing:border-box}
body{font-family:'Noto Serif','DejaVu Serif',Georgia,serif;font-size:10.6pt;line-height:1.32;color:#111;margin:0}
.wm{position:fixed;left:0;top:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:50}
.wm div{transform:rotate(-38deg);text-align:center;font-family:'DejaVu Sans',Arial,sans-serif;font-weight:800;color:rgba(14,107,79,.1);white-space:nowrap;line-height:1.05}
.wm b{display:block;font-size:92pt;letter-spacing:10px}.wm span{display:block;font-size:34pt;letter-spacing:5px}
.brand{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:9px;background:linear-gradient(120deg,#0B6F5E,#0F8F7A 60%,#14B8A6);color:#fff;margin-bottom:7px}
.brand img{width:38px;height:38px;border-radius:9px;flex:none;border:2px solid rgba(255,255,255,.7)}
.brand .bt{flex:1;min-width:0;font-family:'DejaVu Sans',Arial,sans-serif}
.brand .bt b{display:block;font-size:13.5pt;letter-spacing:.3px}.brand .bt small{display:block;font-size:8.6pt;opacity:.92}
.brand .tg{font:800 9pt 'DejaVu Sans',Arial,sans-serif;background:#FFD23F;color:#3A2600;border-radius:99px;padding:4px 10px;white-space:nowrap}
.hd{text-align:center;border-bottom:2px solid #111;padding-bottom:5px;margin-bottom:6px}
.hd .t0{font-size:9.4pt;letter-spacing:.4px}
.hd .t1{font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:14.5pt;letter-spacing:.5px;margin-top:2px}
.hd .t2{font-weight:700;font-size:12pt;margin-top:1px}
.meta{display:flex;justify-content:space-between;font-weight:700;font-size:10.6pt;margin:4px 0 5px}
.ins{font-size:9.6pt;border:1px solid #999;border-radius:4px;padding:4px 9px;margin-bottom:5px}
.ins ol{margin:2px 0 0 18px;padding:0}
.part{text-align:center;font-family:'DejaVu Sans',Arial,sans-serif;font-weight:700;font-size:11pt;margin:9px 0 1px;letter-spacing:1px;break-after:avoid}
.part small{display:block;font-weight:400;font-size:9pt;letter-spacing:0}
.sec{display:flex;justify-content:space-between;align-items:baseline;font-weight:700;margin:4px 0 3px;font-size:10.6pt;break-after:avoid}
.sec .mk{white-space:nowrap;margin-left:10px}
.q{display:flex;gap:6px;margin:3px 0 4px;page-break-inside:avoid;position:relative;z-index:1}
.q .n{width:26px;flex:none;font-weight:700}
.q .b{flex:1;min-width:0}
.sm{float:right;font-weight:700;margin-left:8px}
.sub{margin:1px 0 0 6px}.sub>div{margin:1px 0;overflow:hidden}
.op{display:grid;grid-template-columns:repeat(4,auto);justify-content:start;gap:1px 26px;margin:1px 0 0}
.op.w{grid-template-columns:repeat(2,minmax(0,84mm))}
.op.pic{grid-template-columns:repeat(2,auto);gap:2px 30px}.op.pic span{display:flex;align-items:center;gap:6px}
.wb{text-align:center;font-weight:700;margin:2px 0 4px}
.qf{text-align:center;margin:4px 0 3px}
.qf img{max-width:100%}
table{border-collapse:collapse;font-size:9.4pt;margin:4px 0}
th,td{border:1px solid #555;padding:3px 6px;text-align:center;vertical-align:middle}
th{background:#E8F3EF}
table.mt td,table.mt th{text-align:left}
.end{text-align:center;margin-top:4px;font-size:10pt;letter-spacing:1px}
.src{font-size:8.6pt;color:#444;text-align:center;margin-top:4px}
.key{break-before:page}
h2{font-family:'DejaVu Sans',Arial,sans-serif;font-size:12pt;margin:11px 0 5px;color:#0B6F5E;border-bottom:1.5px solid #0B6F5E;padding-bottom:3px;break-after:avoid}
.ka{margin:4px 0 8px;position:relative;z-index:1}
.ka .fig{break-before:avoid}   /* a figure stays on the page of its question */
.kh{page-break-inside:avoid}
.ka .qq{font-weight:700}
.ka .tg{font-family:'DejaVu Sans',Arial,sans-serif;font-size:7.8pt;font-weight:700;color:#0B6F5E;background:#E3F4EE;border-radius:3px;padding:0 4px;margin-left:4px;white-space:nowrap}
.ka p{margin:2px 0 0}
.fig{text-align:center;margin:4px 0 2px;page-break-inside:avoid}
.fig img{max-width:118mm;max-height:58mm;height:auto;object-fit:contain}
.fig div{font-size:8.3pt;color:#444}
.figs{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px}.figs .fig{flex:1 1 80mm;max-width:90mm;page-break-inside:avoid}.figs .fig img{max-width:100%;max-height:62mm}
table.ak{width:100%}table.ak td{font-size:9pt;text-align:left}
table.cw{width:100%;page-break-inside:avoid}table.cw td:nth-child(2){text-align:left}
.note{font-size:9pt;color:#333}
.promo{margin-top:8px;display:flex;gap:12px;align-items:center;border:2px solid #0F8F7A;border-radius:10px;padding:9px 12px;page-break-inside:avoid;font-family:'DejaVu Sans',Arial,sans-serif}
.promo img{width:74px;height:74px;flex:none}
.promo b{font-size:12pt;color:#0B6F5E;display:block}
.promo p{margin:2px 0 0;font-size:8.6pt;line-height:1.38}
`;

const ROMAN = {mcq: 'I', fib: 'II', B: 'III', C: 'IV', V: 'V', VI: 'VI'};
function build(y) {
  const Y = D.years[y];
  let Q = D.q.filter(r => r[0] === y).map(r => ({no: r[1], m: r[2], c: r[3], tp: r[4], t: r[5], o: r[6], a: r[7]}));
  /* 2024 Q41 is stored as 41a (Ch 5, 3 marks) and 41b (Ch 4, 2 marks): print it as one question */
  const q41a = Q.find(q => q.no === '41a'), q41b = Q.find(q => q.no === '41b');
  const num = (q) => parseInt(q.no, 10);
  const groups = y === 2024 ? [[1, 15], [16, 20], [21, 28], [29, 36], [37, 44], [45, 47]] : [[1, 15], [16, 20], [21, 27], [28, 34], [35, 41], [42, 44]];
  const inG = (g) => Q.filter(q => num(q) >= g[0] && num(q) <= g[1] && q.no !== '41b');
  const line = (q) => {
    let body;
    if (q.no === '41a') body = `<div class="sub"><div>a) ${esc(q41a.t)} <span class="sm">(3)</span></div><div>b) ${esc(q41b.t)} <span class="sm">(2)</span></div></div>`;
    else body = qText(y, q) + opts(y, q);
    return `<div class="q"><span class="n">${num(q)}.</span><div class="b">${body}</div></div>`;
  };
  /* word box for the fill-in-the-blanks, taken from Q16 */
  const q16 = Q.find(q => q.no === '16'); const wm = q16.t.match(/\s*\(([^)]*)\)\s*$/); const words = wm ? wm[1] : '';
  if (wm) q16.t = q16.t.replace(wm[0], '');
  const [gA1, gA2, gB, gC, gV, gVI] = groups.map(inG);
  const n5 = y === 2024 ? 8 : 7;
  const brand = (tag) => `<div class="brand"><img src="${LOGO}"><div class="bt"><b>BAIO Learning System</b><small>by Narendra Sir · Board PYQs Analysis · free in the BAIO app</small></div><span class="tg">${tag}</span></div>`;
  const head = (sub) => `${brand('BOARD PYQ · ' + y)}<div class="hd"><div class="t0">Karnataka School Examination and Assessment Board · II PUC ${esc(Y.s)} · ${esc(Y.t)}</div><div class="t1">BIOLOGY (36)</div><div class="t2">${sub}</div></div>`;
  const partE = PART_E[y] ? `${'<div class="part">PART – E<small>(For Visually Challenged Students only)</small></div>'}${PART_E[y].map(e => `<div class="q"><span class="n">${e[0]}.</span><div class="b">${esc(e[1])} <span class="sm">${e[3]}</span>${e[2] ? `<div class="op w">${e[2].map((o, i) => `<span>${'abcd'[i]}) ${esc(o)}</span>`).join('')}</div>` : ''}</div></div>`).join('')}` : '';
  const D1 = y === 2024 ? '<div class="part" style="font-size:10pt">Section – I</div>' : '';
  const D2 = y === 2024 ? '<div class="part" style="font-size:10pt">Section – II</div>' : '';
  const paper = `${head('Question Paper')}
<div class="meta"><span>Time: 3 Hours</span><span>No. of Questions: ${Y.n}</span><span>Max. Marks: 70</span></div>
<div class="ins"><b>Instructions:</b><ol>${INS[y].map(i => `<li>${i}</li>`).join('')}</ol></div>
<div class="part">PART – A</div>
<div class="sec"><span>I. Select the correct alternative from the choices given below:</span><span class="mk">15 × 1 = 15</span></div>
${gA1.map(line).join('\n')}
<div class="sec"><span>II. Fill in the blanks by choosing the appropriate word/words from those given below:</span><span class="mk">5 × 1 = 5</span></div>
<div class="wb">( ${esc(words)} )</div>
${gA2.map(line).join('\n')}
<div class="part">PART – B</div>
<div class="sec"><span>III. Answer any FIVE of the following questions in 3–5 sentences each, wherever applicable:</span><span class="mk">5 × 2 = 10</span></div>
${gB.map(line).join('\n')}
<div class="part">PART – C</div>
<div class="sec"><span>IV. Answer any FIVE of the following questions in about 40–80 words each, wherever applicable:</span><span class="mk">5 × 3 = 15</span></div>
${gC.map(line).join('\n')}
<div class="part">PART – D</div>${D1}
<div class="sec"><span>V. Answer any FOUR of the following questions in about 200–250 words each, wherever applicable:</span><span class="mk">4 × 5 = 20</span></div>
${gV.map(line).join('\n')}${D2}
<div class="sec"><span>VI. Answer any ONE of the following questions in about 200–250 words each, wherever applicable:</span><span class="mk">1 × 5 = 5</span></div>
${gVI.map(line).join('\n')}
${partE}
<div class="end">✦ ✦ ✦</div>
<div class="src">Typed from the KSEAB II PUC Biology (36) question paper, ${esc(Y.t)} (English version), for practice. Figures in Q${y === 2026 ? '43 and Q44' : 's'} are the NCERT figures used in the paper.</div>
<div class="promo"><img src="${APPQR}"><div><b>Solutions for this paper · ₹50</b><p>Key points for all ${Y.n} questions with colour NCERT diagrams, the chapter and topic of every question, and the chapter-wise marks against the 2026-27 blueprint. Pay by UPI in the BAIO app (Board PYQs Analysis → Question papers) and get the PDF on WhatsApp.<br>YouTube @biogurunarendrasir · Instagram @new_gen_bioguru · Telegram BAIO_Learning_System</p></div></div>`.replace("Figures in Qs are the NCERT figures used in the paper.", y === 2025 ? 'The diagrams in Q7 and Q43 are redrawn.' : '');

  /* ---------- answer key ---------- */
  const tag = (q) => `<span class="tg">${q.c ? 'Ch ' + q.c : 'Old syllabus'} · ${esc(q.tp)}</span>`;
  const figOf = (q) => { const f = D.qf[y + '-' + q.no]; return f && f[1] === 'a' ? `<div class="fig"><img src="${FIG(f[0])}" style="width:${Math.round(figW(f[0]) / 2)}px"><div>${esc(D.fig[f[0]])}</div></div>` : ''; };
  const one = [...gA1, ...gA2];
  const akRows = [];
  for (let i = 0; i < one.length; i += 2) akRows.push(`<tr>${[one[i], one[i + 1]].filter(Boolean).map(q => `<td style="width:7%;text-align:center"><b>${num(q)}</b></td><td style="width:43%">${esc(q.a)} ${tag(q)}${D.qf[y + '-' + q.no] ? ' <i>(see figure below)</i>' : ''}</td>`).join('')}</tr>`);
  const longQ = (list) => list.map(q => {
    if (q.no === '41a') return [q41a, q41b].map((p, i) => `<div class="ka${figOf(p) ? ' kf' : ''}"><div class="kh"><span class="qq">${num(q)}${i ? ' b' : ' a'}) ${esc(p.t)}</span>${tag(p)}<p>${esc(p.a)}</p></div>${figOf(p)}</div>`).join('');
    return `<div class="ka${figOf(q) ? ' kf' : ''}"><div class="kh"><span class="qq">${num(q)}. ${esc(q.t)}</span>${tag(q)}<p>${esc(q.a)}</p></div>${figOf(q)}</div>`;
  }).join('\n');
  const mk = {}; Q.forEach(q => { mk[q.c] = (mk[q.c] || 0) + q.m; });
  const cw = D.ch.filter(c => c[0] || mk[0]).map(c => `<tr><td>${c[0] || '–'}</td><td>${esc(c[1])}</td><td><b>${mk[c[0]] || 0}</b></td><td>${c[0] ? c[3] : '–'}</td></tr>`).join('');
  const total = Object.values(mk).reduce((a, b) => a + b, 0);
  const key = `${brand('SOLUTIONS · ' + y).replace('Board PYQs Analysis · free in the BAIO app', 'Board PYQ solutions · for your own study, please do not forward')}<div class="hd"><div class="t0">Karnataka School Examination and Assessment Board · II PUC ${esc(Y.s)} · ${esc(Y.t)}</div><div class="t1">BIOLOGY (36)</div><div class="t2">Solutions with NCERT diagrams</div></div>
<p class="note">Short key points for every question. In the exam, write complete sentences and draw neat, labelled diagrams. Each answer shows its NCERT chapter and topic. Diagrams are from the NCERT Class XII Biology textbook.</p>
<h2>Part A · I and II: 1 mark each</h2>
<table class="ak">${akRows.join('')}</table>
${(() => { const f = one.filter(q => D.qf[y + '-' + q.no]); return f.length ? `<div class="figs">${f.map(q => figOf(q).replace('<div>', `<div><b>Q${num(q)}.</b> `)).join('')}</div>` : ''; })()}
<h2>Part B · III: 2 marks each (any five)</h2>${longQ(gB)}
<h2>Part C · IV: 3 marks each (any five)</h2>${longQ(gC)}
<h2>Part D · V: 5 marks each (any four)</h2>${longQ(gV)}
<h2>Part D · VI: 5 marks each (any one)</h2>${longQ(gVI)}
${PART_E[y] ? `<h2>Part E (visually challenged students)</h2>${PART_E[y].map(e => `<div class="ka"><span class="qq">${e[0]}. ${esc(e[1])}</span><p>${esc(e[4])}</p></div>`).join('')}` : ''}
<h2>Chapter-wise marks in this paper</h2>
<table class="cw"><tr><th>Ch</th><th>Chapter</th><th>Marks in ${y} paper (with choice)</th><th>2026-27 blueprint</th></tr>${cw}<tr><th></th><th style="text-align:left">Total</th><th>${total}</th><th>105</th></tr></table>
<p class="note">${y === 2026 ? 'The 2026 paper matched the 2026-27 blueprint in every chapter.' : y === 2025 ? 'In 2025, 7 marks came from plant breeding and tissue culture, which is not in the 2026-27 blueprint.' : 'In 2024 the paper had 8 questions (answer 5) in Parts B, C and D-V, so it carries 115 marks with choice.'}</p>
<div class="promo"><img src="${APPQR}"><div><b>Practise every board question in the BAIO app</b><p>Chapter-wise board PYQs, repeated topics, NCERT diagrams, notes and mock tests by Narendra Sir.<br>narendra-bio-sir.github.io/BAIO-Learning-System-By-Narendra-Sir<br>YouTube @biogurunarendrasir · Instagram @new_gen_bioguru · Telegram BAIO_Learning_System</p></div></div>`;
  const doc = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="wm"><div><b>BAIO</b><span>NARENDRA SIR</span></div></div>${body}</body></html>`;
  return {paper: doc(paper), key: doc(key)};
}

(async () => {
  const {chromium} = require('playwright');
  fs.mkdirSync(OUT, {recursive: true}); fs.mkdirSync(PAID, {recursive: true});
  const b = await chromium.launch();
  for (const y of [2024, 2025, 2026]) for (const kind of ['paper', 'key']) {
    const p = await b.newPage();
    const html = build(y)[kind];
    if (process.env.HTML_OUT) fs.writeFileSync(path.join(process.env.HTML_OUT, kind + '-' + y + '.html'), html);
    await p.setContent(html, {waitUntil: 'load'});
    const file = kind === 'paper' ? path.join(OUT, `biology-ii-puc-board-paper-${y}.pdf`) : path.join(PAID, `biology-ii-puc-board-paper-${y}-solutions.pdf`);
    await p.pdf({path: file, format: 'A4', printBackground: true, margin: {top: '10mm', bottom: '13mm', left: '14mm', right: '14mm'},
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:8px Arial,sans-serif;color:#0B6F5E;padding:0 14mm;display:flex;justify-content:space-between"><span><b>BAIO Learning System · Narendra Sir</b> · II PUC Biology board paper ${D.years[y].t}${kind === 'key' ? ' · Solutions' : ''}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`});
    await p.close();
    console.log('wrote', file, Math.round(fs.statSync(file).size / 1024) + ' KB');
  }
  await b.close();
})();
