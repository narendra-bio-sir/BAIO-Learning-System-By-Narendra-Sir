/* PU-I Biology Chapter 8 (Cell: The Unit of Life): one-hour revision class deck.
   Facts follow NCERT Biology Class XI, Chapter 8. PYQs are the app's own transcribed NEET/KCET questions (pyq/pyq-neet.js, pyq/pyq-kcet.js).
   Each slide: type + content + `at` (clock time in the class, m:ss) + `min` (minutes to spend) + `note` (speaker notes).
   Rendered by render.js (1920x1080 JPEGs) and pptx.js (PowerPoint with the notes). */
const PARTS = [
  { n: 1, title: 'The Cell & Cell Theory', from: '0:02', to: '0:07', ic: '🔬' },
  { n: 2, title: 'Prokaryotic Cells', from: '0:07', to: '0:16', ic: '🦠' },
  { n: 3, title: 'Eukaryotic Cell, Membrane & Wall', from: '0:16', to: '0:24', ic: '🧱' },
  { n: 4, title: 'The Endomembrane System', from: '0:24', to: '0:33', ic: '📦' },
  { n: 5, title: 'Mitochondria, Plastids & Ribosomes', from: '0:33', to: '0:42', ic: '⚡' },
  { n: 6, title: 'Cytoskeleton, Cilia & Centrioles', from: '0:42', to: '0:47', ic: '🧵' },
  { n: 7, title: 'Nucleus & Chromosomes', from: '0:47', to: '0:53', ic: '🧬' },
  { n: 8, title: 'Final Round: Exam Practice', from: '0:53', to: '1:00', ic: '🎯' }
];
const part = (n, items, note) => ({ type: 'part', part: n, items, note });  /* times: filled in below */

const S = [
  { type: 'cover', at: '0:00', min: 1, note: 'Welcome. Today: the whole of Chapter 8 in one hour. Every NCERT diagram, the numbers that come in MCQs, real NEET and KCET questions, and the board favourites. Keep a notebook open for the recall rounds.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', at: '0:01', min: 1,
    note: 'Show the eight parts and their times. Tell students there are three recall rounds, a PYQ after most parts, and a rapid-fire round at the end, so they should listen actively.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Who discovered cells', 'The two points of cell theory', 'Sizes and shapes of cells'],
    'Part 1, five minutes. Quick history, cell theory and the cell overview.'),
  { type: 'timeline', title: 'Cell Discovery', hl: 'Timeline', part: 1, min: 1.5,
    items: [
      ['1674', '<b>Leeuwenhoek</b>', 'first <b>live cell</b>'],
      ['1831', 'Robert <b>Brown</b>', '<b>nucleus</b>'],
      ['1838', '<b>Schleiden</b>', 'plants: made of cells'],
      ['1839', '<b>Schwann</b>', 'animals: made of cells'],
      ['1855', '<b>Virchow</b>', '<b>Omnis cellula-e cellula</b>']
    ],
    note: 'Walk the timeline left to right. Stress 1838 and 1839 together (Schleiden botanist, Schwann zoologist). Schwann also noted the thin outer layer of animal cells (plasma membrane) and the cell wall of plant cells. Virchow 1855 completed the theory: cells arise from pre-existing cells. Leeuwenhoek: first to see a live cell.' },
  { type: 'pts', title: 'Cell Theory &', hl: 'Cell Overview', part: 1, min: 1.5,
    pts: [
      ['1️⃣', 'All living things = <b>cells</b> + cell products'],
      ['2️⃣', 'All cells come from <b>pre-existing cells</b>'],
      ['🧬', '<b>Eukaryotic</b>: nuclear membrane · <b>prokaryotic</b>: none'],
      ['NOTE', 'Schleiden & Schwann could not explain <b>new cell formation</b>; Virchow did']
    ],
    note: 'Two postulates of cell theory are a sure 2-mark board question. Every cell has a plasma membrane and cytoplasm, the main arena of cellular activities. Ribosomes are the only non-membrane organelles found in all cells; the centrosome is found only in animal cells.' },
  { type: 'fig', title: 'Cells Differ in', hl: 'Size & Shape', part: 1, min: 1.5, fig: 'fig-8-1', cap: 'NCERT · FIG. 8.1',
    pts: [
      ['🔍', 'Smallest: <b>Mycoplasma</b> 0.3 µm'],
      ['🦠', 'Bacteria: <b>3–5 µm</b>'],
      ['🩸', 'Human RBC: <b>7 µm</b>'],
      ['🥚', 'Largest: <b>ostrich egg</b>'],
      ['🧠', 'Longest: <b>nerve cell</b>']
    ],
    note: 'Shape follows function: RBC round and biconcave, WBC amoeboid, columnar epithelium long and narrow, nerve cell branched and long, tracheid elongated, mesophyll round and oval. Numbers on the left are favourite MCQ facts.' },

  /* ---------------- Part 2 ---------------- */
  part(2, ['Shapes and general features', 'Cell envelope: glycocalyx, wall, membrane', 'Mesosome, flagella, pili, fimbriae', 'Ribosomes and inclusion bodies'],
    'Part 2, nine minutes. The highest-scoring topic for NEET in this chapter.'),
  { type: 'pts', title: 'Prokaryotic Cells', hl: 'at a Glance', part: 2, min: 1.25, fig: 'fig-8-2', cap: 'NCERT · FIG. 8.2',
    pts: [
      ['🦠', 'Bacteria, <b>BGA</b>, mycoplasma, <b>PPLO</b>'],
      ['🔤', '<b>Bacillus</b> · <b>coccus</b> · <b>vibrio</b> · <b>spirillum</b>'],
      ['🧬', 'Naked circular DNA + <b>plasmids</b>'],
      ['NOTE', 'No membrane-bound organelles']
    ],
    note: 'Shapes: bacillus rod, coccus sphere, vibrio comma, spirillum spiral. Ask: which prokaryote has no cell wall? Mycoplasma. Plasmids give traits like antibiotic resistance and are used in biotechnology (Class XII) to monitor bacterial transformation.' },
  { type: 'layers', title: 'Cell Envelope:', hl: '3 Layers', part: 2, min: 1.25,
    items: [
      ['Glycocalyx', 'Loose = <b>slime layer</b> · tough = <b>capsule</b>'],
      ['Cell wall', 'Gives <b>shape</b>, stops bursting'],
      ['Plasma membrane', '<b>Selectively permeable</b>']
    ],
    tip: '<b>Gram +ve</b> take up the stain; <b>Gram −ve</b> do not.',
    note: 'Draw three rings on the board: glycocalyx outside, wall, membrane inside. The three layers act together as one protective unit. KCET asked: thick tough glycocalyx is called? Capsule.' },
  { type: 'pts', title: 'Mesosome &', hl: 'Surface Structures', part: 2, min: 1.25,
    pts: [
      ['🌀', '<b>Mesosome</b>: infolded plasma membrane'],
      ['⚙️', 'Wall formation, <b>DNA replication</b>, <b>respiration</b>'],
      ['〰️', '<b>Flagellum</b>: filament + hook + basal body'],
      ['NOTE', '<b>Pili, fimbriae</b>: attachment, <b>not</b> motility']
    ],
    note: 'Mesosome forms vesicles, tubules and lamellae; it also helps secretion and increases surface area and enzyme content. Chromatophores: pigment-containing membranes in cyanobacteria. Mesosome does the job of mitochondria in bacteria (AIPMT 2014). Bacterial flagellum parts: filament, hook, basal body (KCET 2021). Pili and fimbriae are not for motility: that was a NEET wrong-statement question.' },
  { type: 'pts', title: 'Ribosomes &', hl: 'Inclusion Bodies', part: 2, min: 1.25,
    pts: [
      ['🔘', '<b>70S</b> = 50S + 30S; protein synthesis'],
      ['📿', 'Ribosomes on one mRNA = <b>polysome</b>'],
      ['🫙', '<b>Inclusion bodies</b>: phosphate, cyanophycean, glycogen granules'],
      ['🎈', '<b>Gas vacuoles</b>: blue-green, purple, green bacteria']
    ],
    note: 'Prokaryotic ribosomes are attached to the plasma membrane, about 15 nm by 20 nm. Inclusion bodies store reserve food, are not membrane-bound and lie free in the cytoplasm. Polysome is NOT an inclusion body: AIPMT 2015 asked exactly this.' },
  { type: 'recall', round: 1, part: 2, min: 1,
    qs: ['Name the smallest cell and give its size.', 'What is a thick, tough glycocalyx called?', 'Name the three parts of a bacterial flagellum.', 'Several ribosomes on one mRNA form a ...?'],
    note: 'Give 40 seconds. Students write answers in their notebook. Then go to the next slide.' },
  { type: 'recall', round: 1, part: 2, min: 1, ans: true,
    qs: ['Name the smallest cell and give its size.', 'What is a thick, tough glycocalyx called?', 'Name the three parts of a bacterial flagellum.', 'Several ribosomes on one mRNA form a ...?'],
    as: ['<b>Mycoplasma</b>, about 0.3 µm', '<b>Capsule</b> (a loose one is the slime layer)', '<b>Filament, hook, basal body</b>', '<b>Polysome</b> (polyribosome)'],
    note: 'Students tick their own answers. Ask how many got 4 out of 4.' },
  { type: 'pyq', part: 2, min: 0.75, ex: 'NEET-II 2016',
    q: 'Select the <b>wrong</b> statement.',
    o: ['Cyanobacteria lack flagellated cells', 'Mycoplasma is a wall-less micro-organism', 'Bacterial cell wall is made up of peptidoglycan', 'Pili and fimbriae are mainly involved in motility of bacterial cells'], a: 3,
    note: 'Read the question aloud. 30 seconds to choose.' },
  { type: 'pyq', part: 2, min: 0.75, ans: true, ex: 'NEET-II 2016',
    q: 'Select the <b>wrong</b> statement.',
    o: ['Cyanobacteria lack flagellated cells', 'Mycoplasma is a wall-less micro-organism', 'Bacterial cell wall is made up of peptidoglycan', 'Pili and fimbriae are mainly involved in motility of bacterial cells'], a: 3,
    x: 'Pili, fimbriae: <b>attachment</b>. Motility: <b>flagella</b>.',
    note: 'Answer D. Link back to the surface-structures slide.' },

  /* ---------------- Part 3 ---------------- */
  part(3, ['Plant cell vs animal cell', 'Cell membrane and the fluid mosaic model', 'Passive and active transport', 'Cell wall and middle lamella'],
    'Part 3, eight minutes.'),
  { type: 'figs', title: 'Plant Cell vs', hl: 'Animal Cell', part: 3, min: 1.25,
    figs: [['fig-8-3a', 'NCERT · FIG. 8.3 (a) · PLANT CELL'], ['fig-8-3b', 'NCERT · FIG. 8.3 (b) · ANIMAL CELL']],
    note: 'Let students spot the differences in the two NCERT diagrams before showing the table: cell wall, plastids, large central vacuole in the plant cell; centrioles in the animal cell.' },
  { type: 'table', title: 'Plant Cell vs', hl: 'Animal Cell', part: 3, min: 1,
    head: ['Feature', 'Plant cell', 'Animal cell'],
    rows: [
      ['Cell wall', 'Present', 'Absent'],
      ['Plastids', 'Present', 'Absent'],
      ['Vacuole', 'Large central vacuole', 'Small or absent'],
      ['Centrioles', 'Absent', 'Present']
    ],
    note: 'Two-mark question in boards. NEET-II 2016 asked: large central vacuoles in animal cells is a mismatch.' },
  { type: 'pts', title: 'Cell Membrane:', hl: 'What It Is Made Of', part: 3, min: 1.25, fig: 'fig-8-4', cap: 'NCERT · FIG. 8.4',
    pts: [
      ['🧈', 'Phospholipid <b>bilayer</b> + <b>proteins</b>'],
      ['🔄', '<b>Polar heads</b> out, tails in'],
      ['🩸', 'RBC: <b>52%</b> protein, <b>40%</b> lipid'],
      ['🧷', '<b>Integral</b> buried · <b>peripheral</b> surface']
    ],
    note: 'Point to the figure: sugar chains, peripheral protein, integral protein, cholesterol, phospholipid bilayer. The membrane also has cholesterol and carbohydrates. This is the most asked 5-mark diagram of the chapter.' },
  { type: 'pts', title: 'Fluid Mosaic Model', hl: '& Transport', part: 3, min: 1.25, fig: 'fig-8-4', cap: 'NCERT · FIG. 8.4',
    pts: [
      ['👥', '<b>Singer & Nicolson</b> (1972)'],
      ['🌊', 'Proteins move sideways = <b>fluidity</b>'],
      ['⬇️', '<b>Passive</b>: no energy (osmosis)'],
      ['⬆️', '<b>Active</b>: ATP (<b>Na⁺/K⁺ pump</b>)']
    ],
    note: 'Fluidity is needed for cell growth, intercellular junctions, secretion, endocytosis and cell division. Passive transport goes along the gradient, active against it. Polar molecules cannot cross the non-polar bilayer by themselves and need carrier proteins. Na+/K+ pump is the NCERT example of active transport.' },
  { type: 'pts', title: 'Cell Wall &', hl: 'Middle Lamella', part: 3, min: 0.75,
    pts: [
      ['🌊', 'Algae: <b>cellulose, galactans, mannans</b>, CaCO₃'],
      ['🌳', 'Plants: <b>cellulose, hemicellulose, pectins</b>'],
      ['🌱', '<b>Primary</b> wall grows · <b>secondary</b> inside'],
      ['🔗', '<b>Middle lamella</b> = <b>calcium pectate</b>']
    ],
    note: 'Cell wall: non-living rigid covering in fungi and plants; gives shape, protects, helps cell-to-cell interaction. Middle lamella is calcium pectate and glues neighbouring cells: one-mark board question. Plasmodesmata cross the wall and middle lamella and connect the cytoplasm.' },
  { type: 'pyq', part: 3, min: 0.75, ex: 'KCET 2015',
    q: 'Which of the following sentences is <b>correct</b>?',
    o: ['Cells of all living organisms have a nucleus', 'Both animal and plant cells have a well-defined cell wall', 'In prokaryotes there are no membrane-bound cell organelles', 'Cells are formed de novo from abiotic materials'], a: 2,
    note: '30 seconds. This is also NCERT exercise question 4.' },
  { type: 'pyq', part: 3, min: 0.75, ans: true, ex: 'KCET 2015',
    q: 'Which of the following sentences is <b>correct</b>?',
    o: ['Cells of all living organisms have a nucleus', 'Both animal and plant cells have a well-defined cell wall', 'In prokaryotes there are no membrane-bound cell organelles', 'Cells are formed de novo from abiotic materials'], a: 2,
    x: 'Prokaryotes: <b>no membrane-bound organelles</b>.',
    note: 'Answer C. Go through why each other option is wrong.' },

  /* ---------------- Part 4 ---------------- */
  part(4, ['Which organelles make the endomembrane system', 'RER and SER', 'Golgi: cis and trans faces', 'Lysosomes and vacuoles'],
    'Part 4, nine minutes.'),
  { type: 'layers', title: 'The Endomembrane', hl: 'System', part: 4, min: 1,
    items: [
      ['Included', '<b>ER, Golgi, lysosomes, vacuoles</b>'],
      ['Not included', '<b>Mitochondria, chloroplasts, peroxisomes</b>']
    ],
    tip: 'Remember <b>E-G-L-V</b>: functions coordinated.',
    note: 'KCET 2017 asked which is not part of the endomembrane system: mitochondria.' },
  { type: 'pts', title: 'Endoplasmic', hl: 'Reticulum (ER)', part: 4, min: 1.25, fig: 'fig-8-5', cap: 'NCERT · FIG. 8.5',
    pts: [
      ['🔘', '<b>RER</b>: ribosomes → <b>proteins</b>'],
      ['🔗', 'RER joins <b>outer nuclear membrane</b>'],
      ['🧈', '<b>SER</b>: <b>lipids</b>'],
      ['💊', 'Animal SER: <b>steroid hormones</b>']
    ],
    note: 'ER divides the cytoplasm into luminal (inside ER) and extraluminal compartments. RER is common in cells that secrete proteins. SER: lipids (KCET 2018, AIPMT 2015).' },
  { type: 'pts', title: 'Golgi', hl: 'Apparatus', part: 4, min: 1.25, fig: 'fig-8-6', cap: 'NCERT · FIG. 8.6',
    pts: [
      ['👨‍🔬', '<b>Camillo Golgi</b> (1898)'],
      ['↔️', '<b>Cis</b> forming · <b>trans</b> maturing'],
      ['📦', 'Main job: <b>packaging</b>'],
      ['🍬', 'Makes <b>glycoproteins, glycolipids</b>']
    ],
    note: 'Stacked flat cisternae, 0.5 to 1.0 µm across. Cis face is convex, trans face concave. Material from the ER fuses with the cis face and leaves from the trans face. That is why Golgi is close to the ER.' },
  { type: 'pts', title: 'Lysosomes &', hl: 'Vacuoles', part: 4, min: 1.25,
    pts: [
      ['🧪', '<b>Lysosomes</b>: from Golgi; hydrolytic enzymes'],
      ['✂️', 'Enzymes work at <b>acidic pH</b>'],
      ['💧', '<b>Vacuole</b>: <b>tonoplast</b>; up to <b>90%</b> of plant cell'],
      ['🦠', '<b>Contractile vacuole</b> (Amoeba): osmoregulation']
    ],
    note: 'Lysosomal enzymes: lipases, proteases, carbohydrases. Tonoplast moves ions into the vacuole against the gradient. Protists form food vacuoles. Lysosomes digest carbohydrates, proteins, lipids and nucleic acids. Vacuole contains water, sap, excretory products. Anthocyanin pigments are water-soluble and sit in the vacuole (NEET 2016).' },
  { type: 'recall', round: 2, part: 4, min: 1,
    qs: ['Which Golgi face receives material from the ER?', 'Which ER makes steroidal hormones?', 'Name the membrane around the vacuole.', 'At what pH do lysosomal enzymes work?'],
    note: '40 seconds to write.' },
  { type: 'recall', round: 2, part: 4, min: 1, ans: true,
    qs: ['Which Golgi face receives material from the ER?', 'Which ER makes steroidal hormones?', 'Name the membrane around the vacuole.', 'At what pH do lysosomal enzymes work?'],
    as: ['<b>Cis</b> (forming) face', '<b>Smooth ER</b>', '<b>Tonoplast</b>', '<b>Acidic</b> pH'],
    note: 'Quick check. Move on.' },
  { type: 'pyq', part: 4, min: 0.75, ex: 'KCET 2017',
    q: 'Which one of the following is <b>not</b> included under the endomembrane system?',
    o: ['Endoplasmic reticulum', 'Mitochondria', 'Lysosome', 'Vacuole'], a: 1,
    note: '20 seconds. Easy if they remember E-G-L-V.' },
  { type: 'pyq', part: 4, min: 0.75, ans: true, ex: 'KCET 2017',
    q: 'Which one of the following is <b>not</b> included under the endomembrane system?',
    o: ['Endoplasmic reticulum', 'Mitochondria', 'Lysosome', 'Vacuole'], a: 1,
    x: 'Mitochondria are <b>not</b> coordinated with E-G-L-V.',
    note: 'Answer B.' },

  /* ---------------- Part 5 ---------------- */
  part(5, ['Mitochondria: structure and role', 'Types of plastids', 'Chloroplast structure', 'Ribosomes: 70S and 80S'],
    'Part 5, nine minutes. Two of the biggest board diagrams are here.'),
  { type: 'pts', title: 'Mitochondria:', hl: 'Power Houses', part: 5, min: 1.75, fig: 'fig-8-7', cap: 'NCERT · FIG. 8.7',
    pts: [
      ['📏', 'Sausage-shaped; <b>0.2–1.0 µm</b> wide'],
      ['🧱', 'Inner folds = <b>cristae</b>'],
      ['⚡', '<b>Aerobic respiration</b> → <b>ATP</b>'],
      ['🧬', 'Matrix: <b>circular DNA</b>, <b>70S</b>; fission']
    ],
    note: 'Seen only when stained; length 1.0 to 4.1 µm. Cristae increase the surface area. Label the diagram aloud: outer membrane, inner membrane, inter-membrane space, matrix, crista. Board 5-mark question. Outer and inner compartments.' },
  { type: 'table', title: 'Types of', hl: 'Plastids', part: 5, min: 1.25,
    head: ['Plastid', 'Pigment or store', 'Example or role'],
    rows: [
      ['Chloroplast', 'Chlorophyll', 'Photosynthesis'],
      ['Chromoplast', 'Carotene, xanthophyll', 'Colour'],
      ['Amyloplast', 'Starch', 'Potato'],
      ['Elaioplast', 'Oils, fats', 'Storage'],
      ['Aleuroplast', 'Proteins', 'Storage']
    ],
    tip: 'Amylo-, elaio-, aleuroplast = <b>leucoplasts</b> (colourless).',
    note: 'Plastids are found in all plant cells and in euglenoides. Chromoplasts do not store food (NEET 2013).' },
  { type: 'pts', title: 'Chloroplast', hl: 'Structure', part: 5, min: 1.75, fig: 'fig-8-8', cap: 'NCERT · FIG. 8.8',
    pts: [
      ['🍃', 'Lens-shaped; <b>5–10 µm</b> long'],
      ['🔢', '<b>20–40</b> per mesophyll cell'],
      ['🥞', 'Thylakoid stacks = <b>grana</b>'],
      ['🧬', 'Stroma: DNA, <b>70S</b> ribosomes']
    ],
    note: 'One chloroplast in Chlamydomonas. Stroma lamellae connect grana; chlorophyll is in the thylakoids, whose inside is the lumen. Label: outer membrane, inner membrane, granum, thylakoid, stroma lamella, stroma. Grana formed by stacked thylakoids (AIPMT 2015).' },
  { type: 'vs', title: 'Mitochondria vs', hl: 'Chloroplast', part: 5, min: 1,
    a: 'Mitochondria', b: 'Chloroplast',
    rows: [
      ['Inner membrane', '<b>Cristae</b>', '<b>Thylakoids</b> inside'],
      ['Fluid', '<b>Matrix</b>', '<b>Stroma</b>'],
      ['Job', 'Respiration', 'Photosynthesis'],
      ['Both', 'DNA + 70S', 'DNA + 70S']
    ],
    note: 'Both are semi-autonomous: own DNA and ribosomes, and they divide. NEET 2016 trap: they do contain protein.' },
  { type: 'pts', title: 'Ribosomes:', hl: 'Protein Factories', part: 5, min: 1.25, fig: 'fig-8-9', cap: 'NCERT · FIG. 8.9',
    pts: [
      ['👨‍🔬', '<b>George Palade</b> (1953)'],
      ['🧪', '<b>RNA</b> + protein; <b>no membrane</b>'],
      ['🔵', 'Eukaryotes <b>80S</b> = 60S + 40S'],
      ['🟣', 'Prokaryotes <b>70S</b> = 50S + 30S']
    ],
    note: 'S = Svedberg unit, the sedimentation coefficient. Ask: 60S plus 40S makes 80S, why not 100S? Because S measures sedimentation rate, not mass, so it does not add up.' },
  { type: 'pyq', part: 5, min: 0.75, ex: 'NEET-I 2016',
    q: 'Mitochondria and chloroplasts are: (a) semi-autonomous organelles; (b) formed by division of pre-existing organelles and they contain DNA but <b>lack protein</b> synthesizing machinery. Which is correct?',
    o: ['Both (a) and (b) are false', 'Both (a) and (b) are correct', '(b) is true but (a) is false', '(a) is true but (b) is false'], a: 3,
    note: '40 seconds. Read statement (b) carefully.' },
  { type: 'pyq', part: 5, min: 0.75, ans: true, ex: 'NEET-I 2016',
    q: 'Mitochondria and chloroplasts are: (a) semi-autonomous organelles; (b) formed by division of pre-existing organelles and they contain DNA but <b>lack protein</b> synthesizing machinery. Which is correct?',
    o: ['Both (a) and (b) are false', 'Both (a) and (b) are correct', '(b) is true but (a) is false', '(a) is true but (b) is false'], a: 3,
    x: 'Own <b>70S ribosomes</b> → they make proteins. (b) is false.',
    note: 'Answer D.' },

  /* ---------------- Part 6 ---------------- */
  part(6, ['Cytoskeleton', 'Cilia and flagella: the 9+2 axoneme', 'Centrosome and centrioles'],
    'Part 6, five minutes.'),
  { type: 'pts', title: 'Cytoskeleton &', hl: 'Cilia, Flagella', part: 6, min: 1.75, fig: 'fig-8-10', cap: 'NCERT · FIG. 8.10',
    pts: [
      ['🧵', 'Microtubules, microfilaments, intermediate filaments'],
      ['🚣', '<b>Cilia</b> short · <b>flagella</b> long'],
      ['⭕', 'Axoneme <b>9 + 2</b>'],
      ['🔗', '<b>Radial spokes</b> → central sheath']
    ],
    note: 'Cilia work like oars; both arise from basal bodies. KCET 2020 diagram question: the part joining peripheral doublets to the central sheath is the radial spoke. Peripheral doublets are joined by linkers. Prokaryotic flagella are structurally different.' },
  { type: 'pts', title: 'Centrosome &', hl: 'Centrioles', part: 6, min: 1.25,
    pts: [
      ['🎯', '<b>2 centrioles</b>, perpendicular'],
      ['🎡', '<b>Cartwheel</b>: <b>9 triplets</b>'],
      ['🛞', 'Central <b>hub</b> + radial spokes'],
      ['🧲', 'Basal bodies; <b>spindle fibres</b>']
    ],
    note: 'Centrioles lie in amorphous pericentriolar material; the triplets are tubulin. They form basal bodies of cilia and flagella and the spindle in animal cells. Contrast: axoneme 9 doublets + 2; centriole 9 triplets + 0. Microtubules make spindle fibres, centrioles and cilia (NEET 2016).' },
  { type: 'pyq', part: 6, min: 0.5, ex: 'NEET-I 2016',
    q: 'Microtubules are the constituents of',
    o: ['Centrosome, nucleosome and centrioles', 'Cilia, flagella and peroxisomes', 'Spindle fibres, centrioles and cilia', 'Centrioles, spindle fibres and chromatin'], a: 2,
    note: '20 seconds.' },
  { type: 'pyq', part: 6, min: 0.5, ans: true, ex: 'NEET-I 2016',
    q: 'Microtubules are the constituents of',
    o: ['Centrosome, nucleosome and centrioles', 'Cilia, flagella and peroxisomes', 'Spindle fibres, centrioles and cilia', 'Centrioles, spindle fibres and chromatin'], a: 2,
    x: 'Spindle, centrioles, cilia: all <b>microtubules</b>.',
    note: 'Answer C.' },

  /* ---------------- Part 7 ---------------- */
  part(7, ['Nucleus: envelope, pores, nucleolus', 'Chromatin and chromosomes', 'Four types by centromere position'],
    'Part 7, six minutes.'),
  { type: 'pts', title: 'The', hl: 'Nucleus', part: 7, min: 1.5, fig: 'fig-8-11', cap: 'NCERT · FIG. 8.11',
    pts: [
      ['👨‍🔬', '<b>Robert Brown</b> (1831)'],
      ['🧱', 'Double envelope; <b>perinuclear space</b>'],
      ['🚪', '<b>Nuclear pores</b>: RNA, protein'],
      ['⚫', '<b>Nucleolus</b>: rRNA synthesis']
    ],
    note: 'Chromatin was named by Flemming. Perinuclear space is 10 to 50 nm; the outer membrane continues with the ER and bears ribosomes. Nucleolus has no membrane. Cells without a nucleus: erythrocytes of many mammals and sieve tube cells of plants. Ask: are they living? Nucleoplasm holds nucleolus and chromatin.' },
  { type: 'pts', title: 'Chromatin &', hl: 'Chromosomes', part: 7, min: 1.25, fig: 'fig-8-12', cap: 'NCERT · FIG. 8.12',
    pts: [
      ['🧬', 'Chromatin = DNA + <b>histones</b>'],
      ['📏', 'Human: <b>2 m</b> DNA, <b>46</b> chromosomes'],
      ['📍', '<b>Centromere</b> + <b>kinetochores</b>'],
      ['🔴', 'Secondary constriction → <b>satellite</b>']
    ],
    note: 'Chromatin also has non-histone proteins and RNA. Centromere = primary constriction; kinetochores are discs on its sides. KCET 2019 diagram: the small end piece is the satellite. Chromosomes are visible only in dividing cells.' },
  { type: 'table', title: 'Types of Chromosomes', hl: 'by Centromere', part: 7, min: 1.25, fig: 'fig-8-13', cap: 'NCERT · FIG. 8.13',
    head: ['Type', 'Centromere', 'Arms'],
    rows: [
      ['Metacentric', 'Middle', 'Equal'],
      ['Sub-metacentric', 'Off centre', 'Short + long'],
      ['Acrocentric', 'Near one end', 'Tiny + long'],
      ['Telocentric', 'At the end', 'One arm']
    ],
    note: 'AIPMT 2015: centromere close to one end is acrocentric (not telocentric). This table is a board 3-mark question; draw the four shapes.' },
  { type: 'recall', round: 3, part: 7, min: 1,
    qs: ['Who described the nucleus, and when?', 'What is the space between the two nuclear membranes?', 'Disc-shaped structures beside the centromere are ...?', 'Name two cells that lack a nucleus.'],
    note: '40 seconds.' },
  { type: 'recall', round: 3, part: 7, min: 1, ans: true,
    qs: ['Who described the nucleus, and when?', 'What is the space between the two nuclear membranes?', 'Disc-shaped structures beside the centromere are ...?', 'Name two cells that lack a nucleus.'],
    as: ['<b>Robert Brown</b>, 1831', '<b>Perinuclear space</b> (10–50 nm)', '<b>Kinetochores</b>', '<b>Mammalian RBCs</b> and <b>sieve tube cells</b>'],
    note: 'Last recall round.' },

  /* ---------------- Part 8 ---------------- */
  part(8, ['Numbers to remember', 'Rapid fire: 10 questions', 'Board exam favourites', 'One-slide summary'],
    'Part 8, the final seven minutes.'),
  { type: 'nums', title: 'Numbers to', hl: 'Remember', part: 8, min: 1.25,
    items: [
      ['0.3 µm', 'Mycoplasma'], ['3–5 µm', 'Bacteria'], ['7 µm', 'Human RBC'],
      ['52 · 40%', 'RBC protein · lipid'], ['90%', 'Vacuole volume'], ['0.5–1 µm', 'Golgi cisternae'],
      ['1–4.1 µm', 'Mitochondria length'], ['20–40', 'Chloroplasts / cell'], ['10–50 nm', 'Perinuclear space'],
      ['80S · 70S', 'Ribosomes'], ['9 + 2', 'Axoneme'], ['46 · 2 m', 'Chromosomes · DNA']
    ],
    note: 'Read the twelve numbers once. Students should copy this slide; these come directly as one-mark MCQs.' },
  { type: 'rapid', part: 8, min: 1.5,
    qs: ['Who said "Omnis cellula-e cellula"?', 'Largest isolated single cell?', 'Infoldings of the bacterial plasma membrane?', 'Na⁺/K⁺ pump is an example of?', 'Middle lamella is mainly made of?',
      'Who first saw ribosomes?', 'Subunits of the 80S ribosome?', 'Plastid that stores oils and fats?', 'Arrangement in a centriole?', 'Centromere close to one end?'],
    note: 'Fast round: one question every 8 to 10 seconds. Students answer out loud or in the notebook.' },
  { type: 'rapid', part: 8, min: 1, ans: true,
    qs: ['Who said "Omnis cellula-e cellula"?', 'Largest isolated single cell?', 'Infoldings of the bacterial plasma membrane?', 'Na⁺/K⁺ pump is an example of?', 'Middle lamella is mainly made of?',
      'Who first saw ribosomes?', 'Subunits of the 80S ribosome?', 'Plastid that stores oils and fats?', 'Arrangement in a centriole?', 'Centromere close to one end?'],
    as: ['Rudolf Virchow', 'Ostrich egg', 'Mesosome', 'Active transport', 'Calcium pectate', 'George Palade (1953)', '60S + 40S', 'Elaioplast', '9 triplets (cartwheel)', 'Acrocentric'],
    note: 'Score out of ten. Anyone with ten gets a clap.' },
  { type: 'board', title: 'Board Exam', hl: 'Favourites', part: 8, min: 1.5,
    items: [
      [1, 'Virchow\'s contribution to cell theory.'],
      [1, 'What is a mesosome?'],
      [2, 'State the cell theory.'],
      [2, 'Name the three leucoplasts.'],
      [2, 'RER vs SER.'],
      [5, 'Fluid mosaic model with diagram.'],
      [5, 'Mitochondrion with diagram.'],
      [5, 'Types of chromosomes with diagram.']
    ],
    note: 'In the I PUC Blue Print 2026-27, Chapter 8 carries 21 marks: two 1-mark, two 2-mark and three 5-mark questions, and no 3-mark questions. Diagrams to practise: fluid mosaic model, mitochondrion, chloroplast, 9+2 axoneme, types of chromosomes.' },
  { type: 'summary', title: 'Chapter 8 in', hl: '8 Lines', part: 8, min: 1,
    items: [
      'Cells from <b>pre-existing cells</b>',
      'Prokaryotes: no nuclear membrane, <b>70S</b>, mesosome',
      'Membrane: <b>fluid mosaic</b>, selectively permeable',
      'Endomembrane: <b>ER, Golgi, lysosome, vacuole</b>',
      'Mitochondria, chloroplast: <b>own DNA + 70S</b>',
      'Ribosomes: <b>80S / 70S</b>, no membrane',
      'Cilia <b>9 + 2</b> · centriole <b>9 triplets</b>',
      'Chromosomes typed by <b>centromere</b>'
    ],
    note: 'Read the eight lines together with the class. Homework: draw and label Fig 8.4, 8.7 and 8.13 from memory.' },
  { type: 'close', at: '0:59', min: 1, note: 'Thank the class. Remind them the full notes, MCQs and PYQs for Chapter 8 are in the BAIO app. Next class: Chapter 9, Biomolecules.' }
];

/* fill in clock times from the minutes, so the plan and the dividers always agree */
let t = 0;
const clock = m => Math.floor(m / 60) + ':' + String(Math.round(m % 60)).padStart(2, '0');
S.forEach(s => { if (s.type === 'part') s.min = 0.5; s.at = clock(t); s.t0 = t; t += s.min; });
PARTS.forEach(p => { const i = S.findIndex(s => s.type === 'part' && s.part === p.n), j = S.findIndex((s, k) => k > i && (s.type === 'part' || s.type === 'close'));
  p.from = clock(S[i].t0); p.to = clock(S[j].t0); const mm = c => +c.split(':')[0] * 60 + +c.split(':')[1]; p.mins = mm(p.to) - mm(p.from); });
S.forEach(s => { if (s.part) s.pinfo = PARTS[s.part - 1]; });
module.exports = { PARTS, SLIDES: S, TOTAL_MIN: t };
