/* PU-I Ch18 class presentation decks (Standard 1600x900 + Large Text 1920x1080, EN/KN/HI),
   narration.json, spot-cues.json and the one-shot/explain slide map. Slides are built from the
   chapter's own Study Mode content (study.js + tr-kn/tr-hi), so every language has the same slides.
   Run: node scripts/pu1-ch18/slides.js */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const S = require('./study.js'), KN = require('./tr-kn.js'), HI = require('./tr-hi.js'), X = require('./text.js');
const ROOT = path.join(__dirname, '..', '..'), A = path.join(ROOT, 'pu1-ch18-assets');
const LANGS = ['en', 'kn', 'hi'];
const STUDY = { en: S.study, kn: KN.study, hi: HI.study };
const NAMES = require('./names.js');
const POINTS = require('./points.js'); /* short large-print points shown on the slides */
const LI = { en: 1, kn: 2, hi: 3 };
const UI = {
  en: { ref: 'Ref: NCERT Biology Class XI, Chapter 18', note: 'NOTE', dia: 'DIAGRAM', kick: 'PU-I BIOLOGY · CHAPTER 18 · NEURAL CONTROL AND COORDINATION', part: 'Part', key: 'Key points', rem: 'Remember', chap: 'Neural Control and Coordination', sub: 'PU-I Biology · NCERT Class XI · NEET / KCET', by: 'Narendra Sir', role: 'Biology Educator · Founder/CEO, BAIO Learning System', road: 'What we will learn', thanks: 'Revise · Practise · Excel', foot: 'BAIO Learning System', ch: 'Chapter 18' },
  kn: { ref: 'ಆಧಾರ: NCERT ಜೀವಶಾಸ್ತ್ರ ತರಗತಿ XI, ಅಧ್ಯಾಯ 18', note: 'ಗಮನಿಸಿ', dia: 'ಚಿತ್ರ', kick: 'PU-I ಜೀವಶಾಸ್ತ್ರ · ಅಧ್ಯಾಯ 18 · ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಮನ್ವಯ', part: 'ಭಾಗ', key: 'ಮುಖ್ಯ ಅಂಶಗಳು', rem: 'ನೆನಪಿಡಿ', chap: 'ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಮನ್ವಯ', sub: 'PU-I ಜೀವಶಾಸ್ತ್ರ · NCERT 11ನೇ ತರಗತಿ · NEET / KCET', by: 'ನರೇಂದ್ರ ಸರ್', role: 'ಜೀವಶಾಸ್ತ್ರ ಶಿಕ್ಷಕರು · ಸಂಸ್ಥಾಪಕರು/CEO, BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್', road: 'ನಾವು ಏನು ಕಲಿಯುತ್ತೇವೆ', thanks: 'ಪುನರಾವರ್ತಿಸಿ · ಅಭ್ಯಾಸ ಮಾಡಿ · ಸಾಧಿಸಿ', foot: 'BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್', ch: 'ಅಧ್ಯಾಯ 18' },
  hi: { ref: 'संदर्भ: NCERT जीवविज्ञान कक्षा XI, अध्याय 18', note: 'ध्यान दें', dia: 'चित्र', kick: 'PU-I जीवविज्ञान · अध्याय 18 · तंत्रिकीय नियंत्रण एवं समन्वय', part: 'भाग', key: 'मुख्य बिंदु', rem: 'याद रखें', chap: 'तंत्रिकीय नियंत्रण एवं समन्वय', sub: 'PU-I जीवविज्ञान · NCERT कक्षा 11 · NEET / KCET', by: 'नरेंद्र सर', role: 'जीवविज्ञान व्याख्याता · संस्थापक/CEO, BAIO लर्निंग सिस्टम', road: 'हम क्या सीखेंगे', thanks: 'दोहराएँ · अभ्यास करें · आगे बढ़ें', foot: 'BAIO लर्निंग सिस्टम', ch: 'अध्याय 18' }
};
const SAY = {
  en: { cover: 'Welcome, dear students, to Chapter 18, Neural Control and Coordination. I am Narendra Sir, and this is the BAIO Learning System. In this chapter we will see how the organs of our body work together, how a neuron is built, how a nerve impulse is generated and conducted, how it crosses a synapse, and how the parts of the brain control everything we do. Let us begin.',
        road: 'Here is our plan for this chapter.', part: (n, t) => `Part ${n}. ${t}.`, keys: 'First, look at the key points of this part.', look: h => `Let us look at ${h}.`, table: t => `Now look at this table: ${t}.`, rem: 'Remember these points.',
        close: 'That brings us to the end of Chapter 18, Neural Control and Coordination. Revise the divisions of the neural system, the structure and types of neurons, the resting and action potentials with the sodium potassium pump, the chemical synapse, and the parts of the brain with their functions. Then practise the MCQ, NEET and KCET questions in the app. All the best!' },
  kn: { cover: 'ಪ್ರೀತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳೇ, ಅಧ್ಯಾಯ ಹದಿನೆಂಟು, ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಮನ್ವಯಕ್ಕೆ ಸ್ವಾಗತ. ನಾನು ನರೇಂದ್ರ ಸರ್, ಇದು BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್. ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ನಮ್ಮ ದೇಹದ ಅಂಗಗಳು ಹೇಗೆ ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ನರಕೋಶದ ರಚನೆ ಹೇಗಿದೆ, ನರ ಆವೇಗ ಹೇಗೆ ಉತ್ಪತ್ತಿಯಾಗಿ ವಹನಗೊಳ್ಳುತ್ತದೆ, ಅದು ನರಸಂಧಿಯನ್ನು ಹೇಗೆ ದಾಟುತ್ತದೆ, ಮತ್ತು ಮೆದುಳಿನ ಭಾಗಗಳು ನಾವು ಮಾಡುವ ಎಲ್ಲವನ್ನೂ ಹೇಗೆ ನಿಯಂತ್ರಿಸುತ್ತವೆ ಎಂದು ನೋಡೋಣ. ಆರಂಭಿಸೋಣ.',
        road: 'ಈ ಅಧ್ಯಾಯದ ನಮ್ಮ ಯೋಜನೆ ಇಲ್ಲಿದೆ.', part: (n, t) => `ಭಾಗ ${n}. ${t}.`, keys: 'ಮೊದಲು ಈ ಭಾಗದ ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೋಡಿ.', look: h => `ಈಗ ${h} ನೋಡೋಣ.`, table: t => `ಈಗ ಈ ಕೋಷ್ಟಕವನ್ನು ನೋಡಿ: ${t}.`, rem: 'ಈ ಅಂಶಗಳನ್ನು ನೆನಪಿಡಿ.',
        close: 'ಇದರೊಂದಿಗೆ ಅಧ್ಯಾಯ ಹದಿನೆಂಟು, ನರ ನಿಯಂತ್ರಣ ಮತ್ತು ಸಮನ್ವಯ ಮುಗಿಯಿತು. ನರಮಂಡಲದ ವಿಭಾಗಗಳು, ನರಕೋಶದ ರಚನೆ ಮತ್ತು ಬಗೆಗಳು, ಸೋಡಿಯಂ ಪೊಟ್ಯಾಸಿಯಂ ಪಂಪ್ ಸಹಿತ ವಿಶ್ರಾಂತ ಮತ್ತು ಕ್ರಿಯಾ ವಿಭವ, ರಾಸಾಯನಿಕ ನರಸಂಧಿ, ಮತ್ತು ಮೆದುಳಿನ ಭಾಗಗಳು ಹಾಗೂ ಅವುಗಳ ಕಾರ್ಯಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ. ನಂತರ ಆ್ಯಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
  hi: { cover: 'प्यारे विद्यार्थियों, अध्याय अठारह, तंत्रिकीय नियंत्रण एवं समन्वय में आपका स्वागत है। मैं नरेंद्र सर हूँ, और यह BAIO लर्निंग सिस्टम है। इस अध्याय में हम देखेंगे कि हमारे शरीर के अंग साथ मिलकर कैसे काम करते हैं, न्यूरॉन की संरचना कैसी है, तंत्रिका आवेग कैसे बनता और आगे बढ़ता है, वह सिनैप्स को कैसे पार करता है, और मस्तिष्क के भाग हमारे हर काम को कैसे नियंत्रित करते हैं। चलिए शुरू करते हैं।',
        road: 'इस अध्याय की हमारी योजना यह है।', part: (n, t) => `भाग ${n}। ${t}।`, keys: 'पहले इस भाग के मुख्य बिंदु देखिए।', look: h => `अब ${h} देखते हैं।`, table: t => `अब यह तालिका देखिए: ${t}।`, rem: 'ये बातें याद रखिए।',
        close: 'इसके साथ अध्याय अठारह, तंत्रिकीय नियंत्रण एवं समन्वय पूरा हुआ। तंत्रिका तंत्र के विभाग, न्यूरॉन की संरचना और प्रकार, सोडियम पोटैशियम पंप सहित विराम और क्रिया विभव, रासायनिक सिनैप्स, तथा मस्तिष्क के भाग और उनके कार्य दोहराइए। फिर ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
};
/* a picture for each Study section (null = text only) */
const VIS = {
  /* 'ncert:<file>' = an NCERT Class XI figure (ncert-figs/fig-18-*.jpg); null = text only */
  'coord': [null, null, null, null],
  'human': [null, null, null, null],
  'neuron': ['ncert:fig-18-1', 'ncert:fig-18-1', null, 'ncert:fig-18-1'],
  'impulse': [null, null, null, 'ncert:fig-18-2'],
  'conduction': ['ncert:fig-18-2', 'ncert:fig-18-2', null, null],
  'synapse': [null, null, 'ncert:fig-18-3', 'ncert:fig-18-3'],
  'forebrain': [null, 'ncert:fig-18-4', 'ncert:fig-18-4', 'ncert:fig-18-4'],
  'midhind': ['ncert:fig-18-4', 'ncert:fig-18-4', null, 'ncert:fig-18-4']
};
const TABLE_VIS = {};

function titleSplit(h){ const t = h.replace(/&mdash;/g, '—'); const i = t.indexOf(' — '); return i > 0 ? [t.slice(0, i), t.slice(i + 3)] : [t, '']; }
/* group display sentences into at most `max` cards (merging the shortest neighbours) */
function cardsOf(html, max){ let c = X.displaySentences(html); while (c.length > max){ let best = 0, bl = 1e9; for (let i = 0; i < c.length - 1; i++){ const l = X.plain(c[i]).length + X.plain(c[i + 1]).length; if (l < bl){ bl = l; best = i; } } c.splice(best, 2, c[best] + ' ' + c[best + 1]); } return c; }

/* Which slide point(s) each narration sentence talks about. Works in any script: words are compared as
   character trigrams, weighted so trigrams shared by every point on the slide count for little. The main point
   of each sentence moves forward through the slide (never back); a point no sentence chose is lit with the
   sentence that mentions it most. Returns, per sentence, a sorted list of point indexes. */
function matchPoints(sents, pts){
  const N = sents.length, M = pts.length; if (!N || !M) return sents.map(() => []);
  const norm = h => ' ' + X.plain(h).toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const tri = h => { const t = norm(h), g = new Set(); for (let i = 0; i + 3 <= t.length; i++){ const x = t.slice(i, i + 3); if (x.trim().length > 1) g.add(x); } return g; };
  const P = pts.map(tri), S = sents.map(tri), df = {};
  P.forEach(g => g.forEach(x => { df[x] = (df[x] || 0) + 1; }));
  const w = x => Math.log(1 + M / (df[x] || 1));
  const sc = S.map(sg => P.map(pg => { let a = 0, b = 0; pg.forEach(x => { const v = w(x); b += v; if (sg.has(x)) a += v; }); return b ? a / b : 0; }));
  /* best non-decreasing assignment, with a small pull towards the even spread */
  const best = Array.from({ length: N }, () => new Array(M).fill(-1e9)), from = Array.from({ length: N }, () => new Array(M).fill(0));
  const val = (k, j) => sc[k][j] - 0.03 * Math.abs(j - (N > 1 ? k * (M - 1) / (N - 1) : 0));
  for (let j = 0; j < M; j++) best[0][j] = val(0, j);
  for (let k = 1; k < N; k++){ let m = -1e9, mi = 0; for (let j = 0; j < M; j++){ if (best[k - 1][j] > m){ m = best[k - 1][j]; mi = j; } best[k][j] = m + val(k, j); from[k][j] = mi; } }
  let j = best[N - 1].indexOf(Math.max(...best[N - 1])); const a = new Array(N);
  for (let k = N - 1; k >= 0; k--){ a[k] = j; j = from[k][j]; }
  const out = a.map(j => [j]);
  for (let j = 0; j < M; j++){
    if (a.includes(j)) continue;
    let k = 0; for (let q = 1; q < N; q++) if (sc[q][j] > sc[k][j]) k = q;
    if (sc[k][j] < 0.3){ k = 0; let d = 1e9; for (let q = 0; q < N; q++){ const e = Math.abs(a[q] - j); if (e < d){ d = e; k = q; } } }
    out[k].push(j);
  }
  return out.map(c => [...new Set(c)].sort((x, y) => x - y));
}
function deck(L, kind){
  const st = STUDY[L], u = UI[L], say = SAY[L], out = [], large = kind === 'large';
  const push = (o, narr) => { o.narr = narr.flatMap(([c, t]) => X.SPLIT(t).map(x => [c, X.endP(x, L)])); out.push(o); };
  const speakAll = (h, cue) => X.sentences(h, L).map(t => [cue, t]);
  push({ type: 'cover' }, X.SPLIT(say.cover).map(t => [0, t]));
  push({ type: 'road', title: u.road, items: NAMES[L] }, [[0, X.endP(say.road, L)], ...NAMES[L].map((n, i) => [i + 1, X.endP(X.speak(say.part(i + 1, n), L), L)])]);
  S.topics.forEach((t, ti) => {
    const d = st[t.id];
    const P = POINTS[t.id], pt = a => a.map(x => ({ ic: x[0], t: x[LI[L]] }));
    if (P.recap.length !== d.recap.length || P.sec.length !== d.sections.length) throw new Error('points.js does not match study.js for ' + t.id);
    if (large) push({ type: 'part', pn: ti + 1, title: NAMES[L][ti], items: pt(P.recap), topic: t.id, dropN: X.SPLIT(X.endP(X.speak(say.part(ti + 1, NAMES[L][ti]), L), L)).length }, [[0, X.endP(X.speak(say.part(ti + 1, NAMES[L][ti]), L), L)], [0, X.endP(say.keys, L)], ...d.recap.flatMap((r, i) => speakAll(r, i + 1))]);
    d.sections.forEach((sec, si) => {
      const vis = VIS[t.id][si], cards = cardsOf(sec.body, vis ? (large ? 4 : 5) : (large ? 6 : 6));
      const [t1, t2] = titleSplit(sec.h);
      const points = pt(P.sec[si]);
      push({ type: 'sec', title: t1, hl: t2, points, vis, topic: t.id, sec: si }, [[0, X.endP(X.speak(/[?]$/.test(X.plain(sec.h)) ? X.plain(sec.h) : say.look(X.plain(sec.h)), L), L)], ...cards.flatMap((c, i) => speakAll(c, i + 1))]);
      /* the narration still reads the full text; each sentence lights the point(s) it is actually about */
      const o = out[out.length - 1], body = o.narr.filter(x => x[0] > 0);
      matchPoints(body.map(x => x[1]), points.map(x => x.t)).forEach((c, k) => { body[k][0] = c.map(j => j + 1); });
    });
    const tb = d.table;
    push({ type: 'table', title: tb.title, table: tb, topic: t.id, vs: tb.headers.length === 3 && /\bvs\b/i.test(X.plain(S.study[t.id].table.title)), vis: TABLE_VIS[t.id] === undefined ? null : TABLE_VIS[t.id] }, [[0, X.endP(X.speak(say.table(X.plain(tb.title)), L), L)], ...tb.rows.map((r, i) => [i + 1, X.endP(X.speak(r[0] + ': ' + r.slice(1).join(', '), L), L)])]);
    if (large) push({ type: 'rem', title: d.keyList.title, items: d.keyList.items, topic: t.id }, [[0, X.endP(say.rem, L)], ...d.keyList.items.flatMap((x, i) => speakAll(x, i + 1))]);
  });
  push({ type: 'close' }, X.SPLIT(say.close).map(t => [0, t]));
  out.forEach((s, i) => { s.n = i + 1; s.total = out.length; s.ui = u; s.lang = L; s.kind = kind; });
  return out;
}

(async () => {
  const only = process.argv[2]; /* optional: en|kn|hi, or "preview <dir> <lang> <kind> <n,n,…>" to render a few slides elsewhere */
  if (only === 'match'){   /* node slides.js match [lang] : print which point(s) each sentence lights */
    for (const s of deck(process.argv[3] || 'en', 'std')) if (s.type === 'sec'){
      console.log('\n#' + s.n, X.plain(s.title + ' ' + (s.hl || '')));
      s.points.forEach((p, i) => console.log('   P' + (i + 1), X.plain(p.t)));
      s.narr.forEach(([c, t]) => console.log('  ', JSON.stringify(c), t.slice(0, 110)));
    }
    return;
  }
  if (only === 'preview'){
    const [dir, L, kind, list] = process.argv.slice(3); const W = kind === 'large' ? 1920 : 1600, H = kind === 'large' ? 1080 : 900;
    const b = await chromium.launch(); const p = await b.newPage({ viewport:{ width:W, height:H } }); const srv = require('./serve.js')();
    await p.goto(srv.url + 'scripts/pu1-ch18/slides.html'); await p.evaluate(() => document.fonts.ready);
    const D = deck(L, kind), want = list ? list.split(',').map(Number) : D.map(s => s.n);
    for (const s of D.filter(s => want.includes(s.n))){ await p.evaluate(s => window.renderSlide(s), s); await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })))); await p.waitForTimeout(150); await p.screenshot({ path: path.join(dir, `${kind}-${L}-${String(s.n).padStart(2, '0')}.jpg`), type:'jpeg', quality:80 }); }
    console.log('preview', D.length, 'slides in deck;', want.length, 'rendered'); await b.close(); srv.close(); return;
  }
  const b = await chromium.launch(); const p = await b.newPage();
  const srv = require('./serve.js')(); await p.goto(srv.url + 'scripts/pu1-ch18/slides.html'); await p.evaluate(() => document.fonts.ready);
  const NARR = { std: {}, large: {} }, CUES = { std: {}, large: {} }, man = {};
  for (const kind of ['std', 'large']){
    const W = kind === 'large' ? 1920 : 1600, H = kind === 'large' ? 1080 : 900;
    await p.setViewportSize({ width: W, height: H });
    for (const L of LANGS){
      const D = deck(L, kind);
      man[kind] = D.length;
      if (L === 'en' && kind === 'large'){
        man.osParts = S.topics.map((t, i) => ({ from: D.findIndex(s => s.type === 'part' && s.topic === t.id), en: NAMES.en[i], kn: NAMES.kn[i], hi: NAMES.hi[i] }));
        man.osSkip = [1];
        man.secSlide = {}; D.forEach((s, i) => { if (s.type === 'sec') (man.secSlide[s.topic] = man.secSlide[s.topic] || {})['sec' + s.sec] = i; if (s.type === 'table') (man.secSlide[s.topic] = man.secSlide[s.topic] || {}).table = i; if (s.type === 'part') (man.secSlide[s.topic] = man.secSlide[s.topic] || {}).recap = i; });
      }
      NARR[kind][L] = D.map(s => s.narr.map(x => x[1]).join(' '));
      if (kind === 'large'){ man.osDrop = man.osDrop || {}; man.osDrop[L] = {}; D.forEach((s, i) => { if (s.dropN) man.osDrop[L][i] = Array.from({ length: s.dropN }, (_, k) => k); }); }
      CUES[kind][L] = [];
      if (only && only !== L){ continue; }
      const dir = path.join(A, (kind === 'large' ? 'proj/' : '') + (L === 'en' ? '' : L + '/')); fs.mkdirSync(dir, { recursive: true });
      for (const s of D){
        const rects = await p.evaluate(s => window.renderSlide(s), s);
        await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
        const k = 1920 / W;
        /* per narration sentence: the boxes it lights, each [x, y, w, h, [text line boxes]] in 1920-wide slide coordinates */
        const R = v => Math.round(v * k), box = r => [R(r[0]), R(r[1]), R(r[2]), R(r[3]), (r[4] || []).map(l => l.map(R))];
        CUES[kind][L].push(s.narr.map(([c]) => (Array.isArray(c) ? c : [c]).map(ci => rects[ci] || rects[0]).filter(Boolean).map(box)));
        if (!process.env.CUES_ONLY) await p.screenshot({ path: path.join(dir, 'slide-' + String(s.n).padStart(2, '0') + '.jpg'), type: 'jpeg', quality: 84 });
      }
      /* check that the app's own sentence split gives the same count as our cue list */
      NARR[kind][L].forEach((t, i) => { const n = X.SPLIT(t).length, m = D[i].narr.length; if (n !== m) console.log('SPLIT MISMATCH', kind, L, i, n, m); });
      console.log(kind, L, D.length, 'slides');
    }
  }
  await b.close(); srv.close();
  if (!only){
    fs.writeFileSync(path.join(A, 'narration.json'), JSON.stringify(NARR));
    fs.writeFileSync(path.join(A, 'spot-cues.json'), JSON.stringify(CUES));
    const mf = path.join(A, 'manifest.json'); let M = {}; try { M = JSON.parse(fs.readFileSync(mf, 'utf8')); } catch (e) {}
    const before = JSON.stringify(M); Object.assign(M, man);
    if (JSON.stringify(M) !== before) fs.writeFileSync(mf, JSON.stringify(M, null, 1));
  }
})();
