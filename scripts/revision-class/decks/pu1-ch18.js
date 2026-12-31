/* PU-I Biology Chapter 18 (Neural Control and Coordination) with Chapter 1 (The Living World), full revision class
   in ONE hour, before the combined Revision Test (Sat 30 Jan). Same plan as the Chapter 13 deck: seven parts, NCERT
   figures, recall rounds, PYQs, a rapid-fire round. About two-thirds Chapter 18 and one-third Chapter 1, as in the
   test. Facts follow NCERT Biology Class XI, Chapters 18 and 1 (2026-27 reprint). PYQs are the app's own NEET/KCET
   questions (pyq/*.js); the board questions are from the I PUC Biology Question Bank 2026-27. */
const { part, finish, pyq, recall, rapid } = require('../deck-util.js');
const META = {
  chap: 'pu1-ch18', n: 18, name: 'Neural Control and Coordination', part: 'Ch 18 + Ch 1',
  title: 'Neural Control and Coordination + The Living World', sub: 'Chapter 18 and Chapter 1 together in one hour',
  date: '2027-01-30', dateLabel: 'Sat 30 Jan',
  desc: 'Chapter 18 and Chapter 1 in one hour: the human neural system, the neuron, nerve impulse and synapse, the parts of the brain, then nomenclature, taxonomy and the taxonomic categories, with NCERT figures, PYQs and question bank favourites.',
  t1: 'Neural Control', t2: '+ The Living World', big: 96, coverSub: 'Chapter 18 + Chapter 1', coverTag: 'Chapter <b>18</b> + Chapter <b>1</b>', ref: 'NCERT Biology Class XI, Chapters 18 and 1', coverFig: 'fig-18-4',
  chips: ['⏱ 60 min <span>·</span> 7 parts <span>·</span> NCERT diagrams', '🎯 Recall <span>·</span> PYQs <span>·</span> Question bank'],
  next: 'Preparatory Exam · 1 to 6 Feb'
};
const PARTS = [
  { n: 1, title: 'The Human Neural System', ic: '🧠' },
  { n: 2, title: 'Neuron: Structure & Types', ic: '🔌' },
  { n: 3, title: 'Nerve Impulse & Synapse', ic: '⚡' },
  { n: 4, title: 'The Human Brain', ic: '🧩' },
  { n: 5, title: 'Living World & Nomenclature', ic: '🏷️', k: 'PU-I BIOLOGY · CHAPTER 1' },
  { n: 6, title: 'Taxonomic Categories', ic: '🪜', k: 'PU-I BIOLOGY · CHAPTER 1' },
  { n: 7, title: 'Final Round: Exam Practice', ic: '🎯' }
];
const S = [
  { type: 'cover', min: 1, note: 'Welcome. Today two chapters in one hour: Chapter 18, Neural Control and Coordination, and Chapter 1, The Living World, followed by the 30-minute revision test. About two-thirds of the time is Chapter 18, as in the test. Keep a pencil ready for the neuron, synapse and brain diagrams.' },
  { type: 'plan', title: 'Today\'s Class Plan', hl: '60 minutes', min: 0.75, parts: PARTS,
    note: 'Four parts for Chapter 18, two for Chapter 1, then the final round. In the blueprint these two chapters have only 1-mark and 3-mark questions, so definitions, differences and one diagram matter most.' },

  /* ---------------- Part 1 ---------------- */
  part(1, ['Neural and chemical coordination', 'CNS and PNS', 'Afferent and efferent fibres'], 'Part 1, about five minutes.'),
  { type: 'pts', title: 'Neural and Chemical', hl: 'Coordination', part: 1, min: 1.5,
    pts: [
      ['🤝', '<b>Coordination</b>: two or more organs interact and complement each other\'s functions'],
      ['🏃', 'During exercise: more energy and oxygen needed, so <b>respiration, heart beat and blood flow</b> increase'],
      ['⚡', 'Neural system: organised network of <b>point-to-point connections</b> for <b>quick</b> coordination'],
      ['🧪', 'Endocrine system: <b>chemical integration through hormones</b>']
    ],
    note: 'The neural and endocrine systems jointly coordinate and integrate all activities of the organs. Question bank MCQ I.1: quick coordination by point-to-point connections is the neural system.' },
  { type: 'table', title: 'Human', hl: 'Neural System', part: 1, min: 2,
    head: ['Part', 'What it is'],
    rows: [
      ['<b>CNS</b>', '<b>Brain and spinal cord</b>; site of information processing and control'],
      ['<b>PNS</b>', 'All the <b>nerves</b> of the body associated with the CNS'],
      ['<b>Somatic</b> (PNS)', 'Relays impulses from the CNS to <b>skeletal muscles</b>'],
      ['<b>Autonomic</b> (PNS)', 'CNS to <b>involuntary organs and smooth muscles</b>; divided into <b>sympathetic</b> and <b>parasympathetic</b>'],
      ['<b>Visceral</b>', 'Nerves, fibres, ganglia and plexuses between the CNS and the <b>viscera</b>']
    ],
    note: 'Question bank 2-mark III.2 (two divisions of PNS) and III.3 (how the autonomic system is classified); fill-in II.1 (CNS = brain and spinal cord); MCQ I.5 (somatic system to skeletal muscles).' },
  { type: 'vs', title: 'Afferent vs', hl: 'Efferent Fibres', part: 1, min: 1.25, a: 'Afferent fibres', b: 'Efferent fibres',
    rows: [['Direction', 'From <b>tissues/organs to the CNS</b>', 'From the <b>CNS to peripheral tissues/organs</b>'], ['Carry', 'Impulses (sensory input)', '<b>Regulatory</b> impulses'], ['Part of', 'PNS nerve fibres', 'PNS nerve fibres']],
    note: 'Question bank 2-mark III.1 (two types of PNS fibres) and III.10 (functions of afferent and efferent fibres). Afferent: arrive at the CNS; efferent: exit the CNS.' },

  /* ---------------- Part 2 ---------------- */
  part(2, ['Parts of a neuron (Figure 18.1)', 'Multipolar, bipolar, unipolar', 'Myelinated and non-myelinated fibres'], 'Part 2, about six minutes.'),
  { type: 'fig', title: 'Structure of a', hl: 'Neuron', part: 2, min: 2.25, fig: 'fig-18-1', cap: 'NCERT · FIG. 18.1 · STRUCTURE OF A NEURON',
    pts: [
      ['🟣', '<b>Cell body</b>: cytoplasm, cell organelles and granular <b>Nissl\'s granules</b>'],
      ['🌿', '<b>Dendrites</b>: short, repeatedly branched fibres with Nissl\'s granules; carry impulses <b>towards</b> the cell body'],
      ['➖', '<b>Axon</b>: long fibre, branched at the distal end; carries impulses <b>away</b> from the cell body'],
      ['🔘', 'Each branch ends in a <b>synaptic knob</b> with <b>synaptic vesicles</b> containing <b>neurotransmitters</b>']
    ],
    note: 'Question bank 5-mark V.1 (draw the neuron) and VI.2 (identify A to F); 3-mark IV.1 (parts of a neuron); MCQ I.3 (dendrites), I.12 (Nissl\'s granules). The axon carries impulses to a synapse or to a neuro-muscular junction.' },
  { type: 'table', title: 'Three Types', hl: 'of Neurons', part: 2, min: 1.5,
    head: ['Type', 'Axon and dendrites', 'Found in'],
    rows: [
      ['<b>Multipolar</b>', 'One axon, <b>two or more</b> dendrites', '<b>Cerebral cortex</b>'],
      ['<b>Bipolar</b>', 'One axon, <b>one</b> dendrite', '<b>Retina</b> of the eye'],
      ['<b>Unipolar</b>', 'Cell body with <b>one axon only</b>', '<b>Embryonic stage</b>']
    ],
    note: 'Question bank 3-mark IV.5; 2-mark III.4 (unipolar vs multipolar); MCQ I.8 (bipolar neurons in the retina).' },
  { type: 'vs', title: 'Myelinated vs', hl: 'Non-myelinated', part: 2, min: 1.5, a: 'Myelinated fibre', b: 'Non-myelinated fibre',
    rows: [['Schwann cells', 'Form a <b>myelin sheath</b> around the axon', 'Enclose the axon but form <b>no myelin sheath</b>'], ['Gaps', '<b>Nodes of Ranvier</b> between adjacent sheaths', 'No nodes'], ['Found in', '<b>Spinal and cranial nerves</b>', '<b>Autonomous and somatic</b> neural systems']],
    note: 'Question bank 2-mark III.7; MCQ I.6 (Schwann cells, in today\'s test), I.13 and fill-in II.2 (nodes of Ranvier).' },

  /* ---------------- Part 3 ---------------- */
  part(3, ['Resting potential', 'Action potential and conduction (Figure 18.2)', 'Electrical and chemical synapses (Figure 18.3)'], 'Part 3, about thirteen minutes.'),
  { type: 'pts', title: 'Resting Membrane is', hl: 'Polarised', part: 3, min: 2.25,
    pts: [
      ['🚪', 'Ion channels are <b>selectively permeable</b>; at rest the axonal membrane is <b>more permeable to K⁺</b>, nearly <b>impermeable to Na⁺</b>'],
      ['🟦', 'Axoplasm: <b>high K⁺</b> and negatively charged proteins, <b>low Na⁺</b>; outside fluid: low K⁺, <b>high Na⁺</b>'],
      ['🔁', 'Gradients maintained by the <b>sodium-potassium pump</b>: <b>3 Na⁺ out for 2 K⁺ in</b>'],
      ['➕', 'Outer surface <b>positive</b>, inner surface <b>negative</b>: the potential difference is the <b>resting potential</b>']
    ],
    note: 'Neurons are excitable because their membranes are polarised. Question bank 3-mark IV.6 (cause for generation of a nerve impulse); MCQ I.21 (more permeable to K⁺); fill-in II.3 (resting potential). The test has resting vs action potential.' },
  { type: 'fig', title: 'Action Potential:', hl: 'Figure 18.2', part: 3, min: 2.25, fig: 'fig-18-2', cap: 'NCERT · FIG. 18.2 · IMPULSE CONDUCTION THROUGH AN AXON (AT POINTS A AND B)',
    pts: [
      ['⚡', 'Stimulus at A: membrane becomes freely permeable to Na⁺; <b>rapid influx of Na⁺</b>'],
      ['🔄', 'Polarity reversed (outside negative, inside positive): <b>depolarised</b>; this is the <b>action potential = nerve impulse</b>'],
      ['➡️', 'Current flows <b>A to B on the inner surface</b>, <b>B to A on the outer surface</b>; action potential arises at B'],
      ['↩️', 'Na⁺ permeability is short-lived; <b>K⁺ diffuses out</b> and restores the resting potential']
    ],
    note: 'The sequence repeats along the axon, so the impulse is conducted. Question bank MCQ I.15 (action potential from Na⁺ moving ECF to ICF), I.14; fill-in II.12; 5-mark VI.3 (ion channels during conduction).' },
  { type: 'vs', title: 'Resting vs', hl: 'Action Potential', part: 3, min: 1.25, a: 'Resting potential', b: 'Action potential',
    rows: [['When', 'Neuron <b>not conducting</b> an impulse', 'At the site of a <b>stimulus</b>'], ['Charge', 'Outside <b>+</b>, inside <b>−</b> (polarised)', 'Outside <b>−</b>, inside <b>+</b> (depolarised)'], ['Ions', 'More permeable to <b>K⁺</b>', 'Rapid <b>influx of Na⁺</b>']],
    note: 'Question bank 2-mark III.6, in today\'s test.' },
  ...recall({ round: 1, part: 3, min: 1,
    qs: ['Granules in the cell body?', 'Neurons in the retina?', 'Pump ratio of Na⁺ out to K⁺ in?', 'Ion entering at depolarisation?'],
    as: ['<b>Nissl\'s granules</b>', '<b>Bipolar</b>', '<b>3 Na⁺ : 2 K⁺</b>', '<b>Na⁺</b> (influx)'] }),
  { type: 'vs', title: 'Electrical vs', hl: 'Chemical Synapse', part: 3, min: 1.5, a: 'Electrical synapse', b: 'Chemical synapse',
    rows: [['Membranes', 'In <b>very close proximity</b>', 'Separated by a fluid-filled <b>synaptic cleft</b>'], ['Transmission', 'Current flows <b>directly</b> neuron to neuron', 'By <b>neurotransmitters</b>'], ['Speed', '<b>Always faster</b>; rare in our system', 'Slower']],
    note: 'A synapse is formed by the membranes of a pre-synaptic and a post-synaptic neuron. Question bank 2-mark III.9, in today\'s test; 3-mark IV.7, IV.8; 5-mark V.5.' },
  { type: 'fig', title: 'Chemical Synapse:', hl: 'Figure 18.3', part: 3, min: 2.25, fig: 'fig-18-3', cap: 'NCERT · FIG. 18.3 · AXON TERMINAL AND SYNAPSE',
    pts: [
      ['🫧', 'Impulse arrives: <b>synaptic vesicles</b> move to the membrane and fuse with it'],
      ['💧', '<b>Neurotransmitters</b> are released into the <b>synaptic cleft</b>'],
      ['🔑', 'They bind to specific <b>receptors on the post-synaptic membrane</b>; ion channels open'],
      ['⚖️', 'A new potential arises in the post-synaptic neuron: <b>excitatory or inhibitory</b>']
    ],
    note: 'Question bank 3-mark IV.2 (draw axon terminal and synapse, in today\'s test); 5-mark V.3; MCQ I.9 (receptors on the post-synaptic membrane), I.11.' },
  ...pyq({ part: 3, min: 0.5, ex: "KCET 2025",
    q: "Identify the correct sequence as the action potential arrives at the axon terminal:",
    o: ["Axon terminal → post-synaptic membrane → synaptic cleft → synaptic vesicles → post-synaptic neuron", "Axon terminal → synaptic vesicles → post-synaptic membrane → synaptic cleft → post-synaptic neuron", "Axon terminal → synaptic vesicles → synaptic cleft → post-synaptic membrane → post-synaptic neuron", "Axon terminal → synaptic cleft → synaptic vesicles → post-synaptic membrane → post-synaptic neuron"], a: 2, wide: true,
    x: "Vesicles fuse and release neurotransmitters into the <b>cleft</b>; they bind receptors on the <b>post-synaptic membrane</b>.",
    note: "30 seconds." }),

  /* ---------------- Part 4 ---------------- */
  part(4, ['Meninges and the three parts of the brain', 'Forebrain', 'Midbrain, hindbrain and brain stem'], 'Part 4, about thirteen minutes.'),
  { type: 'pts', title: 'The Brain:', hl: 'Command and Control', part: 4, min: 1.5,
    pts: [
      ['🎛️', 'Controls <b>voluntary movements, balance</b> and vital <b>involuntary organs</b> (lungs, heart, kidneys)'],
      ['🌡️', '<b>Thermoregulation</b>, hunger and thirst, <b>circadian rhythms</b>, endocrine glands, behaviour'],
      ['💭', 'Processes vision, hearing, speech, <b>memory, intelligence, emotions</b> and thoughts'],
      ['🛡️', 'Skull, then <b>cranial meninges</b>: <b>dura mater</b> (outer), <b>arachnoid</b> (thin middle), <b>pia mater</b> (inner)']
    ],
    note: 'Question bank 2-mark III.11 (functions of the command and control system); 3-mark IV.11 (cranial meninges, in today\'s test); MCQ I.17 (arachnoid); fill-in II.10.' },
  { type: 'fig', title: 'Sagittal Section', hl: 'of the Brain', part: 4, min: 2.25, fig: 'fig-18-4', cap: 'NCERT · FIG. 18.4 · SAGITTAL SECTION OF THE HUMAN BRAIN',
    pts: [
      ['🔵', '<b>Forebrain</b>: cerebrum, thalamus, hypothalamus'],
      ['🟢', '<b>Midbrain</b>: between thalamus/hypothalamus and pons'],
      ['🟠', '<b>Hindbrain</b>: pons, cerebellum, medulla oblongata'],
      ['🧱', '<b>Brain stem</b>: midbrain + pons + medulla; connects brain and spinal cord']
    ],
    note: 'Question bank 5-mark V.2 (draw the sagittal section). Practise this diagram tonight: label cerebrum, corpus callosum, thalamus, hypothalamus, midbrain, pons, cerebellum, medulla, spinal cord.' },
  { type: 'pts', title: 'Forebrain:', hl: 'Cerebrum', part: 4, min: 1.75,
    pts: [
      ['🧠', 'Major part of the brain; a deep cleft divides it into <b>left and right cerebral hemispheres</b>'],
      ['🌉', 'Hemispheres connected by a tract of nerve fibres: <b>corpus callosum</b>'],
      ['⬛', '<b>Cerebral cortex</b>: folded layer of neuron cell bodies, the <b>grey matter</b>; motor, sensory and <b>association areas</b>'],
      ['⬜', 'Inner myelinated fibre tracts give an opaque <b>white matter</b>']
    ],
    note: 'Association areas: intersensory associations, memory and communication. Question bank fill-ins II.6 (corpus callosum), II.9 (cerebral cortex as grey matter); MCQ I.18.' },
  { type: 'pts', title: 'Thalamus, Hypothalamus', hl: '& Limbic System', part: 4, min: 1.5,
    pts: [
      ['🔀', '<b>Thalamus</b>: wrapped by the cerebrum; major coordinating centre for <b>sensory and motor signalling</b>'],
      ['🌡️', '<b>Hypothalamus</b>: at the base of the thalamus; controls <b>body temperature, eating and drinking</b>'],
      ['💉', 'Hypothalamus has <b>neurosecretory cells</b> that secrete <b>hypothalamic hormones</b>'],
      ['❤️', '<b>Limbic system</b> (amygdala, hippocampus, etc.) with the hypothalamus: <b>sexual behaviour, emotions, motivation</b>']
    ],
    note: 'Question bank MCQ I.2 (hypothalamus, in today\'s test), I.20 (thalamus); fill-in II.7; 2-mark III.12 (components of the limbic system). NEET 2023 asked limbic system and hypothalamus.' },
  { type: 'table', title: 'Midbrain', hl: '& Hindbrain', part: 4, min: 1.75,
    head: ['Part', 'Key points'],
    rows: [
      ['<b>Midbrain</b>', 'Canal: <b>cerebral aqueduct</b>; dorsal side: four lobes, <b>corpora quadrigemina</b>'],
      ['<b>Pons</b>', 'Fibre tracts that <b>interconnect</b> different regions of the brain'],
      ['<b>Cerebellum</b>', 'Very <b>convoluted surface</b> for space for many more neurons'],
      ['<b>Medulla</b>', 'Connected to the spinal cord; centres for <b>respiration, cardiovascular reflexes, gastric secretions</b>']
    ],
    tip: 'Brain stem = <b>midbrain + pons + medulla oblongata</b>',
    note: 'Question bank 3-mark IV.3 (functions of hypothalamus, medulla and cerebral cortex, in today\'s test), IV.10, IV.12; fill-in II.8 (corpora quadrigemina, in today\'s test); MCQ I.4 (brain stem), I.24, I.25.' },
  ...pyq({ part: 4, min: 0.5, ex: "KCET 2022",
    q: "Corpus callosum connects the",
    o: ["Spinal cord with the brain", "Two lobes of cerebellum", "Two cerebral hemispheres", "Cerebrum and cerebellum"], a: 2,
    x: "The <b>corpus callosum</b> is a tract of nerve fibres connecting the two cerebral hemispheres.",
    note: "15 seconds." }),
  ...pyq({ part: 4, min: 0.5, ex: 'KCET 2020',
    q: 'In which part of the human brain is the corpora quadrigemina located?',
    o: ['Forebrain', 'Hindbrain', 'Midbrain', 'Cerebral hemisphere'], a: 2,
    x: 'The dorsal portion of the <b>midbrain</b> has four round swellings, the corpora quadrigemina.',
    note: '15 seconds.' }),
  ...recall({ round: 2, part: 4, min: 0.75,
    qs: ['Middle layer of meninges?', 'Tract joining the hemispheres?', 'Canal through the midbrain?', 'Centre for respiration?'],
    as: ['<b>Arachnoid</b>', '<b>Corpus callosum</b>', '<b>Cerebral aqueduct</b>', '<b>Medulla</b> oblongata'] }),

  /* ---------------- Part 5 ---------------- */
  part(5, ['Diversity and the need for names', 'Binomial nomenclature and its rules', 'Classification, taxonomy, systematics'], 'Part 5, Chapter 1, about eight minutes.'),
  { type: 'pts', title: 'Diversity and', hl: 'Naming', part: 5, min: 1.5,
    pts: [
      ['🌍', 'Known and described species: <b>1.7 to 1.8 million</b>; this is <b>biodiversity</b>'],
      ['🗣️', '<b>Local names</b> vary from place to place, so names must be <b>standardised</b>'],
      ['🏷️', '<b>Nomenclature</b>: naming, so an organism has the same name all over the world'],
      ['🔍', '<b>Identification</b>: describing an organism correctly so we know which organism the name belongs to']
    ],
    note: 'Question bank MCQ I.1 (number of species); fill-ins II.1 (biodiversity), II.2 (nomenclature); 2-mark III.2 (need for classification).' },
  { type: 'pts', title: 'Binomial', hl: 'Nomenclature', part: 5, min: 1.5,
    pts: [
      ['🌱', 'Plants: <b>ICBN</b> (International Code for Botanical Nomenclature)'],
      ['🐾', 'Animals: <b>ICZN</b> (International Code of Zoological Nomenclature)'],
      ['✌️', 'Two components: <b>generic name</b> + <b>specific epithet</b>; given by <b>Carolus Linnaeus</b>'],
      ['🥭', '<i>Mangifera indica</i>: <i>Mangifera</i> = genus, <i>indica</i> = specific epithet']
    ],
    note: 'Scientific names ensure each organism has only one name, not used for any other organism. Question bank MCQ I.2 (Linnaeus, in today\'s test), I.4, I.5; 2-mark III.1.' },
  { type: 'table', title: 'Universal Rules of', hl: 'Nomenclature', part: 5, min: 1.75,
    head: ['Rule', 'What it says'],
    rows: [
      ['<b>1</b>', 'Names are generally in <b>Latin</b> (or Latinised) and written in <b>italics</b>'],
      ['<b>2</b>', 'First word = <b>genus</b>; second word = <b>specific epithet</b>'],
      ['<b>3</b>', 'Handwritten: both words <b>underlined separately</b>; printed: italics'],
      ['<b>4</b>', 'Genus starts with a <b>capital</b> letter; specific epithet with a <b>small</b> letter'],
      ['<b>Author</b>', 'At the end, abbreviated: <i>Mangifera indica</i> <b>Linn.</b> (first described by Linnaeus)']
    ],
    note: 'Question bank 3-mark IV.2 (binomial nomenclature and two rules); 5-mark V.1 (all rules); MCQ I.6, I.8, I.18.' },
  ...pyq({ part: 5, min: 0.5, ex: "KCET 2026",
    q: "With respect to binomial nomenclature, identify the incorrect statement.",
    o: ["Biological names are generally in Latin and written in italics", "The first word represents the specific epithet and the second the genus", "Both words, when handwritten, are separately underlined", "The first word starts with a capital letter, the second with a small letter"], a: 1, wide: true,
    x: "The first word is the <b>genus</b>; the second is the specific epithet.",
    note: "20 seconds." }),
  { type: 'pts', title: 'Taxonomy and', hl: 'Systematics', part: 5, min: 1.75,
    pts: [
      ['🗂️', '<b>Classification</b>: grouping into convenient categories by easily observable characters; the categories are <b>taxa</b>'],
      ['🔬', '<b>Taxonomy</b>: characterisation, identification, classification and nomenclature; based on structure, cell, development and ecology'],
      ['🍚', 'Earliest classifications were based on the <b>uses</b> of organisms (food, clothing, shelter)'],
      ['🌳', '<b>Systematics</b> (Latin <i>systema</i>, Linnaeus\'s <i>Systema Naturae</i>): includes <b>evolutionary relationships</b>']
    ],
    note: 'Question bank 2-mark III.3 (processes basic to taxonomy, in today\'s test), III.4, III.5; 3-mark IV.3 (note on systematics); fill-ins II.3 (taxa), II.5, II.6.' },

  /* ---------------- Part 6 ---------------- */
  part(6, ['The taxonomic hierarchy', 'Species to kingdom with examples', 'Table 1.1: man, housefly, mango, wheat'], 'Part 6, about six minutes.'),
  { type: 'table', title: 'Taxonomic', hl: 'Hierarchy', part: 6, min: 1.75,
    head: ['Category', 'Groups', 'Example'],
    rows: [
      ['<b>Species</b>', 'Lowest category; fundamental similarities', '<i>indica</i>, <i>tuberosum</i>, <i>leo</i>'],
      ['<b>Genus</b>', 'Closely related species', '<i>Solanum</i>: potato and brinjal'],
      ['<b>Family</b>', 'Related genera', 'Solanaceae; Felidae'],
      ['<b>Order</b>', 'Families with a few similar characters', 'Polymoniales; Carnivora'],
      ['<b>Class</b>', 'Related orders', 'Mammalia'],
      ['<b>Phylum / Division</b>', 'Classes (Division for plants)', 'Chordata'],
      ['<b>Kingdom</b>', 'Highest category', 'Animalia, Plantae']
    ],
    tip: 'Going up from species to kingdom, common characters <b>decrease</b>',
    note: 'Figure 1.1 shows these in ascending order. Each category is a unit of classification, a rank, and is called a taxon. Question bank fill-in II.9 (order, in today\'s test); MCQ I.13, I.14, I.15, I.22; 3-mark IV.8; 5-mark V.2.' },
  { type: 'pts', title: 'Examples', hl: 'to Remember', part: 6, min: 1.5,
    pts: [
      ['🦁', '<i>Panthera</i>: lion (<i>P. leo</i>), leopard (<i>P. pardus</i>), tiger (<i>P. tigris</i>); cats are genus <i>Felis</i>'],
      ['🥔', '<i>Solanum</i>: potato (<i>S. tuberosum</i>), brinjal (<i>S. melongena</i>), <i>S. nigrum</i>'],
      ['🌸', 'Solanaceae: <i>Solanum, Petunia, Datura</i>; Convolvulaceae and Solanaceae in order <b>Polymoniales</b>'],
      ['🐒', 'Order <b>Primata</b> (monkey, gorilla, gibbon) and order Carnivora (tiger, cat, dog) in class <b>Mammalia</b>']
    ],
    note: 'Cat and dog: families Felidae and Canidae, both in order Carnivora. Humans: <i>Homo sapiens</i>. Question bank 2-mark III.6 (potato and mango, in today\'s test), III.7, III.8, III.9.' },
  { type: 'table', title: 'Table 1.1:', hl: 'Taxonomic Categories', part: 6, min: 2,
    head: ['', 'Man', 'Housefly', 'Mango', 'Wheat'],
    rows: [
      ['<b>Genus</b>', '<i>Homo</i>', '<i>Musca</i>', '<i>Mangifera</i>', '<i>Triticum</i>'],
      ['<b>Family</b>', 'Hominidae', 'Muscidae', 'Anacardiaceae', 'Poaceae'],
      ['<b>Order</b>', 'Primata', 'Diptera', 'Sapindales', 'Poales'],
      ['<b>Class</b>', 'Mammalia', 'Insecta', 'Dicotyledonae', 'Monocotyledonae'],
      ['<b>Phylum/<br>Division</b>', 'Chordata', 'Arthropoda', 'Angiospermae', 'Angiospermae']
    ],
    note: 'Biological names: <i>Homo sapiens</i>, <i>Musca domestica</i>, <i>Mangifera indica</i>, <i>Triticum aestivum</i>. Question bank 3-mark IV.4 (man, in today\'s test), IV.5, IV.6, IV.7; 5-mark VI.1 (chart); MCQ I.20, I.25.' },
  ...pyq({ part: 6, min: 0.5, ex: 'KCET 2016',
    q: 'In a taxonomic hierarchy, the number of common characters will increase as we go from',
    o: ['Species to Kingdom', 'Kingdom to Species', 'Class to Order', 'Genus to Species'], a: 1,
    x: 'Lower the taxon, more characters its members share: common characters increase from <b>kingdom to species</b>.',
    note: '20 seconds. Careful: options C and D also go downwards, but only B covers the whole hierarchy; NCERT states the rule from species to kingdom.' }),

  /* ---------------- Part 7 ---------------- */
  part(7, ['Rapid fire: 10 questions', 'Question bank favourites', 'Two chapters in eight lines'], 'Part 7, the last six minutes.'),
  ...rapid({ part: 7, min: 1.25,
    qs: ['CNS consists of?', 'Fibres carrying impulses to the CNS?', 'Cells forming myelin?', 'Gap between myelin sheaths?', 'Potential that is the nerve impulse?',
      'Gap at a chemical synapse?', 'Centre for body temperature?', 'Grey matter of the brain?', 'Code for naming plants?', 'Lowest taxonomic category?'],
    as: ['Brain and spinal cord', 'Afferent', 'Schwann cells', 'Node of Ranvier', 'Action potential', 'Synaptic cleft', 'Hypothalamus', 'Cerebral cortex', 'ICBN', 'Species'] }),
  { type: 'board', title: 'Question Bank', hl: 'Favourites', part: 7, min: 1.5,
    items: [
      [2, 'Distinguish between electrical synapse and chemical synapse.'],
      [2, 'Write the scientific name of a) Potato b) Mango.'],
      [3, 'Draw a labelled diagram of axon terminal and synapse.'],
      [3, 'Mention the functions of hypothalamus, medulla oblongata and cerebral cortex.'],
      [3, 'What is binomial nomenclature? Write any two universal rules.'],
      [5, 'Explain the structure of a neuron with a neat labelled diagram.'],
      [5, 'Draw a neat labelled diagram of the sagittal section of the human brain.']
    ],
    note: 'All from the I PUC Biology Question Bank 2026-27: Ch 18 III.9, IV.2, IV.3, V.1, V.2; Ch 1 III.6, IV.2.' },
  { type: 'summary', title: 'Two Chapters in', hl: '8 Lines', part: 7, min: 1,
    items: [
      'CNS = brain + spinal cord; PNS: <b>afferent</b> to, <b>efferent</b> from the CNS; somatic and autonomic',
      'Neuron: cell body (<b>Nissl\'s granules</b>), dendrites, axon, synaptic knob; multipolar, bipolar, unipolar',
      'Resting: outside +, inside −, <b>Na⁺-K⁺ pump</b> (3 out, 2 in) · action potential: <b>Na⁺ influx</b>',
      'Electrical synapse faster; chemical synapse: <b>neurotransmitters</b> across the <b>synaptic cleft</b>',
      'Forebrain: cerebrum, <b>thalamus, hypothalamus</b> · midbrain: <b>corpora quadrigemina</b> · hindbrain: pons, cerebellum, medulla',
      'Nomenclature by <b>ICBN / ICZN</b>; binomial (genus + specific epithet) by <b>Linnaeus</b>',
      'Taxonomy: characterisation, identification, classification, nomenclature · systematics adds <b>evolution</b>',
      'Species → genus → family → order → class → phylum → kingdom: common characters <b>decrease</b>'
    ],
    note: 'Read the eight lines together. Then close notebooks for the revision test.' },
  { type: 'close', min: 1, note: 'Thank the class. Revision test on Chapters 18 and 1 (30 minutes, 20 marks) today, Saturday 30 January. Notes, MCQs, PYQs and the question bank for both chapters are in the BAIO app. Preparatory theory exams from 1 to 6 February: all the best.' }
];
const TOTAL_MIN = finish(PARTS, S);
module.exports = { META, PARTS, SLIDES: S, TOTAL_MIN };
