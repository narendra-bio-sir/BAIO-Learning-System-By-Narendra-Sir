/* PU-I Biology Chapter 13 (Plant Growth and Development), revision class Part 2 of 2: plant growth regulators (13.4).
   Facts follow NCERT Biology Class XI, Chapter 13 (2026-27 reprint). PYQs are the app's own transcribed NEET/KCET questions (pyq/*.js);
   questions on topics dropped from the current NCERT (photoperiodism, phytochrome, bioassays) are left out.
   Each slide: type + content + `min` (minutes to spend) + `note` (speaker notes); clock times are filled in by deck-util.finish(). */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch13', n: 13, name: 'Plant Growth and Development', part: 'Part 2',
  title: 'Plant Growth and Development · Part 2', sub: 'Plant growth regulators: discovery, the five groups and their uses',
  date: '2026-12-29', dateLabel: 'Tue 29 Dec',
  desc: 'Part 2 of the Chapter 13 revision class: what PGRs are, how each was discovered, and the effects and farm uses of auxins, gibberellins, cytokinins, ethylene and abscisic acid.',
  t1: 'Plant Growth', t2: 'Regulators · Part 2', big: 120, coverSub: '1-Hour Revision', coverFig: 'fig-13-11',
  chips: ['⏱ 60 min <span>·</span> 8 parts <span>·</span> NCERT diagrams', '🎯 PYQs <span>·</span> "Which PGR?" <span>·</span> Board'],
  next: 'Ch 3 Plant Kingdom · 30 Dec'
};
const PARTS = [
  { n: 1, title: 'What PGRs Are', ic: '🧪' },
  { n: 2, title: 'How PGRs Were Discovered', ic: '🔎' },
  { n: 3, title: 'Auxins', ic: '🌿' },
  { n: 4, title: 'Gibberellins', ic: '🌾' },
  { n: 5, title: 'Cytokinins', ic: '🥥' },
  { n: 6, title: 'Ethylene', ic: '🍌' },
  { n: 7, title: 'Abscisic Acid & Teamwork', ic: '🛡️' },
  { n: 8, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const Q_MATCH = { ex: 'NEET 2026',
  q: 'Match the growth regulator with its use: <b>(A) 2,4-D</b> · <b>(B) GA<sub>3</sub></b> · <b>(C) Kinetin</b> · <b>(D) ABA</b> with (I) Brewing industry · (II) Stimulation of stomatal closure · (III) Herbicide · (IV) Nutrient mobilisation',
  o: ['A-III, B-I, C-IV, D-II', 'A-IV, B-III, C-II, D-I', 'A-I, B-IV, C-III, D-II', 'A-I, B-II, C-IV, D-III'], a: 0 };
const S = [
  { type: 'cover', min: 1, note: 'Welcome back. Last class: growth, differentiation and development. Today, Part 2: the five plant growth regulators. For each one: how it was found, what it does in the plant, and how farmers use it. These carry a lot of NEET and KCET questions.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 1, parts: PARTS,
    note: 'Show the eight parts. Tell students to make a five-column table in the notebook (auxin, GA, cytokinin, ethylene, ABA) and fill it as we go.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Link from Part 1', 'Chemical nature of PGRs', 'Promoters and inhibitors'],
    'Part 1, about seven minutes.'),
  { type: 'pts', title: 'Quick Link from', hl: 'Part 1', part: 1, min: 1,
    pts: [
      ['🌱', 'Development = <b>growth + differentiation</b>'],
      ['🧬', 'Intrinsic: <b>genetic</b> + <b>PGRs</b>'],
      ['☀️', 'Extrinsic: light, temperature, water, O₂'],
      ['🧪', 'PGRs = <b>intercellular</b> chemical control']
    ],
    note: 'Recall from last class: development is under intrinsic and extrinsic control. PGRs are the intercellular intrinsic factors. Other names in books: plant growth substances, plant hormones, phytohormones.' },
  { type: 'table', title: 'PGRs: Small,', hl: 'Simple Molecules', part: 1, min: 2,
    head: ['Chemical group', 'PGR'],
    rows: [
      ['<b>Indole</b> compounds', 'IAA (indole-3-acetic acid)'],
      ['<b>Adenine</b> derivatives', 'Kinetin (N<sup>6</sup>-furfurylamino purine)'],
      ['<b>Carotenoid</b> derivatives', 'Abscisic acid (ABA)'],
      ['<b>Terpenes</b>', 'Gibberellic acid (GA<sub>3</sub>)'],
      ['<b>Gases</b>', 'Ethylene (C<sub>2</sub>H<sub>4</sub>)']
    ],
    tip: 'Memory line: <b>I-A-C-T-G</b> = Indole, Adenine, Carotenoid, Terpene, Gas.',
    note: 'PGRs are small, simple molecules of diverse chemical composition. KCET 2025 asked exactly this matching. Ask the class: which PGR is a gas? Which comes from carotenoids?' },
  { type: 'layers', title: 'Two Groups', hl: 'by Function', part: 1, min: 1.5,
    items: [
      ['Promoters', '<b>Auxins, gibberellins, cytokinins</b>: division, enlargement, flowering, fruiting'],
      ['Inhibitors', '<b>Abscisic acid</b>: stress responses, dormancy, abscission'],
      ['Either', '<b>Ethylene</b>: fits both, but <b>largely an inhibitor</b>']
    ],
    note: 'Growth promoting activities: cell division, cell enlargement, pattern formation, tropic growth, flowering, fruiting and seed formation. The other group responds to wounds and to biotic and abiotic stresses, and to growth inhibiting activities such as dormancy and abscission.' },
  ...pyq({ part: 1, min: 0.75, ex: 'KCET 2025',
    q: 'Match: <b>(a) Abscisic acid</b> · <b>(b) Gibberellins</b> · <b>(c) Kinetin</b> · <b>(d) Auxin</b> with (i) Adenine derivative · (ii) Indole acetic acid · (iii) Carotenoid derivative · (iv) Terpenes',
    o: ['a-iii, b-iv, c-i, d-ii', 'a-iii, b-i, c-ii, d-iv', 'a-i, b-ii, c-iii, d-iv', 'a-iii, b-i, c-iv, d-ii'], a: 0,
    x: 'ABA carotenoid · GA terpene · kinetin adenine · auxin indole.',
    note: '40 seconds. Use the table just shown.' }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Darwins and the coleoptile', 'Discovery timeline of the other four', 'Bakanae and the Skoog experiment'],
    'Part 2, about nine minutes. Every discovery was accidental.'),
  { type: 'fig', title: 'Auxin: The', hl: 'Coleoptile Tip', part: 2, min: 2, fig: 'fig-13-10', cap: 'NCERT · FIG. 13.10',
    pts: [
      ['👨‍👦', '<b>Charles & Francis Darwin</b>'],
      ['🌾', 'Canary grass coleoptile bends to light'],
      ['☀️', 'Bending to light = <b>phototropism</b>'],
      ['🎯', 'Tip = source; <b>F.W. Went</b> isolated auxin']
    ],
    note: 'The coleoptiles of canary grass grew towards unilateral light. After a series of experiments the tip was found to be the site of a transmittable influence that bent the whole coleoptile. Arrows in Figure 13.10 show the direction of light. F.W. Went isolated auxin from the coleoptile tips of oat seedlings.' },
  { type: 'timeline', title: 'Discovery', hl: 'Timeline', part: 2, min: 2,
    items: [
      ['1910', 'H.H. <b>Cousins</b>', 'Ripe oranges ripen bananas: <b>ethylene</b>'],
      ['1926', 'E. <b>Kurosawa</b>', 'Bakanae of rice: <b>gibberellic acid</b>'],
      ['1955', '<b>Miller</b> et al.', 'Crystallised <b>kinetin</b>'],
      ['1960s', 'Three teams', 'Inhibitor-B, abscission II, dormin = <b>ABA</b>']
    ],
    note: 'Cousins, 1910: a volatile substance from ripened oranges hastened ripening of stored unripe bananas; later identified as ethylene. Mid-1960s: three independent researchers purified three inhibitors that proved chemically identical, named abscisic acid. The years 1926 and 1955 are frequent MCQ facts.' },
  { type: 'pts', title: 'Bakanae &', hl: 'the Skoog Experiment', part: 2, min: 2,
    pts: [
      ['🌾', '<b>Bakanae</b> = foolish seedling disease of rice'],
      ['🍄', 'Fungus: <b>Gibberella fujikuroi</b>'],
      ['🥥', '<b>Skoog</b>: tobacco callus needs auxin + coconut milk'],
      ['🧬', 'Or yeast extract, vascular extract, <b>DNA</b>']
    ],
    note: 'Kurosawa saw disease symptoms in rice seedlings treated with sterile filtrates of the fungus; the active substance was gibberellic acid. Skoog and co-workers: callus from internodal segments of tobacco stems proliferated only if the medium had auxin plus one of vascular tissue extract, yeast extract, coconut milk or DNA. Miller later crystallised the cytokinesis-promoting substance, kinetin.' },
  ...pyq({ part: 2, min: 0.75, ex: 'AIPMT 2015',
    q: 'What causes a green plant exposed to light on only one side to bend towards the source of light as it grows?',
    o: ['Light stimulates plant cells on the lighted side to grow faster', 'Auxin accumulates on the shaded side, stimulating greater cell elongation there', 'Green plants need light to perform photosynthesis', 'Green plants seek light because they are phototropic'], a: 1,
    x: 'More auxin on the <b>shaded side</b> → more elongation there → bends to light.',
    note: '30 seconds. Link to the Darwin experiment.' }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Natural and synthetic auxins', 'Uses in farming', 'Apical dominance', 'Herbicides'],
    'Part 3, about ten minutes. The longest list of uses.'),
  { type: 'pts', title: 'Auxins:', hl: 'The Basics', part: 3, min: 1.5,
    pts: [
      ['🇬🇷', 'Greek <b>auxein</b> = to grow'],
      ['🧪', 'First isolated from <b>human urine</b>'],
      ['📍', 'Made at <b>growing apices</b> of stems, roots'],
      ['🌿', 'Natural <b>IAA, IBA</b> · synthetic <b>NAA, 2,4-D</b>']
    ],
    note: 'From the apices they migrate to the regions of action. NAA is naphthalene acetic acid; 2,4-D is 2,4-dichlorophenoxyacetic acid. All are used widely in agriculture and horticulture.' },
  { type: 'pts', title: 'Auxins in', hl: 'Farming', part: 3, min: 2,
    pts: [
      ['🌱', '<b>Rooting</b> in stem cuttings'],
      ['🍍', 'Promote <b>flowering</b> in pineapple'],
      ['🍂', 'Stop <b>early</b> fruit, leaf drop; drop <b>old</b> ones'],
      ['🍅', '<b>Parthenocarpy</b> in tomato'],
      ['🌾', 'Control <b>xylem differentiation</b>, cell division']
    ],
    note: 'Rooting in stem cuttings is widely used for plant propagation (NCERT exercise: which PGR to induce rooting in a twig? Auxin). They prevent fruit and leaf drop at early stages but promote abscission of older mature leaves and fruits.' },
  { type: 'fig', title: 'Apical', hl: 'Dominance', part: 3, min: 2, fig: 'fig-13-11', cap: 'NCERT · FIG. 13.11',
    pts: [
      ['🔝', 'Apical bud <b>inhibits</b> lateral buds'],
      ['✂️', 'Remove tip = <b>decapitation</b>'],
      ['🌳', 'Lateral buds grow into <b>branches</b>'],
      ['🍵', 'Used in <b>tea plantations</b>, hedges']
    ],
    note: 'In most higher plants the growing apical bud suppresses the axillary buds: apical dominance. (a) apical bud intact; (b) apical bud removed, lateral buds grow into branches. NCERT asks why tea plantations and hedges are pruned: removing tips makes the plant bushy with more leaves and shoots.' },
  { type: 'pts', title: 'Auxins as', hl: 'Herbicides', part: 3, min: 1,
    pts: [
      ['☠️', '<b>2,4-D</b> kills <b>dicot weeds</b>'],
      ['🌾', 'Does <b>not</b> affect mature <b>monocots</b>'],
      ['🏡', 'Used for <b>weed-free lawns</b>']
    ],
    note: 'Lawn grass is a monocot, so 2,4-D removes broad-leaved dicot weeds and leaves the grass. NEET 2021, NEET 2024 and RE-NEET 2026 all asked this.' },
  ...pyq({ part: 3, min: 0.5, ex: 'NEET 2024',
    q: 'Auxin is used by gardeners to prepare weed free lawns. But no damage is caused to grass as auxin',
    o: ['does not affect mature monocotyledonous plants.', 'can help in cell division in grasses, to produce growth.', 'promotes apical dominance.', 'promotes abscission of mature leaves only.'], a: 0,
    x: 'Grass is a <b>monocot</b>; 2,4-D spares mature monocots.',
    note: '30 seconds.' }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['More than 100 gibberellins', 'Six farm uses', 'Bolting'],
    'Part 4, about seven minutes.'),
  { type: 'pts', title: 'Gibberellins:', hl: 'The Basics', part: 4, min: 1.25,
    pts: [
      ['💯', '<b>100+</b> GAs: fungi and higher plants'],
      ['🔢', 'Named <b>GA<sub>1</sub>, GA<sub>2</sub>, GA<sub>3</sub></b> …'],
      ['🥇', '<b>GA<sub>3</sub></b>: first found, most studied'],
      ['🧪', 'All GAs are <b>acidic</b>']
    ],
    note: 'Gibberellins are promotory PGRs. Their main ability: increase the length of the axis.' },
  { type: 'table', title: 'Gibberellins', hl: 'in Farming', part: 4, min: 2.25,
    head: ['Crop or use', 'Effect of GA'],
    rows: [
      ['🍇 Grapes', 'Longer <b>grape stalks</b>'],
      ['🍎 Apple', 'Fruit <b>elongates</b>, better shape'],
      ['🍏 Fruits on tree', '<b>Delay senescence</b>: longer market period'],
      ['🍺 Brewing', 'GA<sub>3</sub> speeds up <b>malting</b>'],
      ['🎋 Sugarcane', 'Longer stem: up to <b>20 tonnes/acre</b> more'],
      ['🌲 Juvenile conifers', '<b>Early maturity</b>, early seed']
    ],
    tip: '<b>Bolting</b> = internode elongation just before flowering in beet, cabbage, rosette plants.',
    note: 'Sugarcane stores carbohydrate as sugar in its stem, so a longer stem means more yield. Bolting is caused by gibberellins (NCERT exercise: bolt a rosette plant? Gibberellin). KCET 2024 analogy: auxins : apical dominance :: gibberellins : bolting.' },
  ...pyq({ part: 4, min: 0.5, ex: 'NEET 2024',
    q: 'Spraying sugarcane crop with which of the following plant growth regulators increases the length of stem, thus increasing the yield?',
    o: ['Cytokinin', 'Abscisic acid', 'Auxin', 'Gibberellin'], a: 3,
    x: 'GA lengthens the stem: up to <b>20 tonnes per acre</b> more.',
    note: '20 seconds.' }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Kinetin and zeatin', 'Where cytokinins are made', 'Effects'],
    'Part 5, about six minutes.'),
  { type: 'pts', title: 'Cytokinins:', hl: 'Discovery', part: 5, min: 1.5,
    pts: [
      ['✂️', 'Specific effect on <b>cytokinesis</b>'],
      ['🐟', '<b>Kinetin</b>: autoclaved <b>herring sperm DNA</b>'],
      ['🚫', 'Kinetin is <b>not natural</b> in plants'],
      ['🌽', 'Natural <b>zeatin</b>: corn kernels, coconut milk']
    ],
    note: 'Kinetin is a modified form of adenine, a purine (KCET 2021 trap: adenine is a purine, not a pyrimidine). Natural cytokinins are made where rapid cell division happens: root apices, developing shoot buds, young fruits.' },
  { type: 'pts', title: 'Cytokinins:', hl: 'Effects', part: 5, min: 2,
    pts: [
      ['🍃', 'New <b>leaves</b>, <b>chloroplasts</b> in leaves'],
      ['🌿', 'Lateral shoots, <b>adventitious shoots</b>'],
      ['🔓', '<b>Overcome apical dominance</b>'],
      ['⏳', 'Nutrient mobilisation → <b>delay leaf senescence</b>']
    ],
    note: 'Cytokinins are the opposite of auxin for apical dominance. NCERT exercise: delay leaf senescence? Cytokinin. Induce growth in axillary buds? Cytokinin. What if you forget cytokinin in the culture medium? Cells will not divide well and no shoots form.' },
  ...pyq({ part: 5, min: 0.5, ex: 'NEET 2025',
    q: 'Which one of the following phytohormones promotes nutrient mobilization which helps in the delay of leaf senescence in plants?',
    o: ['Ethylene', 'Abscisic acid', 'Gibberellin', 'Cytokinin'], a: 3,
    x: '<b>Cytokinin</b>: nutrient mobilisation, delays leaf senescence.',
    note: '20 seconds.' }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Ethylene in seedlings and fruits', 'Dormancy, deep water rice, roots', 'Ethephon'],
    'Part 6, about seven minutes.'),
  { type: 'pts', title: 'Ethylene:', hl: 'Seedlings & Fruits', part: 6, min: 2,
    pts: [
      ['🍌', 'Gas; made by <b>senescing tissues</b>, ripening fruits'],
      ['🪝', 'Seedlings: horizontal growth, <b>apical hook</b>'],
      ['🍂', 'Senescence, <b>abscission</b> of leaves, flowers'],
      ['📈', 'Ripening: <b>respiratory climactic</b>']
    ],
    note: 'Ethylene causes horizontal growth of seedlings, swelling of the axis and apical hook formation in dicot seedlings. It is highly effective in fruit ripening and raises the respiration rate during ripening; this rise is called respiratory climactic. NCERT exercise: a rotten fruit mixed with unripe fruits? Its ethylene ripens them faster.' },
  { type: 'pts', title: 'Ethylene:', hl: 'More Effects', part: 6, min: 1.5,
    pts: [
      ['🥜', 'Breaks seed and bud <b>dormancy</b>; peanut, potato'],
      ['🌾', '<b>Deep water rice</b>: internode, petiole elongation'],
      ['🌱', '<b>Root growth</b> and <b>root hairs</b>'],
      ['🥭', 'Flowering in <b>mango</b>; fruit-set in pineapple']
    ],
    note: 'Ethylene initiates germination in peanut seeds and sprouting of potato tubers. In deep water rice it keeps the leaves and upper shoot above water. Root hairs increase the absorption surface (NEET 2022). It initiates flowering and synchronises fruit-set in pineapples (KCET 2026). It is one of the most widely used PGRs in agriculture.' },
  { type: 'pts', title: 'Ethephon:', hl: 'Ethylene Source', part: 6, min: 1.5,
    pts: [
      ['💧', 'Absorbed in water; releases ethylene <b>slowly</b>'],
      ['🍅', 'Hastens ripening: <b>tomato, apple</b>'],
      ['🍒', 'Thinning: <b>cotton, cherry, walnut</b>'],
      ['🥒', 'More <b>female flowers</b> in cucumber']
    ],
    note: 'Ethephon is the most widely used compound as a source of ethylene. It accelerates abscission in flowers and fruits (thinning) and increases cucumber yield by promoting female flowers.' },
  ...pyq({ part: 6, min: 0.5, ex: 'NEET 2022',
    q: 'Production of cucumber has increased manifold in recent years. Application of which phytohormone has resulted in this increased yield, as the hormone is known to produce <b>female flowers</b>?',
    o: ['Cytokinin', 'ABA', 'Gibberellin', 'Ethylene'], a: 3,
    x: 'Ethylene (as <b>ethephon</b>) promotes female flowers in cucumber.',
    note: '20 seconds.' }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['ABA: the stress hormone', 'How PGRs work together', 'Recall round'],
    'Part 7, about seven minutes.'),
  { type: 'pts', title: 'Abscisic Acid:', hl: 'Stress Hormone', part: 7, min: 2,
    pts: [
      ['🛑', 'General <b>growth inhibitor</b>'],
      ['🌰', '<b>Inhibits seed germination</b>'],
      ['🍃', 'Stimulates <b>stomatal closure</b>'],
      ['🛡️', 'Stress tolerance = <b>stress hormone</b>'],
      ['😴', 'Seed <b>dormancy</b>; <b>antagonist</b> to GAs']
    ],
    note: 'ABA was discovered for its role in regulating abscission and dormancy, and is also an inhibitor of plant metabolism. It plays an important role in seed development, maturation and dormancy; dormancy helps seeds withstand desiccation. NCERT exercise 5: why is ABA called the stress hormone? Because it increases tolerance to various stresses. Immediate stomatal closure? ABA.' },
  { type: 'layers', title: 'PGRs Work', hl: 'as a Team', part: 7, min: 1.5,
    items: [
      ['Ways', '<b>Complementary</b> or <b>antagonistic</b>; individualistic or <b>synergistic</b>'],
      ['Shared events', 'Dormancy, abscission, senescence, apical dominance'],
      ['Via PGRs', 'Light, temperature → <b>vernalisation</b>, flowering, germination']
    ],
    note: 'Every phase of growth, differentiation and development has one PGR or another playing a role. More than one PGR can act on the same event. PGRs are one kind of intrinsic control; along with genomic control and extrinsic factors they control growth and development.' },
  ...pyq({ part: 7, min: 0.5, ex: 'AIPMT 2014',
    q: 'Which one of the following growth regulators is known as the <b>‘stress hormone’</b>?',
    o: ['Indole acetic acid', 'Abscisic acid', 'Ethylene', 'GA<sub>3</sub>'], a: 1,
    x: 'ABA raises <b>tolerance to stresses</b>.',
    note: '15 seconds.' }),
  ...recall({ round: 1, part: 7, min: 1.25,
    qs: ['Name the fungus that causes bakanae.', 'Which PGR overcomes apical dominance?', 'What is ethephon used for in cucumber?', 'Which PGR acts as an antagonist to GAs?'],
    as: ['<b>Gibberella fujikuroi</b>', '<b>Cytokinin</b>', 'More <b>female flowers</b>, higher yield', '<b>Abscisic acid</b>'] }),

  /* ---------------- Part 8 ---------------- */
  part(8, ['Which PGR would you use?', 'Two board-style PYQs', 'Rapid fire', 'Board favourites and summary'],
    'Part 8, the final round.'),
  { type: 'table', title: 'Which PGR', hl: 'Would You Use?', part: 8, min: 1.5,
    head: ['To …', 'Use'],
    rows: [
      ['Induce rooting in a twig', '<b>Auxin</b>'],
      ['Quickly ripen a fruit', '<b>Ethylene</b>'],
      ['Delay leaf senescence', '<b>Cytokinin</b>'],
      ['Grow axillary buds', '<b>Cytokinin</b>'],
      ['"Bolt" a rosette plant', '<b>Gibberellin</b>'],
      ['Close stomata at once', '<b>ABA</b>']
    ],
    note: 'This is NCERT exercise 8. Cover the right column and let the class call out each answer before revealing. A sure board question.' },
  ...pyq(Object.assign({ part: 8, min: 0.75, x: '2,4-D herbicide · GA<sub>3</sub> brewing · kinetin nutrient mobilisation · ABA stomatal closure.', note: '45 seconds.' }, Q_MATCH)),
  ...pyq({ part: 8, min: 0.75, ex: 'KCET 2021',
    q: 'Identify the <b>incorrect</b> statement/s. 1. Kinetin is a derivative of adenine, which is a pyrimidine. 2. Decapitation is widely used in tea plantations. 3. Ethylene is a gaseous plant hormone. 4. GA<sub>3</sub> hastens malting in the brewing industry. 5. ABA is a growth promoter.',
    o: ['1, 2, 3, 4', 'Only 3', '2, 3, 4', '1 and 5'], a: 3,
    x: 'Adenine is a <b>purine</b>; ABA is an <b>inhibitor</b>.',
    note: '40 seconds. Read each statement aloud.' }),
  ...rapid({ part: 8, min: 1.5,
    qs: ['Auxin first isolated from?', 'Auxin from oat coleoptiles: who?', 'Auxin that kills dicot weeds?', 'GA that speeds up malting?', 'Elongation just before flowering?',
      'Natural cytokinin in corn?', 'Respiration rise in ripening?', 'Main source of ethylene?', 'PGR that closes stomata?', 'Oranges ripened bananas: who?'],
    as: ['Human urine', 'F.W. Went', '2,4-D', 'GA₃', 'Bolting', 'Zeatin', 'Respiratory climactic', 'Ethephon', 'ABA', 'H.H. Cousins (1910)'] }),
  { type: 'board', title: 'Board Exam', hl: 'Favourites', part: 8, min: 1.5,
    items: [
      [1, 'Why is ABA called the stress hormone?'],
      [1, 'What is apical dominance?'],
      [1, 'Name the gaseous PGR.'],
      [2, 'Two uses each of auxins and gibberellins.'],
      [2, 'Which PGR would you use to ripen fruit, delay senescence?'],
      [3, 'Five PGRs: one effect each.'],
      [3, 'Discovery of any one PGR.'],
      [3, 'Physiological effects of ethylene.']
    ],
    note: 'Chapter 13 carries 7 marks in the I PUC Blue Print 2026-27: two 1-mark, one 2-mark and one 3-mark question. NCERT exercise 4 (five PGRs, discovery and uses of one) and exercise 8 (which PGR would you use) are the most likely.' },
  { type: 'summary', title: 'Part 2 in', hl: '8 Lines', part: 8, min: 1,
    items: [
      'PGRs: indole, adenine, carotenoid, terpene, <b>gas</b>',
      'Promoters: <b>auxin, GA, cytokinin</b> · inhibitor: <b>ABA</b>',
      'Auxin: rooting, <b>apical dominance</b>, 2,4-D',
      'GA: stalks, sugarcane, malting, <b>bolting</b>',
      'Cytokinin: <b>cell division</b>, delays senescence',
      'Ethylene: <b>ripening</b>, ethephon, female flowers',
      'ABA: <b>stomatal closure</b>, dormancy, stress',
      'PGRs act <b>together</b>: synergy or antagonism'
    ],
    note: 'Read the eight lines together. Homework: NCERT exercises 4, 5, 8 and 10 in the notebook, and draw Fig 13.11 (apical dominance).' },
  { type: 'close', min: 1, note: 'Thank the class. Chapter 13 is complete: practise its MCQs and PYQs in the BAIO app. Next class, Wednesday 30 December: Chapter 3, Plant Kingdom.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
