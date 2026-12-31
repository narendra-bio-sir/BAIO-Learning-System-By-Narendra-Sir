/* PU-I Biology Chapter 3 (Plant Kingdom), revision class Part 2 of 2 (Thu 31 Dec): pteridophytes, gymnosperms and angiosperms.
   Split from the full-chapter deck with the same slides and points, to match Revision Test Part 2.
   Facts follow NCERT Biology Class XI, Chapter 3 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch3', n: 3, name: 'Plant Kingdom', part: 'Part 2',
  title: 'Plant Kingdom · Part 2', sub: 'Pteridophytes, gymnosperms and angiosperms',
  date: '2026-12-31', dateLabel: 'Thu 31 Dec',
  desc: 'Part 2 of the Chapter 3 revision class: pteridophytes, heterospory and the seed habit, gymnosperms and angiosperms, with NCERT figures, PYQs and question bank practice. Revision Test Part 2 follows.',
  t1: 'Plant Kingdom', t2: 'Part 2', big: 120, coverSub: 'Revision Class', coverFig: 'fig-3-3b',
  chips: ['⏱ 3 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 9 Biomolecules · Sat 2 Jan'
};
const PARTS = [
  { n: 1, title: 'Pteridophytes', ic: '🌱' },
  { n: 2, title: 'Gymnosperms & Angiosperms', ic: '🌲' },
  { n: 3, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome back. Yesterday, Part 1: classification, algae and bryophytes. Today, Part 2: pteridophytes, gymnosperms and angiosperms. Keep a notebook open for the recall round.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: 'Part 2', min: 0.75, parts: PARTS,
    note: 'Show the three parts. All of it is in Revision Test Part 2. A recall round, a PYQ after each part, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['First vascular land plants', 'Sporophyte body and strobili', 'Prothallus and fertilisation', 'Heterospory and the seed habit'], 'Part 1, about nine minutes.'),
  { type: 'fig', title: 'Pteridophytes:', hl: 'First Vascular Plants', part: 1, min: 2, fig: 'fig-3-3b', cap: 'NCERT · FIG. 3.3 (b) · EQUISETUM',
    pts: [
      ['🚰', 'First land plants with <b>xylem and phloem</b>'],
      ['🌳', 'Main body = <b>sporophyte</b>: true root, stem, leaves'],
      ['🍃', 'Microphylls (<i>Selaginella</i>) · macrophylls (ferns)'],
      ['🌽', 'Sporophylls form <b>strobili</b>: <i>Selaginella</i>, <i>Equisetum</i>']
    ],
    note: 'Pteridophytes include horsetails and ferns; used as medicine, soil-binders and ornamentals. Found in cool, damp, shady places, some in sandy soil. Point to Equisetum: strobilus, node, internode, branch, rhizome: the question bank diagram question. NEET 2020: strobili are found in Equisetum.' },
  { type: 'figs', title: 'Four', hl: 'Pteridophytes', part: 1, min: 1.25,
    figs: [['fig-3-3a', 'NCERT · FIG. 3.3 (a) · SELAGINELLA'], ['fig-3-3d', 'NCERT · FIG. 3.3 (d) · SALVINIA']],
    note: 'Selaginella: leaves, stem, roots. Salvinia: a water fern. Both are heterosporous: remember the pair. Fern (Fig 3.3c) has large leaves, macrophylls.' },
  { type: 'timeline', title: 'Pteridophyte', hl: 'Life Cycle', part: 1, min: 2,
    items: [
      ['1', 'Sporophyte', 'Sporangia on <b>sporophylls</b>: meiosis → <b>spores</b>'],
      ['2', 'Prothallus', 'Small, free-living, <b>photosynthetic</b> gametophyte'],
      ['3', 'Water', 'Antherozoids swim to the <b>archegonium</b>'],
      ['4', 'Zygote', 'Grows into the dominant <b>sporophyte</b>']
    ],
    note: 'The prothallus needs cool, damp, shady places. Because of this and the need for water for fertilisation, living pteridophytes are restricted to narrow geographical regions. This is the 3-mark question bank answer: "How does sexual reproduction take place in pteridophytes?" NEET 2025 asked the sequence of these stages.' },
  { type: 'vs', title: 'Homosporous vs', hl: 'Heterosporous', part: 1, min: 1.5, a: 'Homosporous', b: 'Heterosporous',
    rows: [['Spores', 'All <b>similar</b>', 'Macro (large) + micro (small)'], ['Found in', 'Majority of pteridophytes', '<i>Selaginella</i>, <i>Salvinia</i>'], ['Gametophytes', 'One kind', 'Female from megaspore, male from microspore'], ['Big idea', '—', 'Female gametophyte retained: <b>seed habit</b>']],
    note: 'In heterosporous plants the female gametophytes are retained on the parent sporophyte for variable periods, and the zygote develops into a young embryo within the female gametophyte: a precursor to the seed habit, an important step in evolution. Four classes: Psilopsida (Psilotum), Lycopsida (Selaginella, Lycopodium), Sphenopsida (Equisetum), Pteropsida (Dryopteris, Pteris, Adiantum).' },
  ...pyq({ part: 1, min: 0.75, ex: "KCET 2018",
    q: "In which of the following groups do the male and female gametophytes have independent, free-living existence?",
    o: ["Bryophytes and Gymnosperms", "Bryophytes and Pteridophytes", "Pteridophytes and Gymnosperms", "Algae and Gymnosperms"], a: 1,
    x: "Bryophyte plant body is the gametophyte; pteridophyte gametophytes (prothallus) are free-living. In <b>gymnosperms</b> the gametophytes have no independent existence.",
    note: "30 seconds." }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Naked seeds', 'Roots, stems and leaves', 'Cones and gametophytes', 'Angiosperms'], 'Part 2, about nine minutes.'),
  { type: 'pts', title: 'Gymnosperms:', hl: 'Naked Seeds', part: 2, min: 1.75, fig: 'fig-3-4', cap: 'NCERT · FIG. 3.4 · CYCAS, PINUS, GINKGO',
    pts: [
      ['🥜', 'Ovules <b>not enclosed</b> by an ovary wall'],
      ['🌲', '<i>Sequoia</i>, giant redwood: one of the <b>tallest</b>'],
      ['🍄', 'Mycorrhiza in <i>Pinus</i> · <b>coralloid roots</b> in <i>Cycas</i>'],
      ['🌿', 'Unbranched <i>Cycas</i> · branched <i>Pinus</i>, <i>Cedrus</i>']
    ],
    note: 'Gymnos = naked, sperma = seeds. Ovules exposed before and after fertilisation, so seeds are naked. Roots are generally tap roots. Coralloid roots of Cycas are associated with N2-fixing cyanobacteria. Pinnate leaves of Cycas persist for a few years. Point to Ginkgo: dwarf shoot, long shoot, seeds.' },
  { type: 'pts', title: 'Leaves Built for', hl: 'Extremes', part: 2, min: 1,
    pts: [
      ['🌡️', 'Withstand extremes of temperature, humidity, wind'],
      ['📍', 'Conifers: <b>needle-like</b> leaves: less surface area'],
      ['🛡️', '<b>Thick cuticle</b>'],
      ['🕳️', '<b>Sunken stomata</b>: less water loss']
    ],
    note: 'Question bank 2-mark question, and NEET 2016 MCQ: conifers tolerate extreme conditions because of thick cuticle.' },
  { type: 'table', title: 'Cones &', hl: 'Gametophytes', part: 2, min: 2,
    head: ['', 'Male', 'Female'],
    rows: [
      ['Strobilus', 'Microsporophylls + microsporangia', 'Megasporophylls + ovules'],
      ['Spore', 'Microspore', 'Megaspore (from MMC in nucellus)'],
      ['Gametophyte', '<b>Pollen grain</b>: highly reduced', 'Multicellular, <b>2+ archegonia</b>'],
      ['Where', 'Inside microsporangium', 'Retained in megasporangium']
    ],
    tip: 'Gametophytes are <b>not free-living</b>. Pollen travels by <b>air</b>; seeds are <b>not covered</b>.',
    note: 'Gymnosperms are heterosporous. Male and female cones on the same tree in Pinus; in Cycas male cones and megasporophylls are on different trees. Nucellus plus envelopes is the ovule. The MMC divides by meiosis into four megaspores; one forms the female gametophyte. The pollen tube carries the male gametes to the archegonia; the zygote forms the embryo and the ovule the seed.' },
  { type: 'fig', title: 'Angiosperms:', hl: 'Flowering Plants', part: 2, min: 1.5, fig: 'fig-3-5', cap: 'NCERT · FIG. 3.5 · DICOT AND MONOCOT',
    pts: [
      ['🌸', 'Pollen and ovules develop in <b>flowers</b>'],
      ['🍎', 'Seeds enclosed in <b>fruits</b>'],
      ['🔬', 'Smallest <b><i>Wolffia</i></b> · tallest <i>Eucalyptus</i> (100 m+)'],
      ['2️⃣', 'Two classes: <b>dicotyledons, monocotyledons</b>']
    ],
    note: 'Angiosperms are an exceptionally large group in a wide range of habitats, giving food, fodder, fuel, medicines and commercial products. Question bank: smallest angiosperm Wolffia; two classes of angiosperms.' },
  ...pyq({ part: 2, min: 0.75, ex: "KCET 2023",
    q: "Match: 1. Bryophyte 2. Gymnosperm 3. Algae 4. Pteridophyte with p. <i>Pinus</i> q. <i>Adiantum</i> r. <i>Sphagnum</i> s. <i>Ectocarpus</i>",
    o: ["1-q, 2-p, 3-s, 4-r", "1-s, 2-r, 3-q, 4-p", "1-q, 2-s, 3-p, 4-r", "1-r, 2-p, 3-s, 4-q"], a: 3,
    x: "<i>Sphagnum</i> is a moss, <i>Pinus</i> a gymnosperm, <i>Ectocarpus</i> a brown alga, <i>Adiantum</i> a fern.",
    note: "20 seconds. One example from each group." }),
  ...recall({ round: 1, part: 2, min: 1,
    qs: ['First terrestrial plants with vascular tissues?', 'Name the gametophyte of pteridophytes.', 'Roots of Cycas with N₂-fixing cyanobacteria?', 'The reduced male gametophyte of gymnosperms?'],
    as: ['<b>Pteridophytes</b>', '<b>Prothallus</b>', '<b>Coralloid roots</b>', '<b>Pollen grain</b>'] }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Rapid fire', 'Question bank favourites', 'One-slide summary'], 'Part 3, the final round.'),
  ...rapid({ part: 3, min: 1.5,
    qs: ['Class of Equisetum?', 'Two heterosporous pteridophytes?', 'Tallest gymnosperm tree?', 'Smallest angiosperm?'],
    as: ['Sphenopsida', 'Selaginella, Salvinia', 'Sequoia', 'Wolffia'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 3, min: 2,
    items: [
      [2, 'Differentiate between homosporous and heterosporous pteridophyte.'],
      [3, 'Draw a labelled diagram of Equisetum.'],
      [3, 'What is heterospory? Its significance, two examples.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 3 carries one 1-mark, one 2-mark and one 3-mark question (6 marks); the question bank also lists 5-mark questions for practice.' },
  { type: 'summary', title: 'Part 2 in', hl: '3 Lines', part: 3, min: 1,
    items: [
      'Pteridophytes: <b>sporophyte</b> dominant · first <b>vascular</b>',
      'Heterospory (<b>Selaginella, Salvinia</b>) → seed habit',
      'Gymnosperms <b>naked seeds</b> · angiosperms seeds in <b>fruits</b>'
    ],
    note: 'Read the lines together. Then close notebooks for Revision Test Part 2.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 2 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 3 are in the BAIO app. Next class, Saturday 2 January: Chapter 9, Biomolecules.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
