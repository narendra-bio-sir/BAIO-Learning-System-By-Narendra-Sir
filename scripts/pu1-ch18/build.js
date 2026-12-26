/* Builds pu1-ch18.html (Neural Control and Coordination) from the PU-I Ch9 app template + the
   content in this folder. Run: node scripts/pu1-ch18/build.js
   Slide lists, one-shot parts and colour-notes page count come from pu1-ch18-assets/manifest.json
   (written by the asset builders). */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const S = require('./study.js'), Q = require('./questions.js'), M = require('./more.js');
const KN = require('./tr-kn.js'), HI = require('./tr-hi.js');
const A = 'pu1-ch18-assets';
const MEDIA = 'https://narendra-bio-sir.github.io/BAIO-Media/';   /* PDFs live in the BAIO-Media repo */
let man = {};
try { man = JSON.parse(fs.readFileSync(path.join(ROOT, A, 'manifest.json'), 'utf8')); } catch (e) {}

/* ---------- deterministic balanced shuffling ---------- */
function rng(seed){ let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(s){ let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function targets(n, seed){ const r = rng(seed), out = []; while (out.length < n) { const b = [0,1,2,3]; for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } out.push(...b); } return out.slice(0, n); }
/* options are written correct-first; place the correct one at index t, keep the wrong ones in a seeded order */
function place(opts, t, seed){ const r = rng(seed); const wrong = opts.slice(1); for (let i = wrong.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [wrong[i], wrong[j]] = [wrong[j], wrong[i]]; } const o = wrong.slice(); o.splice(t, 0, opts[0]); return o; }

const topics = S.topics;
const DATA = { topics, study: S.study, concepts: S.concepts, flashcards: [], mcq: [], neet: [], pdfs: {} };
let id = 0;
topics.forEach(t => Q.flashcards[t.id].forEach(([f, b]) => DATA.flashcards.push({ topic: t.id, f, b, id: id++ })));
id = 0;
topics.forEach(t => { const L = Q.mcq[t.id], T = targets(L.length, hash('mcq' + t.id));
  L.forEach(([d, q, o, e], i) => DATA.mcq.push({ topic: t.id, difficulty: d, q, options: place(o, T[i], hash(q)), exp: e, answer: T[i], id: id++ })); });
const S12 = { CC: 'Both Statement I and II are correct', CI: 'Statement I is correct, Statement II is incorrect', IC: 'Statement I is incorrect, Statement II is correct', II: 'Both Statement I and II are incorrect' };
id = 0;
topics.forEach(t => { const L = Q.neet[t.id].filter(x => x.t !== 'ar'), T = targets(L.length, hash('neet' + t.id)); let k = 0;
  Q.neet[t.id].forEach(x => {
    const base = { type: x.t, topic: t.id, difficulty: x.d };
    let o, ans;
    if (x.t === 'ar') { o = Q.AR.slice(); ans = x.ans; }
    else if (x.t === 's12') { const c = S12[x.ans]; const rest = Object.values(S12).filter(v => v !== c); ans = T[k++]; o = place([c, ...rest], ans, hash(x.s1)); }
    else { ans = T[k++]; o = place(x.o, ans, hash(JSON.stringify(x))); }
    const q = Object.assign(base,
      x.t === 'ar' ? { assertion: x.a, reason: x.r } :
      x.t === 'match' ? { q: 'Match Column I with Column II:', colA: x.A, colB: x.B } :
      x.t === 'cistate' ? { qtype: x.qtype, statements: x.s } :
      x.t === 's12' ? { s1: x.s1, s2: x.s2 } :
      x.t === 'seq' ? { q: x.q, steps: x.steps } : { q: x.q },
      { options: o, exp: x.e, answer: ans, id: id++ });
    DATA.neet.push(q);
  }); });

const WS = { 'coord':'worksheet-t1-coordination.html', 'human':'worksheet-t2-human-neural-system.html', 'neuron':'worksheet-t3-neuron.html', 'impulse':'worksheet-t4-impulse-generation.html', 'conduction':'worksheet-t5-impulse-conduction.html', 'synapse':'worksheet-t6-synapse.html', 'forebrain':'worksheet-t7-forebrain.html', 'midhind':'worksheet-t8-midbrain-hindbrain.html' };
DATA.pdfs.handwritten_notes = { title: "Narendra Sir's Handwritten Notes", desc: 'Complete Chapter 18 notes in handwritten style · ' + (man.hwPages || 10) + ' pages · diagrams, tables & exam stars', section: 'study', data: MEDIA + A + '/pdf-handwritten_notes.pdf?v=1' };
DATA.pdfs.typed_notes_1 = { title: "Narendra Sir's Typed Notes 1", desc: 'Chapter 18 notes by Narendra Sir (original PDF) · 5 pages · neuron, impulse, synapse, brain, ear', section: 'study', data: MEDIA + A + '/pdf-typed_notes_1.pdf?v=1' };
DATA.pdfs.typed_notes = { title: "Narendra Sir's Typed Notes 2", desc: 'Complete Chapter 18 study notes with NCERT diagrams · ' + (man.tnPages || 12) + ' pages', section: 'study', data: MEDIA + A + '/pdf-typed_notes.pdf?v=3' };
DATA.pdfs.diagrams = { title: 'Important Diagrams (PDF)', desc: 'All ' + M.diagrams.length + ' diagrams of this chapter (' + M.diagrams.filter(d => d.ncert).length + ' NCERT figures) on printable pages', section: 'study', data: MEDIA + A + '/pdf-diagrams.pdf?v=1' };
const TOPIC_WORKSHEET_FILES = {};
topics.forEach(t => { const k = 'ws_' + t.id; TOPIC_WORKSHEET_FILES[t.id] = k; DATA.pdfs[k] = { title: t.name, desc: 'Worksheet · 2 pages', section: 'worksheet', data: A + '/' + WS[t.id] }; });

const KCET = []; id = 0;
topics.forEach(t => { const L = M.kcet[t.id], T = targets(L.length, hash('kcet' + t.id));
  L.forEach(([f, d, q, o, e, A1, B1], i) => { const x = { topic: t.id, difficulty: d, format: f, q }; if (A1) { x.colA = A1; x.colB = B1; } Object.assign(x, { options: place(o, T[i], hash(q + f)), exp: e, answer: T[i], id: id++ }); KCET.push(x); }); });
/* diagram questions: NCERT figure (answer label hidden under a ?) from kcet-figs.py / kcet-figs.js */
{ let FIGS = {}; try { FIGS = JSON.parse(fs.readFileSync(path.join(__dirname, 'kcet-figs.json'), 'utf8')); } catch (e) {}
  KCET.forEach(x => { const k = Object.keys(FIGS).find(k => x.q.startsWith(k)); if (k) Object.assign(x, FIGS[k]); });
  const miss = KCET.filter(x => x.format === 'diagram' && !x.img); if (miss.length) throw new Error('diagram question without a figure: ' + miss[0].q); }
const DESC = []; topics.forEach(t => M.desc[t.id].forEach(([m, d, q, a]) => DESC.push({ topic: t.id, marks: m, difficulty: d, q, a })));
const GLOSS = M.glossary.map(([term, def]) => ({ term, def }));
const GLOSS_TR = {}; M.glossary.forEach(([term]) => GLOSS_TR[term] = { kn: KN.glossary[term], hi: HI.glossary[term] });
const STUDY_TR = {}, CONC_TR = {};
topics.forEach(t => { STUDY_TR[t.id] = { kn: KN.study[t.id], hi: HI.study[t.id] }; CONC_TR[t.id] = { kn: KN.concepts[t.id], hi: HI.concepts[t.id] }; });
const J = x => JSON.stringify(x);

const DMCQ_LINK = "  <!-- diagram-mcq-link --><a class=\"dmcq-chapter-link\" href=\"diagram-mcq.html?c=1-18\" style=\"display:flex;align-items:center;gap:10px;margin:10px 12px 6px;padding:11px 14px;border:1px solid var(--gold);border-radius:14px;text-decoration:none;color:inherit;background:var(--panel);\"><span style=\"font-size:20px;line-height:1\">\ud83d\udd2c</span><span style=\"flex:1;font-size:13px;line-height:1.4\"><b style=\"color:var(--gold)\">NCERT Diagram MCQs &middot; NEET &amp; KCET</b><br><span style=\"opacity:.8\">4 questions on this chapter&rsquo;s NCERT diagrams &middot; labelled parts &amp; their functions</span></span><span style=\"color:var(--gold);font-weight:800;font-size:16px\">&rarr;</span></a><!-- /diagram-mcq-link -->\n";
/* ---------- template surgery ---------- */
let s = fs.readFileSync(path.join(ROOT, 'pu1-ch9.html'), 'utf8');
function setConst(name, value, tail){
  const re = new RegExp('^const ' + name + ' = .*$', 'm');
  if (!re.test(s)) throw new Error('const not found: ' + name);
  s = s.replace(re, () => 'const ' + name + ' = ' + value + ';' + (tail || ''));
}
function rep(a, b, all){
  if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 80));
  s = all ? s.split(a).join(b) : s.replace(a, () => b);
}
function cut(startMark, endMark, b){
  const i = s.indexOf(startMark), j = s.indexOf(endMark, i);
  if (i < 0 || j < 0) throw new Error('cut markers not found: ' + startMark.slice(0, 50));
  s = s.slice(0, i) + b + s.slice(j);
}

setConst('DATA', J(DATA));
setConst('TOPIC_WORKSHEET_FILES', J(TOPIC_WORKSHEET_FILES));
setConst('KCET_QUESTIONS', J(KCET));
setConst('STUDY_TRANSLATIONS_CH9', J(STUDY_TR));
setConst('CONCEPT_TRANSLATIONS_CH9', J(CONC_TR));
setConst('STUDYTIPS_CH9_EN', J(M.tips));
setConst('STUDYTIPS_CH9_TRANSLATIONS', J({ kn: KN.tips, hi: HI.tips }));
setConst('BOARD_IMPORTANT_CH9', J(M.board));
setConst('DESC_QUESTIONS', J(DESC));
setConst('TREE_DATA', J(M.tree));
setConst('COMPARE_DATA', J(M.compare));
setConst('GLOSSARY_DATA', J(GLOSS));
setConst('GLOSSARY_TRANSLATIONS_CH9', J(GLOSS_TR));

/* Important Diagrams: our own drawn, labelled images (zoomable) instead of NCERT page links */
cut('/* ---- Important Diagrams: Board Exam Mandatory Diagram Guide', 'window.renderDiagrams = renderDiagrams;',
`/* ---- Important Diagrams: Board Exam Mandatory Diagram Guide, grouped by priority tier ----
   NCERT Class XI figures (pu1-ch18-assets/ncert-fig-18-*.jpg); every diagram of this chapter has an NCERT figure.
   Pinch, double-tap or Ctrl+scroll to zoom. */
const CH18_DIAGRAMS = ${J(M.diagrams)};
function diagramRefItems(key){
  const items = CH18_DIAGRAMS.filter(d=>d.key===key);
  return items.map((d,i)=>\`<div class="diagram-ref-item">
    <div class="diagram-ref-head"><span class="diagram-ref-name">\${d.fig}</span><span class="diagram-ref-badges"><span class="diagram-ref-marks">\${d.marks}</span><span class="diagram-ref-priority \${d.pr}">\${d.prLabel}</span></span></div>
    <div class="diagram-ref-labels"><b>Labels to mark:</b> \${d.labels}</div>
    <div class="diagram-ref-src">\${d.ncert ? '\\u{1F4D7} NCERT Class XI &middot; ' + d.ncert : '\\u{1F3A8} BAIO chart &middot; NCERT has no figure for this'}</div>
    <div class="board-page-wrap diagram-img-wrap" id="diagWrap_\${key}_\${i}"><img id="diagImg_\${key}_\${i}" src="${A}/\${d.src}?v=2" alt="\${d.fig.replace(/<[^>]+>/g,'')}\${d.ncert ? ' (NCERT ' + d.ncert + ')' : ''}" loading="lazy" onload="this.classList.add('loaded')"></div>
  </div>\`).join('');
}
const DIAGRAM_SECTIONS = ${J(M.diagramSections)};
function attachDiagramZoom(wrapEl, imgEl){
  function currentWidthPct(){ const m = /([\\d.]+)%/.exec(imgEl.style.width); return m ? parseFloat(m[1]) : 100; }
  function setWidthPct(pct){ imgEl.style.width = Math.min(Math.max(pct, 100), 400) + '%'; }
  wrapEl.addEventListener('wheel', (e)=>{ if(!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); setWidthPct(currentWidthPct() + (e.deltaY < 0 ? 15 : -15)); }, {passive:false});
  let startDist = 0, startWidth = 100;
  function dist(t){ return Math.hypot(t[0].clientX-t[1].clientX, t[0].clientY-t[1].clientY); }
  wrapEl.addEventListener('touchstart', (e)=>{ if(e.touches.length===2){ startDist = dist(e.touches); startWidth = currentWidthPct(); } }, {passive:true});
  wrapEl.addEventListener('touchmove', (e)=>{ if(e.touches.length===2){ e.preventDefault(); setWidthPct(startWidth*(dist(e.touches)/startDist)); } }, {passive:false});
  imgEl.addEventListener('dblclick', ()=> setWidthPct(currentWidthPct() > 100 ? 100 : 200));
}
function renderDiagrams(){
  let html = \`<div class="dl-topic-block"><div style="color:var(--ink-dim);font-size:12px;line-height:1.5;margin-bottom:8px;">\\u{1F4D6} Every high-yield labelled diagram in this chapter (NCERT figures), ranked by board-exam priority with typical mark weightage and the exact labels to practise &mdash; pinch, double-tap or Ctrl+scroll to zoom in on any diagram.</div>\${pdfRow('diagrams')}</div>\`;
  DIAGRAM_SECTIONS.forEach(sec=>{ html += \`<div class="dl-topic-block"><div class="dl-section-title">\${sec.title}</div>\${diagramRefItems(sec.key)}</div>\`; });
  document.getElementById('content').innerHTML = html;
  setTimeout(function(){
    CH18_DIAGRAMS.forEach(d=>{
      const i = CH18_DIAGRAMS.filter(x=>x.key===d.key).indexOf(d);
      const wrap = document.getElementById(\`diagWrap_\${d.key}_\${i}\`), img = document.getElementById(\`diagImg_\${d.key}_\${i}\`);
      if(wrap && img) attachDiagramZoom(wrap, img);
    });
  }, 50);
}
`);
if (!s.includes('.diagram-ref-src')) rep('.diagram-ref-link{', '.diagram-ref-src{font-size:11px;font-weight:700;color:var(--teal,#2EE6C5);margin-top:6px;}\n.diagram-ref-link{');
if (!s.includes('.diagram-img-wrap')) rep('</style>\n<script src="https://cdnjs', '.diagram-img-wrap{margin-top:10px;max-height:none}\n.diagram-img-wrap img{width:100%;display:block;border-radius:10px;background:#fff}\n</style>\n<script src="https://cdnjs');

/* Study Tips "View example": show this chapter's own tables in the chosen language */
cut('const TIP_EXAMPLE_INDEX =', 'function openTipExample(key){',
`const TIP_EXAMPLE_INDEX = {1:'neuron', 2:'impulse', 3:'synapse', 4:'forebrain'};
const TIP_EXAMPLE_BTN_LABEL = {en:'View example', kn:'ಉದಾಹರಣೆ ನೋಡಿ', hi:'उदाहरण देखें'};
/* Each popover shows the filled-in table the tip talks about, taken from this chapter's own Study Mode data
   (DATA.study + STUDY_TRANSLATIONS_CH18), so the facts always match the Study tab in every language. */
function tipTable(topic, lang){
  const d = (lang !== 'en' && STUDY_TRANSLATIONS_CH18[topic] && STUDY_TRANSLATIONS_CH18[topic][lang]) || DATA.study[topic];
  const t = d.table, k = d.keyList;
  return \`<div style="overflow-x:auto;"><table class="tipex-table"><thead><tr>\${t.headers.map(h=>\`<th>\${h}</th>\`).join('')}</tr></thead><tbody>\${t.rows.map(r=>\`<tr>\${r.map((c,i)=>\`<td\${i?'':' class="tipex-organ"'}>\${c}</td>\`).join('')}</tr>\`).join('')}</tbody></table></div>
    \${k ? \`<div class="tipex-case" style="margin-top:10px;"><div class="tipex-case-title">\${k.title}</div>\${k.items.map((x,i)=>\`<div class="tipex-step"><span class="tipex-q">\${i+1}</span><span>\${x}</span></div>\`).join('')}</div>\` : ''}\`;
}
const TIP_EXAMPLES = {
  'neuron': { title:{en:'🔬 Types of Neurons and Nerve Fibres', kn:'🔬 ನರಕೋಶಗಳು ಮತ್ತು ನರತಂತುಗಳ ಬಗೆಗಳು', hi:'🔬 न्यूरॉन और तंत्रिका तंतुओं के प्रकार'}, render: lang=>tipTable('neuron', lang) },
  'impulse': { title:{en:'⚡ Resting vs Action Potential', kn:'⚡ ವಿಶ್ರಾಂತ ಮತ್ತು ಕ್ರಿಯಾ ವಿಭವ', hi:'⚡ विराम और क्रिया विभव'}, render: lang=>tipTable('impulse', lang) },
  'synapse': { title:{en:'🔗 Electrical vs Chemical Synapse', kn:'🔗 ವಿದ್ಯುತ್ ಮತ್ತು ರಾಸಾಯನಿಕ ನರಸಂಧಿ', hi:'🔗 विद्युत और रासायनिक सिनैप्स'}, render: lang=>tipTable('synapse', lang) },
  'forebrain': { title:{en:'🧠 Parts of the Forebrain', kn:'🧠 ಮುಮ್ಮೆದುಳಿನ ಭಾಗಗಳು', hi:'🧠 अग्रमस्तिष्क के भाग'}, render: lang=>tipTable('forebrain', lang) }
};
`);

/* Class presentation decks, scenes, one-shot */
const nStd = man.std || 0, nLarge = man.large || 0;
const list = (dir, n) => J(Array.from({ length: n }, (_, i) => A + '/' + dir + 'slide-' + String(i + 1).padStart(2, '0') + '.jpg'));
setConst('CLASS_SLIDES', list('', nStd));
setConst('CLASS_SLIDES_LARGE', list('proj/', nLarge));
rep('function pptSceneFor(){', 'Object.keys(PPT_SCENES).forEach(k=>{ PPT_SCENES[k] = {}; });   /* Ch18 has no live in-slide scenes; the Animated deck carries the animations */\nfunction pptSceneFor(){');
rep('/* ---- Class Presentation: PowerPoint-style slide viewer ----', '/* ---- Class Presentation: PowerPoint-style slide viewer (Ch18 decks are built by scripts/pu1-ch18/slides.js) ----');
setConst('OS_SKIP', J(man.osSkip || []), '   /* 0-based slide indices left out of the revision */');
setConst('OS_DROP', J(man.osDrop || { en: {}, kn: {}, hi: {} }), '   /* per language: slide index -> sentence numbers left out */');
cut('const OS_PARTS = [', 'const OS_NUM =', 'const OS_PARTS = ' + J(man.osParts || topics.map((t, i) => ({ from: 1, en: t.name, kn: t.name, hi: t.name }))) + ';\n');
const OS_IO = {
  en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 18, Neural Control and Coordination, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
        outro: 'That completes the one-shot revision of Neural Control and Coordination. Quickly recall the big ideas. The neural and endocrine systems together coordinate the organs. The CNS is the brain and spinal cord, and the PNS carries afferent impulses in and efferent impulses out. A neuron has a cell body, dendrites and an axon. At rest the sodium potassium pump sends three sodium ions out for two potassium ions in, so the outside is positive. A stimulus lets sodium ions rush in, the polarity reverses, and this action potential travels along the axon as a wave. At a chemical synapse, neurotransmitters cross the cleft and bind receptors. The forebrain has the cerebrum, thalamus and hypothalamus, and the brain stem is the midbrain, pons and medulla. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
  kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಹದಿನೆಂಟು, ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಮನ್ವಯದ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
        outro: 'ಇದರೊಂದಿಗೆ ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಮನ್ವಯದ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ನರ ಮತ್ತು ಅಂತಃಸ್ರಾವಕ ವ್ಯವಸ್ಥೆಗಳು ಜೊತೆಯಾಗಿ ಅಂಗಗಳನ್ನು ಸಮನ್ವಯಗೊಳಿಸುತ್ತವೆ. CNS ಎಂದರೆ ಮೆದುಳು ಮತ್ತು ಮೆದುಳುಬಳ್ಳಿ; PNS ಅಭಿವಾಹಿ ಆವೇಗಗಳನ್ನು ಒಳಗೆ, ಅಪವಾಹಿ ಆವೇಗಗಳನ್ನು ಹೊರಗೆ ಒಯ್ಯುತ್ತದೆ. ನರಕೋಶದಲ್ಲಿ ಕೋಶಕಾಯ, ಡೆಂಡ್ರೈಟ್‌ಗಳು ಮತ್ತು ಆಕ್ಸಾನ್ ಇವೆ. ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಸೋಡಿಯಂ ಪೊಟ್ಯಾಸಿಯಂ ಪಂಪ್ ಎರಡು ಪೊಟ್ಯಾಸಿಯಂ ಅಯಾನು ಒಳಗೆ ತರಲು ಮೂರು ಸೋಡಿಯಂ ಅಯಾನು ಹೊರಗೆ ಕಳಿಸುತ್ತದೆ. ಪ್ರಚೋದನೆಯಿಂದ ಸೋಡಿಯಂ ಅಯಾನು ಒಳನುಗ್ಗಿ ಧ್ರುವತೆ ತಿರುಗುತ್ತದೆ; ಈ ಕ್ರಿಯಾ ವಿಭವ ಅಲೆಯಂತೆ ಆಕ್ಸಾನ್ ಉದ್ದಕ್ಕೂ ಸಾಗುತ್ತದೆ. ರಾಸಾಯನಿಕ ನರಸಂಧಿಯಲ್ಲಿ ನರಪ್ರೇಕ್ಷಕಗಳು ಸೀಳು ದಾಟಿ ಗ್ರಾಹಕಗಳಿಗೆ ಬಂಧಿಸುತ್ತವೆ. ಮುಮ್ಮೆದುಳಿನಲ್ಲಿ ಮಹಾಮಸ್ತಿಷ್ಕ, ಥಲಾಮಸ್ ಮತ್ತು ಹೈಪೋಥಲಾಮಸ್; ಮೆದುಳು ಕಾಂಡ ಎಂದರೆ ಮಧ್ಯಮೆದುಳು, ಪಾನ್ಸ್ ಮತ್ತು ಮೆಡುಲ್ಲಾ. ಈಗ ಆ್ಯಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
  hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय अठारह, तंत्रिकीय नियंत्रण एवं समन्वय, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
        outro: 'इसके साथ तंत्रिकीय नियंत्रण एवं समन्वय का वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। तंत्रिका और अंतःस्रावी तंत्र मिलकर अंगों का समन्वय करते हैं। CNS यानी मस्तिष्क और मेरुरज्जु; PNS अभिवाही आवेग भीतर और अपवाही आवेग बाहर ले जाता है। न्यूरॉन में कोशिका काय, द्रुमिकाएँ और तंत्रिकाक्ष होते हैं। विश्राम में सोडियम पोटैशियम पंप दो पोटैशियम आयन भीतर लाने के बदले तीन सोडियम आयन बाहर भेजता है। उद्दीपन पर सोडियम आयन भीतर आते हैं, ध्रुवता उलटती है, और यह क्रिया विभव लहर की तरह तंत्रिकाक्ष पर आगे बढ़ता है। रासायनिक सिनैप्स पर तंत्रिकाप्रेषी दरार पार करके ग्राहियों से जुड़ते हैं। अग्रमस्तिष्क में प्रमस्तिष्क, थैलेमस और हाइपोथैलेमस हैं, और मस्तिष्क स्तंभ यानी मध्यमस्तिष्क, पॉन्स और मेड्यूला। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
};
{
  const i = s.indexOf('const OS_TXT = {'), j = s.indexOf('const osT =', i);
  let blk = s.slice(i, j);
  for (const L of ['en', 'kn', 'hi']) {
    const k = blk.indexOf('  ' + L + ':{');
    const nextL = { en: '  kn:{', kn: '  hi:{', hi: '};' }[L];
    const e = blk.indexOf(nextL, k + 3);
    let seg = blk.slice(k, e);
    seg = seg.replace(/intro:'(?:[^'\\]|\\.)*'/, () => "intro:'" + OS_IO[L].intro.replace(/'/g, "\\'") + "'")
             .replace(/outro:'(?:[^'\\]|\\.)*'/, () => "outro:'" + OS_IO[L].outro.replace(/'/g, "\\'") + "'");
    blk = blk.slice(0, k) + seg + blk.slice(e);
  }
  s = s.slice(0, i) + blk + s.slice(j);
}
rep('12 topics · step by step', (man.animTopics || 12) + ' topics · step by step', true);
rep("pu1-ch9-assets/animated.html?lang=${pptLang}&v=5", "pu1-ch9-assets/animated.html?lang=${pptLang}&v=1");

/* Podcasts: Narendra Sir's recorded episodes. The MP3s are hosted in the separate baio-podcasts repo
   (kept out of this site so GitHub Pages stays under its size limit). The tab is shown once they exist there. */
const PODCAST_BASE = 'https://narendra-bio-sir.github.io/baio-podcasts/';
const PODCAST_REPO = path.join(ROOT, '..', 'baio-podcasts');
const PODS = [['en','English','english'],['kn','Kannada','kannada'],['hi','Hindi','hindi'],['mr','Marathi','marathi'],['ur','Urdu','urdu']]
  .filter(([, , f]) => ['', PODCAST_REPO].some(r => fs.existsSync(path.join(r || ROOT, A, 'podcast-' + f + '.mp3'))));
if (PODS.length) {
  cut('const PODCASTS_CH9 = {', 'function renderPodcast(){',
    'const PODCASTS_CH9 = {\n' + PODS.map(([k, l, f]) => `  ${k}: {label:'${l}', url:'${PODCAST_BASE}pu1-ch9-assets/podcast-${f}.mp3?v=1'}`).join(',\n') + '\n};\n' +
    "let podcastLang = 'en';\nlet podcastSpeed = 1;\nfunction podcastSetLang(lang){ podcastLang = lang; renderContent(); }\nwindow.podcastSetLang = podcastSetLang;\n");
} else {
  rep("  {id:'podcast', label:'Audio Podcast'},\n", '');
  rep("'concepts','podcast','studytips'", "'concepts','studytips'");
}

/* Shareable deep links (#colour-notes) and the Colour Notes Share button come from the pu1-ch9.html template. */

/* Colour Notes */
setConst('COLOUR_NOTES_PAGES', String(man.cnPages || 8));
/* Pages are drawn by colour-notes.html → render-cn.js (1100x1448 JPGs). */
rep('draggable="false" width="1100" height="1450"', 'draggable="false" width="1100" height="1448"');
/* Payment links for Ch18: UPI deep links (no Razorpay links yet) */
rep("const CN_RAZORPAY_LINK = 'https://rzp.io/rzp/PzZQP9K'; /* Biomolecules Colour Notes ₹100 payment link */",
    "const CN_RAZORPAY_LINK = 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=100&cu=INR&tn=PU-I%20Ch%2018%20Colour%20Notes'; /* Neural Control Colour Notes ₹100 (UPI) */");
rep("const RAZORPAY_PREMIUM_LINK = 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=1999&cu=INR&tn=PU-I%20Ch%209%20Premium';", "const RAZORPAY_PREMIUM_LINK = 'https://rzp.io/rzp/6d7N59j';");
rep("&tn=PU-I%20Ch%209%20Handwritten%20Notes';", "&tn=PU-I%20Ch%2018%20Handwritten%20Notes';");

rep('All 8 topics, condensed', 'All ' + topics.length + ' topics, condensed');
rep('12 full-colour pages', (man.cnPages || 8) + ' full-colour pages');
rep('Short Notes &amp; Tricks – Biomolecules', 'Short Notes &amp; Tricks – Neural Control and Coordination');
rep('tricks.html#pu1-ch9', 'tricks.html#pu1-ch18', true);
rep('10-page handwritten-style notes', (man.hwPages || 11) + '-page handwritten-style notes');

/* home-screen look: same skin, this chapter's own icon and id */
rep("data-icon=\"🧪\" data-ch=\"pu1-ch9\"", "data-icon=\"🧠\" data-ch=\"pu1-ch18\"");

/* Header, titles, jump list */
rep('<title>Chapter 9: Biomolecules — PU-I Biology | Narendra Sir</title>', '<title>Chapter 18: Neural Control and Coordination — PU-I Biology | Narendra Sir</title>');
rep('<div class="chapter-title">Chapter 9: Biomolecules</div>', '<div class="chapter-title">Chapter 18: Neural Control and Coordination</div>');
rep('Chemical Composition · Biomicromolecules · Nitrogenous Bases · Polysaccharides · Nucleic Acids · Proteins · Enzymes · Enzyme Kinetics',
    'Coordination · CNS & PNS · Neuron · Nerve Impulse · Conduction · Synapse · Forebrain · Midbrain, Hindbrain & Brain Stem');
rep(`      <div class="notif-modal-item chapter-jump-item chapter-jump-current">
        <span class="chapter-jump-icon">🧪</span>
        <span><b>Chapter 9</b><span class="chapter-jump-title">Biomolecules</span></span>
        <span class="chapter-jump-current-tag">You're here</span>
      </div>`,
`      <a class="notif-modal-item chapter-jump-item" href="pu1-ch9.html">
        <span class="chapter-jump-icon">🧪</span>
        <span><b>Chapter 9</b><span class="chapter-jump-title">Biomolecules</span></span>
      </a>`);
rep(`      <a class="notif-modal-item chapter-jump-item" href="pu1-ch18.html">
        <span class="chapter-jump-icon">🧠</span>
        <span><b>Chapter 18</b><span class="chapter-jump-title">Neural Control and Coordination</span></span>
      </a>`,
`      <div class="notif-modal-item chapter-jump-item chapter-jump-current">
        <span class="chapter-jump-icon">🧠</span>
        <span><b>Chapter 18</b><span class="chapter-jump-title">Neural Control and Coordination</span></span>
        <span class="chapter-jump-current-tag">You're here</span>
      </div>`);
rep("QuickCard.mount(document.getElementById('content'), {id:'pu1-ch9', base:'', title:'Biomolecules', cls:'I PUC', ch:9})",
    "QuickCard.mount(document.getElementById('content'), {id:'pu1-ch18', base:'', title:'Neural Control and Coordination', cls:'I PUC', ch:18})");

/* identifiers, keys and assets */
s = s.replace(/pu1-ch9-assets/g, A)
     .replace(/pu1ch9_biomolecules_/g, 'pu1ch18_neural_')
     .replace(/pu1ch9_/g, 'pu1ch18_')
     .replace(/'ch9_student_profile'/g, "'pu1ch18_student_profile'")
     .replace(/'ch9_lang'/g, "'pu1ch18_lang'")
     .replace(/CH9-PU1-/g, 'CH18-PU1-')
     .replace(/(_|\b)CH9(?=_|\b)/g, '$1CH18')
     .replace(/Ch9_Biomolecules_Mind_Map/g, 'Ch18_Neural_Control_Mind_Map')
     .replace(/Biomolecules_Colour_Notes/g, 'Neural_Control_Colour_Notes')
     .replace(/Chapter 9: Biomolecules/g, 'Chapter 18: Neural Control and Coordination')
     .replace(/Biomolecules Colour Notes download \(Chapter 9\)/g, 'Neural Control Colour Notes download (Chapter 18)')
     .replace(/Board Important \\u2013 Biomolecules/g, 'Board Important \\u2013 Neural Control and Coordination')
     .replace(/Biomolecules &ndash;/g, 'Neural Control and Coordination &ndash;')
     .replace(/Colour Notes – Biomolecules/g, 'Colour Notes – Neural Control and Coordination')
     .replace(/alt="Biomolecules Mind Map"/g, 'alt="Neural Control and Coordination Mind Map"')
     .replace(/Biomolecules colour notes/g, 'Neural Control colour notes')
     .replace(/study notes for Biomolecules/g, 'study notes for Neural Control and Coordination')
     .replace(/BAIO Learning System &middot; Biomolecules/g, 'BAIO Learning System &middot; Neural Control and Coordination')
     .replace(/Chapter 9 Updates/g, 'Chapter 18 Updates')
     .replace(/My Chapter 9 Notes/g, 'My Chapter 18 Notes')
     .replace(/Chapter 9 Handwritten Notes/g, 'Chapter 18 Handwritten Notes')
     .replace(/Chapter 9 Razorpay/g, 'Chapter 18 Razorpay')
     .replace(/Chapter 9's own 'CH9-PREMIUM'/g, "Chapter 18's own 'CH18-PREMIUM'")
     .replace(/Ch 9 Biomolecules deck/g, 'Ch 18 deck');
s = s.replace("s['*'] || s['pu1-ch9'] || s['pu1-all']", "s['*'] || s['pu1-ch18'] || s['pu1-all']")   /* Board Important unlock */
     .replace('data-ch="pu1-ch9" defer></script>', 'data-ch="pu1-ch18" defer></script>')   /* NEET tricks link */
     .replace('needs to set up Chapter 9 payment here.', 'needs to set up Chapter 18 payment here.')
     .replace("Chapter 9's own 'CH18-PREMIUM'", "Chapter 18's own 'CH18-PREMIUM'");
/* Class presentation narration: the words being spoken animate on the slide (no dimmed box).
   Each sentence's cue lists the card(s) it is about (spot-cues.json: [x, y, w, h, [text line boxes]]);
   the card lifts gently and a highlighter sweeps across its text lines in reading order. */
rep('.ppt-spot.soft{box-shadow:0 0 0 3px #D4AF37,0 0 0 4000px rgba(10,16,30,.12);}', `.ppt-spot.soft{box-shadow:0 0 0 3px #D4AF37,0 0 0 4000px rgba(10,16,30,.12);}
.ppt-hl{position:absolute;background-repeat:no-repeat;transform-origin:50% 55%;animation:pptHlIn .5s cubic-bezier(.2,.8,.2,1) both;isolation:isolate;pointer-events:none;}
.ppt-hl.out{animation:pptHlOut .32s ease forwards;}
@keyframes pptHlIn{from{transform:none;box-shadow:0 0 0 rgba(10,16,30,0)}to{transform:scale(1.035) translateY(-3px);box-shadow:0 12px 28px rgba(10,16,30,.26)}}
@keyframes pptHlOut{from{transform:scale(1.035) translateY(-3px);opacity:1}to{transform:none;opacity:0}}
.ppt-hl-mark{position:absolute;display:block;border-radius:.35em;background:linear-gradient(90deg,rgba(255,221,87,.85),rgba(255,200,40,.75));mix-blend-mode:multiply;transform:scaleX(0);transform-origin:0 50%;animation:pptMark .7s cubic-bezier(.3,.6,.3,1) forwards;}
@keyframes pptMark{to{transform:scaleX(1)}}
@media (prefers-reduced-motion: reduce){ .ppt-hl,.ppt-hl.out{animation:none;} .ppt-hl-mark{animation:none;transform:none;} }`);
rep(`function pptClearSpot(){
  pptSpotLast = null;
  const sp = document.getElementById('pptSpot'); if(sp) sp.classList.remove('on');
  pptUnzoom();
}`, `function pptClearSpot(){
  pptSpotLast = null;
  const sp = document.getElementById('pptSpot'); if(sp) sp.classList.remove('on');
  pptTextAnimOut(document.getElementById('pptSpotLayer'));
  pptUnzoom();
}
/* fade out the animated words of the previous sentence */
function pptTextAnimOut(layer){
  if(!layer) return; layer._hlSig = '';
  layer.querySelectorAll('.ppt-hl:not(.out)').forEach(e=>{ e.classList.add('out'); setTimeout(()=>e.remove(), 340); });
}
/* a new slide image: never leave the last slide's words floating over it */
document.addEventListener('load', e=>{ if(e.target && e.target.id === 'pptImg') pptTextAnimOut(document.getElementById('pptSpotLayer')); }, true);
/* lift the card(s) this sentence is about and sweep a highlighter across their words, line by line */
function pptTextAnim(g, targets){
  const layer = g.layer, k = g.w/1920, src = g.img.currentSrc || g.img.src;
  const sig = src + '|' + g.w + '|' + JSON.stringify(targets.map(t=>t.slice(0,4)));
  if(layer._hlSig === sig) return;   /* same sentence again (resize, repeat): keep it as it is */
  pptTextAnimOut(layer); layer._hlSig = sig;
  const rad = Math.round(22*k) + 'px';
  let delay = 0;
  targets.forEach((t, n)=>{
    const x = t[0]*k, y = t[1]*k, w = t[2]*k, h = t[3]*k;
    const lines = (t[4] && t[4].length) ? t[4] : [[t[0] + t[2]*.05, t[1] + t[3]*.25, t[2]*.9, t[3]*.5]];
    const el = document.createElement('div'); el.className = 'ppt-hl';
    Object.assign(el.style, {left:x+'px', top:y+'px', width:w+'px', height:h+'px', borderRadius:rad,
      backgroundImage:'url("'+src+'")', backgroundSize:g.w+'px '+g.h+'px', backgroundPosition:(-x)+'px '+(-y)+'px', animationDelay:(n*0.12)+'s'});
    lines.forEach(l=>{
      const lw = l[2]*k, lh = l[3]*k, b = document.createElement('i'); b.className = 'ppt-hl-mark';
      const dur = Math.min(1.1, 0.35 + lw/900);
      Object.assign(b.style, {left:(l[0]*k - x - 4)+'px', top:(l[1]*k - y + lh*.08)+'px', width:(lw + 8)+'px', height:(lh*.86)+'px',
        animationDelay:(0.3 + delay)+'s', animationDuration:dur+'s'});
      delay += dur*0.85;
      el.appendChild(b);
    });
    layer.appendChild(el);
  });
}`);
cut('function pptSpotlight(i, total){', "window.addEventListener('resize', ()=>{ if(pptSpotLast && pptTalking) pptSpotlight", `function pptSpotlight(i, total){
  pptSpotLast = [i, total];
  pptSceneStep(i, total);   /* live diagram acts out this sentence */
  if(!pptAnim || pptIdx === 0 || pptIdx === pptSlides().length-1){ pptClearSpot(); if(pptAnim) pptSpotLast = [i, total]; return; }  /* intro slide: no animation */
  if(pptFsState && pptFsState.scale && pptFsState.scale !== 1){ pptClearSpot(); return; }  /* teacher is pinch-zooming */
  const cues = PPT_CUES && PPT_CUES[pptDeck] && PPT_CUES[pptDeck][pptLang] && PPT_CUES[pptDeck][pptLang][pptIdx];
  if(!cues || !cues.length){ pptClearSpot(); pptSpotLast = [i, total]; return; }
  /* one cue per narration sentence (the card or cards it is about); other-length lists fall back to proportional mapping */
  let tg = cues.length === total ? cues[i] : cues[Math.min(cues.length-1, Math.floor(i*cues.length/Math.max(1,total)))];
  if(!tg || !tg.length) return;
  if(typeof tg[0] === 'number') tg = [tg];   /* older single-box cues */
  const g = pptPlaceLayer(); if(!g) return;
  pptUnzoom();
  pptTextAnim(g, tg);
}
`);
rep("pu1-ch18-assets/narration.json?v=1'", "pu1-ch18-assets/narration.json?v=2'");
rep("pu1-ch18-assets/spot-cues.json?v=11'", "pu1-ch18-assets/spot-cues.json?v=12'");
rep("pu1-ch18-assets/explain.json?v=2'", "pu1-ch18-assets/explain.json?v=3'");
/* DPUE CET MCQs tab: this chapter's own I PUC set */
rep("DPUEMCQ.mount(el, {ch:9, cls:'pu1'})", "DPUEMCQ.mount(el, {ch:18, cls:'pu1'})");
/* NCERT Diagram MCQs for this chapter (diagram-mcq.html?c=1-18, added by diagram-mcq.py) */
if (!s.includes('diagram-mcq-link')) rep('    <button onclick="dismissWhatsNew()" aria-label="Dismiss">&times;</button>\n  </div>\n  <div class="desktop-row">',
  '    <button onclick="dismissWhatsNew()" aria-label="Dismiss">&times;</button>\n  </div>\n' + DMCQ_LINK + '  <div class="desktop-row">');
/* Typed Notes 1 (Narendra Sir's original PDF) listed before the generated Typed Notes 2 */
rep("${pdfRow('typed_notes')}", "${pdfRow('typed_notes_1')}${pdfRow('typed_notes')}");
fs.writeFileSync(path.join(ROOT, 'pu1-ch18.html'), s);

/* leftovers report */
const left = s.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /ch9|Biomolec|Chapter 9|ಜೈವಿಕ ಅಣು|जैव अणु|enzyme/i.test(l) && l.length < 3000);
console.log('pu1-ch18.html', (s.length / 1024).toFixed(0) + ' KB;', DATA.mcq.length, 'MCQ', DATA.neet.length, 'NEET', KCET.length, 'KCET', DESC.length, 'desc');
left.slice(0, 60).forEach(([n, l]) => console.log('  ' + n + ': ' + l.trim().slice(0, 150)));
