/* PU-I chapter kit: builds pu1-chNN.html, the full chapter app with every tab, from the built Ch19 page
   (pu1-ch19.html) and the chapter's own content in scripts/pu1-chNN/.
   Run after the asset builders (slides.js, assets.js, explain.js, worksheets.js, kcet-figs.py):
     node scripts/pu1-bio-kit/build.js 14
   Slide lists, one-shot parts and page counts come from pu1-chNN-assets/manifest.json.
   Premium/notes keys follow the chapter number ('CH14-PREMIUM' …), exactly as on the other PU-I pages. */
const fs = require('fs'), path = require('path');
const K = require('./load.js')(process.argv[2]);
const { S, Q, M, C, KN, HI, ROOT, A, n: N } = K;
const MEDIA = 'https://narendra-bio-sir.github.io/BAIO-Media/';   /* PDFs live in the BAIO-Media repo */
const man = JSON.parse(fs.readFileSync(path.join(K.AP, 'manifest.json'), 'utf8'));
['std', 'large', 'osParts', 'cnPages', 'hwPages', 'tnPages'].forEach(k => { if (man[k] == null) throw new Error('manifest.' + k + ' missing: run slides.js and assets.js first'); });

/* ---------- deterministic balanced shuffling (same as Ch18/Ch19) ---------- */
function rng(seed){ let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(s){ let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function targets(n, seed){ const r = rng(seed), out = []; while (out.length < n) { const b = [0,1,2,3]; for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } out.push(...b); } return out.slice(0, n); }
function place(opts, t, seed){ const r = rng(seed); const wrong = opts.slice(1); for (let i = wrong.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [wrong[i], wrong[j]] = [wrong[j], wrong[i]]; } const o = wrong.slice(); o.splice(t, 0, opts[0]); return o; }

/* ---------- content checks: every question well formed, no duplicate options, every topic filled ---------- */
const topics = S.topics, errs = [];
topics.forEach(t => {
  ['study', 'concepts'].forEach(k => { if (!(k === 'study' ? S.study : S.concepts)[t.id]) errs.push(k + ' missing ' + t.id); });
  if (!(Q.flashcards[t.id] || []).length) errs.push('flashcards missing ' + t.id);
  (Q.mcq[t.id] || errs.push('mcq missing ' + t.id) && []).forEach(([d, q, o], i) => { if (!q || !Array.isArray(o) || o.length !== 4 || new Set(o).size !== 4) errs.push('bad mcq ' + t.id + ' #' + (i + 1) + ': ' + q); });
  (Q.neet[t.id] || errs.push('neet missing ' + t.id) && []).forEach((x, i) => { if (x.t !== 'ar' && x.t !== 's12' && (!x.o || x.o.length !== 4 || new Set(x.o).size !== 4)) errs.push('bad neet ' + t.id + ' #' + (i + 1)); if (x.t === 'ar' && !(x.ans >= 0 && x.ans <= 3)) errs.push('bad A/R key ' + t.id + ' #' + (i + 1)); if (x.t === 's12' && !['CC', 'CI', 'IC', 'II'].includes(x.ans)) errs.push('bad s12 key ' + t.id + ' #' + (i + 1)); });
  (M.kcet[t.id] || errs.push('kcet missing ' + t.id) && []).forEach(([f, d, q, o], i) => { if (!o || o.length !== 4 || new Set(o).size !== 4) errs.push('bad kcet ' + t.id + ' #' + (i + 1) + ': ' + q); });
  if (!(M.desc[t.id] || []).length) errs.push('desc missing ' + t.id);
});
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }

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

const WS = require('./worksheets.js').files(K);
DATA.pdfs.handwritten_notes = { title: "Narendra Sir's Handwritten Notes", desc: 'Complete Chapter ' + N + ' notes in handwritten style · ' + man.hwPages + ' pages · diagrams, tables & exam stars', section: 'study', data: MEDIA + A + '/pdf-handwritten_notes.pdf?v=1' };
DATA.pdfs.typed_notes = { title: "Narendra Sir's Typed Notes", desc: 'Complete Chapter ' + N + ' study notes with NCERT diagrams · ' + man.tnPages + ' pages', section: 'study', data: MEDIA + A + '/pdf-typed_notes.pdf?v=1' };
DATA.pdfs.diagrams = { title: 'Important Diagrams (PDF)', desc: 'All ' + M.diagrams.length + ' diagrams of this chapter (' + M.diagrams.filter(d => d.ncert).length + ' NCERT figures) on printable pages', section: 'study', data: MEDIA + A + '/pdf-diagrams.pdf?v=1' };
const TOPIC_WORKSHEET_FILES = {};
topics.forEach(t => { const k = 'ws_' + t.id; TOPIC_WORKSHEET_FILES[t.id] = k; DATA.pdfs[k] = { title: t.name, desc: 'Worksheet · 2 pages', section: 'worksheet', data: A + '/' + WS[t.id] }; });

const KCET = []; id = 0;
topics.forEach(t => { const L = M.kcet[t.id], T = targets(L.length, hash('kcet' + t.id));
  L.forEach(([f, d, q, o, e, A1, B1], i) => { const x = { topic: t.id, difficulty: d, format: f, q }; if (A1) { x.colA = A1; x.colB = B1; } Object.assign(x, { options: place(o, T[i], hash(q + f)), exp: e, answer: T[i], id: id++ }); KCET.push(x); }); });
/* diagram questions: NCERT figure with the answer label hidden under a ? (kcet-figs.py) */
{ const ff = path.join(K.dir, 'kcet-figs.json'), FIGS = fs.existsSync(ff) ? JSON.parse(fs.readFileSync(ff, 'utf8')) : {};
  KCET.forEach(x => { const k = Object.keys(FIGS).find(k => x.q.startsWith(k)); if (k) Object.assign(x, FIGS[k]); });
  const miss = KCET.filter(x => x.format === 'diagram' && !x.img); if (miss.length) throw new Error('diagram question without a figure: ' + miss[0].q); }
const DESC = []; topics.forEach(t => M.desc[t.id].forEach(([m, d, q, a]) => DESC.push({ topic: t.id, marks: m, difficulty: d, q, a })));
const GLOSS = M.glossary.map(([term, def]) => ({ term, def }));
const GLOSS_TR = {}; M.glossary.forEach(([term]) => { const kn = KN.glossary[term], hi = HI.glossary[term]; if (kn || hi) GLOSS_TR[term] = { kn: kn || '', hi: hi || '' }; });
const STUDY_TR = {}, CONC_TR = {};
topics.forEach(t => { STUDY_TR[t.id] = { kn: KN.study[t.id], hi: HI.study[t.id] }; CONC_TR[t.id] = { kn: KN.concepts[t.id], hi: HI.concepts[t.id] }; });
const J = x => JSON.stringify(x);

/* ---------- template surgery on the built Ch19 page ---------- */
let s = fs.readFileSync(path.join(ROOT, 'pu1-ch19.html'), 'utf8');
function setConst(name, value, tail){
  const re = new RegExp('^const ' + name + ' = .*$', 'm');
  if (!re.test(s)) throw new Error('const not found: ' + name);
  s = s.replace(re, () => 'const ' + name + ' = ' + value + ';' + (tail || ''));
}
function rep(a, b, all){
  if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 80));
  s = all ? s.split(a).join(b) : s.replace(a, () => b);
}

setConst('DATA', J(DATA));
setConst('TOPIC_WORKSHEET_FILES', J(TOPIC_WORKSHEET_FILES));
setConst('KCET_QUESTIONS', J(KCET));
setConst('STUDY_TRANSLATIONS_CH19', J(STUDY_TR));
setConst('CONCEPT_TRANSLATIONS_CH19', J(CONC_TR));
setConst('STUDYTIPS_CH19_EN', J(M.tips));
setConst('STUDYTIPS_CH19_TRANSLATIONS', J({ kn: KN.tips, hi: HI.tips }));
setConst('BOARD_IMPORTANT_CH19', J(M.board));
setConst('DESC_QUESTIONS', J(DESC));
setConst('TREE_DATA', J(M.tree));
setConst('COMPARE_DATA', J(M.compare));
setConst('GLOSSARY_DATA', J(GLOSS));
setConst('GLOSSARY_TRANSLATIONS_CH19', J(GLOSS_TR));
setConst('CH19_DIAGRAMS', J(M.diagrams));
setConst('DIAGRAM_SECTIONS', J(M.diagramSections));
rep('NCERT Class XI figures (pu1-ch19-assets/ncert-fig-19-*.jpg)', `NCERT Class XI figures (${A}/ncert-fig-${N}-*.jpg)`);

/* Study Tips "View example": this chapter's own Study Mode tables, in the chosen language */
const TE = C.tipExamples || {};
Object.entries(TE).forEach(([i, k]) => { if (!S.study[k]) throw new Error('tipExamples: no topic ' + k); if (!M.tips.theory[i]) throw new Error('tipExamples: no tip #' + i); });
setConst('TIP_EXAMPLE_INDEX', J(TE).replace(/"(\d+)":/g, '$1:'));
{
  const ex = [...new Set(Object.values(TE))].map(k => { const ic = (C.icons || {})[k] || '📋';
    return `  '${k}': { title:${J({ en: ic + ' ' + S.study[k].table.title, kn: ic + ' ' + KN.study[k].table.title, hi: ic + ' ' + HI.study[k].table.title })}, render: lang=>tipTable('${k}', lang) }`; }).join(',\n');
  const i = s.indexOf('const TIP_EXAMPLES = {'), j = s.indexOf('\n};\n', i);
  if (i < 0 || j < 0) throw new Error('TIP_EXAMPLES not found');
  s = s.slice(0, i) + 'const TIP_EXAMPLES = {\n' + ex + s.slice(j);
}

/* Class presentation: Standard + Large Text decks */
const list = (dir, n) => J(Array.from({ length: n }, (_, i) => 'pu1-ch19-assets/' + dir + 'slide-' + String(i + 1).padStart(2, '0') + '.jpg'));
setConst('CLASS_SLIDES', list('', man.std));
setConst('CLASS_SLIDES_LARGE', list('proj/', man.large));
rep('(Ch19 decks are built by scripts/pu1-ch19/slides.js)', `(Ch${N} decks are built by scripts/pu1-bio-kit/slides.js ${N})`);
setConst('OS_SKIP', J(man.osSkip || []), '   /* 0-based slide indices left out of the revision */');
setConst('OS_DROP', J(man.osDrop || { en: {}, kn: {}, hi: {} }), '   /* per language: slide index -> sentence numbers left out */');
setConst('OS_PARTS', J(man.osParts));
{
  const i = s.indexOf('const OS_TXT = {'), j = s.indexOf('const osT =', i);
  let blk = s.slice(i, j);
  for (const L of ['en', 'kn', 'hi']) {
    const k = blk.indexOf('  ' + L + ':{');
    const nextL = { en: '  kn:{', kn: '  hi:{', hi: '};' }[L];
    const e = blk.indexOf(nextL, k + 3);
    let seg = blk.slice(k, e);
    seg = seg.replace(/intro:'(?:[^'\\]|\\.)*'/, () => "intro:'" + C.os[L].intro.replace(/'/g, "\\'") + "'")
             .replace(/outro:'(?:[^'\\]|\\.)*'/, () => "outro:'" + C.os[L].outro.replace(/'/g, "\\'") + "'");
    blk = blk.slice(0, k) + seg + blk.slice(e);
  }
  s = s.slice(0, i) + blk + s.slice(j);
}
const V = String(C.assetVersion || 1);
rep("pu1-ch19-assets/narration.json?v=1'", "pu1-ch19-assets/narration.json?v=" + V + "'");
rep("pu1-ch19-assets/spot-cues.json?v=1'", "pu1-ch19-assets/spot-cues.json?v=" + V + "'");
rep("pu1-ch19-assets/explain.json?v=1'", "pu1-ch19-assets/explain.json?v=" + V + "'");

/* Podcasts: only when Narendra Sir's recorded episodes exist for this chapter (baio-podcasts repo) */
{
  const PODCAST_REPO = path.join(ROOT, '..', 'baio-podcasts');
  const have = ['english', 'kannada', 'hindi', 'marathi', 'urdu'].every(f => fs.existsSync(path.join(PODCAST_REPO, A, 'podcast-' + f + '.mp3')));
  if (have) rep('baio-podcasts/pu1-ch19-assets/podcast-', 'baio-podcasts/' + A + '/podcast-', true);
  else {
    rep("  {id:'podcast', label:'Audio Podcast'},\n", '');
    rep("tabs:['study','colournotes','oneshot','concepts','podcast','studytips','boardimp','diagrams']", "tabs:['study','colournotes','oneshot','concepts','studytips','boardimp','diagrams']");
    s = s.replace(/baio-podcasts\/pu1-ch19-assets\/podcast-/g, 'baio-podcasts/' + A + '/podcast-');
    rep("'papergen','boardimp','podcast'];", "'papergen','boardimp'];");
    rep(", boardimp:'Board Important', podcast:'Audio Podcast'};", ", boardimp:'Board Important'};");
  }
}

/* Colour Notes, Handwritten Notes, Typed Notes, Premium */
setConst('COLOUR_NOTES_PAGES', String(man.cnPages));
rep("&tn=PU-I%20Ch%2019%20Colour%20Notes'; /* Chemical Coordination Colour Notes ₹100 (UPI) */", `&tn=PU-I%20Ch%20${N}%20Colour%20Notes'; /* ${C.short || C.title} Colour Notes ₹100 (UPI) */`);
rep("&tn=PU-I%20Ch%2019%20Handwritten%20Notes';", `&tn=PU-I%20Ch%20${N}%20Handwritten%20Notes';`);
s = s.replace(/\d+-page handwritten-style notes/g, () => man.hwPages + '-page handwritten-style notes');
s = s.replace(/All \d+ topics, condensed/g, 'All ' + topics.length + ' topics, condensed');
s = s.replace(/(\d+) full-colour pages/g, () => man.cnPages + ' full-colour pages');
setConst('RAZORPAY_PREMIUM_LINK', J(C.premium).replace(/^"|"$/g, "'"));

/* Short Notes & Tricks, Diagram MCQs, DPUE MCQs, Quick Card, home skin */
rep('tricks.html#pu1-ch19', 'tricks.html#' + K.id, true);
rep('Pick any two glands to generate', C.comparePick || 'Pick any two to generate');
rep('special-edition.html?ch=pu1-ch19', 'special-edition.html?ch=' + K.id, true);
rep('diagram-mcq.html?c=1-19', 'diagram-mcq.html?c=1-' + N, true);
rep("DPUEMCQ.mount(el, {ch:19, cls:'pu1'})", `DPUEMCQ.mount(el, {ch:${N}, cls:'pu1'})`);
rep("QuickCard.mount(document.getElementById('content'), {id:'pu1-ch19', base:'', title:'Chemical Coordination and Integration', cls:'I PUC', ch:19})",
    `QuickCard.mount(document.getElementById('content'), {id:'${K.id}', base:'', title:${J(C.title).replace(/^"|"$/g, "'")}, cls:'I PUC', ch:${N}})`);
rep('data-ch="pu1-ch19" defer></script>', `data-ch="${K.id}" defer></script>`);
rep('data-icon="🧪" data-ch="pu1-ch19"', `data-icon="${C.icon}" data-ch="${K.id}"`);
rep("s['*'] || s['pu1-ch19'] || s['pu1-all']", `s['*'] || s['${K.id}'] || s['pu1-all']`);

/* Header, titles, jump list */
s = s.replace(/<div class="topic-sub" id="topicSubline">[^<]*<\/div>/, () => '<div class="topic-sub" id="topicSubline">' + (C.subline || topics.map(t => t.name).join(' · ')).replace(/&(?!amp;)/g, '&amp;') + '</div>');
/* Study Mode: each section as bullet points (one sentence per point) instead of one long paragraph */
{
  const OLD = '<h4>${sec.h}</h4><p>${sec.body}</p></div>`;';
  if (!s.includes(OLD)) throw new Error('study section template not found');
  s = s.replace(OLD, '<h4>${sec.h}</h4><ul class="sec-pts">${secPoints(sec.body).map(x=>`<li>${x}</li>`).join(\'\')}</ul></div>`;');
  const FN = require('./text.js').displaySentences.toString().replace(/^function displaySentences/, 'function secPoints') + '\n';
  s = s.replace('function renderStudy(){', FN + 'function renderStudy(){');
  s = s.replace('.section p{font-size:13.5px;line-height:1.65;color:var(--ink);margin:0;}',
    '.section p{font-size:13.5px;line-height:1.65;color:var(--ink);margin:0;}\n'
    + '.sec-pts{margin:0;padding-left:20px;font-size:13.5px;line-height:1.6;color:var(--ink);}\n'
    + '.sec-pts li{margin:0 0 6px;padding-left:2px;}.sec-pts li:last-child{margin-bottom:0;}\n'
    + '.sec-pts li::marker{color:var(--teal);}');
}
{
  const JUMP = require('./jump.js');
  s = JUMP.apply(s, K.id);
}

/* identifiers, keys, names and assets */
const slugT = C.slug || C.title.replace(/\W+/g, '_');
const KEEP = '\u0000KEEP19\u0000';
s = s.split('<b>Chapter 19</b><span class="chapter-jump-title">Chemical Coordination and Integration').join(KEEP);
s = s.split('pu1-ch19-assets').join(A)
     .split('pu1ch19').join('pu1ch' + N)
     .split('CH19').join('CH' + N)
     .split('Ch19_Chemical_Coordination_Mind_Map').join('Ch' + N + '_' + slugT + '_Mind_Map')
     .split('Chemical_Coordination_Colour_Notes').join(slugT + '_Colour_Notes')
     .split('Chemical Coordination and Integration').join(C.title)
     .split('Chemical Coordination Colour Notes').join((C.short || C.title) + ' Colour Notes')
     .split('Chemical Coordination colour notes').join((C.short || C.title) + ' colour notes')
     .split('Chapter 19').join('Chapter ' + N)
     .split('Ch 19 deck').join('Ch ' + N + ' deck')
     .split('Ch19 has no live in-slide scenes').join('Ch' + N + ' has no live in-slide scenes')
     .split('ರಾಸಾಯನಿಕ ಸಮನ್ವಯ ಮತ್ತು ಏಕೀಕರಣ').join(C.titleKn)
     .split('रासायनिक समन्वय तथा एकीकरण').join(C.titleHi)
     .split(KEEP).join('<b>Chapter 19</b><span class="chapter-jump-title">Chemical Coordination and Integration');
fs.writeFileSync(path.join(ROOT, K.id + '.html'), s);

/* leftovers report: anything still about Ch19 */
const left = s.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /ch19|ch-19|chemical coord|hormon|endocrin|gland|Chapter 19|ರಾಸಾಯನಿಕ|रासायनिक/i.test(l) && l.length < 3000 && !/chapter-jump|href="pu1-ch19.html"|<b>Chapter 19<\/b>/.test(l));
console.log(K.id + '.html', (s.length / 1024).toFixed(0) + ' KB;', DATA.flashcards.length, 'cards', DATA.mcq.length, 'MCQ', DATA.neet.length, 'NEET', KCET.length, 'KCET', DESC.length, 'desc', GLOSS.length, 'glossary', M.diagrams.length, 'diagrams');
left.slice(0, 60).forEach(([n, l]) => console.log('  ' + n + ': ' + l.trim().replace(/'[A-Za-z0-9_-]{6,}'/g, "'***'").slice(0, 160)));
