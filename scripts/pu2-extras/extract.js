/* Normalise the Study Mode content of the 13 II PUC Biology chapter pages into
   scripts/pu2-extras/content/<id>.json, the single source for the One-Shot decks and Colour Notes.
   { id, ch, page, title:{en,kn,hi}, topics:[{ id, title:{en,kn,hi}, sections:[{ h:{en,kn,hi}, items:{en:[..],kn:[..],hi:[..]} }], rev:[..en points] }] }
   Run: node scripts/pu2-extras/extract.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(__dirname, 'content');
const CH = require('./chapters.js');
function consts(src, names){
  /* evaluate the top-level `const NAME = ...` statements we need (one-line JSON or multi-line literals) */
  const ctx = {}, code = [];
  for (const n of names){
    const i = src.search(new RegExp('^const ' + n + ' = ', 'm')); if (i < 0) continue;
    /* scan to the bracket that closes the literal, skipping strings and comments */
    let k = src.indexOf('=', i) + 1; while (/\s/.test(src[k])) k++;
    let d = 0, q = null;
    for (; k < src.length; k++){
      const ch = src[k];
      if (q){ if (ch === '\\') k++; else if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'" || ch === '`'){ q = ch; continue; }
      if (ch === '/' && src[k + 1] === '/'){ k = src.indexOf('\n', k); continue; }
      if (ch === '/' && src[k + 1] === '*'){ k = src.indexOf('*/', k) + 1; continue; }
      if (ch === '[' || ch === '{') d++; else if (ch === ']' || ch === '}'){ d--; if (d === 0) break; }
    }
    const stmt = src.slice(i, k + 1) + ';';
    code.push(stmt.replace(/^const /, 'this.'));
  }
  vm.runInNewContext(code.join('\n'), ctx); return ctx;
}
const lis = h => { const out = []; String(h).replace(/<li>([\s\S]*?)<\/li>/g, (_, x) => out.push(x.trim())); return out; };
/* split a Study topic's html into [{h, items}] by its <div class="subhead"> headings */
function sectionsOf(html){
  const parts = String(html).split(/<div class="subhead">/).slice(1);
  return parts.map(p => { const e = p.indexOf('</div>'); const h = p.slice(0, e).trim(), body = p.slice(e + 6);
    let items = lis(body); if (!items.length) items = body.replace(/<\/?(p|ul|ol)[^>]*>/g, '\n').split(/\n+/).map(x => x.trim()).filter(Boolean);
    return { h, items }; });
}
/* align translated sections to the English ones (a translation may leave one out): DP over a similarity built from
   the Latin words/numbers both keep (names, symbols, figures) and from equal item counts. Returns, per English section, the
   translated section or null. */
const toks = s => new Set((String(s.h) + ' ' + s.items.join(' ')).replace(/<[^>]+>|&[a-z]+;/g, ' ').toLowerCase().match(/[a-z]{2,}|\d+/g) || []);
function align(en, tr){
  if (en.length === tr.length) return tr;
  const E = en.map(toks), T = tr.map(toks), sim = (i, j) => { let a = 0; E[i].forEach(x => { if (T[j].has(x)) a++; }); const u = E[i].size + T[j].size - a; return (u ? a / u : 0) + (en[i].items.length === tr[j].items.length ? 0.4 : 0); };
  const n = en.length, m = tr.length, D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(-1e9)), B = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  D[0][0] = 0; for (let i = 1; i <= n; i++){ D[i][0] = D[i - 1][0] - 0.2; B[i][0] = 1; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++){
    const a = D[i - 1][j - 1] + sim(i - 1, j - 1), b = D[i - 1][j] - 0.2, c = D[i][j - 1] - 0.6;
    if (a >= b && a >= c){ D[i][j] = a; B[i][j] = 0; } else if (b >= c){ D[i][j] = b; B[i][j] = 1; } else { D[i][j] = c; B[i][j] = 2; }
  }
  const out = new Array(n).fill(null); let i = n, j = m;
  while (i > 0){ const k = j > 0 ? B[i][j] : 1; if (k === 0){ out[i - 1] = tr[j - 1]; i--; j--; } else if (k === 1) i--; else j--; }
  return out;
}
const MISSING = [];
const sentences = h => String(h).replace(/\s+/g, ' ').split(/(?<=[.!?।])\s+(?=[<A-Z\u0C80-\u0CFF\u0900-\u097F(])/).map(x => x.trim()).filter(Boolean);
(async () => {
const { chromium } = require('playwright'); const srv = require('../pu1-ch19/serve.js')(); const br = await chromium.launch();
for (const c of CH){
  /* read the page's own data after all its scripts ran (some pages add translations later with Object.assign) */
  const pg = await br.newPage(); pg.on('dialog', d => d.dismiss().catch(() => {}));
  await pg.goto(srv.url + c.page, { waitUntil: 'load' }); await pg.waitForTimeout(400);
  const G = await pg.evaluate(n => { const get = k => { try { return eval(k); } catch (e) { return undefined; } };
    return { DATA: get('typeof DATA!=="undefined"?DATA:undefined'), ST9: get('typeof STUDY_TRANSLATIONS!=="undefined"?STUDY_TRANSLATIONS:undefined'),
      STUDY_DATA: get('typeof STUDY_DATA!=="undefined"?STUDY_DATA:undefined'), T: get('typeof STUDY_TRANSLATIONS_CH' + n + '!=="undefined"?STUDY_TRANSLATIONS_CH' + n + ':undefined'),
      REV_DATA: get('typeof REV_DATA!=="undefined"?REV_DATA:undefined'), TOPIC_KN: get('typeof TOPIC_NAMES_TRANSLATIONS!=="undefined"?TOPIC_NAMES_TRANSLATIONS:undefined') }; }, c.ch);
  await pg.close(); let topics;
  if (c.page.startsWith('ch9/')){
    const D = G.DATA, T = G.ST9;
    topics = D.topics.map(t => {
      const L = { en: D.study[t.id], kn: T[t.id] && T[t.id].kn, hi: T[t.id] && T[t.id].hi };
      const OT = (require('./overrides.js')['pu2-ch9:titles'] || {})[t.id] || {};
      const tt0 = { en: t.name, kn: (L.kn && L.kn.name) || (T[t.id] && T[t.id].kn && T[t.id].kn.title) || t.name, hi: (L.hi && L.hi.name) || (T[t.id] && T[t.id].hi && T[t.id].hi.title) || t.name };
      const tt = { en: tt0.en, kn: OT.kn || tt0.kn, hi: OT.hi || tt0.hi };
      const sections = L.en.sections.map((s, i) => ({ h: { en: s.h, kn: L.kn.sections[i].h, hi: L.hi.sections[i].h },
        items: { en: sentences(s.body), kn: sentences(L.kn.sections[i].body), hi: sentences(L.hi.sections[i].body) } }));
      return { id: t.id, title: tt, sections, rev: (L.en.keyList && L.en.keyList.items) || L.en.recap };
    });
  } else {
    const X = G, T = G.T;
    topics = X.STUDY_DATA.map(t => {
      if (!T[t.id] || !T[t.id].kn || !T[t.id].hi) throw new Error(c.id + ' ' + t.id + ' has no kn/hi study translation');
      const en = sectionsOf(t.html), kn = sectionsOf(T[t.id].kn.html), hi = sectionsOf(T[t.id].hi.html);
      const KN = align(en, kn), HI = align(en, hi);
      const OV = (require('./overrides.js')[c.id] || {});
      en.forEach((x, i) => { const o = OV[x.h]; if (!KN[i] && o) KN[i] = o.kn; if (!HI[i] && o) HI[i] = o.hi; if (!KN[i]) { MISSING.push(c.id + ' ' + t.id + ' kn: ' + x.h); KN[i] = x; } if (!HI[i]) { MISSING.push(c.id + ' ' + t.id + ' hi: ' + x.h); HI[i] = x; } });
      const rev = X.REV_DATA ? lis((X.REV_DATA.find(r => r.id === t.id) || {}).html || '') : [];
      return { id: t.id, title: { en: t.title, kn: T[t.id].kn.title, hi: T[t.id].hi.title },
        sections: en.map((s, i) => ({ h: { en: s.h, kn: KN[i].h, hi: HI[i].h }, items: { en: s.items, kn: KN[i].items, hi: HI[i].items } })), rev };
    });
  }
  const bad = []; topics.forEach(t => t.sections.forEach((s, i) => ['kn', 'hi'].forEach(L => { if (s.items[L].length !== s.items.en.length) bad.push(t.id + '#' + i + L + ':' + s.items.en.length + '/' + s.items[L].length); })));
  fs.writeFileSync(path.join(OUT, c.id + '.json'), JSON.stringify({ id: c.id, ch: c.ch, page: c.page, title: c.title, topics }, null, 1));
  console.log(c.id, topics.length, 'topics', topics.reduce((a, t) => a + t.sections.length, 0), 'sections', topics.reduce((a, t) => a + t.sections.reduce((b, s) => b + s.items.en.length, 0), 0), 'items', bad.length ? 'ITEM-COUNT MISMATCH ' + bad.slice(0, 6).join(' ') + (bad.length > 6 ? ' …' + bad.length : '') : '');
}
await br.close(); srv.close();
if (MISSING.length) console.log('\nSections with no translation (English kept):\n  ' + MISSING.join('\n  '));
})();
