/* PU-I Biology Chapter 3 (Plant Kingdom), revision class Part 2 of 2 (Thu 31 Dec): pteridophytes, gymnosperms and angiosperms
   (NCERT 3.3 to 3.5). Part 1 (Wed 30 Dec) did classification systems, algae and bryophytes.
   Slide points are kept short for quick revision; the detail is in the speaker notes.
   Facts follow NCERT Biology Class XI, Chapter 3 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   board questions and MCQs are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch3', n: 3, name: 'Plant Kingdom', part: 'Part 2',
  title: 'Plant Kingdom · Part 2', sub: 'Pteridophytes, gymnosperms and angiosperms',
  date: '2026-12-31', dateLabel: 'Thu 31 Dec',
  desc: 'Part 2 of the Chapter 3 revision class: pteridophytes and their life cycle, heterospory and the seed habit, gymnosperms and their cones, angiosperms, and all five plant groups compared, with NCERT figures, KCET PYQs and question bank practice. Revision Test Part 2 follows.',
  t1: 'Plant Kingdom', t2: 'Part 2', big: 120, coverSub: '1-Hour Revision', coverFig: 'fig-3-3b',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> KCET PYQs <span>·</span> Question bank'],
  next: 'Ch 9 Biomolecules · Sat 2 Jan'
};
const PARTS = [
  { n: 1, title: 'Bridge from Part 1', ic: '🌉' },
  { n: 2, title: 'Pteridophytes: The Plant Body', ic: '🌱' },
  { n: 3, title: 'Pteridophyte Life Cycle & Heterospory', ic: '🔄' },
  { n: 4, title: 'Gymnosperms: Naked Seeds', ic: '🌲' },
  { n: 5, title: 'Gymnosperms: Cones & Seeds', ic: '🌰' },
  { n: 6, title: 'Angiosperms & All Groups Compared', ic: '🌸' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome back. Yesterday, Part 1: classification systems, algae and bryophytes. Today, Part 2: pteridophytes, gymnosperms and angiosperms, then all five groups side by side. The slides carry only key words; say the full sentences.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Seven parts. Revision Test Part 2 covers pteridophytes to angiosperms. Three recall rounds, KCET PYQs, question bank MCQs and a rapid-fire round.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Warm-up from Part 1', 'The road to land plants'], 'Part 1, about five minutes.'),
  ...recall({ round: 1, part: 1, min: 1,
    qs: ['Amphibians of the plant kingdom?', 'Main plant body of a bryophyte is?', 'Is the moss sporophyte free-living?', 'Water is needed for?'],
    as: ['<b>Bryophytes</b>', '<b>Gametophyte</b> (haploid)', '<b>No</b>: attached, fed by gametophyte', '<b>Fertilisation</b>: antherozoids swim'] }),
  { type: 'table', title: 'The Road to', hl: 'Land Plants', part: 1, min: 2.5,
    head: ['', 'Bryophytes', 'Pteridophytes', 'Gymnosperms'],
    rows: [
      ['Main body', '<b>Gametophyte</b>', '<b>Sporophyte</b>', '<b>Sporophyte</b>'],
      ['Vascular tissue', 'No', '<b>Yes</b>', 'Yes'],
      ['Seeds', 'No', 'No', '<b>Naked</b>'],
      ['Water for fertilisation', 'Yes', 'Yes', '<b>No</b>: pollen tube']
    ],
    note: 'This is the storyline of today. Bryophytes: gametophyte dominant, no vascular tissue. Pteridophytes: the first vascular land plants, sporophyte dominant, still need water. Gymnosperms: seeds, but naked; pollen carried by air and a pollen tube. Angiosperms: seeds inside fruits. Question bank MCQ: plants with vascular tissue but no seeds are pteridophytes.' },

  /* ---------------- Part 2 ---------------- */
  part(2, ['First vascular land plants', 'True root, stem, leaves', 'Microphylls and macrophylls', 'Sporophylls and strobili'], 'Part 2, about nine minutes.'),
  { type: 'pts', title: 'Pteridophytes:', hl: 'Who Are They', part: 2, min: 1.25,
    pts: [
      ['🌿', '<b>Horsetails</b> and <b>ferns</b>'],
      ['💊', 'Medicine · <b>soil-binders</b> · ornamentals'],
      ['🌫️', 'Cool, damp, <b>shady</b> places'],
      ['🏖️', 'Some in <b>sandy</b> soil']
    ],
    note: 'Pteridophytes include horsetails and ferns. They are used for medicinal purposes and as soil-binders, and are often grown as ornamentals. They are found in cool, damp, shady places, though some flourish in sandy-soil conditions.' },
  { type: 'fig', title: 'First', hl: 'Vascular Plants', part: 2, min: 1.75, fig: 'fig-3-3b', cap: 'NCERT · FIG. 3.3 (b) · EQUISETUM',
    pts: [
      ['🚰', 'First with <b>xylem + phloem</b>'],
      ['🌳', 'Main body = <b>sporophyte</b>'],
      ['🌱', '<b>True</b> root, stem, leaves'],
      ['🌽', 'Labels: strobilus, node, rhizome']
    ],
    note: 'Evolutionarily, pteridophytes are the first terrestrial plants to possess vascular tissues, xylem and phloem. In bryophytes the gametophyte is dominant; in pteridophytes the main plant body is a sporophyte with true root, stem and leaves having well-differentiated vascular tissues. Point to Equisetum: strobilus, node, internode, branch, rhizome. This is the question bank diagram question.' },
  ...pyq({ part: 2, min: 0.5, ex: 'Question Bank', kind: 'MCQ',
    q: 'Plants having vascular tissue without seeds',
    o: ['Angiosperms', 'Pteridophytes', 'Bryophytes', 'Gymnosperms'], a: 1,
    x: '<b>Pteridophytes</b>: xylem and phloem, but reproduce by <b>spores</b>.',
    note: '15 seconds.' }),
  { type: 'figs', title: 'Small vs', hl: 'Large Leaves', part: 2, min: 1.5,
    figs: [['fig-3-3a', 'NCERT · FIG. 3.3 (a) · SELAGINELLA: MICROPHYLLS'], ['fig-3-3c', 'NCERT · FIG. 3.3 (c) · FERN: MACROPHYLLS']],
    note: 'Leaves in pteridophytes are small, microphylls, as in Selaginella, or large, macrophylls, as in ferns. Point to each figure.' },
  { type: 'layers', title: 'Where Spores', hl: 'Are Made', part: 2, min: 1.5,
    items: [
      ['Sporangia', 'On the <b>sporophyte</b>'],
      ['Sporophylls', '<b>Leaf-like</b> appendages under sporangia'],
      ['Strobili', 'Compact <b>cones</b> of sporophylls'],
      ['Spores', '<b>Meiosis</b> in spore mother cells']
    ],
    tip: 'Strobili: <b><i>Selaginella</i></b>, <b><i>Equisetum</i></b>.',
    note: 'The sporophytes bear sporangia subtended by leaf-like appendages called sporophylls. In some cases sporophylls form distinct compact structures called strobili or cones, as in Selaginella and Equisetum. Sporangia produce spores by meiosis in spore mother cells.' },
  ...pyq({ part: 2, min: 0.5, ex: 'Question Bank', kind: 'MCQ',
    q: 'Pteridophytes differ from mosses in having',
    o: ['Independent gametophyte', 'Dependent gametophyte', 'Flagellate antherozoids', 'Independent and dominant sporophyte'], a: 3,
    x: 'Pteridophyte main body is the <b>sporophyte</b>, independent and dominant.',
    note: '20 seconds.' }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Prothallus: the gametophyte', 'Life cycle in four steps', 'Homospory and heterospory', 'Four classes'], 'Part 3, about ten minutes.'),
  { type: 'pts', title: 'Prothallus:', hl: 'The Gametophyte', part: 3, min: 1.25,
    pts: [
      ['🔬', 'Small, <b>multicellular</b>, thalloid'],
      ['🆓', '<b>Free-living</b>'],
      ['☀️', 'Mostly <b>photosynthetic</b>'],
      ['🌫️', 'Needs cool, damp, shady places']
    ],
    note: 'Spores germinate into inconspicuous, small but multicellular, free-living, mostly photosynthetic thalloid gametophytes called prothallus. Because of this restricted requirement and the need for water for fertilisation, living pteridophytes are limited to narrow geographical regions. Question bank 2-marker: thallus of bryophytes versus prothallus of pteridophytes.' },
  { type: 'timeline', title: 'Pteridophyte', hl: 'Life Cycle', part: 3, min: 1.75,
    items: [
      ['1', 'Sporophyte', 'Meiosis → <b>spores</b>'],
      ['2', 'Prothallus', 'Antheridia + archegonia'],
      ['3', 'Water', 'Antherozoids → <b>archegonium</b>'],
      ['4', 'Zygote', '→ dominant <b>sporophyte</b>']
    ],
    note: 'The gametophytes bear antheridia and archegonia. Water is required to transfer antherozoids from the antheridia to the mouth of the archegonium. Fusion of male gamete with the egg forms the zygote, which produces a multicellular, well-differentiated sporophyte, the dominant phase. Question bank 3-marker: how does sexual reproduction take place in pteridophytes?' },
  ...pyq({ part: 3, min: 0.5, ex: 'KCET 2018',
    q: 'In which groups do the male and female gametophytes have independent, free-living existence?',
    o: ['Bryophytes and Gymnosperms', 'Bryophytes and Pteridophytes', 'Pteridophytes and Gymnosperms', 'Algae and Gymnosperms'], a: 1,
    x: 'Bryophyte body and pteridophyte prothallus are free-living. Gymnosperm gametophytes stay <b>inside sporangia</b>.',
    note: '30 seconds.' }),
  { type: 'vs', title: 'Homosporous vs', hl: 'Heterosporous', part: 3, min: 1.5, a: 'Homosporous', b: 'Heterosporous',
    rows: [['Spores', 'All <b>similar</b>', '<b>Macro</b> + <b>micro</b>'], ['Found in', '<b>Majority</b>', '<i>Selaginella</i>, <i>Salvinia</i>'], ['Gametophytes', 'One kind', '♀ from mega · ♂ from micro']],
    note: 'In majority of pteridophytes all spores are of similar kind: homosporous. Selaginella and Salvinia produce two kinds of spores, macro (large) and micro (small): heterosporous. Megaspores and microspores give rise to female and male gametophytes respectively. NCERT exercise 9 and question bank 2-marker.' },
  { type: 'fig', title: 'Heterospory →', hl: 'Seed Habit', part: 3, min: 1.5, fig: 'fig-3-3d', cap: 'NCERT · FIG. 3.3 (d) · SALVINIA',
    pts: [
      ['🏠', '♀ gametophyte <b>retained</b> on sporophyte'],
      ['👶', 'Embryo develops <b>inside</b> it'],
      ['🌰', '<b>Precursor</b> to the seed habit'],
      ['🧬', 'Important step in <b>evolution</b>']
    ],
    note: 'In heterosporous pteridophytes the female gametophytes are retained on the parent sporophytes for variable periods, and zygotes develop into young embryos within the female gametophytes. This is a precursor to the seed habit, an important step in evolution. Question bank 3-marker and NCERT exercise 7: what is heterospory, its significance, two examples (Selaginella, Salvinia).' },
  { type: 'table', title: 'Four', hl: 'Classes', part: 3, min: 1.5,
    head: ['Class', 'Examples'],
    rows: [
      ['<b>Psilopsida</b>', '<i>Psilotum</i>'],
      ['<b>Lycopsida</b>', '<i>Selaginella</i>, <i>Lycopodium</i>'],
      ['<b>Sphenopsida</b>', '<i>Equisetum</i>'],
      ['<b>Pteropsida</b>', '<i>Dryopteris</i>, <i>Pteris</i>, <i>Adiantum</i>']
    ],
    tip: 'Trick: <b>P-L-S-P</b>. Horsetail (<i>Equisetum</i>) = <b>S</b>phenopsida.',
    note: 'Question bank 2-marker: mention the four classes of pteridophytes. Ask: class of Equisetum? Sphenopsida. Class of Adiantum? Pteropsida.' },
  ...pyq({ part: 3, min: 0.5, ex: 'Question Bank', kind: 'MCQ',
    q: 'Which one is <b>false</b>?',
    o: ['Gametophytes are multicellular, tiny, photosynthetic thalli', 'Prothallus is another name for sporophyte', 'Gametophyte is predominant in mosses', 'Strobili are present in <i>Equisetum</i> and <i>Selaginella</i>'], a: 1, wide: true,
    x: 'Prothallus is the <b>gametophyte</b> of pteridophytes, not the sporophyte.',
    note: '30 seconds.' }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Naked seeds', 'Roots: mycorrhiza, coralloid', 'Stems and leaves', 'Leaves for extremes'], 'Part 4, about eight minutes.'),
  { type: 'fig', title: 'Gymnosperms:', hl: 'Naked Seeds', part: 4, min: 1.5, fig: 'fig-3-4', cap: 'NCERT · FIG. 3.4 · CYCAS, PINUS, GINKGO',
    pts: [
      ['🥜', 'Ovules <b>not in an ovary</b>'],
      ['🌰', 'Seeds <b>not covered</b>'],
      ['🌲', 'Medium to tall trees, shrubs'],
      ['🏔️', '<i>Sequoia</i>: among the <b>tallest</b>']
    ],
    note: 'Gymnos means naked, sperma means seeds. Ovules are not enclosed by any ovary wall and remain exposed before and after fertilisation, so the seeds are naked. The giant redwood Sequoia is one of the tallest tree species. Point to Cycas, Pinus and Ginkgo with its dwarf shoot, long shoot and seeds. Question bank MCQ: a plant that has seeds but no flowers and fruits is a gymnosperm.' },
  { type: 'vs', title: 'Special', hl: 'Roots', part: 4, min: 1.25, a: 'Pinus', b: 'Cycas',
    rows: [['Partner', '<b>Fungus</b>', '<b>N₂-fixing cyanobacteria</b>'], ['Called', '<b>Mycorrhiza</b>', '<b>Coralloid roots</b>']],
    note: 'Roots are generally tap roots. In some genera roots have fungal association as mycorrhiza (Pinus); in others (Cycas) small specialised coralloid roots are associated with N2-fixing cyanobacteria.' },
  { type: 'pts', title: 'Stems &', hl: 'Leaves', part: 4, min: 1,
    pts: [
      ['🪵', '<i>Cycas</i>: <b>unbranched</b> stem'],
      ['🌲', '<i>Pinus</i>, <i>Cedrus</i>: <b>branched</b>'],
      ['🍃', 'Leaves simple or compound'],
      ['📆', '<i>Cycas</i>: pinnate leaves last years']
    ],
    note: 'Stems are unbranched in Cycas, branched in Pinus and Cedrus. Leaves may be simple or compound; in Cycas the pinnate leaves persist for a few years.' },
  { type: 'pts', title: 'Leaves Built', hl: 'for Extremes', part: 4, min: 1.25,
    pts: [
      ['📍', '<b>Needle-like</b>: less surface'],
      ['🛡️', '<b>Thick cuticle</b>'],
      ['🕳️', '<b>Sunken stomata</b>'],
      ['💧', 'All cut <b>water loss</b>']
    ],
    note: 'Gymnosperm leaves are well adapted to withstand extremes of temperature, humidity and wind. In conifers needle-like leaves reduce surface area; thick cuticle and sunken stomata reduce water loss. Question bank 2-marker: how are leaves of gymnosperms adapted to withstand extremes of climatic factors?' },
  ...pyq({ part: 4, min: 0.5, ex: 'Question Bank', kind: 'MCQ',
    q: 'Conifers can tolerate extreme environments because of',
    o: ['Presence of vessels', 'Thick cuticle', 'Superficial stomata', 'Broad hardy leaves'], a: 1,
    x: '<b>Thick cuticle</b>, needle leaves and <b>sunken</b> stomata.',
    note: '15 seconds.' }),
  ...recall({ round: 2, part: 4, min: 1,
    qs: ['Gametophyte of pteridophytes?', 'Two heterosporous pteridophytes?', 'Class of <i>Equisetum</i>?', 'Roots of <i>Cycas</i> with cyanobacteria?'],
    as: ['<b>Prothallus</b>', '<b><i>Selaginella</i>, <i>Salvinia</i></b>', '<b>Sphenopsida</b>', '<b>Coralloid roots</b>'] }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Heterosporous: two cones', 'Male cone → pollen grain', 'Female cone → ovule', 'Pollination to seed'], 'Part 5, about nine minutes.'),
  { type: 'table', title: 'Two Kinds', hl: 'of Cones', part: 5, min: 2,
    head: ['', 'Male strobilus', 'Female strobilus'],
    rows: [
      ['Bears', 'Microsporophylls', 'Megasporophylls + <b>ovules</b>'],
      ['Spores', '<b>Microspores</b> (n)', '<b>Megaspores</b> (n)'],
      ['Gametophyte', '<b>Pollen grain</b>', 'Multicellular, <b>2+ archegonia</b>'],
      ['Stays in', 'Microsporangium', 'Megasporangium']
    ],
    tip: 'Sporophylls arranged <b>spirally</b> on an axis: lax or compact cones.',
    note: 'Gymnosperms are heterosporous: haploid microspores and megaspores in sporangia on sporophylls. Strobili with microsporophylls and microsporangia are male (microsporangiate) strobili; cones with megasporophylls and ovules are female (macrosporangiate) strobili.' },
  { type: 'pts', title: 'Male', hl: 'Gametophyte', part: 5, min: 1,
    pts: [
      ['🔬', '<b>Highly reduced</b>: few cells'],
      ['🌼', 'Called the <b>pollen grain</b>'],
      ['🏠', 'Develops in <b>microsporangium</b>'],
      ['🌬️', 'Carried by <b>air</b>']
    ],
    note: 'Microspores develop into a male gametophytic generation that is highly reduced and confined to a limited number of cells: the pollen grain. It develops within the microsporangia. Question bank 2-marker: what are male gametophytes in gymnosperms called, and where do they develop?' },
  { type: 'timeline', title: 'Female', hl: 'Side', part: 5, min: 1.5,
    items: [
      ['1', 'Ovule', '<b>Nucellus</b> + envelopes'],
      ['2', 'MMC', 'From a nucellus cell'],
      ['3', 'Meiosis', '<b>4 megaspores</b>'],
      ['4', '1 megaspore', '♀ gametophyte, <b>archegonia</b>']
    ],
    note: 'The megaspore mother cell differentiates from one cell of the nucellus. The nucellus protected by envelopes is the ovule. MMC divides meiotically into four megaspores; one, inside the megasporangium, develops into a multicellular female gametophyte bearing two or more archegonia. It too is retained within the megasporangium.' },
  { type: 'vs', title: 'Where Are', hl: 'the Cones?', part: 5, min: 1, a: 'Pinus', b: 'Cycas',
    rows: [['Male + female', '<b>Same tree</b>', '<b>Different trees</b>'], ['Female part', 'Female cones', '<b>Megasporophylls</b>']],
    note: 'Male and female cones may be borne on the same tree, as in Pinus. In Cycas, male cones and megasporophylls are borne on different trees.' },
  { type: 'timeline', title: 'Pollen', hl: 'to Seed', part: 5, min: 1.5,
    items: [
      ['1', 'Pollen', 'Air → ovule <b>opening</b>'],
      ['2', 'Pollen tube', 'Grows to <b>archegonia</b>'],
      ['3', 'Fertilisation', 'Zygote → <b>embryo</b>'],
      ['4', 'Seed', 'Ovule → <b>naked seed</b>']
    ],
    tip: 'Gametophytes are <b>not free-living</b>: they stay inside sporangia.',
    note: 'Unlike bryophytes and pteridophytes, gymnosperm gametophytes do not have an independent free-living existence; they remain within the sporangia on the sporophytes. Pollen grains released from the microsporangium are carried by air to the opening of the ovules. The pollen tube carrying male gametes grows towards the archegonia and discharges near their mouth. After fertilisation the zygote becomes the embryo and the ovule the seed, which is not covered. Question bank 5-marker: salient features of gymnosperms.' },
  ...pyq({ part: 5, min: 0.5, ex: 'Question Bank', kind: 'MCQ',
    q: 'Which of the following is a characteristic of gymnosperms?',
    o: ['Reproduction by flowers', 'Presence of fruit', 'Seeds not enclosed in ovary', 'Water required for fertilisation'], a: 2,
    x: 'Gymnosperms: ovules and seeds <b>not enclosed</b>; no flowers, no fruits.',
    note: '15 seconds.' }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Angiosperms', 'Gymnosperms vs angiosperms', 'All groups compared', 'KCET PYQs'], 'Part 6, about nine minutes.'),
  { type: 'fig', title: 'Angiosperms:', hl: 'Flowering Plants', part: 6, min: 1.5, fig: 'fig-3-5', cap: 'NCERT · FIG. 3.5 · DICOT AND MONOCOT',
    pts: [
      ['🌸', 'Pollen + ovules in <b>flowers</b>'],
      ['🍎', 'Seeds in <b>fruits</b>'],
      ['🔬', 'Smallest <b><i>Wolffia</i></b>'],
      ['🌳', 'Tallest <i>Eucalyptus</i> (100 m+)']
    ],
    note: 'Unlike gymnosperms with naked ovules, angiosperms develop pollen grains and ovules in flowers, and seeds are enclosed in fruits. They are an exceptionally large group in a wide range of habitats, from the smallest Wolffia to Eucalyptus trees over 100 metres. They give food, fodder, fuel, medicines and other products. Two classes: dicotyledons and monocotyledons. Question bank FIB: the smallest angiosperm is Wolffia.' },
  { type: 'vs', title: 'Gymnosperms vs', hl: 'Angiosperms', part: 6, min: 1.5, a: 'Gymnosperms', b: 'Angiosperms',
    rows: [['Ovules', '<b>Exposed</b>', 'In <b>flowers</b>'], ['Seeds', '<b>Naked</b>', 'In <b>fruits</b>'], ['Spores in', '<b>Cones</b>', 'Flowers'], ['Example', '<i>Cycas</i>, <i>Pinus</i>', '<i>Wolffia</i>, <i>Eucalyptus</i>']],
    note: 'NCERT exercise 6: both bear seeds, so why classified separately? Because gymnosperm ovules and seeds are naked, while angiosperm ovules are in flowers and seeds are enclosed in fruits.' },
  { type: 'table', title: 'Five Groups', hl: 'at a Glance', part: 6, min: 2,
    head: ['Group', 'Main body', 'Example'],
    rows: [
      ['Algae', 'Thallus', '<i>Ectocarpus</i>, <i>Volvox</i>'],
      ['Bryophytes', '<b>Gametophyte</b>', '<i>Sphagnum</i>, <i>Marchantia</i>'],
      ['Pteridophytes', '<b>Sporophyte</b>', '<i>Adiantum</i>, <i>Selaginella</i>'],
      ['Gymnosperms', 'Sporophyte · naked seeds', '<i>Pinus</i>, <i>Cycas</i>'],
      ['Angiosperms', 'Sporophyte · fruits', '<i>Wolffia</i>, <i>Eucalyptus</i>']
    ],
    note: 'One example per group is the key to every match-the-following question. NCERT exercise 10: Chlamydomonas algae, Cycas gymnosperm, Selaginella pteridophyte, Sphagnum moss.' },
  ...pyq({ part: 6, min: 0.5, ex: 'KCET 2023',
    q: 'Match: 1. Bryophyte 2. Gymnosperm 3. Algae 4. Pteridophyte with p. <i>Pinus</i> q. <i>Adiantum</i> r. <i>Sphagnum</i> s. <i>Ectocarpus</i>',
    o: ['1-q, 2-p, 3-s, 4-r', '1-s, 2-r, 3-q, 4-p', '1-q, 2-s, 3-p, 4-r', '1-r, 2-p, 3-s, 4-q'], a: 3,
    x: '<i>Sphagnum</i> moss · <i>Pinus</i> gymnosperm · <i>Ectocarpus</i> brown alga · <i>Adiantum</i> fern.',
    note: '20 seconds. Use the table we just read.' }),
  ...pyq({ part: 6, min: 0.5, ex: 'KCET 2016',
    q: 'Match: A. Prothallus B. Microsporophyll C. Protonema D. PEN with p. Bryophytes q. Pteridophytes r. Angiosperms s. Gymnosperms',
    o: ['A-r, B-p, C-s, D-q', 'A-s, B-r, C-p, D-q', 'A-q, B-s, C-r, D-p', 'A-q, B-s, C-p, D-r'], a: 3,
    x: 'Prothallus → pteridophytes · microsporophyll → gymnosperms · protonema → bryophytes · PEN (primary endosperm nucleus) → angiosperms.',
    note: '30 seconds.' }),
  ...recall({ round: 3, part: 6, min: 1,
    qs: ['Ploidy of a moss protonema cell?', 'Ploidy of a fern prothallus cell?', 'Ploidy of a fern zygote?', 'Ploidy of a <i>Marchantia</i> gemma cell?'],
    as: ['<b>Haploid (n)</b>', '<b>Haploid (n)</b>', '<b>Diploid (2n)</b>', '<b>Haploid (n)</b>'],
    note: 'NCERT exercise 4. 40 seconds to write.' }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['First vascular land plants?', 'Small leaves are called?', 'Strobili in which two?', 'Male gamete transfer needs?', 'Class of Adiantum?',
      'Pinus roots partner?', 'Reduced male gametophyte?', 'Ovule = nucellus + ?', 'Cones on different trees?', 'Seeds enclosed in?'],
    as: ['Pteridophytes', 'Microphylls', 'Selaginella, Equisetum', 'Water', 'Pteropsida', 'Fungus (mycorrhiza)', 'Pollen grain', 'Envelopes', 'Cycas', 'Fruits'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 2,
    items: [
      [1, 'The smallest angiosperm is ____.'],
      [2, 'Homosporous vs heterosporous pteridophyte.'],
      [2, 'Four classes of pteridophytes.'],
      [2, 'Gymnosperm leaves for extremes.'],
      [3, 'Draw a labelled diagram of <i>Equisetum</i>.'],
      [3, 'Heterospory: significance, two examples.'],
      [5, 'Salient features of gymnosperms.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 3 carries one 1-mark, one 2-mark and one 3-mark question; the 5-mark questions are for practice.' },
  { type: 'summary', title: 'Part 2 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Pteridophytes: first <b>vascular</b> · <b>sporophyte</b> dominant',
      'Microphylls (<i>Selaginella</i>) · macrophylls (ferns)',
      'Gametophyte: free-living <b>prothallus</b> · needs water',
      'Heterospory (<b><i>Selaginella</i>, <i>Salvinia</i></b>) → seed habit',
      'Classes: Psilopsida, Lycopsida, <b>Sphenopsida</b>, Pteropsida',
      'Gymnosperms: <b>naked seeds</b> · mycorrhiza, coralloid roots',
      'Male gametophyte = <b>pollen grain</b> · not free-living',
      'Angiosperms: <b>flowers</b>, seeds in <b>fruits</b> · dicot, monocot'
    ],
    note: 'Read the eight lines together. Then close notebooks for Revision Test Part 2.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 2 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 3 are in the BAIO app. Next class, Saturday 2 January: Chapter 9, Biomolecules, Part 1.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
