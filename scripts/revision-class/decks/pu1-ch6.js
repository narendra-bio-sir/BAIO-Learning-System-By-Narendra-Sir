/* PU-I Biology Chapter 6 (Anatomy of Flowering Plants), full-chapter revision class in ONE hour, before the
   Revision Test (Thu 28 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds, PYQs, a
   rapid-fire round. Facts follow NCERT Biology Class XI, Chapter 6 (2026-27 reprint: tissue systems and the anatomy
   of dicot and monocot plants). PYQs are the app's own NEET/KCET questions (pyq/*.js); the board questions are from
   the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch6', n: 6, name: 'Anatomy of Flowering Plants', part: 'Full chapter',
  title: 'Anatomy of Flowering Plants · Full Chapter', sub: 'Tissue systems and the T.S. of dicot and monocot roots, stems and leaves in one hour',
  date: '2027-01-28', dateLabel: 'Thu 28 Jan',
  desc: 'The whole of Chapter 6 in one hour: the epidermal, ground and vascular tissue systems, stomata and trichomes, types of vascular bundles, and the transverse sections of dicot and monocot roots, stems and leaves, with NCERT figures, PYQs and question bank practice. The Revision Test follows.',
  t1: 'Anatomy of', t2: 'Flowering Plants', big: 104, coverSub: 'Full Chapter', coverFig: 'fig-6-3',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 18 + Ch 1 · Sat 30 Jan'
};
const PARTS = [
  { n: 1, title: 'Epidermal Tissue System', ic: '🌿' },
  { n: 2, title: 'Ground & Vascular Tissue', ic: '🧱' },
  { n: 3, title: 'Dicot & Monocot Roots', ic: '🌱' },
  { n: 4, title: 'Dicot & Monocot Stems', ic: '🎋' },
  { n: 5, title: 'Dicot & Monocot Leaves', ic: '🍃' },
  { n: 6, title: 'Compare & Identify', ic: '🔍' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 6, Anatomy of Flowering Plants, in one hour, followed by the 30-minute revision test. This chapter is diagrams: six T.S. diagrams and the stomata. Keep a pencil ready; we will sketch as we go.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Six parts of content, two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end. In the blueprint Chapter 6 has 1-, 2- and 3-mark questions; the 5-mark diagrams in the question bank are the same diagrams in more detail.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Anatomy and three tissue systems', 'Epidermis, cuticle and stomata', 'Root hairs and trichomes'], 'Part 1, about eight minutes.'),
  { type: 'layers', title: 'Three', hl: 'Tissue Systems', part: 1, min: 2,
    items: [
      ['Epidermal', 'Outermost covering: <b>epidermal cells, stomata, trichomes and hairs</b>'],
      ['Ground', 'All tissues except epidermis and vascular bundles: <b>parenchyma, collenchyma, sclerenchyma</b>'],
      ['Vascular', 'Complex tissues <b>xylem and phloem</b>: the vascular bundles']
    ],
    note: 'Anatomy is the study of internal structure. On the basis of structure and location there are three tissue systems. Question bank 5-mark VI.1 (complete the table of structures, location and function) uses all three.' },
  { type: 'pts', title: 'The', hl: 'Epidermis', part: 1, min: 1.75,
    pts: [
      ['🧱', 'Outermost layer of the primary plant body; elongated, <b>compactly arranged</b> cells; usually <b>single-layered</b>'],
      ['💧', 'Cells parenchymatous: little cytoplasm lining the wall, a <b>large vacuole</b>'],
      ['🛡️', 'Waxy thick <b>cuticle</b> outside prevents water loss; <b>absent in roots</b>'],
      ['🌬️', '<b>Stomata</b> in the epidermis of leaves regulate <b>transpiration and gaseous exchange</b>']
    ],
    note: 'Question bank fill-in II.1 (cuticle, in today\'s test); 2-mark III.3 (two functions of stomata).' },
  { type: 'fig', title: 'Stomata:', hl: 'Figure 6.1', part: 1, min: 2.25, fig: 'fig-6-1', cap: 'NCERT · FIG. 6.1 · STOMATA WITH (a) BEAN-SHAPED (b) DUMB-BELL SHAPED GUARD CELLS',
    pts: [
      ['🫘', 'Two <b>bean-shaped guard cells</b> enclose the stomatal pore'],
      ['🌾', 'In <b>grasses</b> the guard cells are <b>dumb-bell shaped</b>'],
      ['🧱', 'Outer walls <b>thin</b>, inner walls (towards the pore) <b>highly thickened</b>; guard cells have <b>chloroplasts</b>'],
      ['🧩', 'Pore + guard cells + <b>subsidiary cells</b> = <b>stomatal apparatus</b>']
    ],
    note: 'Question bank 3-mark IV.1 (draw stomata, in today\'s test); fill-ins II.11 (subsidiary cells, in today\'s test), II.12 (dumb-bell); 2-mark III.2 (stomatal apparatus). NEET 2018: stomata in grass leaf are dumb-bell shaped. NEET 2024: the component with thin outer and thick inner walls is the guard cell.' },
  { type: 'vs', title: 'Root Hairs vs', hl: 'Trichomes', part: 1, min: 1.5, a: 'Root hairs', b: 'Trichomes',
    rows: [['Where', 'On the <b>root</b> epidermis', 'On the <b>stem</b> (shoot system)'], ['Cells', '<b>Unicellular</b> elongations of epidermal cells', 'Usually <b>multicellular</b>; branched or unbranched, soft or stiff'], ['Function', 'Absorb <b>water and minerals</b> from soil', 'Prevent <b>water loss</b> by transpiration; may be secretory']],
    note: 'Question bank 2-mark III.1 (root hairs vs epidermal hairs); 3-mark IV.4 (trichomes, in today\'s test); fill-in II.2.' },
  ...pyq({ part: 1, min: 0.75, ex: 'NEET 2016 (I)',
    q: 'Specialised epidermal cells surrounding the guard cells are called',
    o: ['Lenticels', 'Complementary cells', 'Subsidiary cells', 'Bulliform cells'], a: 2,
    x: 'Epidermal cells near the guard cells that are specialised in shape and size are <b>subsidiary cells</b>.',
    note: '20 seconds.' }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Ground tissue and mesophyll', 'Open and closed bundles', 'Radial and conjoint bundles'], 'Part 2, about seven minutes.'),
  { type: 'pts', title: 'Ground', hl: 'Tissue System', part: 2, min: 1.5,
    pts: [
      ['🧱', 'Everything except <b>epidermis and vascular bundles</b>'],
      ['🧪', 'Simple tissues: <b>parenchyma, collenchyma, sclerenchyma</b>'],
      ['📍', 'Parenchyma in <b>cortex, pericycle, pith, medullary rays</b> of primary stems and roots'],
      ['🍃', 'In leaves: thin-walled, chloroplast-containing cells called <b>mesophyll</b>']
    ],
    note: 'Fill-in II.6 (mesophyll). The summary of the chapter divides the ground tissue into three zones: cortex, pericycle and pith.' },
  { type: 'fig', title: 'Types of', hl: 'Vascular Bundles', part: 2, min: 2.25, fig: 'fig-6-2', cap: 'NCERT · FIG. 6.2 · (a) RADIAL (b) CONJOINT CLOSED (c) CONJOINT OPEN',
    pts: [
      ['↔️', '<b>Radial</b>: xylem and phloem on <b>alternate radii</b>, as in <b>roots</b>'],
      ['🔗', '<b>Conjoint</b>: xylem and phloem on the <b>same radius</b>; stems and leaves; phloem outside'],
      ['🔓', '<b>Open</b>: <b>cambium</b> between phloem and xylem; forms secondary tissues (dicot stem)'],
      ['🔒', '<b>Closed</b>: <b>no cambium</b>; no secondary tissues (monocots)']
    ],
    note: 'Question bank 2-mark III.15 (draw open and closed bundles, in today\'s test), III.5, III.6, III.7 (cambium); MCQ I.6 (open bundles, in today\'s test), I.9 (closed bundles lack cambium). KCET 2023: cambium present means open; KCET 2018: same radius means conjoint.' },
  ...pyq({ part: 2, min: 0.75, ex: 'KCET 2023',
    q: 'When the vascular cambium is present between the xylem and phloem, the vascular bundle is called',
    o: ['Endarch', 'Exarch', 'Closed', 'Open'], a: 3,
    x: 'Cambium gives the ability to form secondary xylem and phloem: an <b>open</b> vascular bundle.',
    note: '20 seconds.' }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['T.S. of dicot (sunflower) root', 'Endodermis, pericycle, stele', 'Monocot root'], 'Part 3, about ten minutes.'),
  { type: 'fig', title: 'T.S. of', hl: 'Roots', part: 3, min: 2.5, fig: 'fig-6-3', cap: 'NCERT · FIG. 6.3 · T.S. (a) DICOT ROOT (PRIMARY) (b) MONOCOT ROOT',
    pts: [
      ['🌱', '<b>Epiblema</b>: outermost; cells protrude as <b>unicellular root hairs</b>'],
      ['🟫', '<b>Cortex</b>: several layers of thin-walled <b>parenchyma</b> with intercellular spaces'],
      ['🧱', '<b>Endodermis</b>: innermost cortex; barrel-shaped cells, <b>no intercellular spaces</b>'],
      ['🎯', '<b>Stele</b>: pericycle, vascular bundles and pith, inside the endodermis']
    ],
    note: 'Question bank 5-mark V.1 and V.2 (draw T.S. of dicot and monocot root). Draw the sunflower root step by step on the board: circle, root hairs, cortex, endodermis, pericycle, four xylem and phloem patches.' },
  { type: 'pts', title: 'Dicot Root:', hl: 'Key Cells', part: 3, min: 2,
    pts: [
      ['🧈', '<b>Casparian strips</b>: <b>suberin</b> on tangential and radial walls of endodermal cells'],
      ['🌿', '<b>Pericycle</b>: thick-walled parenchyma; origin of <b>lateral roots</b> and <b>vascular cambium</b>'],
      ['🔗', '<b>Conjunctive tissue</b>: parenchyma between xylem and phloem'],
      ['🔢', 'Usually <b>two to four</b> xylem and phloem patches; pith small or inconspicuous']
    ],
    tip: 'Later a <b>cambium ring</b> develops between xylem and phloem',
    note: 'Question bank 2-mark III.9 (casparian strips, in today\'s test), III.14 (conjunctive tissue); 3-mark IV.2 (pericycle, in today\'s test); MCQ I.10 (suberin, in today\'s test), I.1 (lateral roots from pericycle). KCET 2016: lateral roots arise from the pericycle. NEET 2018: casparian strips occur in the endodermis.' },
  { type: 'vs', title: 'Dicot Root vs', hl: 'Monocot Root', part: 3, min: 1.75, a: 'Dicot root', b: 'Monocot root',
    rows: [['Xylem bundles', 'Fewer: usually <b>two to four</b>', 'Usually <b>more than six</b> (<b>polyarch</b>)'], ['Pith', '<b>Small</b> or inconspicuous', '<b>Large</b>, well developed'], ['Secondary growth', '<b>Cambium ring</b> develops later', '<b>No</b> secondary growth']],
    note: 'Both have epidermis, cortex, endodermis, pericycle, vascular bundles and pith. Question bank 2-mark III.16 (stelar conditions that separate monocot from dicot root). AIPMT 2015: a monocot root has vasculature without cambium.' },
  ...pyq({ part: 3, min: 0.75, ex: 'KCET 2016',
    q: 'In plants, lateral roots arise from',
    o: ['epidermis', 'hypodermis', 'endodermis', 'pericycle'], a: 3,
    x: 'Initiation of <b>lateral roots</b> and of the vascular cambium takes place in the <b>pericycle</b>.',
    note: '20 seconds.' }),
  ...recall({ round: 1, part: 3, min: 1.25,
    qs: ['Shape of guard cells in grasses?', 'Bundle with cambium?', 'Material of casparian strips?', 'Xylem bundles in a monocot root?'],
    as: ['<b>Dumb-bell</b>', '<b>Open</b>', '<b>Suberin</b>', 'More than six (<b>polyarch</b>)'] }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['T.S. of dicot stem', 'Starch sheath, pericycle, medullary rays', 'Monocot stem'], 'Part 4, about ten minutes.'),
  { type: 'fig', title: 'T.S. of', hl: 'Stems', part: 4, min: 2.5, fig: 'fig-6-4', cap: 'NCERT · FIG. 6.4 · T.S. OF STEM (a) DICOT (b) MONOCOT',
    pts: [
      ['🛡️', 'Epidermis: thin <b>cuticle</b>; may bear <b>trichomes</b> and a few stomata'],
      ['🧱', '<b>Hypodermis</b>: collenchyma, gives mechanical strength'],
      ['🟫', 'Cortical parenchyma with conspicuous intercellular spaces'],
      ['🌾', '<b>Endodermis</b> rich in starch grains: the <b>starch sheath</b>']
    ],
    note: 'Question bank 5-mark V.3 and V.4 (draw T.S. of dicot and monocot stem). The cortex of the dicot stem has three sub-zones: hypodermis, cortical layers, endodermis. Fill-in II.4 (starch sheath in the dicot stem); 2-mark III.10.' },
  { type: 'timeline', title: 'Dicot Stem:', hl: 'Outside to Inside', part: 4, min: 1.75,
    items: [
      ['1', 'Epidermis', 'Cuticle, trichomes, a few stomata'],
      ['2', 'Cortex', '<b>Collenchymatous hypodermis</b>, parenchyma, <b>starch sheath</b>'],
      ['3', 'Pericycle', '<b>Semi-lunar patches of sclerenchyma</b> above the phloem'],
      ['4', 'Vascular ring', '<b>Conjoint, open, endarch</b> bundles in a ring; <b>medullary rays</b>; large <b>pith</b>']
    ],
    note: 'The ring arrangement of vascular bundles is characteristic of the dicot stem. AIPMT 2015 (re-exam) asked this order from outside to inside. KCET 2025: conjoint, collateral and open bundles in the stele mean a dicot stem.' },
  { type: 'pts', title: 'Monocot', hl: 'Stem', part: 4, min: 1.75,
    pts: [
      ['🧱', '<b>Sclerenchymatous</b> hypodermis'],
      ['✨', 'Many <b>scattered</b> vascular bundles, each with a <b>sclerenchymatous bundle sheath</b>'],
      ['🔒', 'Bundles <b>conjoint and closed</b>; peripheral ones smaller than central ones'],
      ['💧', '<b>Phloem parenchyma absent</b>; <b>water-containing cavities</b> in the bundles']
    ],
    tip: 'A large, conspicuous parenchymatous <b>ground tissue</b>; no ring, no pith boundary',
    note: 'NCERT exercise 3 and NEET 2020: scattered bundles with bundle sheaths and no phloem parenchyma: monocot stem. NEET 2025: the hypodermis of a monocot stem is NOT parenchymatous.' },
  ...pyq({ part: 4, min: 0.75, ex: 'NEET 2025',
    q: 'Find the statement that is NOT correct with regard to the structure of a monocot stem.',
    o: ['Hypodermis is parenchymatous', 'Vascular bundles are scattered', 'Vascular bundles are conjoint and closed', 'Phloem parenchyma is absent'], a: 0,
    x: 'The monocot stem has a <b>sclerenchymatous</b> hypodermis.',
    note: '20 seconds.' }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Dorsiventral (dicot) leaf', 'Isobilateral (monocot) leaf', 'Bulliform cells'], 'Part 5, about nine minutes.'),
  { type: 'fig', title: 'T.S. of', hl: 'Leaves', part: 5, min: 2.5, fig: 'fig-6-5', cap: 'NCERT · FIG. 6.5 · T.S. OF LEAF (a) DICOT (b) MONOCOT',
    pts: [
      ['📄', 'Three parts: <b>epidermis, mesophyll, vascular system</b>'],
      ['🌬️', '<b>Abaxial</b> (lower) epidermis has <b>more stomata</b>; adaxial may lack them'],
      ['🟩', 'Mesophyll: <b>palisade</b> (upper) and <b>spongy</b> (lower) parenchyma'],
      ['🧵', 'Vascular bundles in veins and midrib, surrounded by <b>bundle sheath</b> cells']
    ],
    note: 'Question bank 5-mark V.5 and V.6 (draw T.S. of dicot and monocot leaf); fill-in II.15 (more stomata on the abaxial epidermis). Both epidermises have a conspicuous cuticle.' },
  { type: 'vs', title: 'Palisade vs', hl: 'Spongy', part: 5, min: 1.5, a: 'Palisade', b: 'Spongy',
    rows: [['Position', '<b>Adaxial</b>, below the upper epidermis', 'Below the palisade, to the <b>lower epidermis</b>'], ['Cells', '<b>Elongated</b>, vertical, parallel', '<b>Oval or round</b>, loosely arranged'], ['Spaces', 'Closely packed', 'Numerous <b>large spaces and air cavities</b>']],
    note: 'Question bank 2-mark III.4 (in today\'s test); MCQ I.17 (palisade has the most chloroplasts, in today\'s test).' },
  { type: 'vs', title: 'Dorsiventral vs', hl: 'Isobilateral', part: 5, min: 1.75, a: 'Dorsiventral (dicot)', b: 'Isobilateral (monocot)',
    rows: [['Stomata', 'More on the <b>abaxial</b> surface', 'On <b>both</b> surfaces'], ['Mesophyll', '<b>Palisade + spongy</b>', '<b>Not differentiated</b>'], ['Veins', 'Reticulate: bundles of varying size', 'Parallel: bundles of near similar size']],
    note: 'Question bank 2-mark III.12 and III.13. Look at Figure 6.5 for the position of xylem in the bundle: towards the adaxial side.' },
  { type: 'pts', title: 'Bulliform', hl: 'Cells', part: 5, min: 1.5,
    pts: [
      ['🌾', 'In <b>grasses</b>: certain <b>adaxial epidermal cells along the veins</b>'],
      ['🫧', '<b>Large, empty, colourless</b> cells'],
      ['💧', '<b>Turgid</b>: the leaf surface is exposed'],
      ['🌀', '<b>Flaccid</b> under water stress: leaves <b>curl inwards</b> to minimise water loss']
    ],
    note: 'Question bank 2-mark III.11 (in today\'s test); fill-in II.7. NEET 2026, KCET 2026, NEET 2024, NEET 2019 and KCET 2020 all asked bulliform cells.' },
  ...pyq({ part: 5, min: 0.75, ex: 'NEET 2024',
    q: 'Bulliform cells are responsible for',
    o: ['Increased photosynthesis in monocots', 'Large spaces for storage of sugars', 'Inward curling of leaves in monocots', 'Protecting the plant from salt stress'], a: 2,
    x: 'Flaccid bulliform cells make the leaves <b>curl inwards</b> to minimise water loss.',
    note: '20 seconds.' }),
  ...recall({ round: 2, part: 5, min: 1,
    qs: ['Starch sheath is the?', 'Pericycle in a dicot stem?', 'Monocot stem bundles?', 'Leaf with stomata on both surfaces?'],
    as: ['<b>Endodermis</b> of the stem', '<b>Semi-lunar patches of sclerenchyma</b>', '<b>Scattered</b>, conjoint, closed', '<b>Isobilateral</b> (monocot)'] }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Dicot root vs dicot stem', 'Dicot stem vs monocot stem', 'Identify the T.S.'], 'Part 6, about six minutes.'),
  { type: 'table', title: 'Stele: Dicot Root vs', hl: 'Dicot Stem', part: 6, min: 1.75,
    head: ['Feature', 'Dicot root · Dicot stem'],
    rows: [
      ['<b>Bundles</b>', '<b>Radial</b>, 2 to 4 patches · <b>Conjoint, open, endarch</b>, in a ring'],
      ['<b>Between</b>', '<b>Conjunctive tissue</b> · <b>Medullary rays</b>'],
      ['<b>Pericycle</b>', 'Thick-walled parenchyma · <b>Sclerenchyma patches</b>'],
      ['<b>Pith</b>', '<b>Small</b> or inconspicuous · <b>Large</b>']
    ],
    note: 'Question bank 3-mark IV.5 (in today\'s test); 5-mark V.8 (five differences between dicot root and dicot stem); 2-mark III.17 (medullary rays vs conjunctive tissue).' },
  { type: 'table', title: 'Dicot Stem vs', hl: 'Monocot Stem', part: 6, min: 1.75,
    head: ['Feature', 'Dicot stem · Monocot stem'],
    rows: [
      ['<b>Hypodermis</b>', '<b>Collenchyma</b> · <b>Sclerenchyma</b>'],
      ['<b>Bundles</b>', 'In a <b>ring</b> · <b>Scattered</b>'],
      ['<b>Type</b>', 'Conjoint, <b>open</b> · Conjoint, <b>closed</b>, with bundle sheath'],
      ['<b>Ground tissue</b>', 'Cortex, endodermis, pericycle, pith · One large <b>ground tissue</b>'],
      ['<b>Phloem parenchyma</b>', 'Present · <b>Absent</b>; water-containing cavities']
    ],
    note: 'Question bank 5-mark V.7 (five differences between dicot and monocot stem); NCERT exercise 2 (how to tell a monocot stem from a dicot stem).' },
  { type: 'table', title: 'Identify', hl: 'the T.S.', part: 6, min: 1.75,
    head: ['If you see', 'It is'],
    rows: [
      ['Radial bundles, 2 to 4 xylem patches, small pith', '<b>Dicot root</b>'],
      ['Radial bundles, more than six xylem patches, large pith', '<b>Monocot root</b>'],
      ['Conjoint open bundles in a ring, collenchyma hypodermis', '<b>Dicot stem</b>'],
      ['Scattered closed bundles with bundle sheaths', '<b>Monocot stem</b>'],
      ['Palisade + spongy mesophyll, more stomata below', '<b>Dicot leaf</b>'],
      ['Undifferentiated mesophyll, bulliform cells', '<b>Monocot leaf</b>']
    ],
    note: 'NCERT exercise 3 is exactly this kind of question, and question bank 5-mark VI.2 gives a diagram of a T.S. to identify.' },

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Study of internal structure?', 'Waxy layer on the epidermis?', 'Hairs on the stem?', 'Cells around guard cells?', 'Innermost layer of cortex?',
      'Bundles of roots?', 'Origin of lateral roots?', 'Hypodermis of dicot stem?', 'Mesophyll rich in chloroplasts?', 'Curling cells in grass leaves?'],
    as: ['Anatomy', 'Cuticle', 'Trichomes', 'Subsidiary cells', 'Endodermis', 'Radial', 'Pericycle', 'Collenchyma', 'Palisade', 'Bulliform cells'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [1, 'In roots, the parenchymatous cells between xylem and phloem are called ____.'],
      [2, 'Differentiate between open and closed vascular bundles.'],
      [2, 'What are bulliform cells? What is their function?'],
      [3, 'Draw a neat labelled diagram of stomata.'],
      [3, 'What is a pericycle? Mention any two functions of it.'],
      [5, 'Draw a neat labelled diagram of T.S. of dicot root.'],
      [5, 'Write any five anatomical differences between dicot stem and monocot stem.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. Practise every T.S. diagram once tonight.' },
  { type: 'summary', title: 'Chapter 6 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Three tissue systems: <b>epidermal, ground, vascular</b>',
      'Epidermis + <b>cuticle</b>; stomata: guard cells (bean / <b>dumb-bell</b>), subsidiary cells',
      'Root hairs unicellular; <b>trichomes</b> multicellular, reduce water loss',
      'Bundles: <b>radial</b> (roots), <b>conjoint</b>; <b>open</b> (cambium) or <b>closed</b>',
      'Dicot root: endodermis with <b>casparian strips</b>, pericycle, conjunctive tissue, 2 to 4 patches',
      'Monocot root: <b>polyarch</b>, large pith, no secondary growth',
      'Dicot stem: <b>ring</b> of open bundles, starch sheath · monocot stem: <b>scattered</b>, closed',
      'Dicot leaf: palisade + spongy · monocot leaf: stomata on both sides, <b>bulliform cells</b>'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision test (30 minutes, 20 marks) today, Thursday 28 January. Notes, MCQs, PYQs and the question bank for Chapter 6 are in the BAIO app. Next class, Saturday 30 January: Chapter 18 with Chapter 1.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
