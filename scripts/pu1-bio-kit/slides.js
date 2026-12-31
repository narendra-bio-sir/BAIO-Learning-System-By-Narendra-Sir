/* PU-I chapter kit: class presentation decks (Standard 1600x900 + Large Text 1920x1080, EN/KN/HI),
   narration.json, spot-cues.json and the one-shot/explain slide map, built from the chapter's own Study Mode
   content (study.js + tr-kn/tr-hi). Short slide points come from points.js when the chapter has one; otherwise
   from the Study text itself (display sentences, merged to at most 5 per slide).
   Run: node scripts/pu1-bio-kit/slides.js 14 [en|kn|hi] */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const K = require('./load.js')(process.argv[2]), X = require('./text.js');
const S = K.S, C = K.C, A = K.AP, N = K.n;
process.argv.splice(2, 1);   /* the rest of the arguments work as in the Ch19 script */
const LANGS = ['en', 'kn', 'hi'];
const STUDY = { en: S.study, kn: K.KN.study, hi: K.HI.study };
const NAMES = K.NAMES;
const POINTS = fs.existsSync(path.join(K.dir, 'points.js')) ? require(path.join(K.dir, 'points.js')) : null;
const LI = { en: 1, kn: 2, hi: 3 };
const T3 = { en: C.title, kn: C.titleKn, hi: C.titleHi };
const UI = {
  en: { ref: 'Ref: NCERT Biology Class XI, Chapter ' + N, note: 'NOTE', dia: 'DIAGRAM', kick: 'PU-I BIOLOGY · CHAPTER ' + N + ' · ' + C.title.toUpperCase(), part: 'Part', key: 'Key points', rem: 'Remember', chap: C.title, sub: 'PU-I Biology · NCERT Class XI · NEET / KCET', by: 'Narendra Sir', role: 'Biology Educator · Founder/CEO, BAIO Learning System', road: 'What we will learn', thanks: 'Revise · Practise · Excel', foot: 'BAIO Learning System', ch: 'Chapter ' + N },
  kn: { ref: 'ಆಧಾರ: NCERT ಜೀವಶಾಸ್ತ್ರ ತರಗತಿ XI, ಅಧ್ಯಾಯ ' + N, note: 'ಗಮನಿಸಿ', dia: 'ಚಿತ್ರ', kick: 'PU-I ಜೀವಶಾಸ್ತ್ರ · ಅಧ್ಯಾಯ ' + N + ' · ' + C.titleKn, part: 'ಭಾಗ', key: 'ಮುಖ್ಯ ಅಂಶಗಳು', rem: 'ನೆನಪಿಡಿ', chap: C.titleKn, sub: 'PU-I ಜೀವಶಾಸ್ತ್ರ · NCERT 11ನೇ ತರಗತಿ · NEET / KCET', by: 'ನರೇಂದ್ರ ಸರ್', role: 'ಜೀವಶಾಸ್ತ್ರ ಶಿಕ್ಷಕರು · ಸಂಸ್ಥಾಪಕರು/CEO, BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್', road: 'ನಾವು ಏನು ಕಲಿಯುತ್ತೇವೆ', thanks: 'ಪುನರಾವರ್ತಿಸಿ · ಅಭ್ಯಾಸ ಮಾಡಿ · ಸಾಧಿಸಿ', foot: 'BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್', ch: 'ಅಧ್ಯಾಯ ' + N },
  hi: { ref: 'संदर्भ: NCERT जीवविज्ञान कक्षा XI, अध्याय ' + N, note: 'ध्यान दें', dia: 'चित्र', kick: 'PU-I जीवविज्ञान · अध्याय ' + N + ' · ' + C.titleHi, part: 'भाग', key: 'मुख्य बिंदु', rem: 'याद रखें', chap: C.titleHi, sub: 'PU-I जीवविज्ञान · NCERT कक्षा 11 · NEET / KCET', by: 'नरेंद्र सर', role: 'जीवविज्ञान व्याख्याता · संस्थापक/CEO, BAIO लर्निंग सिस्टम', road: 'हम क्या सीखेंगे', thanks: 'दोहराएँ · अभ्यास करें · आगे बढ़ें', foot: 'BAIO लर्निंग सिस्टम', ch: 'अध्याय ' + N }
};
const SAY = {
  en: { cover: C.say.en.cover, road: 'Here is our plan for this chapter.', part: (n, t) => `Part ${n}. ${t}.`, keys: 'First, look at the key points of this part.', look: h => `Let us look at ${h}.`, table: t => `Now look at this table: ${t}.`, rem: 'Remember these points.', close: C.say.en.close },
  kn: { cover: C.say.kn.cover, road: 'ಈ ಅಧ್ಯಾಯದ ನಮ್ಮ ಯೋಜನೆ ಇಲ್ಲಿದೆ.', part: (n, t) => `ಭಾಗ ${n}. ${t}.`, keys: 'ಮೊದಲು ಈ ಭಾಗದ ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೋಡಿ.', look: h => `ಈಗ ${h} ನೋಡೋಣ.`, table: t => `ಈಗ ಈ ಕೋಷ್ಟಕವನ್ನು ನೋಡಿ: ${t}.`, rem: 'ಈ ಅಂಶಗಳನ್ನು ನೆನಪಿಡಿ.', close: C.say.kn.close },
  hi: { cover: C.say.hi.cover, road: 'इस अध्याय की हमारी योजना यह है।', part: (n, t) => `भाग ${n}। ${t}।`, keys: 'पहले इस भाग के मुख्य बिंदु देखिए।', look: h => `अब ${h} देखते हैं।`, table: t => `अब यह तालिका देखिए: ${t}।`, rem: 'ये बातें याद रखिए।', close: C.say.hi.close }
};
const VIS = C.vis;
const TABLE_VIS = C.tableVis || {};
const PICON = ['💡', '🔬', '📌', '✨', '🧪', '📎'];
/* slide points for a topic: points.js, or the Study text itself */
function pointsFor(t, L, d){
  if (POINTS && POINTS[t.id]){ const P = POINTS[t.id], pt = a => a.map(x => ({ ic: x[0], t: x[LI[L]] }));
    if (P.recap.length !== d.recap.length || P.sec.length !== d.sections.length) throw new Error('points.js does not match study.js for ' + t.id);
    return { recap: pt(P.recap), sec: P.sec.map(pt) }; }
  const ic = (C.icons && C.icons[t.id]) || '📘';
  return { recap: d.recap.map((x, i) => ({ ic: i ? PICON[(i - 1) % PICON.length] : ic, t: x })),
           sec: d.sections.map((sec, si) => cardsOf(sec.body, VIS[t.id] && VIS[t.id][si] ? 4 : 5).map((x, i) => ({ ic: PICON[i % PICON.length], t: x }))) };
}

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
    const P = pointsFor(t, L, d);
    if (large) push({ type: 'part', pn: ti + 1, title: NAMES[L][ti], items: P.recap, topic: t.id, dropN: X.SPLIT(X.endP(X.speak(say.part(ti + 1, NAMES[L][ti]), L), L)).length }, [[0, X.endP(X.speak(say.part(ti + 1, NAMES[L][ti]), L), L)], [0, X.endP(say.keys, L)], ...d.recap.flatMap((r, i) => speakAll(r, i + 1))]);
    d.sections.forEach((sec, si) => {
      const vis = (VIS[t.id] || [])[si] || null, cards = cardsOf(sec.body, vis ? (large ? 4 : 5) : (large ? 6 : 6));
      const [t1, t2] = titleSplit(sec.h);
      const points = P.sec[si];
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
  out.forEach((s, i) => { s.n = i + 1; s.total = out.length; s.ui = u; s.lang = L; s.kind = kind; s.asset = '../../' + K.A + '/'; s.roadIcons = S.topics.map(t => (C.icons && C.icons[t.id]) || '📘'); });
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
    await p.goto(srv.url + 'scripts/pu1-bio-kit/slides.html'); await p.evaluate(() => document.fonts.ready);
    const D = deck(L, kind), want = list ? list.split(',').map(Number) : D.map(s => s.n);
    for (const s of D.filter(s => want.includes(s.n))){ await p.evaluate(s => window.renderSlide(s), s); await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })))); await p.waitForTimeout(150); await p.screenshot({ path: path.join(dir, `${kind}-${L}-${String(s.n).padStart(2, '0')}.jpg`), type:'jpeg', quality:80 }); }
    console.log('preview', D.length, 'slides in deck;', want.length, 'rendered'); await b.close(); srv.close(); return;
  }
  const b = await chromium.launch(); const p = await b.newPage();
  const srv = require('./serve.js')(); await p.goto(srv.url + 'scripts/pu1-bio-kit/slides.html'); await p.evaluate(() => document.fonts.ready);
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
