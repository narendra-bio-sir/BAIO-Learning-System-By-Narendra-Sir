/* PU-I Biology Chapter 13 (Plant Growth and Development), full-chapter revision class in ONE hour (Tue 29 Dec 2026),
   followed by the 30-minute Revision Test II. Sir did not get the 26 Dec class, so Parts 1 and 2 (pu1-ch13-p1.js, pu1-ch13-p2.js)
   are merged here: the content slides are taken from those decks with shorter timings, plus a new cover, plan, board and summary.
   Facts follow NCERT Biology Class XI, Chapter 13 (2026-27 reprint). */
const { part, finish } = require('../deck-util.js');
const P1 = require('./pu1-ch13-p1.js').SLIDES, P2 = require('./pu1-ch13-p2.js').SLIDES;
/* copy slide n (1-based) of a source deck into part p with `min` minutes; clock fields are recomputed by finish() */
const take = (src, n, p, min, extra) => { const s = Object.assign({}, src[n - 1], { part: p, min }, extra || {}); delete s.at; delete s.t0; delete s.pinfo; return s; };
const META = {
  chap: 'pu1-ch13', n: 13, name: 'Plant Growth and Development', part: 'Full chapter',
  title: 'Plant Growth and Development · Full Chapter', sub: 'Growth, differentiation, development and plant growth regulators in one hour',
  date: '2026-12-29', dateLabel: 'Tue 29 Dec',
  desc: 'The whole of Chapter 13 in one hour: growth and its phases, growth rates and the sigmoid curve, differentiation, development and plasticity, then the five plant growth regulators, their discovery and uses. Revision Test II follows.',
  t1: 'Plant Growth &', t2: 'Development', big: 120, coverSub: 'Full Chapter', coverFig: 'fig-13-1',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Revision Test II next'],
  next: 'Ch 3 Plant Kingdom · 30 Dec'
};
const PARTS = [
  { n: 1, title: 'Growth & Its Phases', ic: '🌱' },
  { n: 2, title: 'Growth Rates & the Sigmoid Curve', ic: '📈' },
  { n: 3, title: 'Differentiation, Development & Plasticity', ic: '🔁' },
  { n: 4, title: 'PGRs & Their Discovery', ic: '🧪' },
  { n: 5, title: 'Auxins & Gibberellins', ic: '🌾' },
  { n: 6, title: 'Cytokinins, Ethylene & ABA', ic: '🍌' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today we finish the whole of Chapter 13 in one hour: growth, differentiation and development in the first half, the five plant growth regulators in the second. Then a 30-minute Revision Test II on the full chapter. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Show the seven parts and their times. Pace is fast today: one hour for the full chapter, then the test. Three recall rounds, PYQs, and two rapid-fire rounds at the end.' },

  part(1, ['What growth is; open form of growth', 'How growth is measured', 'Meristematic, elongation, maturation'], 'Part 1, about seven minutes.'),
  take(P1, 4, 1, 1), take(P1, 5, 1, 1.25), take(P1, 6, 1, 1.25), take(P1, 7, 1, 1), take(P1, 10, 1, 2),

  part(2, ['Arithmetic vs geometric growth', 'The sigmoid curve', 'Absolute vs relative growth rate', 'Conditions for growth'], 'Part 2, about eleven minutes.'),
  take(P1, 15, 2, 2.5), take(P1, 16, 2, 1), take(P1, 17, 2, 0.75), take(P1, 18, 2, 0.75),
  take(P1, 20, 2, 1.5), take(P1, 23, 2, 1.5), take(P1, 24, 2, 1), take(P1, 25, 2, 0.75), take(P1, 26, 2, 0.75),

  part(3, ['Differentiation, de- and redifferentiation', 'Development in a plant cell', 'Plasticity: heterophylly'], 'Part 3, about seven minutes.'),
  take(P1, 28, 3, 1.75), take(P1, 29, 3, 1), take(P1, 34, 3, 1.25), take(P1, 36, 3, 1.25), take(P1, 39, 3, 0.75), take(P1, 40, 3, 0.75),

  part(4, ['PGRs: chemical nature', 'Promoters and inhibitors', 'How each PGR was discovered'], 'Part 4, about seven minutes. Second half of the chapter: plant growth regulators.'),
  take(P2, 5, 4, 1.25), take(P2, 6, 4, 1), take(P2, 10, 4, 1.25), take(P2, 11, 4, 1.5), take(P2, 12, 4, 1.25),

  part(5, ['Auxins: uses, apical dominance, herbicides', 'Gibberellins: farm uses, bolting'], 'Part 5, about eight minutes.'),
  take(P2, 16, 5, 1), take(P2, 17, 5, 1.25), take(P2, 18, 5, 1.25), take(P2, 19, 5, 0.75), take(P2, 20, 5, 0.5), take(P2, 21, 5, 0.5),
  take(P2, 23, 5, 1), take(P2, 24, 5, 1.75),

  part(6, ['Cytokinins', 'Ethylene and ethephon', 'Abscisic acid; PGRs work together'], 'Part 6, about ten minutes.'),
  take(P2, 28, 6, 1), take(P2, 29, 6, 1.25), take(P2, 33, 6, 1.5), take(P2, 34, 6, 1), take(P2, 35, 6, 0.75),
  take(P2, 39, 6, 1.5), take(P2, 40, 6, 1), take(P2, 43, 6, 0.75, { round: 3 }), take(P2, 44, 6, 0.75, { round: 3 }),

  part(7, ['Which PGR would you use?', 'Two rapid-fire rounds', 'Board favourites and summary', 'Then Revision Test II'], 'Part 7, about seven minutes.'),
  take(P2, 46, 7, 1), take(P1, 43, 7, 0.75), take(P1, 44, 7, 0.75), take(P2, 51, 7, 0.75), take(P2, 52, 7, 0.75),
  { type: 'board', title: 'Board Exam', hl: 'Favourites', part: 7, min: 1.25,
    items: [
      [1, 'Define growth.'],
      [1, 'What is plasticity? Give an example.'],
      [1, 'Name the gaseous PGR.'],
      [2, 'Arithmetic vs geometric growth.'],
      [2, 'Which PGR would you use to ripen fruit, delay senescence?'],
      [3, 'Sigmoid growth curve with diagram.'],
      [3, 'Three phases of growth.'],
      [3, 'Physiological effects of ethylene.']
    ],
    note: 'In the I PUC Blue Print 2026-27, Chapter 13 carries 7 marks: two 1-mark, one 2-mark and one 3-mark question. Diagrams to practise: the sigmoid curve (Fig 13.6) and apical dominance (Fig 13.11).' },
  { type: 'summary', title: 'Chapter 13 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Growth: <b>irreversible</b> increase in size · <b>open</b> form',
      'Phases: <b>meristematic → elongation → maturation</b>',
      'L<sub>t</sub> = L<sub>0</sub> + rt <b>linear</b> · W<sub>1</sub> = W<sub>0</sub>e<sup>rt</sup> <b>sigmoid</b>',
      'Development = growth + differentiation · <b>plasticity</b>',
      'Promoters: <b>auxin, GA, cytokinin</b> · inhibitor: <b>ABA</b>',
      'Auxin: rooting, <b>apical dominance</b> · GA: <b>bolting</b>',
      'Cytokinin: delays <b>senescence</b> · ethylene: <b>ripening</b>',
      'ABA: <b>stomatal closure</b>, stress · PGRs act <b>together</b>'
    ],
    note: 'Read the eight lines together. Now close notebooks: Revision Test II, 30 minutes, 20 marks, on the full chapter.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test II starts now (30 minutes, 20 marks). Notes, MCQs and PYQs for Chapter 13 are in the BAIO app. Next class, Wednesday 30 December: Chapter 3, Plant Kingdom.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
