/* PU-I Biology Chapter 5 (Morphology of Flowering Plants), full-chapter revision class in ONE hour, before the
   Revision Test (Wed 20 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds, PYQs, a
   rapid-fire round. Facts follow NCERT Biology Class XI, Chapter 5 (2026-27 reprint). PYQs are the app's own NEET/KCET
   questions (pyq/*.js); the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch5', n: 5, name: 'Morphology of Flowering Plants', part: 'Full chapter',
  title: 'Morphology of Flowering Plants · Full Chapter', sub: 'Root, stem, leaf, inflorescence, the flower and its parts, aestivation, placentation, fruit, seed, floral formula and Solanaceae in one hour',
  date: '2027-01-20', dateLabel: 'Wed 20 Jan',
  desc: 'The whole of Chapter 5 in one hour: root systems and the regions of the root tip, the stem, the leaf, venation and phyllotaxy, racemose and cymose inflorescence, the flower, its symmetry and the position of floral parts, calyx, corolla and aestivation, androecium, gynoecium and placentation, the fruit, dicot and monocot seeds, floral formula and the family Solanaceae, with NCERT figures, PYQs and question bank practice. The Revision Test follows.',
  t1: 'Flowering', t2: 'Plants', big: 124, coverSub: 'Full Chapter', coverFig: 'fig-5-1',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 10 · Thu 21 Jan'
};
const PARTS = [
  { n: 1, title: 'The Root', ic: '🌱' },
  { n: 2, title: 'Stem & Leaf', ic: '🍃' },
  { n: 3, title: 'Inflorescence & the Flower', ic: '🌼' },
  { n: 4, title: 'Parts of a Flower', ic: '🌺' },
  { n: 5, title: 'Fruit & Seed', ic: '🥭' },
  { n: 6, title: 'Floral Formula & Solanaceae', ic: '🍅' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 5, Morphology of Flowering Plants, in one hour, followed by the 30-minute revision test. This chapter is all terms and examples: for every term, learn one NCERT example. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Six parts of content, two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end. In the blueprint Chapter 5 carries one 5-mark question.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Parts of a flowering plant', 'Tap, fibrous and adventitious roots', 'Regions of the root tip'], 'Part 1, about seven minutes.'),
  { type: 'fig', title: 'Parts of a', hl: 'Flowering Plant', part: 1, min: 1.25, fig: 'fig-5-1', cap: 'NCERT · FIG. 5.1 · PARTS OF A FLOWERING PLANT',
    pts: [
      ['⬇️', '<b>Root system</b>: underground part'],
      ['⬆️', '<b>Shoot system</b>: stem, leaves, flowers, fruits'],
      ['🔢', 'Stem: <b>nodes</b> and <b>internodes</b>; buds'],
      ['✏️', 'Question bank 5-mark: draw and label this']
    ],
    note: 'Question bank 5-mark V.1: draw a neat labelled diagram to show the different parts of a flowering plant. Labels: flower, fruit, stem, leaf, node, internode, bud, primary root, secondary root, shoot system, root system.' },
  { type: 'table', title: 'Types of', hl: 'Root Systems', part: 1, min: 1.5,
    head: ['Type', 'Origin and example'],
    rows: [
      ['<b>Tap root</b>', 'Primary root from the <b>radicle</b> + laterals; dicots, e.g. <b>mustard</b>'],
      ['<b>Fibrous root</b>', 'Monocots: primary root short-lived; many roots from the <b>base of the stem</b>, e.g. <b>wheat</b>'],
      ['<b>Adventitious</b>', 'From parts <b>other than the radicle</b>: <b>grass, Monstera, banyan</b>']
    ],
    tip: 'Functions: absorption of water and minerals, anchorage, storage of food, synthesis of plant growth regulators',
    note: 'Question bank MCQ I.1 (radicle), I.2 (Monstera: adventitious), I.3 (synthesis of carbohydrates is NOT a root function), I.4. 2-mark III.3 and III.4; 3-mark IV.1. NEET 2020: roots from the base of the stem are fibrous roots.' },
  { type: 'fig', title: 'Regions of the', hl: 'Root Tip', part: 1, min: 2, fig: 'fig-5-3', cap: 'NCERT · FIG. 5.3 · THE REGIONS OF THE ROOT-TIP',
    pts: [
      ['🧢', '<b>Root cap</b>: thimble-like; protects the tender apex'],
      ['🔁', '<b>Meristematic activity</b>: small, thin-walled cells, dense protoplasm, divide repeatedly'],
      ['↕️', '<b>Elongation</b>: rapid elongation and enlargement → growth in length'],
      ['🌿', '<b>Maturation</b>: cells differentiate; <b>root hairs</b> absorb water and minerals']
    ],
    note: 'Question bank 3-mark IV.2 (in today\'s test) and IV.5; 5-mark V.2 with diagram. MCQ I.5: to see mitosis, select the region of meristematic activity. NEET 2026: root hairs arise from the region of maturation.' },
  ...pyq({ part: 1, min: 0.75, ex: 'NEET 2017',
    q: 'Root hairs develop from the region of:',
    o: ['Elongation', 'Root cap', 'Meristematic activity', 'Maturation'], a: 3,
    x: 'Some epidermal cells of the <b>region of maturation</b> form root hairs.',
    note: '20 seconds. NEET 2026 asked it again.' }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['The stem', 'Parts of a leaf, venation', 'Simple vs compound; phyllotaxy'], 'Part 2, about nine minutes.'),
  { type: 'pts', title: 'The', hl: 'Stem', part: 2, min: 1.5,
    pts: [
      ['⬆️', 'Ascending axis: branches, leaves, flowers, fruits; from the <b>plumule</b>'],
      ['🔢', '<b>Nodes</b> (leaves borne) and <b>internodes</b>; terminal or axillary <b>buds</b>'],
      ['🟢', 'Green when young, later woody and dark brown'],
      ['🚚', 'Conducts water, minerals, photosynthates; storage, support, protection, vegetative propagation']
    ],
    note: 'Question bank 2-mark III.1 (characteristic features of stem) and III.2 (four functions of stem). MCQ I.6: plumule develops into stem. MCQ I.7: statement 2 is false, branches and leaves arise from nodes, not internodes.' },
  { type: 'fig', title: 'Structure of', hl: 'a Leaf', part: 2, min: 1.75, fig: 'fig-5-4', cap: 'NCERT · FIG. 5.4 · STRUCTURE OF A LEAF; RETICULATE AND PARALLEL VENATION',
    pts: [
      ['🧩', '<b>Leaf base</b> (may bear <b>stipules</b>), <b>petiole</b>, <b>lamina</b>'],
      ['🌾', 'Monocots: leaf base a <b>sheath</b>; some legumes: swollen <b>pulvinus</b>'],
      ['🕸️', '<b>Reticulate</b> venation: dicots · <b>parallel</b>: most monocots'],
      ['🛤️', 'Veins: rigidity + channels for water, minerals, food']
    ],
    note: 'Leaves develop at the node, bear a bud in the axil, originate from shoot apical meristems in acropetal order. Question bank fill-ins II.1 (apical meristems), II.3 (stipule); MCQ I.8 (petiole), I.10, I.11. 2-mark III.5 (draw the leaf), III.6 (functions of veins); 3-mark IV.10 (venation); 5-mark V.5.' },
  { type: 'vs', title: 'Simple vs', hl: 'Compound Leaf', part: 2, min: 1.5, a: 'Simple', b: 'Compound',
    rows: [['Lamina', 'Entire, or incisions <b>do not touch the midrib</b>', 'Incisions <b>reach the midrib</b>: leaflets'], ['Bud', 'In the axil of the petiole', 'In the axil of the petiole, <b>not of leaflets</b>'], ['Types', 'One undivided or incised blade', '<b>Pinnate</b>: leaflets on a rachis (<b>neem</b>) · <b>palmate</b>: at the tip of the petiole (<b>silk cotton</b>)']],
    note: 'Question bank 2-mark III.7 and III.9; 3-mark IV.8 and IV.9. MCQ I.9: neem has a pinnately compound leaf. The rachis represents the midrib.' },
  { type: 'fig', title: 'Phyllotaxy:', hl: 'Leaf Arrangement', part: 2, min: 1.5, fig: 'fig-5-6', cap: 'NCERT · FIG. 5.6 · DIFFERENT TYPES OF PHYLLOTAXY',
    pts: [
      ['1️⃣', '<b>Alternate</b>: one leaf per node: <b>china rose, mustard, sunflower</b>'],
      ['2️⃣', '<b>Opposite</b>: a pair per node: <b>Calotropis, guava</b>'],
      ['🔄', '<b>Whorled</b>: more than two per node: <b>Alstonia</b>'],
      ['📏', 'Phyllotaxy = pattern of arrangement of <b>leaves</b> on the stem']
    ],
    note: 'Question bank 3-mark IV.11 (in today\'s test); 5-mark V.3 (a) pattern called phyllotaxy, (b) three types, (c) one leaf per node: alternate. MCQ I.12: whorled, opposite, alternate refer to the arrangement of leaves.' },
  ...pyq({ part: 2, min: 0.75, ex: 'NEET 2019 (Odisha)',
    q: 'Which of the following shows whorled phyllotaxy?',
    o: ['Calotropis', 'Mustard', 'China rose', 'Alstonia'], a: 3,
    x: '<b>Alstonia</b> is whorled; Calotropis is opposite; mustard and china rose are alternate.',
    note: '20 seconds.' }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Racemose vs cymose', 'The flower: whorls, symmetry, merous, bracts', 'Hypogynous, perigynous, epigynous'], 'Part 3, about eight minutes.'),
  { type: 'vs', title: 'Racemose vs', hl: 'Cymose', part: 3, min: 1.5, a: 'Racemose', b: 'Cymose',
    rows: [['Main axis', '<b>Continues to grow</b>', '<b>Terminates in a flower</b>: limited growth'], ['Order', 'Flowers lateral, <b>acropetal</b>', 'Flowers <b>basipetal</b>'], ['Remember', 'Older flowers at the base', 'Older flower at the tip']],
    note: 'A flower is a modified shoot; the shoot apical meristem changes to a floral meristem. A shoot tip transformed into a flower is always solitary. Question bank 2-mark III.12 and III.19 (in today\'s test); fill-in II.7 (continuous); MCQ I.13 and I.16. NEET 2026: racemose flowers in acropetal succession.' },
  { type: 'pts', title: 'The', hl: 'Flower', part: 3, min: 1.75,
    pts: [
      ['🌸', 'Four whorls on the <b>thalamus</b>: calyx, corolla (<b>accessory</b>), androecium, gynoecium (<b>reproductive</b>)'],
      ['⚖️', '<b>Actinomorphic</b>: mustard, datura, chilli · <b>zygomorphic</b>: pea, gulmohur, bean, Cassia · asymmetric: <b>canna</b>'],
      ['3️⃣', '<b>Trimerous, tetramerous, pentamerous</b>: multiples of 3, 4, 5'],
      ['🍂', '<b>Bracteate</b>: bract at the base of the pedicel · ebracteate']
    ],
    note: 'In lily calyx and corolla are not distinct: perianth. Question bank fill-in II.2 (thalamus, in today\'s test); MCQ I.14 (accessory organs: calyx and corolla), I.15 (canna: asymmetrical). 3-mark IV.3: trimerous, bracteate, epipetalous. NEET 2025: pea is zygomorphic.' },
  { type: 'fig', title: 'Position of', hl: 'Floral Parts', part: 3, min: 1.75, fig: 'fig-5-9', cap: 'NCERT · FIG. 5.9 · POSITION OF FLORAL PARTS ON THALAMUS',
    pts: [
      ['⬆️', '<b>Hypogynous</b>: ovary <b>superior</b>: mustard, china rose, brinjal'],
      ['➖', '<b>Perigynous</b>: on the rim, same level; <b>half inferior</b>: plum, rose, peach'],
      ['⬇️', '<b>Epigynous</b>: thalamus fused round the ovary; <b>inferior</b>: guava, cucumber, ray florets of sunflower'],
      ['🧭', 'Based on calyx, corolla, androecium <b>relative to the ovary</b>']
    ],
    note: 'Question bank 3-mark IV.12; MCQ I.17 (plum, in today\'s test) and I.26 (identify from the figure); fill-in II.8 (perigynous). NEET 2024 used these figures; NEET 2020: ray florets have an inferior ovary.' },
  ...pyq({ part: 3, min: 0.75, ex: 'NEET 2020',
    q: 'The ovary is half inferior in:',
    o: ['Mustard', 'Sunflower', 'Plum', 'Brinjal'], a: 2,
    x: '<b>Plum</b> is perigynous: ovary half inferior. Mustard and brinjal are hypogynous.',
    note: '20 seconds.' }),
  ...recall({ round: 1, part: 3, min: 1.25,
    qs: ['Region of the root tip where cells divide?', 'Swollen leaf base in legumes?', 'Phyllotaxy of guava?', 'Order of flowers in cymose?'],
    as: ['<b>Meristematic activity</b>', '<b>Pulvinus</b>', '<b>Opposite</b>', '<b>Basipetal</b>'] }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Calyx, corolla and aestivation', 'Androecium: free and united stamens', 'Gynoecium and placentation'], 'Part 4, about eleven minutes.'),
  { type: 'pts', title: 'Calyx and', hl: 'Corolla', part: 4, min: 1.5,
    pts: [
      ['🟩', '<b>Calyx</b>: sepals, green, protect the bud; <b>gamosepalous</b> or <b>polysepalous</b>'],
      ['🌈', '<b>Corolla</b>: petals, bright to attract insects; gamopetalous or polypetalous'],
      ['🔔', 'Shape: tubular, bell, funnel or wheel'],
      ['🌀', '<b>Aestivation</b>: arrangement of sepals or petals in the <b>bud</b>']
    ],
    note: 'Question bank 2-mark III.14: gamosepalous vs polysepalous. MCQ I.18: aestivation is the mode of arrangement of sepals or petals in a floral bud.' },
  { type: 'fig', title: 'Types of', hl: 'Aestivation', part: 4, min: 2, fig: 'fig-5-11', cap: 'NCERT · FIG. 5.11 · (a) VALVATE (b) TWISTED (c) IMBRICATE (d) VEXILLARY',
    pts: [
      ['🤝', '<b>Valvate</b>: just touch, no overlap: <b>Calotropis</b>'],
      ['🌀', '<b>Twisted</b>: each overlaps the next: <b>china rose, lady’s finger, cotton</b>'],
      ['🔀', '<b>Imbricate</b>: overlap, no fixed direction: <b>Cassia, gulmohur</b>'],
      ['🦋', '<b>Vexillary</b>: standard > 2 wings > 2 keel: <b>pea, bean</b>']
    ],
    note: 'Today\'s 5-mark choice: define aestivation, the four types with examples, and draw them (question bank V.6 and V.8). V.4: pea: vexillary; largest petal standard; smallest keel. MCQ I.19 (valvate: no overlap, in today\'s test), I.30 (identify from figure). KCET 2025 used this figure.' },
  { type: 'table', title: 'The', hl: 'Androecium', part: 4, min: 1.75,
    head: ['Term', 'Meaning · example'],
    rows: [
      ['<b>Staminode</b>', 'Sterile stamen'],
      ['<b>Epipetalous</b>', 'Stamens on petals · <b>brinjal</b>'],
      ['<b>Epiphyllous</b>', 'Stamens on perianth · <b>lily</b>'],
      ['<b>Monoadelphous</b>', 'One bundle · <b>china rose</b>'],
      ['<b>Diadelphous</b>', 'Two bundles · <b>pea</b>'],
      ['<b>Polyadelphous</b>', 'More than two bundles · <b>citrus</b>']
    ],
    tip: 'Free stamens: polyandrous · filaments of different lengths: <b>Salvia, mustard</b>',
    note: 'Stamen = filament + anther; anther usually bilobed, each lobe with two pollen-sacs. Question bank fill-in II.11 (staminode, in today\'s test); MCQ I.20 (Salvia), I.21. 2-mark III.11 (in today\'s test), III.15, III.16; 3-mark IV.4 (in today\'s test), IV.13. NEET 2021: diadelphous in pea.' },
  { type: 'pts', title: 'The', hl: 'Gynoecium', part: 4, min: 1.5,
    pts: [
      ['🏺', 'Carpel: <b>stigma, style, ovary</b>; ovules on a cushion-like <b>placenta</b>'],
      ['🌹', '<b>Apocarpous</b>: carpels free: <b>lotus, rose</b>'],
      ['🍅', '<b>Syncarpous</b>: carpels fused: <b>mustard, tomato</b>'],
      ['🌰', 'After fertilisation: ovules → <b>seeds</b>, ovary → <b>fruit</b>']
    ],
    note: 'Question bank 2-mark III.10: apocarpous vs syncarpous ovary. The stigma is the receptive surface for pollen grains.' },
  { type: 'figw', title: 'Types of', hl: 'Placentation', part: 4, min: 2, fig: 'fig-5-12', cap: 'NCERT · FIG. 5.12 · (a) MARGINAL (b) AXILE (c) PARIETAL (d) FREE CENTRAL (e) BASAL',
    pts: [
      ['🫛', '<b>Marginal</b>: ridge on ventral suture, two rows: <b>pea</b>'],
      ['🍋', '<b>Axile</b>: axial placenta, multilocular: <b>china rose, tomato, lemon</b>'],
      ['🌼', '<b>Parietal</b>: inner wall; false septum: <b>mustard, Argemone</b>'],
      ['🌸', '<b>Free central</b>: no septa: <b>Dianthus, primrose</b> · <b>basal</b>: one ovule: <b>sunflower, marigold</b>']
    ],
    note: 'Question bank 5-mark V.7 and V.9 and VI.3 (identify A to D). MCQ I.22 (primrose: free central), I.23 (mustard: parietal). NEET 2026 and RE-NEET 2026 both matched placentation with examples; NEET 2019: parietal.' },
  ...pyq({ part: 4, min: 0.75, ex: 'NEET 2021',
    q: 'Diadelphous stamens are found in:',
    o: ['Citrus', 'Pea', 'China rose and citrus', 'China rose'], a: 1,
    x: '<b>Pea</b>: two bundles. China rose is monoadelphous; citrus polyadelphous.',
    note: '20 seconds. NEET 2022: Pisum sativum has vexillary aestivation and diadelphous stamens.' }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['The fruit and the pericarp', 'Dicot seed', 'Monocot seed'], 'Part 5, about seven minutes.'),
  { type: 'pts', title: 'The', hl: 'Fruit', part: 5, min: 1.75,
    pts: [
      ['🍎', 'Mature or ripened <b>ovary</b>, after fertilisation'],
      ['🍌', 'Without fertilisation: <b>parthenocarpic</b> fruit'],
      ['🧅', '<b>Pericarp</b> (fruit wall): epicarp, mesocarp, endocarp'],
      ['🥭', '<b>Drupe</b> (mango, coconut): monocarpellary, superior, one-seeded; mango mesocarp fleshy, endocarp stony; coconut mesocarp <b>fibrous</b>']
    ],
    note: 'Question bank fill-in II.10 (pericarp); MCQ I.24 (coconut: drupe); 2-mark III.21; 3-mark IV.6, IV.7, IV.14 (layers of pericarp in mango). NEET 2024 matched mango with drupe; NEET 2017: coconut is a drupe.' },
  { type: 'fig', title: 'Dicotyledonous', hl: 'Seed', part: 5, min: 1.5, fig: 'fig-5-14', cap: 'NCERT · FIG. 5.14 · STRUCTURE OF DICOTYLEDONOUS SEED',
    pts: [
      ['🧥', 'Seed coat: outer <b>testa</b>, inner <b>tegmen</b>'],
      ['📍', '<b>Hilum</b>: scar of attachment · <b>micropyle</b>: pore above it'],
      ['🌱', 'Embryo: axis + <b>two cotyledons</b>; radicle and plumule'],
      ['🫘', 'Endospermic: <b>castor</b> · non-endospermous: <b>bean, gram, pea</b>']
    ],
    note: 'Question bank 2-mark III.17 (two layers of seed coat); MCQ I.27 (hilum); fill-in II.6 (micropyle). NEET 2024 asked which part of the seed forms the root (the radicle).' },
  { type: 'fig', title: 'Monocotyledonous', hl: 'Seed', part: 5, min: 1.5, fig: 'fig-5-15', cap: 'NCERT · FIG. 5.15 · STRUCTURE OF A MONOCOTYLEDONOUS SEED',
    pts: [
      ['🌽', 'Generally endospermic (orchids: non-endospermic); bulky <b>endosperm</b>'],
      ['🧱', '<b>Aleurone layer</b>: proteinous, separates embryo'],
      ['🛡️', '<b>Scutellum</b>: one large, shield-shaped cotyledon'],
      ['🧦', '<b>Coleoptile</b> sheathes plumule · <b>coleorhiza</b> sheathes radicle']
    ],
    note: 'Question bank 5-mark V.10 and V.11 (draw and explain), VI.1 (label A to E); 2-mark III.20 coleoptile vs coleorhiza (in today\'s test). MCQ I.25 (scutellum, in today\'s test), I.28 (aleurone: protein layer); fill-in II.5.' },
  ...pyq({ part: 5, min: 0.75, ex: 'NEET 2017',
    q: 'Coconut fruit is a:',
    o: ['Berry', 'Nut', 'Capsule', 'Drupe'], a: 3,
    x: 'Coconut, like mango, is a <b>drupe</b>; its mesocarp is fibrous.',
    note: '20 seconds.' }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Floral formula symbols', 'Floral diagram', 'Family Solanaceae'], 'Part 6, about seven minutes.'),
  { type: 'fig', title: 'Floral Formula &', hl: 'Floral Diagram', part: 6, min: 1.75, fig: 'fig-5-16', cap: 'NCERT · FIG. 5.16 · FLORAL DIAGRAM WITH FLORAL FORMULA (MUSTARD)',
    pts: [
      ['🔤', '<b>Br</b> bracteate · <b>K</b> calyx · <b>C</b> corolla · <b>P</b> perianth · <b>A</b> androecium · <b>G</b> gynoecium'],
      ['⬆️', 'Line <b>below</b> G: superior ovary · line <b>above</b> G: inferior'],
      ['⊕', '⊕ actinomorphic · % zygomorphic · ⚥ bisexual; brackets = <b>fusion</b>'],
      ['⭕', 'Diagram: mother axis at the top; calyx outermost, gynoecium in the centre']
    ],
    note: 'Order of description: habit, vegetative characters (root, stem, leaves), then floral characters, inflorescence and flower parts, then floral diagram and formula. Question bank fill-in II.4: % means zygomorphic. 3-mark IV.15: write a floral formula from a description. Mustard (Brassicaceae): ⊕ ⚥ K2+2 C4 A2+4 G(2).' },
  { type: 'fig', title: 'Solanaceae:', hl: 'Potato Family', part: 6, min: 2, fig: 'fig-5-17', cap: 'NCERT · FIG. 5.17 · SOLANUM NIGRUM (MAKOI)',
    pts: [
      ['🌿', 'Herbs, shrubs; leaves alternate, simple, <b>exstipulate</b>, reticulate'],
      ['🌼', 'Bisexual, <b>actinomorphic</b>; K(5) persistent, valvate; C(5) valvate'],
      ['🔗', 'A5 <b>epipetalous</b>; G(2) <b>obliquely placed</b>, superior, bilocular, <b>axile</b>'],
      ['🍅', 'Fruit berry or capsule; seeds many, <b>endospermous</b>']
    ],
    tip: '⊕ ⚥ K<sub>(5)</sub> C<sub>(5)</sub> A<sub>5</sub> G<sub>(2)</sub> superior',
    note: 'Today\'s other 5-mark choice: salient features of Solanaceae with floral formula and economic importance (question bank V.12; VI.2 asks the floral diagram from the formula). Stem underground in potato (Solanum tuberosum). NEET 2019 Odisha: obliquely placed bicarpellary ovary in Solanum.' },
  { type: 'nums', title: 'Solanaceae:', hl: 'Economic Importance', part: 6, min: 1.25,
    items: [['Food', 'tomato'], ['Food', 'brinjal, potato'], ['Spice', 'chilli'], ['Medicine', 'belladonna'], ['Medicine', 'ashwagandha'], ['Fumigatory', 'tobacco'], ['Ornamental', 'petunia'], ['Family', '“potato family”']],
    note: 'Question bank 2-mark III.8 (economically important plants); fill-in II.9 (belladonna and ashwagandha: Solanaceae); MCQ I.29 (mustard and Argemone are not Solanaceae).' },
  ...pyq({ part: 6, min: 0.75, ex: 'NEET 2019 (Odisha)',
    q: 'Bicarpellary ovary with obliquely placed septum is seen in:',
    o: ['Sesbania', 'Brassica', 'Aloe', 'Solanum'], a: 3,
    x: 'Solanaceae: gynoecium <b>bicarpellary, obliquely placed</b>, as in <b>Solanum</b>.',
    note: '20 seconds.' }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Aestivation of cotton?', 'Stamens attached to perianth?', 'Placentation in Dianthus?', 'Proteinous layer of maize seed?'],
    as: ['<b>Twisted</b>', '<b>Epiphyllous</b> (lily)', '<b>Free central</b>', '<b>Aleurone layer</b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Primary root develops from?', 'Stalk of a leaf?', 'Leaf type of neem?', 'Asymmetric flower?', 'Aestivation of Calotropis?',
      'Polyadelphous example?', 'Placentation in mustard?', 'Fruit without fertilisation?', 'Single cotyledon of maize?', 'Solanaceae stamens?'],
    as: ['Radicle', 'Petiole', 'Pinnately compound', 'Canna', 'Valvate', 'Citrus', 'Parietal', 'Parthenocarpic', 'Scutellum', 'Five, epipetalous'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [1, 'The sterile stamen is known as ____.'],
      [2, 'Differentiate between epipetalous and epiphyllous condition.'],
      [2, 'How do you identify a racemose inflorescence from cymose?'],
      [3, 'Explain three different types of phyllotaxy in plants.'],
      [3, 'Mention the three regions of the root tip and their features.'],
      [5, 'What is aestivation? Explain the four types with diagrams.'],
      [5, 'Enumerate the salient features of the family Solanaceae.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 5 carries one 5-mark question.' },
  { type: 'summary', title: 'Chapter 5 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Roots: <b>tap</b> (mustard), <b>fibrous</b> (wheat), <b>adventitious</b> (banyan); cap → meristem → elongation → maturation',
      'Stem from <b>plumule</b>: nodes, internodes; leaf: base, petiole, lamina; reticulate vs parallel',
      'Compound: <b>pinnate</b> (neem), <b>palmate</b> (silk cotton); phyllotaxy: alternate, opposite, <b>whorled</b> (Alstonia)',
      'Racemose <b>acropetal</b>; cymose <b>basipetal</b>; actinomorphic, zygomorphic; hypo-, peri-, epigynous',
      'Aestivation: <b>valvate</b>, <b>twisted</b>, <b>imbricate</b>, <b>vexillary</b>',
      'Stamens: epipetalous, epiphyllous; mono-, di-, polyadelphous; staminode',
      'Placentation: marginal, axile, parietal, free central, basal; drupe; testa, tegmen, scutellum',
      'Solanaceae: ⊕ ⚥ K(5) C(5) A5 G(2); tomato, potato, chilli, belladonna, tobacco, petunia'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision test (30 minutes, 20 marks) today, Wednesday 20 January. Notes, MCQs, PYQs and the question bank for Chapter 5 are in the BAIO app. Next class, Thursday 21 January: Chapter 10, Cell Cycle and Cell Division.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
