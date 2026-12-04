// Home practice test (40 marks, 1 hr 30 min): I PUC Biology, Ch 9 Biomolecules + Ch 14 Breathing and Exchange of Gases.
// The 40-mark version of the 20-mark monthly test on the same two chapters: all 14 of its questions, shuffled within
// each part, plus 13 more question-bank questions, in the chapter pattern of the official I PUC Biology Blue Print
// 2026-27 (Ch 9: 1-mark and 5-mark only; Ch 14: 2-mark and 3-mark only):
//   Part A: 9 MCQ + 4 fill-ups (Ch 9, all) · Part B: any 4 of 6 × 2 (Ch 14) · Part C: any 3 of 5 × 3 (Ch 14)
//   · Part D: any 2 of 3 × 5 (Ch 9) = 40 marks (Ch 9 : Ch 14 = 23 : 17).
// Builds 3 PDFs into exam-corner/pu-board-2026-27/ (…-40m.pdf, …-40m-answer-key.pdf, …-40m-blueprint.pdf).
// Run: NODE_PATH=<global node_modules with playwright> node scripts/class-tests/monthly-biomolecules-breathing-40m.js
const {build, writePdfs, order} = require('./bio-breathing-bank');
const MONTHLY = require('./monthly-biomolecules-breathing');

const monthlyIds = order(MONTHLY);
const M40 = {
  kind: 'PRACTICE TEST', base: 'biology-i-puc-monthly-test-biomolecules-and-breathing-40m', time: '1 hour 30 minutes', total: 40,
  parts: {
    mcq: ['valine', 'rubisco', 'glycosidic', 'adenosine', 'transition', 'compet', 'galactose', 'ester', 'rate'],
    fib: ['cytosine', 'water', 'lowering', 'cellulose'],
    B: {ids: ['organs', 'vctlc', 'ppressure', 'animals', 'tidal', 'emphysema'], n: 4},
    C: {ids: ['gills', 'mechanism', 'disorders', 'haemoglobin', 'larynx'], n: 3},
    D: {ids: ['proteins', 'catalytic', 'enzymes'], n: 2}
  },
  words: ['Cellulose', 'Cytosine', 'Lipids', 'Lowering', 'Water'], extraWord: 'Lipids', monthlyIds, keyImages: true
};
const all = order(M40);
for (const id of monthlyIds) if (!all.includes(id)) throw new Error('20-mark monthly question missing: ' + id);
M40.keyNote = `<b>M</b> marks the ${monthlyIds.length} questions of the 20-mark monthly test, all included here in a shuffled order; the other ${all.length - monthlyIds.length} questions are added to make up the 40-mark pattern.`;
module.exports = M40;
if (require.main === module) writePdfs(M40, build(M40));
