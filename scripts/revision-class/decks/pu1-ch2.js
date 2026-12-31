/* PU-I Biology Chapter 2 (Biological Classification), full-chapter revision class in ONE hour, before the
   Revision Test (Wed 27 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT figures, recall rounds, PYQs, a
   rapid-fire round. Facts follow NCERT Biology Class XI, Chapter 2 (2026-27 reprint). PYQs are the app's own NEET/KCET
   questions (pyq/*.js); the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch2', n: 2, name: 'Biological Classification', part: 'Full chapter',
  title: 'Biological Classification · Full Chapter', sub: 'Two and five kingdom classification, Monera, Protista, Fungi, Plantae, Animalia, viruses, viroids, prions and lichens in one hour',
  date: '2027-01-27', dateLabel: 'Wed 27 Jan',
  desc: 'The whole of Chapter 2 in one hour: why the two kingdom system was inadequate, Whittaker\'s five kingdoms, archaebacteria, eubacteria, cyanobacteria and mycoplasma, chrysophytes, dinoflagellates, euglenoids, slime moulds and protozoans, the fungi and their four classes, Plantae and Animalia, viruses, viroids, prions and lichens, with NCERT figures, PYQs and question bank practice. The Revision Test follows.',
  t1: 'Biological', t2: 'Classification', big: 104, coverSub: 'Full Chapter', coverFig: 'fig-2-2',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Ch 6 · Thu 28 Jan'
};
const PARTS = [
  { n: 1, title: 'Two to Five Kingdoms', ic: '🗂️' },
  { n: 2, title: 'Kingdom Monera', ic: '🦠' },
  { n: 3, title: 'Kingdom Protista', ic: '🔬' },
  { n: 4, title: 'Kingdom Fungi', ic: '🍄' },
  { n: 5, title: 'Plantae, Animalia & Viruses', ic: '🧬' },
  { n: 6, title: 'Viroids, Prions & Lichens', ic: '🪨' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today the whole of Chapter 2, Biological Classification, in one hour, followed by the 30-minute revision test. This chapter is examples and names: for every group learn one NCERT example. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Six parts of content, two recall rounds, PYQs, a rapid-fire round and question bank favourites at the end. In the blueprint Chapter 2 has no 5-mark question, so the test has 1-, 2- and 3-mark questions.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Aristotle and Linnaeus', 'Why two kingdoms were not enough', 'Whittaker\'s five kingdoms'], 'Part 1, about eight minutes.'),
  { type: 'timeline', title: 'History of', hl: 'Classification', part: 1, min: 1.5,
    items: [
      ['1', 'Aristotle', 'Earliest scientific attempt: plants as <b>trees, shrubs, herbs</b>; animals with and without <b>red blood</b>'],
      ['2', 'Linnaeus', '<b>Two kingdom</b> system: Plantae and Animalia'],
      ['3', 'Whittaker (1969)', '<b>Five kingdoms</b>: Monera, Protista, Fungi, Plantae, Animalia'],
      ['4', 'Three domains', 'Splits Monera into two domains: a <b>six kingdom</b> classification']
    ],
    note: 'Question bank MCQ I.1 (Linnaeus: two kingdom), I.2 (Whittaker). The three-domain system is only mentioned in NCERT; details in higher classes.' },
  { type: 'pts', title: 'Two Kingdoms Were', hl: 'Inadequate', part: 1, min: 2,
    pts: [
      ['🤝', 'No distinction between <b>eukaryotes and prokaryotes</b>, unicellular and multicellular'],
      ['🌿', 'Photosynthetic (green algae) and non-photosynthetic (<b>fungi</b>) placed together'],
      ['🧱', '“Plants” grouped only because all had a <b>cell wall</b>: bacteria, blue-green algae, fungi, mosses, ferns'],
      ['🧪', 'Fungal wall has <b>chitin</b>; green plants have <b>cellulose</b>']
    ],
    note: 'Question bank 2-mark III.1: two kingdom classification was found inadequate; substantiate. A large number of organisms did not fall into either category. Chlamydomonas and Spirogyra were placed together under algae.' },
  { type: 'table', title: 'Five Kingdoms:', hl: 'Table 2.1', part: 1, min: 2.5,
    head: ['Kingdom', 'Cell · wall · nutrition'],
    rows: [
      ['<b>Monera</b>', '<b>Prokaryotic</b>; noncellulosic wall (polysaccharide + amino acid); auto- and heterotrophic'],
      ['<b>Protista</b>', 'Eukaryotic; wall in some; <b>cellular</b>; photosynthetic and heterotrophic'],
      ['<b>Fungi</b>', 'Eukaryotic; wall with <b>chitin</b>; multicellular/loose tissue; saprophytic/parasitic'],
      ['<b>Plantae</b>', 'Eukaryotic; <b>cellulose</b> wall; tissue/organ; photosynthetic'],
      ['<b>Animalia</b>', 'Eukaryotic; <b>no wall</b>; tissue/organ/organ system; holozoic']
    ],
    tip: 'Whittaker\'s criteria: <b>cell structure, body organisation, mode of nutrition, reproduction, phylogenetic relationships</b>',
    note: 'Question bank 2-mark III.2 (criteria); 5-mark VI.2 (identify the kingdom from characters: exactly this table). MCQ I.3 asks the main basis: of its four options, only mode of nutrition is one of Whittaker\'s criteria. NEET 2026 asked the criteria; KCET 2026: multicellular heterotrophic eukaryote with chitin wall is Fungi.' },
  ...pyq({ part: 1, min: 0.75, ex: 'KCET 2026',
    q: 'Organism X is a multicellular, heterotrophic eukaryote with a chitinous cell wall. Its kingdom is',
    o: ['Monera', 'Animalia', 'Protista', 'Fungi'], a: 3,
    x: 'A <b>chitin</b> cell wall with heterotrophic nutrition is the mark of <b>Fungi</b> (Table 2.1).',
    note: '20 seconds.' }),

  /* ---------------- Part 2 ---------------- */
  part(2, ['Shapes and nutrition of bacteria', 'Archaebacteria and eubacteria', 'Reproduction; mycoplasma'], 'Part 2, about ten minutes.'),
  { type: 'fig', title: 'Kingdom Monera:', hl: 'Bacteria', part: 2, min: 2, fig: 'fig-2-1', cap: 'NCERT · FIG. 2.1 · BACTERIA OF DIFFERENT SHAPES',
    pts: [
      ['🦠', 'Bacteria: <b>sole members</b> of Monera; most abundant; almost everywhere'],
      ['🔵', '<b>Coccus</b> (spherical), <b>Bacillus</b> (rod), <b>Vibrium</b> (comma), <b>Spirillum</b> (spiral)'],
      ['🌋', 'Even in hot springs, deserts, snow, deep oceans'],
      ['🧪', 'Most extensive <b>metabolic diversity</b>; most are heterotrophs']
    ],
    note: 'Question bank 2-mark III.3 (classify bacteria by shape); 3-mark IV.1 (bacteria occur almost everywhere). RE-NEET 2026 and KCET 2025 both matched shapes with names.' },
  { type: 'table', title: 'Archaebacteria:', hl: 'Three Groups', part: 2, min: 2,
    head: ['Group', 'Habitat'],
    rows: [
      ['<b>Halophiles</b>', 'Extreme <b>salty</b> areas'],
      ['<b>Thermoacidophiles</b>', '<b>Hot springs</b>'],
      ['<b>Methanogens</b>', '<b>Marshy</b> areas; <b>gut of ruminants</b> (cows, buffaloes): <b>methane (biogas)</b> from dung']
    ],
    tip: 'They survive harsh habitats because of a <b>different cell wall structure</b>',
    note: 'Question bank 3-mark IV.2 and IV.3; fill-ins II.4 to II.6; MCQ I.5, I.6, I.8. NEET 2017: extreme saline: archaebacteria. NEET-I 2016: biogas from dung: methanogens.' },
  { type: 'fig', title: 'Eubacteria:', hl: 'Cyanobacteria', part: 2, min: 2.25, fig: 'fig-2-2', cap: 'NCERT · FIG. 2.2 · A FILAMENTOUS BLUE-GREEN ALGA, NOSTOC',
    pts: [
      ['🧱', 'Eubacteria: <b>rigid cell wall</b>; a flagellum if motile'],
      ['🟢', 'Blue-green algae: <b>chlorophyll&nbsp;a</b>; autotrophs; <b>gelatinous sheath</b>'],
      ['🌊', 'Form <b>blooms</b> in polluted water'],
      ['🧷', 'Fix N₂ in <b>heterocysts</b>: <b>Nostoc, Anabaena</b>']
    ],
    note: 'Question bank 3-mark IV.4 (cyanobacteria, in today\'s test); fill-in II.9 (heterocysts, in today\'s test); 2-mark III.33 (blooms, in today\'s test). NEET 2013: specialised nitrogen-fixing cells in Nostoc are heterocysts.' },
  { type: 'pts', title: 'More', hl: 'Bacteria', part: 2, min: 2,
    pts: [
      ['⚗️', '<b>Chemosynthetic autotrophs</b>: oxidise nitrates, nitrites, ammonia; recycle N, P, Fe, S'],
      ['🥛', '<b>Heterotrophic</b> bacteria: most abundant; decomposers; curd, antibiotics, N₂ fixation in legume roots'],
      ['🤒', 'Diseases: <b>cholera, typhoid, tetanus, citrus canker</b>'],
      ['➗', 'Reproduce by <b>fission</b>; spores; primitive <b>DNA transfer</b>']
    ],
    tip: '<b>Mycoplasma</b>: no cell wall; smallest living cells; survive without oxygen; pathogenic',
    note: 'Question bank 2-mark III.5 (chemosynthetic bacteria), 3-mark IV.5 (reproduction); 5-mark V.1 to V.3. MCQ I.10 (Mycoplasma, in today\'s test). NEET 2017 and KCET 2025 asked mycoplasma.' },
  ...pyq({ part: 2, min: 0.75, ex: "KCET 2025",
    q: "The cell-wall-less prokaryote among the following is",
    o: ["Cyanobacteria", "Mycoplasma", "Bacteria", "Blue-green algae"], a: 1,
    x: "<b>Mycoplasma</b> completely lack a cell wall; they are the smallest living cells.",
    note: "15 seconds." }),

  /* ---------------- Part 3 ---------------- */
  part(3, ['Features of Protista', 'Chrysophytes, dinoflagellates, euglenoids, slime moulds', 'Four groups of protozoans'], 'Part 3, about nine minutes.'),
  { type: 'pts', title: 'Kingdom', hl: 'Protista', part: 3, min: 1.5,
    pts: [
      ['🔬', 'All <b>single-celled eukaryotes</b>; boundaries not well defined'],
      ['💧', 'Primarily <b>aquatic</b>; a link with plants, animals and fungi'],
      ['🧫', 'Well-defined nucleus, membrane-bound organelles; some with <b>flagella or cilia</b>'],
      ['🔁', 'Reproduce asexually and sexually by <b>cell fusion and zygote formation</b>']
    ],
    note: 'Question bank 2-mark III.12 (how protists reproduce); 5-mark V.4. MCQ I.14 and I.15. NEET-I 2016: chrysophytes, euglenoids, dinoflagellates and slime moulds are Protista.' },
  { type: 'fig', title: 'Protists:', hl: 'Four Examples', part: 3, min: 2, fig: 'fig-2-4', cap: 'NCERT · FIG. 2.4 · (a) DINOFLAGELLATES (b) EUGLENA (c) SLIME MOULD (d) PARAMOECIUM',
    pts: [
      ['🐚', '<b>Chrysophytes</b>: diatoms, desmids; silica walls; <b>diatomaceous earth</b>'],
      ['🔴', '<b>Dinoflagellates</b>: cellulose plates, 2 flagella; <b>Gonyaulax</b>: red tides'],
      ['🌱', '<b>Euglenoids</b>: <b>pellicle</b>, no wall; photosynthetic, heterotrophic in dark'],
      ['🟫', '<b>Slime moulds</b>: saprophytic; <b>plasmodium</b>; resistant spores']
    ],
    note: 'Question bank 5-mark V.5 to V.8 (one note each), VI.6 (identify the protist). Diatoms are the chief producers in the oceans (NEET 2018). Euglenoid pigments are identical to those of higher plants. Diatomaceous earth is used in polishing and filtration of oils and syrups (in today\'s test).' },
  { type: 'table', title: 'Protozoans:', hl: 'Four Groups', part: 3, min: 2.25,
    head: ['Group', 'Feature · example'],
    rows: [
      ['<b>Amoeboid</b>', '<b>Pseudopodia</b>; Amoeba; parasite <b>Entamoeba</b>; marine forms with silica shells'],
      ['<b>Flagellated</b>', 'Flagella; free-living or parasitic; <b>Trypanosoma</b>: sleeping sickness'],
      ['<b>Ciliated</b>', 'Thousands of <b>cilia</b>; a <b>gullet</b>; <b>Paramoecium</b>'],
      ['<b>Sporozoans</b>', 'Infectious spore-like stage; <b>Plasmodium</b>: malaria']
    ],
    tip: 'All protozoans are <b>heterotrophs</b>: predators or parasites; primitive relatives of animals',
    note: 'Question bank 3-mark IV.7 to IV.10; 5-mark V.9; MCQ I.17, I.19 (in today\'s test), I.20 (gullet: ciliated), I.21. KCET 2019: Trypanosoma causes sleeping sickness.' },
  ...pyq({ part: 3, min: 0.75, ex: "KCET 2019",
    q: "Which protozoan parasite causes sleeping sickness?",
    o: ["Entamoeba", "Trypanosoma", "Plasmodium", "Leishmania"], a: 1,
    x: "The flagellated protozoan <b><i>Trypanosoma</i></b> causes sleeping sickness.",
    note: "15 seconds." }),
  ...recall({ round: 1, part: 3, min: 1.25,
    qs: ['Archaebacteria of hot springs?', 'N₂-fixing cells of Nostoc?', 'Protein layer of euglenoids?', 'Protozoan with a gullet?'],
    as: ['<b>Thermoacidophiles</b>', '<b>Heterocysts</b>', '<b>Pellicle</b>', '<b>Ciliated</b> (Paramoecium)'] }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Fungal body and nutrition', 'Reproduction and the sexual cycle', 'Four classes of fungi'], 'Part 4, about nine minutes.'),
  { type: 'pts', title: 'Kingdom', hl: 'Fungi', part: 4, min: 2,
    pts: [
      ['🧵', 'Filamentous (except <b>yeast</b>): <b>hyphae</b> → <b>mycelium</b>; <b>coenocytic</b> or septate'],
      ['🧱', 'Cell wall of <b>chitin</b> and polysaccharides'],
      ['🍞', '<b>Saprophytes</b>, <b>parasites</b>, or symbionts: <b>lichens</b>, <b>mycorrhiza</b>'],
      ['💊', 'Yeast: bread, beer · <b>Penicillium</b>: antibiotics · <b>Puccinia</b>: wheat rust']
    ],
    note: 'Question bank 3-mark IV.12 (fungal body), IV.13 (fungi are heterotrophic, in today\'s test); 5-mark V.10. NEET-I 2016: chitin in the fungal wall; NEET-II 2016: fungi do not have a purely cellulosic wall.' },
  { type: 'timeline', title: 'Fungi:', hl: 'Sexual Cycle', part: 4, min: 1.75,
    items: [
      ['1', 'Plasmogamy', 'Fusion of <b>protoplasms</b> of two motile or non-motile gametes'],
      ['2', 'Dikaryon', 'In ascomycetes and basidiomycetes: <b>n + n</b> stage (dikaryophase)'],
      ['3', 'Karyogamy', 'Fusion of the <b>two nuclei</b>'],
      ['4', 'Meiosis', 'In the zygote: <b>haploid spores</b>, in fruiting bodies']
    ],
    note: 'Question bank 3-mark IV.14 (sexual cycle); 5-mark V.11. Vegetative: fragmentation, fission, budding; asexual spores: conidia, sporangiospores, zoospores; sexual spores: oospores, ascospores, basidiospores. RE-NEET 2026 matched plasmogamy, karyogamy and meiosis.' },
  { type: 'fig', title: 'Four Classes of', hl: 'Fungi', part: 4, min: 2.75, fig: 'fig-2-5', cap: 'NCERT · FIG. 2.5 · FUNGI: (a) MUCOR (b) ASPERGILLUS (c) AGARICUS',
    pts: [
      ['🫧', '<b>Phycomycetes</b>: aseptate, coenocytic; zoospores; zygospore: <b>Mucor, Rhizopus, Albugo</b>'],
      ['🧫', '<b>Ascomycetes</b> (sac fungi): conidia, ascospores in asci: <b>Aspergillus, Neurospora</b>, yeast'],
      ['🍄', '<b>Basidiomycetes</b>: no asexual spores; basidiospores: <b>Agaricus, Ustilago, Puccinia</b>'],
      ['❓', '<b>Deuteromycetes</b> (imperfect): only asexual; <b>Alternaria, Trichoderma</b>']
    ],
    note: 'Basis of division: morphology of the mycelium, mode of spore formation and fruiting bodies. Question bank 5-mark V.12 to V.15, VI.3 to VI.5; MCQ I.22 (deuteromycetes), I.25 (Albugo, in today\'s test); 2-mark III.23 (Puccinia and Rhizopus, in today\'s test). Neurospora is used in biochemical and genetic work; morels and truffles are edible. NEET 2024 matched Rhizopus, Ustilago, Puccinia, Agaricus.' },
  ...pyq({ part: 4, min: 0.75, ex: "KCET 2020",
    q: "Match: 1. Phycomycetes 2. Ascomycetes 3. Basidiomycetes 4. Deuteromycetes with p. <i>Penicillium</i> q. <i>Alternaria</i> r. <i>Albugo</i> s. <i>Puccinia</i>",
    o: ["1-p, 2-s, 3-r, 4-q", "1-q, 2-p, 3-s, 4-r", "1-r, 2-p, 3-q, 4-s", "1-r, 2-p, 3-s, 4-q"], a: 3,
    x: "<i>Albugo</i> phycomycete, <i>Penicillium</i> ascomycete, <i>Puccinia</i> basidiomycete, <i>Alternaria</i> deuteromycete.",
    note: "20 seconds." }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Kingdom Plantae', 'Kingdom Animalia', 'Viruses'], 'Part 5, about nine minutes.'),
  { type: 'vs', title: 'Plantae vs', hl: 'Animalia', part: 5, min: 2, a: 'Plantae', b: 'Animalia',
    rows: [['Nutrition', '<b>Chlorophyll</b>; a few partly heterotrophic: <b>Bladderwort, Venus fly trap</b>, parasite <b>Cuscuta</b>', '<b>Holozoic</b>: ingestion; depend on plants'], ['Cell wall', 'Mainly <b>cellulose</b>', '<b>Absent</b>'], ['Feature', '<b>Alternation of generations</b>', 'Food stored as <b>glycogen or fat</b>; most move']],
    note: 'Plantae includes algae, bryophytes, pteridophytes, gymnosperms and angiosperms (Chapter 3); animal phyla in Chapter 4. Animals follow a definite growth pattern; higher forms have elaborate sensory and neuromotor mechanisms.' },
  { type: 'timeline', title: 'Viruses:', hl: 'Discovery', part: 5, min: 1.5,
    items: [
      ['1', 'Ivanowsky (1892)', 'Mosaic disease of tobacco; microbes smaller than bacteria'],
      ['2', 'Beijerinck (1898)', 'Named “virus”; <b>Contagium vivum fluidum</b>'],
      ['3', 'Stanley (1935)', 'Viruses can be <b>crystallised</b>; crystals mostly protein'],
      ['4', 'Diener (1971)', 'Discovered <b>viroids</b>']
    ],
    note: 'Question bank MCQ I.26 to I.29. KCET 2021: Contagium vivum fluidum was given by Beijerinck. Virus means venom or poisonous fluid; viruses are obligate parasites, inert outside the host.' },
  { type: 'fig', title: 'Structure of', hl: 'Viruses', part: 5, min: 2.75, fig: 'fig-2-6', cap: 'NCERT · FIG. 2.6 · (a) TOBACCO MOSAIC VIRUS (b) BACTERIOPHAGE',
    pts: [
      ['🧬', 'Nucleoprotein: <b>RNA or DNA</b>, never both; genetic material is infectious'],
      ['🌿', 'Plant viruses: <b>ssRNA</b>; bacteriophages: usually <b>dsDNA</b>'],
      ['🛡️', '<b>Capsid</b> of <b>capsomeres</b>, helical or polyhedral, protects the nucleic acid'],
      ['🤒', 'Mumps, small pox, herpes, influenza, <b>AIDS</b>; plants: mosaic, leaf curling, yellowing']
    ],
    note: 'Question bank 2-mark III.24 (draw a bacteriophage, in today\'s test), III.25 to III.27; 3-mark IV.15 and IV.16; 5-mark V.16 and VI.1 (capsid, capsomeres). Bacteriophage labels: head, collar, sheath, tail fibres. AIPMT 2014: TMV shows coiled RNA and capsomeres.' },

  /* ---------------- Part 6 ---------------- */
  part(6, ['Viroids', 'Prions', 'Lichens'], 'Part 6, about six minutes.'),
  { type: 'vs', title: 'Viroids vs', hl: 'Prions', part: 6, min: 1.75, a: 'Viroids', b: 'Prions',
    rows: [['Made of', '<b>Free RNA</b>, no protein coat; low molecular weight', '<b>Abnormally folded protein</b>'], ['Size', '<b>Smaller</b> than viruses', 'Similar to viruses'], ['Disease', '<b>Potato spindle tuber</b> disease', '<b>BSE</b> (mad cow) in cattle; <b>CJD</b> in humans']],
    note: 'Question bank 2-mark III.28 (viruses vs viroids, in today\'s test), III.29; 3-mark IV.17, IV.18, IV.21. NEET 2017 and NEET 2020: viroids are free RNA without a protein coat. RE-NEET 2026: mad cow disease is caused by prions.' },
  { type: 'layers', title: 'Lichens:', hl: 'Algae + Fungi', part: 6, min: 1.5,
    items: [
      ['Phycobiont', 'Algal partner, <b>autotrophic</b>: prepares food for the fungus'],
      ['Mycobiont', 'Fungal partner, <b>heterotrophic</b>: shelter, absorbs minerals and water'],
      ['Indicator', 'Very good <b>pollution indicators</b>: do not grow in polluted areas']
    ],
    note: 'Question bank 3-mark IV.19 (lichens, in today\'s test); 2-mark III.30 and III.31. In the five kingdom system there is no mention of lichens, viruses, viroids and prions. AIPMT 2014: luxuriant lichens mean the location is not polluted.' },
  ...pyq({ part: 6, min: 0.75, ex: "KCET 2022",
    q: "Bovine spongiform encephalopathy is caused by",
    o: ["Fungi", "Viroids", "Prions", "Virus"], a: 2,
    x: "BSE (mad cow disease) is caused by <b>prions</b>, abnormally folded proteins.",
    note: "15 seconds." }),
  ...recall({ round: 2, part: 6, min: 1,
    qs: ['Fungal wall material?', 'Class of Albugo?', 'Who crystallised viruses?', 'Algal partner of a lichen?'],
    as: ['<b>Chitin</b>', '<b>Phycomycetes</b>', '<b>W.M. Stanley</b> (1935)', '<b>Phycobiont</b>'] }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'One-slide summary'], 'Part 7, the final round.'),
  ...rapid({ part: 7, min: 1.5,
    qs: ['Five kingdoms proposed by?', 'Comma-shaped bacteria?', 'Biogas archaebacteria?', 'Red tides caused by?', 'Malarial parasite?',
      'Bread mould?', 'Imperfect fungi?', 'Bacteriophage nucleic acid?', 'Potato spindle tuber disease?', 'Mad cow disease?'],
    as: ['R.H. Whittaker', 'Vibrio', 'Methanogens', 'Gonyaulax', 'Plasmodium', 'Rhizopus', 'Deuteromycetes', 'dsDNA', 'Viroid', 'Prion'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [1, 'Nostoc and Anabaena fix nitrogen in specialised cells called ____.'],
      [2, 'Two kingdom classification was found inadequate. Substantiate.'],
      [2, 'Draw a labelled diagram of bacteriophage.'],
      [3, 'What is diatomaceous earth? List its uses.'],
      [3, 'Write a note on lichens.'],
      [5, 'Write a note on protozoans.'],
      [5, 'Write the salient features of kingdom Protista.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27. In the blueprint Chapter 2 has no 5-mark question, but the 5-mark notes cover the 2- and 3-mark questions.' },
  { type: 'summary', title: 'Chapter 2 in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'Linnaeus: 2 kingdoms; <b>Whittaker (1969)</b>: Monera, Protista, Fungi, Plantae, Animalia',
      'Bacteria: cocci, bacilli, vibrio, spirilla; archaebacteria: <b>halophiles, thermoacidophiles, methanogens</b>',
      'Cyanobacteria: chlorophyll a, <b>heterocysts</b> (Nostoc, Anabaena); <b>mycoplasma</b>: no wall',
      'Protista: chrysophytes (diatoms), dinoflagellates (<b>Gonyaulax</b>), euglenoids, slime moulds',
      'Protozoans: amoeboid, flagellated (<b>Trypanosoma</b>), ciliated (<b>Paramoecium</b>), sporozoans (<b>Plasmodium</b>)',
      'Fungi: <b>chitin</b>; phyco-, asco-, basidio-, deuteromycetes',
      'Viruses: RNA or DNA + <b>capsid</b>; Ivanowsky, Beijerinck, Stanley',
      'Viroid: free RNA · prion: misfolded protein · lichen: <b>phycobiont + mycobiont</b>'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision test (30 minutes, 20 marks) today, Wednesday 27 January. Notes, MCQs, PYQs and the question bank for Chapter 2 are in the BAIO app. Next class, Thursday 28 January: Chapter 6, Anatomy of Flowering Plants.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
