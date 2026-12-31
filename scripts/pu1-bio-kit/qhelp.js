/* Helpers for NEET match and sequence questions, so the answer key is not the same every time.
   mt(d, A, B, perm, e): A = Column I items ('1. ...'), B[i] = the Column II item that matches A[i],
     perm[i] = the position (0-3 = a-d) where B[i] is shown. Options: correct key first, then 3 wrong keys.
   sq(d, q, steps, perm, e): steps in the CORRECT order; steps[i] is shown at position perm[i] (0-3 = A-D).
   The builder shuffles the options (correct-first) as for every other question. */
const LA = ['a', 'b', 'c', 'd'], UA = ['A', 'B', 'C', 'D'];
function wrongKeys(perm){
  const tries = [[1, 0, 2, 3], [0, 1, 3, 2], [1, 0, 3, 2], [2, 3, 0, 1], [0, 2, 1, 3], [3, 1, 2, 0], [1, 2, 3, 0]];
  const seen = new Set([perm.join()]), out = [];
  for (const t of tries){ const p = t.map(i => perm[i]); const k = p.join(); if (!seen.has(k)){ seen.add(k); out.push(p); } if (out.length === 3) break; }
  return out;
}
function mt(d, A, B, perm, e){
  if (new Set(perm).size !== 4) throw new Error('bad match perm ' + perm);
  const shown = []; B.forEach((b, i) => { shown[perm[i]] = LA[perm[i]] + '. ' + b; });
  const key = p => p.map((x, i) => (i + 1) + '-' + LA[x]).join(', ');
  return { t: 'match', d, A, B: shown, o: [key(perm), ...wrongKeys(perm).map(key)], e };
}
function sq(d, q, steps, perm, e){
  if (new Set(perm).size !== 4) throw new Error('bad seq perm ' + perm);
  const shown = []; steps.forEach((s, i) => { shown[perm[i]] = UA[perm[i]] + '. ' + s; });
  const key = p => p.map(x => UA[x]).join('-');
  return { t: 'seq', d, q, steps: shown, o: [key(perm), ...wrongKeys(perm).map(key)], e };
}
module.exports = { mt, sq };
