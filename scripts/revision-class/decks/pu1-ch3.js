/* PU-I Biology Chapter 3 (Plant Kingdom), full-chapter revision class in ONE hour, before Revision Tests Part 1 (Wed 30 Dec)
   and Part 2 (Thu 31 Dec). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds, PYQs, a rapid-fire round.
   Facts follow NCERT Biology Class XI, Chapter 3 (2026-27 reprint). PYQs are the app's own NEET/KCET questions (pyq/*.js);
   the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch3', n: 3, name: 'Plant Kingdom', part: 'Full chapter',
  title: 'Plant Kingdom · Full Chapter', sub: 'Classification systems, algae, bryophytes, pteridophytes, gymnosperms and angiosperms in one hour',
  date: '2026-12-30', dateLabel: 'Wed 30 Dec',
  desc: 'The whole of Chapter 3 in one hour: artificial, natural and phylogenetic systems, the three classes of algae, liverworts and mosses, pteridophytes, gymnosperms and angiosperms, with NCERT figures, PYQs and question bank practice. Revision Tests Part 1 and Part 2 follow.',
  t1: 'Plant', t2: 'Kingdom', big: 132, coverSub: 'Full Chapter', coverFig: 'fig-3-3b',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 9 Biomolecules · Sat 2 Jan'
};
const PARTS = [
  { n: 1, title: 'Systems of Classification', ic: '🗂️' },
  { n: 2, title: 'Algae: Features & Reproduction', ic: '🌊' },
  { n: 3, title: 'Green, Brown & Red Algae', ic: '🎨' },
  { n: 4, title: 'Bryophytes: Liverworts & Mosses', ic: '🌿' },
  { n: 5, title: 'Pteridophytes', ic: '🌱' },
  { n: 6, title: 'Gymnosperms & Angiosperms', ic: '🌲' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 3, Plant Kingdom, in one hour: how plants are classified, then algae, bryophytes, pteridophytes, gymnosperms and angiosperms. The revision tests are on Part 1 (systems, algae, bryophytes) and Part 2 (pteridophytes to angiosperms). Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Show the seven parts. Parts 1 to 4 are the Part 1 test; Parts 5 and 6 are the Part 2 test. Two recall rounds, a PYQ after most parts, a rapid-fire round and question bank favourites at the end.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['What Plantae includes now', 'Artificial vs natural systems', 'Phylogenetic, numerical, cyto- and chemotaxonomy'], 'Part 1, about six minutes.'),
  { type: 'pts', title: 'Kingdom Plantae', hl: 'Today', part: 1, min: 1.25,
    pts: [
      ['🖐️', 'Whittaker (1969): <b>five kingdoms</b>'],
      ['🚫', 'Fungi, Monera, walled Protista: <b>out</b> of Plantae'],
      ['🦠', 'Blue-green algae (cyanobacteria) are <b>not algae</b> now'],
      ['🌿', 'Plantae: <b>algae → angiosperms</b> (5 groups)']
    ],
    note: 'Our understanding of the plant kingdom has changed. Earlier classifications put fungi and members of Monera and Protista with cell walls in Plantae; now they are excluded. So cyanobacteria, called blue-green algae, are no longer algae. This chapter covers algae, bryophytes, pteridophytes, gymnosperms and angiosperms.' },
  { type: 'table', title: 'Three Systems', hl: 'of Classification', part: 1, min: 2.25,
    head: ['System', 'Based on', 'Example'],
    rows: [
      ['<b>Artificial</b>', 'Few superficial characters: habit, colour, leaves; <b>androecium</b>', '<b>Linnaeus</b>'],
      ['<b>Natural</b>', 'Natural affinities: external + <b>internal</b> features (anatomy, embryology, phytochemistry)', '<b>Bentham & Hooker</b>'],
      ['<b>Phylogenetic</b>', '<b>Evolutionary relationships</b>: common ancestor', 'Accepted at present']
    ],
    tip: 'Artificial systems gave <b>equal weightage</b> to vegetative and sexual characters, and separated closely related species.',
    note: 'Question bank 2-mark questions: basis of Linnaeus\'s system (vegetative characters or androecium structure) and drawbacks of artificial systems (few characters, closely related species separated, equal weightage to vegetative and sexual characters though vegetative characters are easily affected by environment). Natural system for flowering plants: George Bentham and Joseph Dalton Hooker.' },
  { type: 'layers', title: 'Help from', hl: 'Other Sources', part: 1, min: 1.5,
    items: [
      ['Numerical taxonomy', 'All <b>observable characters</b>, numbers and codes, computers: each character <b>equal importance</b>'],
      ['Cytotaxonomy', '<b>Cytological</b> information: chromosome number, structure, behaviour'],
      ['Chemotaxonomy', '<b>Chemical constituents</b> of the plant resolve confusions']
    ],
    note: 'These help especially when there is no supporting fossil evidence. Question bank: define cytotaxonomy and chemotaxonomy (2 marks); MCQ: numerical taxonomy is based on observable characteristics.' },

  /* ---------------- Part 2 ---------------- */
  part(2, ['What algae are and where they live', 'Forms: colonial, filamentous, kelps', 'Three ways to reproduce', 'Algae and us'], 'Part 2, about eight minutes.'),
  { type: 'fig', title: 'Algae:', hl: 'The Basics', part: 2, min: 1.5, fig: 'fig-3-1a', cap: 'NCERT · FIG. 3.1 (a) · VOLVOX, ULOTHRIX',
    pts: [
      ['💧', 'Chlorophyll-bearing, simple, <b>thalloid</b>, autotrophic'],
      ['🪨', 'Water, moist stones, soil, wood'],
      ['🤝', 'With fungi (<b>lichen</b>), on <b>sloth bear</b>'],
      ['🔵', '<b>Volvox</b> colonial · <b>Ulothrix, Spirogyra</b> filamentous']
    ],
    note: 'Algae are largely aquatic, fresh water and marine. Point to Volvox: parent colony with daughter colonies inside. Ulothrix is a filament. A few marine forms such as kelps form massive plant bodies. Question bank MCQ: a colonial alga is Volvox; the common plant body in algae is a thallus.' },
  { type: 'table', title: 'Reproduction', hl: 'in Algae', part: 2, min: 2.25,
    head: ['Type', 'How', 'Example'],
    rows: [
      ['Vegetative', '<b>Fragmentation</b>: each fragment → thallus', 'All groups'],
      ['Asexual', 'Spores, commonly <b>zoospores</b> (flagellated)', 'Green, brown algae'],
      ['Isogamous', 'Gametes <b>similar in size</b>: flagellated / non-flagellated', '<i>Ulothrix</i> / <i>Spirogyra</i>'],
      ['Anisogamous', 'Gametes <b>dissimilar in size</b>', '<i>Eudorina</i>'],
      ['Oogamous', 'Large non-motile egg + small motile male gamete', '<i>Volvox</i>, <i>Fucus</i>']
    ],
    tip: 'Isogamy with <b>non-flagellated</b> gametes: <b>Spirogyra</b>, a favourite MCQ.',
    note: 'This is the 3-mark question bank answer: "How are algae classified based on the fusion of gametes?" and "Write a note on reproduction in algae".' },
  ...pyq({ part: 2, min: 0.75, ex: "KCET 2017",
    q: "Which class of algae reproduces asexually by non-motile spores and sexually by non-motile gametes?",
    o: ["Rhodophyceae", "Phaeophyceae", "Chlorophyceae", "Cyanophyceae"], a: 0,
    x: "Red algae (<b>Rhodophyceae</b>) reproduce asexually by non-motile spores and sexually by non-motile gametes.",
    note: "20 seconds. Table 3.1 and the red algae paragraph." }),
  { type: 'nums', title: 'Algae', hl: 'Are Useful', part: 2, min: 1.5,
    items: [
      ['½', 'Of all CO₂ fixation on earth'], ['O₂', 'Raise dissolved oxygen'], ['70', 'Marine algae used as food'], ['🍣', 'Porphyra, Laminaria, Sargassum'],
      ['Algin', 'Brown algae hydrocolloid'], ['Carrageen', 'Red algae hydrocolloid'], ['Agar', 'Gelidium, Gracilaria'], ['🍦', 'Microbe media, ice-cream, jelly'],
      ['Chlorella', 'Protein-rich, unicellular'], ['🚀', 'Food for space travellers'], ['1°', 'Primary producers in water'], ['3', 'Classes of algae']
    ],
    note: 'The 5-mark question bank question: "Algae are useful to man in a variety of ways. Justify." Read the tiles: half of CO2 fixation, dissolved oxygen, primary producers for aquatic food chains, 70 marine species as food, hydrocolloids algin and carrageen, agar from Gelidium and Gracilaria, Chlorella for space travellers.' },

  /* ---------------- Part 3 ---------------- */
  part(3, ['Table 3.1: pigments, food, wall, flagella', 'Brown algae body', 'Red algae'], 'Part 3, about nine minutes.'),
  { type: 'table', title: 'Table 3.1:', hl: 'Three Classes', part: 3, min: 2.5,
    head: ['', 'Chlorophyceae', 'Phaeophyceae', 'Rhodophyceae'],
    rows: [
      ['Name', 'Green algae', 'Brown algae', 'Red algae'],
      ['Pigments', 'Chl <b>a, b</b>', 'Chl <b>a, c</b>, <b>fucoxanthin</b>', 'Chl <b>a, d</b>, <b>phycoerythrin</b>'],
      ['Stored food', '<b>Starch</b>', '<b>Mannitol, laminarin</b>', '<b>Floridean starch</b>'],
      ['Cell wall', 'Cellulose', 'Cellulose + <b>algin</b>', 'Cellulose, pectin, <b>polysulphate esters</b>'],
      ['Flagella', '<b>2–8, equal, apical</b>', '<b>2, unequal, lateral</b>', '<b>Absent</b>'],
      ['Habitat', 'Fresh, brackish, salt', 'Mostly salt water', 'Mostly salt water']
    ],
    note: 'This table is worth learning row by row: it answers the 5-mark question bank question on cell wall, flagellar number and position of insertion, and the "Identify A to E" chart question. Ask the class: which class has no flagella? Red algae.' },
  { type: 'pts', title: 'Green', hl: 'Algae', part: 3, min: 1.5,
    pts: [
      ['🟢', 'Grass green: <b>chlorophyll a, b</b> in chloroplasts'],
      ['🍩', 'Chloroplasts: discoid, cup, spiral, <b>ribbon</b> …'],
      ['🫘', '<b>Pyrenoids</b>: protein + starch; some store <b>oil</b>'],
      ['🧱', 'Wall: <b>inner cellulose</b>, <b>outer pectose</b>']
    ],
    note: 'Examples: Chlamydomonas, Volvox, Ulothrix, Spirogyra, Chara. Asexual reproduction by flagellated zoospores in zoosporangia; sexual reproduction isogamous, anisogamous or oogamous. Question bank FIB: a rigid wall with inner cellulose and outer pectose is found in Chlorophyceae.' },
  { type: 'fig', title: 'Brown Algae:', hl: 'Body Plan', part: 3, min: 1.75, fig: 'fig-3-1b', cap: 'NCERT · FIG. 3.1 (b) · LAMINARIA, FUCUS, DICTYOTA',
    pts: [
      ['⚓', '<b>Holdfast</b> · <b>stipe</b> · leaf-like <b>frond</b>'],
      ['📏', '<i>Ectocarpus</i> to <b>kelps</b> up to <b>100 m</b>'],
      ['🍐', 'Pear-shaped zoospores: <b>2 unequal lateral</b> flagella'],
      ['🟤', 'Olive green to brown: amount of <b>fucoxanthin</b>']
    ],
    note: 'Point to Laminaria: holdfast, stipe, frond. Fucus shows air bladders and midrib. Vegetative cells have a cellulosic wall covered on the outside by gelatinous algin; a central vacuole and nucleus. Union of gametes in water or within the oogonium. KCET 2021: holdfast, stipe and frond is Laminaria.' },
  { type: 'fig', title: 'Red', hl: 'Algae', part: 3, min: 1.5, fig: 'fig-3-1c', cap: 'NCERT · FIG. 3.1 (c) · PORPHYRA, POLYSIPHONIA',
    pts: [
      ['🔴', '<b>r-phycoerythrin</b> gives the red colour'],
      ['🌊', 'Marine, warm seas: surface and <b>great depths</b>'],
      ['🍞', 'Floridean starch ≈ <b>amylopectin, glycogen</b>'],
      ['🚫', 'Non-motile spores and gametes · <b>oogamous</b>']
    ],
    note: 'Members: Polysiphonia, Porphyra, Gracilaria, Gelidium. Sexual reproduction is oogamous with complex post-fertilisation developments. Red algae can live where little light penetrates.' },
  ...pyq({ part: 3, min: 0.75, ex: "KCET 2022",
    q: "Phycoerythrin and floridean starch are found in",
    o: ["Red algae", "Blue-green algae", "Green algae", "Brown algae"], a: 0,
    x: "Red colour of <b>red algae</b> is due to r-phycoerythrin; their food is stored as floridean starch.",
    note: "15 seconds." }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Amphibians of the plant kingdom', 'Liverworts: Marchantia and gemmae', 'Mosses: protonema and leafy stage', 'Ecological importance'], 'Part 4, about nine minutes.'),
  { type: 'pts', title: 'Bryophytes:', hl: 'Amphibians of Plants', part: 4, min: 1.75,
    pts: [
      ['🐸', 'Live in <b>soil</b>, need <b>water</b> for sexual reproduction'],
      ['🧬', 'Main body <b>haploid</b> = <b>gametophyte</b>'],
      ['🌀', 'Rhizoids · no true root, stem, leaves'],
      ['🧫', 'Antheridium → <b>biflagellate antherozoids</b> · archegonium → <b>1 egg</b>']
    ],
    note: 'Bryophytes grow in damp, humid, shaded places and help in plant succession on bare rocks. Archegonium is flask-shaped. Zygote does not undergo meiosis immediately: it forms a multicellular sporophyte that is not free-living but attached to the gametophyte and nourished by it. Some sporophyte cells undergo meiosis to form haploid spores.' },
  { type: 'fig', title: 'Liverworts:', hl: 'Marchantia', part: 4, min: 1.75, fig: 'fig-3-2ab', cap: 'NCERT · FIG. 3.2 (a, b) · MARCHANTIA',
    pts: [
      ['🍃', 'Thallus <b>dorsiventral</b>, pressed to the soil'],
      ['🥣', '<b>Gemmae</b>: green, multicellular, asexual buds'],
      ['🏺', 'Develop in <b>gemma cups</b> on the thallus'],
      ['🎯', 'Sporophyte: <b>foot, seta, capsule</b>']
    ],
    note: 'Point to the female thallus with archegoniophore and the male thallus with antheridiophore; both show gemma cups and rhizoids. Asexual reproduction by fragmentation or gemmae. Sex organs on the same or different thalli. Spores form in the capsule after meiosis and germinate into free-living gametophytes. NEET 2021: gemmae are present in some liverworts.' },
  { type: 'fig', title: 'Mosses:', hl: 'Funaria', part: 4, min: 2, fig: 'fig-3-2c', cap: 'NCERT · FIG. 3.2 (c) · FUNARIA',
    pts: [
      ['1️⃣', '<b>Protonema</b>: from spore, creeping, green, filamentous'],
      ['2️⃣', '<b>Leafy stage</b>: lateral bud of secondary protonema'],
      ['🌿', 'Spiral leaves, branched rhizoids, <b>sex organs</b>'],
      ['🫙', 'Sporophyte: foot, seta, capsule: <b>more elaborate</b>']
    ],
    note: 'Gametophyte is the predominant stage; it has two stages. Vegetative reproduction by fragmentation and budding in the secondary protonema. Antheridia and archegonia at the apex of leafy shoots. Mosses have an elaborate mechanism of spore dispersal. Examples: Funaria, Polytrichum, Sphagnum. This is the question bank diagram question: draw Funaria showing gametophyte and sporophyte.' },
  { type: 'pts', title: 'Mosses Matter:', hl: 'Ecology & Use', part: 4, min: 1.5, fig: 'fig-3-2d', cap: 'NCERT · FIG. 3.2 (d) · SPHAGNUM',
    pts: [
      ['🪨', 'With lichens, <b>first to colonise rocks</b>'],
      ['🌧️', 'Dense mats: <b>prevent soil erosion</b>'],
      ['🔥', '<i>Sphagnum</i>: <b>peat</b>, used as fuel'],
      ['📦', 'Packing material: <b>holds water</b>']
    ],
    note: 'Mosses decompose rocks, making the substrate suitable for higher plants. Some mosses are food for herbaceous mammals and birds. Question bank 3-mark: "Mosses are ecologically important. Justify." Question bank MCQ: peat is formed by Sphagnum.' },
  ...recall({ round: 1, part: 4, min: 1,
    qs: ['Natural system for flowering plants was given by?', 'Name the pigment that makes red algae red.', 'Stored food of brown algae?', 'Asexual buds of liverworts are called?'],
    as: ['<b>Bentham and Hooker</b>', '<b>r-phycoerythrin</b>', '<b>Mannitol, laminarin</b>', '<b>Gemmae</b> (in gemma cups)'] }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['First vascular land plants', 'Sporophyte body and strobili', 'Prothallus and fertilisation', 'Heterospory and the seed habit'], 'Part 5, about nine minutes.'),
  { type: 'fig', title: 'Pteridophytes:', hl: 'First Vascular Plants', part: 5, min: 2, fig: 'fig-3-3b', cap: 'NCERT · FIG. 3.3 (b) · EQUISETUM',
    pts: [
      ['🚰', 'First land plants with <b>xylem and phloem</b>'],
      ['🌳', 'Main body = <b>sporophyte</b>: true root, stem, leaves'],
      ['🍃', 'Microphylls (<i>Selaginella</i>) · macrophylls (ferns)'],
      ['🌽', 'Sporophylls form <b>strobili</b>: <i>Selaginella</i>, <i>Equisetum</i>']
    ],
    note: 'Pteridophytes include horsetails and ferns; used as medicine, soil-binders and ornamentals. Found in cool, damp, shady places, some in sandy soil. Point to Equisetum: strobilus, node, internode, branch, rhizome: the question bank diagram question. NEET 2020: strobili are found in Equisetum.' },
  { type: 'figs', title: 'Four', hl: 'Pteridophytes', part: 5, min: 1.25,
    figs: [['fig-3-3a', 'NCERT · FIG. 3.3 (a) · SELAGINELLA'], ['fig-3-3d', 'NCERT · FIG. 3.3 (d) · SALVINIA']],
    note: 'Selaginella: leaves, stem, roots. Salvinia: a water fern. Both are heterosporous: remember the pair. Fern (Fig 3.3c) has large leaves, macrophylls.' },
  { type: 'timeline', title: 'Pteridophyte', hl: 'Life Cycle', part: 5, min: 2,
    items: [
      ['1', 'Sporophyte', 'Sporangia on <b>sporophylls</b>: meiosis → <b>spores</b>'],
      ['2', 'Prothallus', 'Small, free-living, <b>photosynthetic</b> gametophyte'],
      ['3', 'Water', 'Antherozoids swim to the <b>archegonium</b>'],
      ['4', 'Zygote', 'Grows into the dominant <b>sporophyte</b>']
    ],
    note: 'The prothallus needs cool, damp, shady places. Because of this and the need for water for fertilisation, living pteridophytes are restricted to narrow geographical regions. This is the 3-mark question bank answer: "How does sexual reproduction take place in pteridophytes?" NEET 2025 asked the sequence of these stages.' },
  { type: 'vs', title: 'Homosporous vs', hl: 'Heterosporous', part: 5, min: 1.5, a: 'Homosporous', b: 'Heterosporous',
    rows: [['Spores', 'All <b>similar</b>', 'Macro (large) + micro (small)'], ['Found in', 'Majority of pteridophytes', '<i>Selaginella</i>, <i>Salvinia</i>'], ['Gametophytes', 'One kind', 'Female from megaspore, male from microspore'], ['Big idea', '—', 'Female gametophyte retained: <b>seed habit</b>']],
    note: 'In heterosporous plants the female gametophytes are retained on the parent sporophyte for variable periods, and the zygote develops into a young embryo within the female gametophyte: a precursor to the seed habit, an important step in evolution. Four classes: Psilopsida (Psilotum), Lycopsida (Selaginella, Lycopodium), Sphenopsida (Equisetum), Pteropsida (Dryopteris, Pteris, Adiantum).' },
  ...pyq({ part: 5, min: 0.75, ex: "KCET 2018",
    q: "In which of the following groups do the male and female gametophytes have independent, free-living existence?",
    o: ["Bryophytes and Gymnosperms", "Bryophytes and Pteridophytes", "Pteridophytes and Gymnosperms", "Algae and Gymnosperms"], a: 1,
    x: "Bryophyte plant body is the gametophyte; pteridophyte gametophytes (prothallus) are free-living. In <b>gymnosperms</b> the gametophytes have no independent existence.",
    note: "30 seconds." }),

  /* ---------------- Part 6 ---------------- */
  part(6, ['Naked seeds', 'Roots, stems and leaves', 'Cones and gametophytes', 'Angiosperms'], 'Part 6, about nine minutes.'),
  { type: 'pts', title: 'Gymnosperms:', hl: 'Naked Seeds', part: 6, min: 1.75, fig: 'fig-3-4', cap: 'NCERT · FIG. 3.4 · CYCAS, PINUS, GINKGO',
    pts: [
      ['🥜', 'Ovules <b>not enclosed</b> by an ovary wall'],
      ['🌲', '<i>Sequoia</i>, giant redwood: one of the <b>tallest</b>'],
      ['🍄', 'Mycorrhiza in <i>Pinus</i> · <b>coralloid roots</b> in <i>Cycas</i>'],
      ['🌿', 'Unbranched <i>Cycas</i> · branched <i>Pinus</i>, <i>Cedrus</i>']
    ],
    note: 'Gymnos = naked, sperma = seeds. Ovules exposed before and after fertilisation, so seeds are naked. Roots are generally tap roots. Coralloid roots of Cycas are associated with N2-fixing cyanobacteria. Pinnate leaves of Cycas persist for a few years. Point to Ginkgo: dwarf shoot, long shoot, seeds.' },
  { type: 'pts', title: 'Leaves Built for', hl: 'Extremes', part: 6, min: 1,
    pts: [
      ['🌡️', 'Withstand extremes of temperature, humidity, wind'],
      ['📍', 'Conifers: <b>needle-like</b> leaves: less surface area'],
      ['🛡️', '<b>Thick cuticle</b>'],
      ['🕳️', '<b>Sunken stomata</b>: less water loss']
    ],
    note: 'Question bank 2-mark question, and NEET 2016 MCQ: conifers tolerate extreme conditions because of thick cuticle.' },
  { type: 'table', title: 'Cones &', hl: 'Gametophytes', part: 6, min: 2,
    head: ['', 'Male', 'Female'],
    rows: [
      ['Strobilus', 'Microsporophylls + microsporangia', 'Megasporophylls + ovules'],
      ['Spore', 'Microspore', 'Megaspore (from MMC in nucellus)'],
      ['Gametophyte', '<b>Pollen grain</b>: highly reduced', 'Multicellular, <b>2+ archegonia</b>'],
      ['Where', 'Inside microsporangium', 'Retained in megasporangium']
    ],
    tip: 'Gametophytes are <b>not free-living</b>. Pollen travels by <b>air</b>; seeds are <b>not covered</b>.',
    note: 'Gymnosperms are heterosporous. Male and female cones on the same tree in Pinus; in Cycas male cones and megasporophylls are on different trees. Nucellus plus envelopes is the ovule. The MMC divides by meiosis into four megaspores; one forms the female gametophyte. The pollen tube carries the male gametes to the archegonia; the zygote forms the embryo and the ovule the seed.' },
  { type: 'fig', title: 'Angiosperms:', hl: 'Flowering Plants', part: 6, min: 1.5, fig: 'fig-3-5', cap: 'NCERT · FIG. 3.5 · DICOT AND MONOCOT',
    pts: [
      ['🌸', 'Pollen and ovules develop in <b>flowers</b>'],
      ['🍎', 'Seeds enclosed in <b>fruits</b>'],
      ['🔬', 'Smallest <b><i>Wolffia</i></b> · tallest <i>Eucalyptus</i> (100 m+)'],
      ['2️⃣', 'Two classes: <b>dicotyledons, monocotyledons</b>']
    ],
    note: 'Angiosperms are an exceptionally large group in a wide range of habitats, giving food, fodder, fuel, medicines and commercial products. Question bank: smallest angiosperm Wolffia; two classes of angiosperms.' },
  ...pyq({ part: 6, min: 0.75, ex: "KCET 2023",
    q: "Match: 1. Bryophyte 2. Gymnosperm 3. Algae 4. Pteridophyte with p. <i>Pinus</i> q. <i>Adiantum</i> r. <i>Sphagnum</i> s. <i>Ectocarpus</i>",
    o: ["1-q, 2-p, 3-s, 4-r", "1-s, 2-r, 3-q, 4-p", "1-q, 2-s, 3-p, 4-r", "1-r, 2-p, 3-s, 4-q"], a: 3,
    x: "<i>Sphagnum</i> is a moss, <i>Pinus</i> a gymnosperm, <i>Ectocarpus</i> a brown alga, <i>Adiantum</i> a fern.",
    note: "20 seconds. One example from each group." }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['First terrestrial plants with vascular tissues?', 'Name the gametophyte of pteridophytes.', 'Roots of Cycas with N₂-fixing cyanobacteria?', 'The reduced male gametophyte of gymnosperms?'],
    as: ['<b>Pteridophytes</b>', '<b>Prothallus</b>', '<b>Coralloid roots</b>', '<b>Pollen grain</b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['A colonial alga?', 'Agar is obtained from?', 'Stored food of red algae?', 'Flagella in red algae?', 'Peat is formed by?',
      'First stage of moss gametophyte?', 'Class of Equisetum?', 'Two heterosporous pteridophytes?', 'Tallest gymnosperm tree?', 'Smallest angiosperm?'],
    as: ['Volvox', 'Gelidium, Gracilaria', 'Floridean starch', 'Absent', 'Sphagnum', 'Protonema', 'Sphenopsida', 'Selaginella, Salvinia', 'Sequoia', 'Wolffia'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 2,
    items: [
      [1, 'Amphibians of the plant kingdom are ____.'],
      [2, 'Differentiate between liverworts and moss.'],
      [2, 'Differentiate between homosporous and heterosporous pteridophyte.'],
      [3, 'Draw a labelled diagram of Funaria / Equisetum.'],
      [3, 'What is heterospory? Its significance, two examples.'],
      [5, 'Algae are useful to man in a variety of ways. Justify.'],
      [5, 'Write a note on the life cycle of moss.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 3 carries one 1-mark, one 2-mark and one 3-mark question (6 marks); the question bank also lists 5-mark questions for practice.' },
  { type: 'summary', title: 'Chapter 3 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Artificial (Linnaeus) → natural (<b>Bentham & Hooker</b>) → <b>phylogenetic</b>',
      'Algae: thalloid · <b>iso-, aniso-, oogamous</b> reproduction',
      'Green <b>a, b</b> starch · brown <b>a, c</b> mannitol · red <b>a, d</b> floridean',
      'Bryophytes: <b>gametophyte</b> dominant · need water',
      'Liverwort <b>gemmae</b> · moss <b>protonema → leafy stage</b>',
      'Pteridophytes: <b>sporophyte</b> dominant · first <b>vascular</b>',
      'Heterospory (<b>Selaginella, Salvinia</b>) → seed habit',
      'Gymnosperms <b>naked seeds</b> · angiosperms seeds in <b>fruits</b>'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision test now (30 minutes, 20 marks): Part 1 on 30 December, Part 2 on 31 December. Notes, MCQs, PYQs and the question bank for Chapter 3 are in the BAIO app. Next class, Saturday 2 January: Chapter 9, Biomolecules.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
