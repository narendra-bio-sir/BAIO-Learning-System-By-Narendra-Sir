/* Shared helpers for decks/<id>.js: part divider, and clock times filled in from each slide's minutes,
   so the class plan, the part dividers and the slide clocks always agree. */
const part = (n, items, note) => ({ type: 'part', part: n, items, note });
function finish(PARTS, S){
  let t = 0;
  const clock = m => Math.floor(m / 60) + ':' + String(Math.round(m % 60)).padStart(2, '0');
  S.forEach(s => { if (s.type === 'part') s.min = 0.5; s.at = clock(t); s.t0 = t; t += s.min; });
  PARTS.forEach(p => { const i = S.findIndex(s => s.type === 'part' && s.part === p.n), j = S.findIndex((s, k) => k > i && (s.type === 'part' || s.type === 'close'));
    p.from = clock(S[i].t0); p.to = clock(S[j].t0); const mm = c => +c.split(':')[0] * 60 + +c.split(':')[1]; p.mins = mm(p.to) - mm(p.from); });
  S.forEach(s => { if (s.part) s.pinfo = PARTS[s.part - 1]; });
  return t;
}
/* a PYQ as two slides: question, then answer */
const pyq = (o) => [Object.assign({ type: 'pyq' }, o, { ans: false, x: undefined, note: o.note }), Object.assign({ type: 'pyq' }, o, { ans: true, note: o.anote || ('Answer ' + 'ABCD'[o.a] + '.') })];
const recall = (o) => [Object.assign({ type: 'recall' }, o, { ans: false, note: o.note || '40 seconds to write.' }), Object.assign({ type: 'recall' }, o, { ans: true, note: o.anote || 'Students tick their own answers.' })];
const rapid = (o) => [Object.assign({ type: 'rapid' }, o, { ans: false, note: o.note || 'Fast round: one question every 8 to 10 seconds.' }), Object.assign({ type: 'rapid' }, o, { ans: true, note: o.anote || 'Score out of ten.' })];
module.exports = { part, finish, pyq, recall, rapid };
