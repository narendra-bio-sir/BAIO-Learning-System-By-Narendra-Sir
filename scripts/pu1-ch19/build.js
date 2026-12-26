/* Builds pu1-ch19.html (PU-I Ch19 Chemical Coordination and Integration): the full chapter app with every tab,
   made from the built Ch18 page (pu1-ch18.html) and the content in this folder.
   Run after the asset builders (slides.js, render-cn.js, render-hw.js, typed-notes.js, diagrams-pdf.js, explain.js,
   kcet-figs.py, worksheets.js):  node scripts/pu1-ch19/build.js
   Slide lists, one-shot parts and page counts come from pu1-ch19-assets/manifest.json. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const S = require('./study.js'), Q = require('./questions.js'), M = require('./more.js');
S.concepts = require('./concepts.js');
const KN = Object.assign({}, require('./tr-kn.js'), require('./tr-kn-more.js'));
const HI = Object.assign({}, require('./tr-hi.js'), require('./tr-hi-more.js'));
const A = 'pu1-ch19-assets';
const MEDIA = 'https://narendra-bio-sir.github.io/BAIO-Media/';   /* PDFs live in the BAIO-Media repo */
const man = JSON.parse(fs.readFileSync(path.join(ROOT, A, 'manifest.json'), 'utf8'));

/* ---------- deterministic balanced shuffling (same as Ch18) ---------- */
function rng(seed){ let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(s){ let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function targets(n, seed){ const r = rng(seed), out = []; while (out.length < n) { const b = [0,1,2,3]; for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } out.push(...b); } return out.slice(0, n); }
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
    DATA.neet.push(Object.assign(base,
      x.t === 'ar' ? { assertion: x.a, reason: x.r } :
      x.t === 'match' ? { q: 'Match Column I with Column II:', colA: x.A, colB: x.B } :
      x.t === 'cistate' ? { qtype: x.qtype, statements: x.s } :
      x.t === 's12' ? { s1: x.s1, s2: x.s2 } :
      x.t === 'seq' ? { q: x.q, steps: x.steps } : { q: x.q },
      { options: o, exp: x.e, answer: ans, id: id++ }));
  }); });

const WS = { 'endo':'worksheet-t1-endocrine-glands.html', 'hypo':'worksheet-t2-hypothalamus-pituitary.html', 'thyroid':'worksheet-t3-pineal-thyroid-parathyroid.html', 'adrenal':'worksheet-t4-thymus-adrenal.html', 'pancreas':'worksheet-t5-pancreas.html', 'gonads':'worksheet-t6-testis-ovary.html', 'nonendo':'worksheet-t7-heart-kidney-gi.html', 'mechanism':'worksheet-t8-hormone-action.html' };
DATA.pdfs.handwritten_notes = { title: "Narendra Sir's Handwritten Notes", desc: 'Complete Chapter 19 notes in handwritten style · ' + man.hwPages + ' pages · diagrams, tables & exam stars', section: 'study', data: MEDIA + A + '/pdf-handwritten_notes.pdf?v=1' };
DATA.pdfs.typed_notes = { title: "Narendra Sir's Typed Notes", desc: 'Complete Chapter 19 study notes with NCERT diagrams · ' + man.tnPages + ' pages', section: 'study', data: MEDIA + A + '/pdf-typed_notes.pdf?v=1' };
DATA.pdfs.diagrams = { title: 'Important Diagrams (PDF)', desc: 'All ' + M.diagrams.length + ' diagrams of this chapter (' + M.diagrams.filter(d => d.ncert).length + ' NCERT figures) on printable pages', section: 'study', data: MEDIA + A + '/pdf-diagrams.pdf?v=1' };
const TOPIC_WORKSHEET_FILES = {};
topics.forEach(t => { const k = 'ws_' + t.id; TOPIC_WORKSHEET_FILES[t.id] = k; DATA.pdfs[k] = { title: t.name, desc: 'Worksheet · 2 pages', section: 'worksheet', data: A + '/' + WS[t.id] }; });

const KCET = []; id = 0;
topics.forEach(t => { const L = M.kcet[t.id], T = targets(L.length, hash('kcet' + t.id));
  L.forEach(([f, d, q, o, e, A1, B1], i) => { const x = { topic: t.id, difficulty: d, format: f, q }; if (A1) { x.colA = A1; x.colB = B1; } Object.assign(x, { options: place(o, T[i], hash(q + f)), exp: e, answer: T[i], id: id++ }); KCET.push(x); }); });
/* diagram questions: NCERT figure with the answer label hidden under a ? (kcet-figs.py) */
{ const FIGS = JSON.parse(fs.readFileSync(path.join(__dirname, 'kcet-figs.json'), 'utf8'));
  KCET.forEach(x => { const k = Object.keys(FIGS).find(k => x.q.startsWith(k)); if (k) Object.assign(x, FIGS[k]); });
  const miss = KCET.filter(x => x.format === 'diagram' && !x.img); if (miss.length) throw new Error('diagram question without a figure: ' + miss[0].q); }
const DESC = []; topics.forEach(t => M.desc[t.id].forEach(([m, d, q, a]) => DESC.push({ topic: t.id, marks: m, difficulty: d, q, a })));
const GLOSS = M.glossary.map(([term, def]) => ({ term, def }));
const GLOSS_TR = {}; M.glossary.forEach(([term]) => { if (!KN.glossary[term] || !HI.glossary[term]) throw new Error('glossary translation missing: ' + term); GLOSS_TR[term] = { kn: KN.glossary[term], hi: HI.glossary[term] }; });
const STUDY_TR = {}, CONC_TR = {};
topics.forEach(t => { STUDY_TR[t.id] = { kn: KN.study[t.id], hi: HI.study[t.id] }; CONC_TR[t.id] = { kn: KN.concepts[t.id], hi: HI.concepts[t.id] }; });
const J = x => JSON.stringify(x);

/* ---------- template surgery on the built Ch18 page ---------- */
let s = fs.readFileSync(path.join(ROOT, 'pu1-ch18.html'), 'utf8');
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
setConst('STUDY_TRANSLATIONS_CH18', J(STUDY_TR));
setConst('CONCEPT_TRANSLATIONS_CH18', J(CONC_TR));
setConst('STUDYTIPS_CH18_EN', J(M.tips));
setConst('STUDYTIPS_CH18_TRANSLATIONS', J({ kn: KN.tips, hi: HI.tips }));
setConst('BOARD_IMPORTANT_CH18', J(M.board));
setConst('DESC_QUESTIONS', J(DESC));
setConst('TREE_DATA', J(M.tree));
setConst('COMPARE_DATA', J(M.compare));
setConst('GLOSSARY_DATA', J(GLOSS));
setConst('GLOSSARY_TRANSLATIONS_CH18', J(GLOSS_TR));
setConst('CH18_DIAGRAMS', J(M.diagrams));
setConst('DIAGRAM_SECTIONS', J(M.diagramSections));
rep('NCERT Class XI figures (pu1-ch18-assets/ncert-fig-18-*.jpg)', 'NCERT Class XI figures (pu1-ch19-assets/ncert-fig-19-*.jpg)');

/* Study Tips "View example": this chapter's own Study Mode tables, in the chosen language */
setConst('TIP_EXAMPLE_INDEX', "{0:'thyroid', 2:'hypo', 3:'pancreas', 4:'mechanism'}");
{
  const IC = { thyroid: '🦋', hypo: '🧠', pancreas: '🍬', mechanism: '🔑' };
  const ex = Object.keys(IC).map(k => `  '${k}': { title:${J({ en: IC[k] + ' ' + S.study[k].table.title, kn: IC[k] + ' ' + KN.study[k].table.title, hi: IC[k] + ' ' + HI.study[k].table.title })}, render: lang=>tipTable('${k}', lang) }`).join(',\n');
  const i = s.indexOf('const TIP_EXAMPLES = {'), j = s.indexOf('\n};\n', i);
  if (i < 0 || j < 0) throw new Error('TIP_EXAMPLES not found');
  s = s.slice(0, i) + 'const TIP_EXAMPLES = {\n' + ex + s.slice(j);
}

/* Class presentation: Standard + Large Text decks (this chapter has no Animated deck) */
const list = (dir, n) => J(Array.from({ length: n }, (_, i) => 'pu1-ch18-assets/' + dir + 'slide-' + String(i + 1).padStart(2, '0') + '.jpg'));
setConst('CLASS_SLIDES', list('', man.std));
setConst('CLASS_SLIDES_LARGE', list('proj/', man.large));
rep("return (v==='large'||v==='anim') ? v : 'std';", "return v==='large' ? v : 'std';");
s = s.replace(/      <button type="button" class="\$\{pptDeck==='anim'\?'active':''\}" onclick="pptSetDeck\('anim'\)">🎬 Animated <span>[^<]*<\/span><\/button>\n/, () => '');
if (s.includes("pptDeck==='anim'?'active':''")) throw new Error('Animated deck button still there');
rep('(Ch18 decks are built by scripts/pu1-ch18/slides.js)', '(Ch19 decks are built by scripts/pu1-ch19/slides.js)');
setConst('OS_SKIP', J(man.osSkip || []), '   /* 0-based slide indices left out of the revision */');
setConst('OS_DROP', J(man.osDrop || { en: {}, kn: {}, hi: {} }), '   /* per language: slide index -> sentence numbers left out */');
setConst('OS_PARTS', J(man.osParts));
const OS_IO = {
  en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 19, Chemical Coordination and Integration, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
        outro: 'That completes the one-shot revision of Chemical Coordination and Integration. Quickly recall the big ideas. Hormones are non-nutrient chemicals made in trace amounts by ductless glands. The hypothalamus controls the pituitary through releasing and inhibiting hormones. The pituitary makes growth hormone, prolactin, TSH, ACTH, LH, FSH and MSH, and releases oxytocin and vasopressin. Thyroid hormones control the basal metabolic rate, and parathyroid hormone raises blood calcium. The adrenal medulla makes the fight or flight hormones, and the cortex makes cortisol and aldosterone. Insulin lowers blood sugar and glucagon raises it. The testis makes androgens, and the ovary makes estrogen and progesterone. The heart makes ANF, and the kidney makes erythropoietin. Protein hormones act through second messengers, and steroid hormones act on the genome. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
  kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಹತ್ತೊಂಬತ್ತು, ರಾಸಾಯನಿಕ ಸಮನ್ವಯ ಮತ್ತು ಏಕೀಕರಣದ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
        outro: 'ಇದರೊಂದಿಗೆ ರಾಸಾಯನಿಕ ಸಮನ್ವಯ ಮತ್ತು ಏಕೀಕರಣದ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ಹಾರ್ಮೋನುಗಳು ನಾಳರಹಿತ ಗ್ರಂಥಿಗಳು ಅತ್ಯಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ ಮಾಡುವ ಪೋಷಕವಲ್ಲದ ರಾಸಾಯನಿಕಗಳು. ಹೈಪೋಥಲಾಮಸ್ ಬಿಡುಗಡೆ ಮತ್ತು ನಿರೋಧಕ ಹಾರ್ಮೋನುಗಳ ಮೂಲಕ ಪಿಟ್ಯುಟರಿಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಥೈರಾಯ್ಡ್ ಹಾರ್ಮೋನುಗಳು ಮೂಲ ಚಯಾಪಚಯ ದರವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ, ಪ್ಯಾರಾಥೈರಾಯ್ಡ್ ಹಾರ್ಮೋನು ರಕ್ತದ ಕ್ಯಾಲ್ಸಿಯಂ ಹೆಚ್ಚಿಸುತ್ತದೆ. ಅಡ್ರಿನಲ್ ಮೆಡುಲ್ಲಾ ಹೋರಾಟ ಅಥವಾ ಪಲಾಯನ ಹಾರ್ಮೋನುಗಳನ್ನು, ಕಾರ್ಟೆಕ್ಸ್ ಕಾರ್ಟಿಸೋಲ್ ಮತ್ತು ಆಲ್ಡೋಸ್ಟಿರೋನ್ ಮಾಡುತ್ತದೆ. ಇನ್ಸುಲಿನ್ ರಕ್ತದ ಸಕ್ಕರೆ ಇಳಿಸುತ್ತದೆ, ಗ್ಲುಕಗಾನ್ ಏರಿಸುತ್ತದೆ. ಹೃದಯ ANF, ಮೂತ್ರಪಿಂಡ ಎರಿಥ್ರೋಪೊಯೆಟಿನ್ ಮಾಡುತ್ತವೆ. ಪ್ರೋಟೀನ್ ಹಾರ್ಮೋನುಗಳು ಎರಡನೇ ಸಂದೇಶವಾಹಕಗಳ ಮೂಲಕ, ಸ್ಟೀರಾಯ್ಡ್ ಹಾರ್ಮೋನುಗಳು ಜೀನೋಮ್ ಮೇಲೆ ಕಾರ್ಯ ಮಾಡುತ್ತವೆ. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
  hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय उन्नीस, रासायनिक समन्वय तथा एकीकरण, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
        outro: 'इसके साथ रासायनिक समन्वय तथा एकीकरण का वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। हार्मोन अपोषक रसायन हैं जिन्हें नलिकाविहीन ग्रंथियाँ अल्प मात्रा में बनाती हैं। हाइपोथैलेमस मोचक और निरोधी हार्मोनों से पीयूष ग्रंथि को नियंत्रित करता है। थायरॉइड हार्मोन आधारी उपापचय दर नियंत्रित करते हैं, और पैराथायरॉइड हार्मोन रक्त कैल्शियम बढ़ाता है। अधिवृक्क मेड्यूला लड़ो या भागो हार्मोन बनाता है, और कॉर्टेक्स कॉर्टिसोल और एल्डोस्टेरॉन बनाता है। इंसुलिन रक्त शर्करा घटाता है और ग्लूकागॉन बढ़ाता है। हृदय ANF और वृक्क एरिथ्रोपोइटिन बनाते हैं। प्रोटीन हार्मोन द्वितीयक संदेशवाहकों से, और स्टेरॉयड हार्मोन जीनोम पर कार्य करते हैं। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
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
rep("pu1-ch18-assets/narration.json?v=2'", "pu1-ch18-assets/narration.json?v=1'");
rep("pu1-ch18-assets/spot-cues.json?v=12'", "pu1-ch18-assets/spot-cues.json?v=1'");
rep("pu1-ch18-assets/explain.json?v=3'", "pu1-ch18-assets/explain.json?v=1'");

/* Podcasts: Narendra Sir's five recorded episodes, hosted in the baio-podcasts repo */
{
  const PODCAST_REPO = path.join(ROOT, '..', 'baio-podcasts');
  ['english', 'kannada', 'hindi', 'marathi', 'urdu'].forEach(f => { if (!fs.existsSync(path.join(PODCAST_REPO, A, 'podcast-' + f + '.mp3'))) throw new Error('podcast missing: ' + f); });
  rep("baio-podcasts/pu1-ch18-assets/podcast-", "baio-podcasts/pu1-ch19-assets/podcast-", true);
}

/* Colour Notes, Handwritten Notes, Typed Notes */
setConst('COLOUR_NOTES_PAGES', String(man.cnPages));
rep("&tn=PU-I%20Ch%2018%20Colour%20Notes'; /* Neural Control Colour Notes ₹100 (UPI) */", "&tn=PU-I%20Ch%2019%20Colour%20Notes'; /* Chemical Coordination Colour Notes ₹100 (UPI) */");
rep("&tn=PU-I%20Ch%2018%20Handwritten%20Notes';", "&tn=PU-I%20Ch%2019%20Handwritten%20Notes';");
rep("${pdfRow('typed_notes_1')}${pdfRow('typed_notes')}", "${pdfRow('typed_notes')}");
s = s.replace(/\d+-page handwritten-style notes/g, () => man.hwPages + '-page handwritten-style notes');
s = s.replace(/All 8 topics, condensed/g, 'All ' + topics.length + ' topics, condensed');
s = s.replace(/(\d+) full-colour pages/g, () => man.cnPages + ' full-colour pages');
/* Premium unlock: Razorpay link for Chapter 19 */
setConst('RAZORPAY_PREMIUM_LINK', "'https://rzp.io/rzp/BTpzaQPS'");

/* Short Notes & Tricks, NEET tricks strip, NCERT Diagram MCQs, DPUE MCQs, Quick Card, home skin */
rep('tricks.html#pu1-ch18', 'tricks.html#pu1-ch19', true);
rep('Pick any two modifications to generate', 'Pick any two glands to generate');
rep('special-edition.html?ch=pu1-ch18', 'special-edition.html?ch=pu1-ch19', true);
rep('diagram-mcq.html?c=1-18', 'diagram-mcq.html?c=1-19', true);
rep("DPUEMCQ.mount(el, {ch:18, cls:'pu1'})", "DPUEMCQ.mount(el, {ch:19, cls:'pu1'})");
rep("QuickCard.mount(document.getElementById('content'), {id:'pu1-ch18', base:'', title:'Neural Control and Coordination', cls:'I PUC', ch:18})",
    "QuickCard.mount(document.getElementById('content'), {id:'pu1-ch19', base:'', title:'Chemical Coordination and Integration', cls:'I PUC', ch:19})");
rep('data-ch="pu1-ch18" defer></script>', 'data-ch="pu1-ch19" defer></script>');
rep('data-icon="🧠" data-ch="pu1-ch18"', 'data-icon="🧪" data-ch="pu1-ch19"');
rep("s['*'] || s['pu1-ch18'] || s['pu1-all']", "s['*'] || s['pu1-ch19'] || s['pu1-all']");

/* Header, titles, jump list */
s = s.replace(/<div class="topic-sub" id="topicSubline">[^<]*<\/div>/, () => '<div class="topic-sub" id="topicSubline">Endocrine Glands · Hypothalamus & Pituitary · Pineal, Thyroid & Parathyroid · Thymus & Adrenal · Pancreas · Testis & Ovary · Heart, Kidney & GI · Hormone Action</div>');
rep(`\n      <a class="notif-modal-item chapter-jump-item" href="pu1-ch19.html">
        <span class="chapter-jump-icon">🧪</span>
        <span><b>Chapter 19</b><span class="chapter-jump-title">Chemical Coordination and Integration</span></span>
      </a>`, '');
rep(`      <div class="notif-modal-item chapter-jump-item chapter-jump-current">
        <span class="chapter-jump-icon">🧠</span>
        <span><b>Chapter 18</b><span class="chapter-jump-title">Neural Control and Coordination</span></span>
        <span class="chapter-jump-current-tag">You're here</span>
      </div>`, `      <a class="notif-modal-item chapter-jump-item" href="pu1-ch18.html">
        <span class="chapter-jump-icon">🧠</span>
        <span><b>CHAP_EIGHTEEN_KEEP</b><span class="chapter-jump-title">NEURAL_KEEP</span></span>
      </a>
      <div class="notif-modal-item chapter-jump-item chapter-jump-current">
        <span class="chapter-jump-icon">🧪</span>
        <span><b>Chapter 19</b><span class="chapter-jump-title">Chemical Coordination and Integration</span></span>
        <span class="chapter-jump-current-tag">You're here</span>
      </div>`);

/* identifiers, keys, names and assets */
s = s.split('pu1-ch18-assets').join(A)
     .split('pu1ch18').join('pu1ch19')
     .split('CH18').join('CH19')
     .split('Ch18_Neural_Control_Mind_Map').join('Ch19_Chemical_Coordination_Mind_Map')
     .split('Neural_Control_Colour_Notes').join('Chemical_Coordination_Colour_Notes')
     .split('Neural Control and Coordination').join('Chemical Coordination and Integration')
     .split('Neural Control Colour Notes').join('Chemical Coordination Colour Notes')
     .split('Neural Control colour notes').join('Chemical Coordination colour notes')
     .split('Chapter 18').join('Chapter 19')
     .split('Ch 18 deck').join('Ch 19 deck')
     .split('Ch18 has no live in-slide scenes').join('Ch19 has no live in-slide scenes')
     .split('CHAP_EIGHTEEN_KEEP').join('Chapter 18').split('NEURAL_KEEP').join('Neural Control and Coordination');
s = s.replace(/Chapter 19's own 'CH19-PREMIUM'/g, "Chapter 19's own 'CH19-PREMIUM'");
fs.writeFileSync(path.join(ROOT, 'pu1-ch19.html'), s);

/* leftovers report */
const left = s.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /ch18|neural|neuron|synap|Chapter 18|ನರ ನಿಯಂತ್ರಣ|तंत्रिकीय/i.test(l) && l.length < 3000);
console.log('pu1-ch19.html', (s.length / 1024).toFixed(0) + ' KB;', DATA.flashcards.length, 'cards', DATA.mcq.length, 'MCQ', DATA.neet.length, 'NEET', KCET.length, 'KCET', DESC.length, 'desc', GLOSS.length, 'glossary');
left.slice(0, 60).forEach(([n, l]) => console.log('  ' + n + ': ' + l.trim().slice(0, 160)));
