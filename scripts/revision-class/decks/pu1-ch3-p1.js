/* PU-I Biology Chapter 3 (Plant Kingdom), revision class Part 1 of 2 (Wed 30 Dec): classification systems, algae and bryophytes
   (NCERT intro, 3.1 and 3.2). Part 2 (Thu 31 Dec) does pteridophytes, gymnosperms and angiosperms.
   Slide points are kept short for quick revision; the detail is in the speaker notes.
   Facts follow NCERT Biology Class XI, Chapter 3 (2026-27 reprint). PYQs are the app's own KCET questions (pyq/*.js);
   board questions and MCQs are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch3', n: 3, name: 'Plant Kingdom', part: 'Part 1',
  title: 'Plant Kingdom · Part 1', sub: 'Classification systems, algae and bryophytes',
  date: '2026-12-30', dateLabel: 'Wed 30 Dec',
  desc: 'Part 1 of the Chapter 3 revision class: artificial, natural and phylogenetic systems, the three classes of algae, liverworts and mosses, with NCERT figures, KCET PYQs and question bank practice. Revision Test Part 1 follows.',
  t1: 'Plant Kingdom', t2: 'Part 1', big: 120, coverSub: '1-Hour Revision', coverFig: 'fig-3-2ab',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> KCET PYQs <span>·</span> Question bank'],
  next: 'Part 2 · Thu 31 Dec'
};
const PARTS = [
  { n: 1, title: 'Systems of Classification', ic: '🗂️' },
  { n: 2, title: 'Algae: The Basics', ic: '🌊' },
  { n: 3, title: 'Green Algae & Table 3.1', ic: '🟢' },
  { n: 4, title: 'Brown & Red Algae', ic: '🟤' },
  { n: 5, title: 'Bryophytes: Common Features', ic: '🐸' },
  { n: 6, title: 'Liverworts & Mosses', ic: '🌿' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Chapter 3 is done in two classes. Today, Part 1: how plants are classified, then algae and bryophytes. Tomorrow, Part 2: pteridophytes, gymnosperms and angiosperms. The slides carry only key words; say the full sentences. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Seven parts. Revision Test Part 1 covers exactly these topics. Two recall rounds, KCET PYQs, question bank MCQs and a rapid-fire round.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['What Plantae includes now', 'Artificial, natural, phylogenetic', 'Numerical, cyto- and chemotaxonomy'], 'Part 1, about eight minutes.'),
  { type: 'pts', title: 'Kingdom', hl: 'Plantae', part: 1, min: 1.25,
    pts: [
      ['🖐️', 'Whittaker (1969): <b>5 kingdoms</b>'],
      ['🚫', 'Fungi, Monera, walled Protista: <b>excluded</b>'],
      ['🦠', 'Blue-green algae: <b>not algae</b> now'],
      ['🌿', '<b>Algae → angiosperms</b>: 5 groups']
    ],
    note: 'Our understanding of the plant kingdom has changed over time. Fungi and members of Monera and Protista having cell walls were earlier placed in Plantae; now they are excluded. So cyanobacteria, also called blue-green algae, are not algae any more. Plantae now has algae, bryophytes, pteridophytes, gymnosperms and angiosperms.' },
  { type: 'pts', title: 'Artificial', hl: 'System', part: 1, min: 1.5,
    pts: [
      ['👀', 'Gross <b>superficial</b> characters'],
      ['🍃', 'Habit, colour, leaf number, shape'],
      ['🌸', '<b>Linnaeus</b>: vegetative / <b>androecium</b>'],
      ['⚖️', '<b>Equal weightage</b>: vegetative = sexual']
    ],
    note: 'The earliest systems used only gross superficial morphological characters such as habit, colour, number and shape of leaves. Linnaeus based his system mainly on vegetative characters or on the androecium structure. Drawbacks, a question bank 2-marker: few characters, so closely related species got separated; equal weightage to vegetative and sexual characters, though vegetative characters are easily affected by environment.' },
  { type: 'vs', title: 'Natural vs', hl: 'Phylogenetic', part: 1, min: 1.5, a: 'Natural', b: 'Phylogenetic',
    rows: [['Based on', '<b>Natural affinities</b>', '<b>Evolutionary</b> relationships'], ['Uses', 'External + <b>internal</b> features', '<b>Common ancestor</b> in a taxon'], ['Example', '<b>Bentham & Hooker</b>', 'Accepted <b>at present</b>']],
    note: 'Natural systems consider not only external features but also internal features: ultrastructure, anatomy, embryology and phytochemistry. Bentham and Hooker gave such a system for flowering plants. At present phylogenetic systems based on evolutionary relationships are acceptable; they assume that organisms of the same taxa have a common ancestor. Question bank 3-marker: mention the three classification systems of angiosperms.' },
  { type: 'layers', title: 'Help from', hl: 'Other Sources', part: 1, min: 1.25,
    items: [
      ['Numerical taxonomy', 'All <b>observable</b> characters · computers · <b>equal importance</b>'],
      ['Cytotaxonomy', '<b>Chromosome</b> number, structure, behaviour'],
      ['Chemotaxonomy', '<b>Chemical constituents</b> of the plant']
    ],
    tip: 'Most useful when there is <b>no fossil evidence</b>.',
    note: 'In numerical taxonomy numbers and codes are assigned to all characters and the data processed, so hundreds of characters can be considered with equal importance. Question bank: define cytotaxonomy and chemotaxonomy (2 marks); MCQ: numerical taxonomy is based on observable characteristics.' },
  ...pyq({ part: 1, min: 0.5, ex: 'Question Bank', kind: 'MCQ',
    q: 'Numerical taxonomy is based on',
    o: ['Chemical constituents', 'Observable characteristics', 'Cytological information', 'Evolutionary relationships'], a: 1,
    x: 'Numbers and codes are given to <b>all observable characters</b>; each gets equal importance.',
    note: '15 seconds.' }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['What algae are', 'Habitats and forms', 'Three ways to reproduce', 'Uses of algae'], 'Part 2, about nine minutes.'),
  { type: 'fig', title: 'Algae:', hl: 'The Basics', part: 2, min: 1.5, fig: 'fig-3-1a', cap: 'NCERT · FIG. 3.1 (a) · VOLVOX, ULOTHRIX',
    pts: [
      ['💧', '<b>Thalloid</b>, autotrophic'],
      ['🌊', 'Mostly <b>aquatic</b>: fresh + marine'],
      ['🪨', 'Moist stones, soil, wood'],
      ['🤝', '<b>Lichen</b> (fungi) · <b>sloth bear</b>']
    ],
    note: 'Algae are chlorophyll-bearing, simple, thalloid, autotrophic and largely aquatic organisms, both fresh water and marine. They also occur on moist stones, soils and wood; with fungi in lichens and on animals such as the sloth bear. Question bank: two organisms with which algae are associated; the common plant body in algae is a thallus.' },
  { type: 'nums', title: 'Forms', hl: 'of Algae', part: 2, min: 1,
    items: [['Volvox', 'Colonial'], ['Ulothrix', 'Filamentous'], ['Spirogyra', 'Filamentous'], ['Kelps', 'Massive bodies']],
    note: 'The form and size of algae is highly variable: colonial forms like Volvox, filamentous forms like Ulothrix and Spirogyra, and a few marine forms such as kelps form massive plant bodies. Question bank MCQ: a colonial alga is Volvox.' },
  { type: 'layers', title: 'Reproduction', hl: 'in Algae', part: 2, min: 1.25,
    items: [
      ['Vegetative', '<b>Fragmentation</b>: fragment → thallus'],
      ['Asexual', 'Spores: mostly <b>zoospores</b> (flagellated)'],
      ['Sexual', '<b>Fusion</b> of two gametes']
    ],
    note: 'Vegetative reproduction is by fragmentation; each fragment develops into a thallus. Asexual reproduction is by different types of spores, the most common being zoospores, which are flagellated and motile, and on germination give new plants. Sexual reproduction is by fusion of two gametes. Question bank 3-marker: write a note on reproduction in algae.' },
  { type: 'table', title: 'Types of', hl: 'Sexual Reproduction', part: 2, min: 2,
    head: ['Type', 'Gametes', 'Example'],
    rows: [
      ['<b>Isogamous</b>', 'Similar size · flagellated', '<i>Ulothrix</i>'],
      ['<b>Isogamous</b>', 'Similar size · <b>non-flagellated</b>', '<i>Spirogyra</i>'],
      ['<b>Anisogamous</b>', '<b>Dissimilar</b> size', '<i>Eudorina</i>'],
      ['<b>Oogamous</b>', 'Large static egg + small motile male', '<i>Volvox</i>, <i>Fucus</i>']
    ],
    note: 'This is the 3-mark question bank answer: how are algae classified based on the fusion of gametes? Ask: isogamy with non-flagellated gametes? Spirogyra. A favourite MCQ.' },
  ...pyq({ part: 2, min: 0.5, ex: 'Question Bank', kind: 'MCQ',
    q: 'Isogamous condition with non-flagellated gametes is found in',
    o: ['<i>Chlamydomonas</i>', '<i>Volvox</i>', '<i>Spirogyra</i>', '<i>Fucus</i>'], a: 2,
    x: '<i>Spirogyra</i>: gametes <b>non-motile</b> but similar in size.',
    note: '15 seconds.' }),
  { type: 'nums', title: 'Algae', hl: 'Are Useful', part: 2, min: 1.5,
    items: [
      ['½', 'Of all CO₂ fixation'], ['O₂', 'Raise dissolved O₂'], ['1°', 'Primary producers'], ['70', 'Marine species as food'],
      ['Algin', 'Brown algae'], ['Carrageen', 'Red algae'], ['Agar', 'Gelidium, Gracilaria'], ['Chlorella', 'Space food']
    ],
    note: 'The 5-mark question bank question: algae are useful to man in a variety of ways. At least half of total CO2 fixation on earth is by algae; they increase dissolved oxygen; they are primary producers for food cycles of aquatic animals. Porphyra, Laminaria and Sargassum are among 70 marine species used as food. Hydrocolloids: algin from brown algae, carrageen from red algae. Agar from Gelidium and Gracilaria is used to grow microbes and in ice-creams and jellies. Chlorella, unicellular and protein-rich, is a food supplement even for space travellers.' },

  /* ---------------- Part 3 ---------------- */
  part(3, ['Three classes of algae', 'Green algae: Chlorophyceae', 'Table 3.1 row by row'], 'Part 3, about eight minutes.'),
  { type: 'pts', title: 'Green', hl: 'Algae', part: 3, min: 1.5,
    pts: [
      ['🟢', 'Grass green: <b>chlorophyll a, b</b>'],
      ['🧩', 'Unicellular, colonial, filamentous'],
      ['🍩', 'Chloroplasts: discoid, cup, <b>ribbon</b>…'],
      ['🫘', '<b>Pyrenoids</b>: protein + starch']
    ],
    note: 'Members of Chlorophyceae are called green algae. Pigments are localised in definite chloroplasts which may be discoid, plate-like, reticulate, cup-shaped, spiral or ribbon-shaped. Most have one or more pyrenoids in the chloroplasts; pyrenoids contain protein besides starch. Some store food as oil droplets.' },
  { type: 'pts', title: 'Green Algae:', hl: 'Wall & Reproduction', part: 3, min: 1.5,
    pts: [
      ['🧱', 'Wall: inner <b>cellulose</b>, outer <b>pectose</b>'],
      ['✂️', 'Vegetative: <b>fragmentation</b>'],
      ['🏊', 'Asexual: <b>zoospores</b> in zoosporangia'],
      ['🔁', 'Sexual: iso-, aniso-, <b>oogamous</b>']
    ],
    note: 'Green algae usually have a rigid cell wall: inner layer of cellulose and outer layer of pectose. Examples: Chlamydomonas, Volvox, Ulothrix, Spirogyra and Chara. Question bank FIB: a rigid wall with inner cellulose and outer pectose is found in Chlorophyceae; 3-marker: six characteristics of Chlorophyceae.' },
  { type: 'table', title: 'Table 3.1:', hl: 'Three Classes', part: 3, min: 2.5,
    head: ['', 'Green', 'Brown', 'Red'],
    rows: [
      ['Class', 'Chlorophyceae', 'Phaeophyceae', 'Rhodophyceae'],
      ['Pigments', 'Chl <b>a, b</b>', 'Chl <b>a, c</b> · <b>fucoxanthin</b>', 'Chl <b>a, d</b> · <b>phycoerythrin</b>'],
      ['Food', '<b>Starch</b>', '<b>Mannitol, laminarin</b>', '<b>Floridean starch</b>'],
      ['Wall', 'Cellulose', 'Cellulose + <b>algin</b>', 'Cellulose, pectin, <b>polysulphate esters</b>'],
      ['Flagella', '<b>2–8</b>, equal, apical', '<b>2</b>, unequal, lateral', '<b>Absent</b>'],
      ['Habitat', 'Fresh, brackish, salt', 'Mostly salt', 'Mostly salt']
    ],
    note: 'Read the table row by row and get the class to repeat each row. It answers the 5-mark question on cell wall, flagellar number and position of insertion, the 3-mark comparative account, and the "identify A to E" chart question. Brown algae are rare in fresh water; red algae occur in fresh water in some.' },
  ...recall({ round: 1, part: 3, min: 1,
    qs: ['Natural system for flowering plants was given by?', 'Alga used as food by space travellers?', 'Agar is obtained from?', 'Isogamy with non-flagellated gametes?'],
    as: ['<b>Bentham and Hooker</b>', '<b><i>Chlorella</i></b>', '<b><i>Gelidium</i>, <i>Gracilaria</i></b>', '<b><i>Spirogyra</i></b>'] }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Brown algae: body and pigments', 'Red algae', 'Red vs brown', 'KCET PYQs'], 'Part 4, about nine minutes.'),
  { type: 'fig', title: 'Brown Algae:', hl: 'Body Plan', part: 4, min: 1.5, fig: 'fig-3-1b', cap: 'NCERT · FIG. 3.1 (b) · LAMINARIA, FUCUS, DICTYOTA',
    pts: [
      ['⚓', '<b>Holdfast</b> · <b>stipe</b> · <b>frond</b>'],
      ['📏', '<i>Ectocarpus</i> → <b>kelps</b> (100 m)'],
      ['🟤', 'Colour: <b>fucoxanthin</b> amount'],
      ['🍐', 'Zoospores: <b>2 unequal lateral</b> flagella']
    ],
    note: 'Phaeophyceae are primarily marine. They range from simple branched filamentous forms like Ectocarpus to profusely branched kelps up to 100 metres. Pigments: chlorophyll a, c, carotenoids and xanthophylls; colour olive green to brown depending on fucoxanthin. Point to Laminaria: holdfast attaches it, stipe is the stalk, frond is the leaf-like photosynthetic organ.' },
  { type: 'pts', title: 'Brown Algae:', hl: 'Cell & Reproduction', part: 4, min: 1.25,
    pts: [
      ['🧱', 'Cellulose wall + <b>algin</b> coat'],
      ['⚪', 'Central <b>vacuole</b> and nucleus'],
      ['🍐', 'Gametes <b>pyriform</b>, 2 lateral flagella'],
      ['🥚', 'Fusion in water or <b>oogonium</b>']
    ],
    note: 'Food is stored as laminarin or mannitol. The vegetative cells have a cellulosic wall usually covered outside by gelatinous algin. Sexual reproduction may be isogamous, anisogamous or oogamous; in oogamous species union takes place within the oogonium. Examples: Ectocarpus, Dictyota, Laminaria, Sargassum, Fucus.' },
  ...pyq({ part: 4, min: 0.5, ex: 'KCET 2021',
    q: 'A plant body having holdfast, stipe and frond is a characteristic of',
    o: ['<i>Laminaria</i>', '<i>Volvox</i>', '<i>Gelidium</i>', '<i>Porphyra</i>'], a: 0,
    x: 'Brown alga <b><i>Laminaria</i></b>: holdfast, stipe and leaf-like frond.',
    note: '15 seconds. Point back to the figure.' }),
  { type: 'fig', title: 'Red', hl: 'Algae', part: 4, min: 1.5, fig: 'fig-3-1c', cap: 'NCERT · FIG. 3.1 (c) · PORPHYRA, POLYSIPHONIA',
    pts: [
      ['🔴', 'Red: <b>r-phycoerythrin</b>'],
      ['🌊', 'Marine, warm seas · <b>great depths</b>'],
      ['🍞', '<b>Floridean starch</b>'],
      ['🚫', 'Non-motile spores, gametes']
    ],
    note: 'Rhodophyceae are called red algae because of the red pigment r-phycoerythrin. Mostly marine, more in warmer areas, both near the surface and at great depths where little light penetrates. Thalli mostly multicellular. Floridean starch is very similar to amylopectin and glycogen. Sexual reproduction is oogamous with complex post-fertilisation developments. Examples: Polysiphonia, Porphyra, Gracilaria, Gelidium.' },
  ...pyq({ part: 4, min: 0.5, ex: 'KCET 2022',
    q: 'Phycoerythrin and floridean starch are found in',
    o: ['Red algae', 'Blue-green algae', 'Green algae', 'Brown algae'], a: 0,
    x: '<b>Red algae</b>: r-phycoerythrin pigment, floridean starch food.',
    note: '15 seconds.' }),
  ...pyq({ part: 4, min: 0.5, ex: 'KCET 2017',
    q: 'Which class of algae reproduces asexually by non-motile spores and sexually by non-motile gametes?',
    o: ['Rhodophyceae', 'Phaeophyceae', 'Chlorophyceae', 'Cyanophyceae'], a: 0,
    x: '<b>Rhodophyceae</b>: no flagella, so spores and gametes are non-motile.',
    note: '20 seconds.' }),
  { type: 'vs', title: 'Red vs', hl: 'Brown Algae', part: 4, min: 1.5, a: 'Red algae', b: 'Brown algae',
    rows: [['Pigment', '<b>Chl a, d</b> · phycoerythrin', '<b>Chl a, c</b> · fucoxanthin'], ['Food', 'Floridean starch', 'Mannitol, laminarin'], ['Wall', '+ polysulphate esters', '+ algin'], ['Flagella', '<b>Absent</b>', '2, unequal, lateral']],
    note: 'NCERT exercise 9 and question bank 2-marker: differentiate between red algae and brown algae. Four rows are enough for 2 marks.' },

  /* ---------------- Part 5 ---------------- */
  part(5, ['Amphibians of the plant kingdom', 'Plant body: gametophyte', 'Sex organs and life cycle', 'Uses and ecology'], 'Part 5, about nine minutes.'),
  { type: 'pts', title: 'Bryophytes:', hl: 'Amphibians', part: 5, min: 1.25,
    pts: [
      ['🐸', 'Live on <b>soil</b>, need <b>water</b> to reproduce'],
      ['🌫️', 'Damp, humid, <b>shaded</b> places'],
      ['🪨', '<b>Plant succession</b> on bare rocks'],
      ['🌿', '<b>Liverworts</b> + <b>mosses</b>']
    ],
    note: 'Bryophytes are called amphibians of the plant kingdom because they can live in soil but depend on water for sexual reproduction. They grow in moist shaded areas in the hills and play an important role in plant succession on bare rocks and soil. Question bank FIB: amphibians of the plant kingdom are bryophytes.' },
  { type: 'pts', title: 'Plant', hl: 'Body', part: 5, min: 1.25,
    pts: [
      ['📈', 'More differentiated than algae'],
      ['🧵', 'Uni- or multicellular <b>rhizoids</b>'],
      ['🚫', '<b>No true</b> root, stem, leaves'],
      ['🧬', 'Main body <b>haploid</b> = <b>gametophyte</b>']
    ],
    note: 'The plant body is thallus-like, prostrate or erect, attached by unicellular or multicellular rhizoids. It may have root-like, leaf-like or stem-like structures. The main plant body is haploid and produces gametes, so it is called a gametophyte.' },
  { type: 'vs', title: 'Sex', hl: 'Organs', part: 5, min: 1.25, a: 'Antheridium ♂', b: 'Archegonium ♀',
    rows: [['Shape', 'Multicellular', '<b>Flask-shaped</b>'], ['Makes', '<b>Biflagellate antherozoids</b>', '<b>Single egg</b>'], ['Meet', 'Swim in <b>water</b>', 'To the archegonium']],
    note: 'Sex organs are multicellular. Antherozoids are released into water where they come in contact with the archegonium; one fuses with the egg to form the zygote. Question bank MCQ: antheridium and archegonium are the male and female sex organs.' },
  { type: 'timeline', title: 'Bryophyte', hl: 'Life Cycle', part: 5, min: 1.75,
    items: [
      ['1', 'Gametophyte', '<b>Haploid</b> · makes gametes'],
      ['2', 'Zygote', 'No meiosis <b>at once</b>'],
      ['3', 'Sporophyte', '<b>Attached</b>, fed by gametophyte'],
      ['4', 'Spores', '<b>Meiosis</b> → haploid spores']
    ],
    note: 'Zygotes do not undergo reduction division immediately. They produce a multicellular sporophyte, which is not free-living but attached to the photosynthetic gametophyte and derives nourishment from it. Some cells of the sporophyte undergo meiosis to form haploid spores, which germinate into gametophytes.' },
  ...pyq({ part: 5, min: 0.5, ex: 'KCET 2019',
    q: 'Plants like <i>Marchantia</i> and <i>Funaria</i> produce gametes by mitosis, because',
    o: ['Plant body is haploid', 'Gametophyte is diploid', 'They are gametophytes', 'They are dioecious'], a: 0,
    x: 'The main plant body is <b>haploid</b>, so gametes form by <b>mitosis</b>.',
    note: '20 seconds.' }),
  { type: 'pts', title: 'Why Bryophytes', hl: 'Matter', part: 5, min: 1.5, fig: 'fig-3-2d', cap: 'NCERT · FIG. 3.2 (d) · SPHAGNUM',
    pts: [
      ['🐦', 'Food for mammals, birds'],
      ['🔥', '<i>Sphagnum</i>: <b>peat</b> = fuel'],
      ['📦', 'Packing: <b>holds water</b>'],
      ['🪨', 'With lichens: <b>first on rocks</b>'],
      ['🌧️', 'Dense mats: <b>stop erosion</b>']
    ],
    note: 'Bryophytes are of little economic importance, but some mosses are food for herbaceous mammals and birds. Sphagnum gives peat used as fuel and as packing material for trans-shipment of living material because it holds water. Mosses with lichens are the first organisms to colonise rocks; they decompose rocks, making the substrate suitable for higher plants. Mosses form dense mats that reduce the impact of falling rain and prevent soil erosion. Question bank 3-marker: mosses are ecologically important, justify.' },

  /* ---------------- Part 6 ---------------- */
  part(6, ['Liverworts: Marchantia, gemmae', 'Mosses: protonema, leafy stage', 'Liverwort vs moss', 'KCET PYQs'], 'Part 6, about nine minutes.'),
  { type: 'fig', title: 'Liverworts:', hl: 'Marchantia', part: 6, min: 1.5, fig: 'fig-3-2ab', cap: 'NCERT · FIG. 3.2 (a, b) · MARCHANTIA',
    pts: [
      ['🍃', 'Thallus <b>dorsiventral</b>'],
      ['🥣', '<b>Gemmae</b> in <b>gemma cups</b>'],
      ['♀♂', 'Archegoniophore · antheridiophore'],
      ['🎯', 'Sporophyte: <b>foot, seta, capsule</b>']
    ],
    note: 'Liverworts grow in moist shady habitats: stream banks, marshy ground, damp soil, tree bark. The thallus of Marchantia is dorsiventral and closely appressed to the substrate. Point to the female thallus (archegoniophore), male thallus (antheridiophore), gemma cups and rhizoids. Sex organs on the same or different thalli. Spores form in the capsule after meiosis.' },
  { type: 'pts', title: 'Gemmae', hl: '= Asexual Buds', part: 6, min: 1,
    pts: [
      ['🟢', 'Green, <b>multicellular</b>'],
      ['🌱', '<b>Asexual</b> buds'],
      ['🏺', 'Form in <b>gemma cups</b>'],
      ['➡️', 'Detach → <b>new plant</b>']
    ],
    note: 'Asexual reproduction in liverworts is by fragmentation of thalli or by gemmae. Gemmae are green, multicellular, asexual buds that develop in small receptacles called gemma cups on the thalli; they detach and germinate into new individuals. Watch for the KCET trap: "unicellular sexual buds" is wrong.' },
  ...pyq({ part: 6, min: 0.5, ex: 'KCET 2025',
    q: 'Statement I: Gemmae are green unicellular sexual buds which develop in gemma cups.<br>Statement II: Protonema develops directly from a spore.',
    o: ['I false, II true', 'Both false', 'Both true', 'I true, II false'], a: 0,
    x: 'Gemmae are <b>multicellular asexual</b> buds, so I is false. Protonema comes directly from a spore: II is true.',
    note: '30 seconds. Underline "unicellular" and "sexual".' }),
  { type: 'fig', title: 'Mosses:', hl: 'Funaria', part: 6, min: 1.5, fig: 'fig-3-2c', cap: 'NCERT · FIG. 3.2 (c) · FUNARIA',
    pts: [
      ['1️⃣', '<b>Protonema</b>: from spore, filamentous'],
      ['2️⃣', '<b>Leafy stage</b>: from secondary protonema'],
      ['🌀', 'Spiral leaves · branched rhizoids'],
      ['🫙', 'Sporophyte <b>more elaborate</b>']
    ],
    note: 'The predominant stage is the gametophyte with two stages. Protonema develops directly from a spore: creeping, green, branched, frequently filamentous. The leafy stage develops from the secondary protonema as a lateral bud: upright slender axes with spirally arranged leaves, multicellular branched rhizoids, and the sex organs at the apex. Vegetative reproduction by fragmentation and budding in the secondary protonema. Sporophyte: foot, seta, capsule; elaborate spore dispersal. Examples: Funaria, Polytrichum, Sphagnum. Question bank diagram: Funaria.' },
  ...pyq({ part: 6, min: 0.5, ex: 'KCET 2026',
    q: 'About <i>Funaria</i>: a) Gametophyte is the dominant plant body. b) Sporophyte has foot, seta and capsule. c) Gemmae are found on the thallus. d) Sporophyte is independent.',
    o: ['a and b', 'a and c', 'b and c', 'c and d'], a: 0,
    x: 'Gemmae are in <b>liverworts</b>; the moss sporophyte is <b>attached</b>. Only a and b are correct.',
    note: '30 seconds.' }),
  { type: 'vs', title: 'Liverwort vs', hl: 'Moss', part: 6, min: 1.5, a: 'Liverwort', b: 'Moss',
    rows: [['Body', '<b>Thalloid</b>, dorsiventral', 'Upright axis, <b>spiral leaves</b>'], ['Asexual', '<b>Gemmae</b>, fragmentation', 'Fragmentation, <b>budding</b>'], ['First stage', 'No protonema', '<b>Protonema</b>'], ['Sporophyte', 'Simpler', '<b>More elaborate</b>'], ['Example', '<i>Marchantia</i>', '<i>Funaria</i>, <i>Sphagnum</i>']],
    note: 'NCERT exercise 9 and question bank 2-marker: differentiate between liverworts and moss. Question bank MCQ: mosses have an intermediate protonema stage that liverworts lack.' },
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Stored food of brown algae?', 'Pigment that makes red algae red?', 'First stage of moss gametophyte?', 'Moss that forms peat?'],
    as: ['<b>Mannitol, laminarin</b>', '<b>r-phycoerythrin</b>', '<b>Protonema</b>', '<b><i>Sphagnum</i></b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Linnaeus classified by?', 'A colonial alga?', 'Anisogamy example?', 'Flagella in green algae?', 'Hydrocolloid of red algae?',
      'Red algae stored food?', 'Brown algae pigment?', 'Female sex organ shape?', 'Asexual buds of Marchantia?', 'Moss leafy stage from?'],
    as: ['Androecium', 'Volvox', 'Eudorina', '2–8, equal, apical', 'Carrageen', 'Floridean starch', 'Fucoxanthin', 'Flask', 'Gemmae', 'Secondary protonema'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 2,
    items: [
      [1, 'Amphibians of the plant kingdom are ____.'],
      [2, 'Drawbacks of the artificial system.'],
      [2, 'Differentiate: liverworts and moss.'],
      [3, 'Algae by fusion of gametes.'],
      [3, 'Draw a labelled diagram of <i>Funaria</i>.'],
      [5, 'Algae are useful to man. Justify.'],
      [5, 'Life cycle of moss.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 3 carries one 1-mark, one 2-mark and one 3-mark question; the 5-mark questions are for practice.' },
  { type: 'summary', title: 'Part 1 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Artificial (<b>Linnaeus</b>) → natural (<b>B & H</b>) → <b>phylogenetic</b>',
      'Algae: <b>thalloid</b>, mostly aquatic',
      'Iso (<i>Spirogyra</i>) · aniso (<i>Eudorina</i>) · oo (<i>Volvox</i>)',
      'Green <b>a, b</b> · starch · <b>2–8</b> flagella',
      'Brown <b>a, c</b> · mannitol · <b>2 lateral</b>',
      'Red <b>a, d</b> · floridean · <b>no</b> flagella',
      'Bryophytes: <b>gametophyte</b> dominant',
      'Liverwort <b>gemmae</b> · moss <b>protonema</b>'
    ],
    note: 'Read the eight lines together. Then close notebooks for Revision Test Part 1.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision Test Part 1 now (30 minutes, 20 marks). Notes, MCQs, PYQs and the question bank for Chapter 3 are in the BAIO app. Tomorrow, Thursday 31 December: Part 2, pteridophytes, gymnosperms and angiosperms.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
