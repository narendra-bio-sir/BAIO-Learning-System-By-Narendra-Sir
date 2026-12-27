# I PUC Ch 18 Neural Control and Coordination: Special Edition notes, keyed by NCERT page number.
# NCERT 2026-27 dropped reflex action and sensory reception (eye, ear): those PYQs sit on the first page with a note.
SKIP = []
NOPYQ = [237, 238]
MOVE = {'n2016a-33': 230, 'a2015-10': 230, 'n2016b-82': 230}
SEC = {230: 'Introduction', 231: '18.1 Neural system · 18.2 Human neural system · 18.3 Neuron', 232: '18.3 Neuron (Figure 18.1) · 18.3.1 Generation and conduction of nerve impulse',
       233: '18.3.1 Resting and action potential (Figure 18.2)', 234: '18.3.2 Transmission of impulses (Figure 18.3)', 235: '18.3.2 Synapses · 18.4 Central neural system (Figure 18.4)',
       236: '18.4.1 Forebrain · 18.4.2 Midbrain · 18.4.3 Hindbrain', 237: 'Summary · Exercises', 238: 'Exercises'}
NOTES = {
 230: [{'h': 'Coordination', 'c': 't', 'b': ['Organs interact so their functions complement each other', 'Neural system: rapid, point-to-point', 'Endocrine system: chemical, via hormones']},
       {'warn': 'PYQs below on the eye and ear are from topics no longer in NCERT 2026-27. Keep them for NEET/KCET revision.'}],
 231: [{'h': 'Neural system', 'c': 't', 'tb': [['Hydra', 'network of neurons'], ['Insects', 'brain + ganglia + neural tissues'], ['Vertebrates', 'most developed']]},
       {'h': 'Human neural system', 'c': 'p', 'tb': [['CNS', '<b>brain</b> + <b>spinal cord</b>: processing and control'], ['PNS', 'nerves of the body']]},
       {'h': 'PNS fibres', 'c': 'o', 'tb': [['Afferent', 'tissues → CNS'], ['Efferent', 'CNS → tissues']], 'tip': 'PNS = somatic (to skeletal muscles) + autonomic (to involuntary organs; sympathetic + parasympathetic); visceral nervous system links CNS and viscera'}],
 232: [{'h': 'Neuron (Fig 18.1)', 'c': 't', 'b': ['Cell body: cytoplasm with <b>Nissl\'s granules</b>', 'Dendrites: impulses <b>toward</b> cell body', 'Axon: impulses <b>away</b>; ends in <b>synaptic knob</b> with vesicles of <b>neurotransmitters</b>']},
       {'h': 'Types', 'c': 'p', 'tb': [['Multipolar', '1 axon, ≥ 2 dendrites; cerebral cortex'], ['Bipolar', '1 axon, 1 dendrite; retina'], ['Unipolar', 'cell body + 1 axon; embryonic stage']]},
       {'h': 'Axons', 'c': 'o', 'tb': [['Myelinated', '<b>Schwann cells</b> form myelin sheath; gaps = <b>nodes of Ranvier</b>; spinal and cranial nerves'], ['Non-myelinated', 'Schwann cells without myelin; autonomic and somatic systems']]}],
 233: [{'h': 'Resting potential', 'c': 't', 'b': ['Membrane more permeable to <b>K⁺</b>, nearly impermeable to Na⁺', 'Axoplasm: high K⁺, low Na⁺; fluid outside: opposite', '<b>Sodium-potassium pump</b>: 3 Na⁺ out, 2 K⁺ in', 'Outer surface positive, inner negative → <b>polarised</b>']},
       {'h': 'Action potential (Fig 18.2)', 'c': 'p', 'b': ['Stimulus → membrane freely permeable to <b>Na⁺</b>', 'Na⁺ rushes in → outer negative, inner positive → <b>depolarised</b>', 'Electrical potential at that site = action potential = <b>nerve impulse</b>'], 'tip': 'K⁺ diffuses out → <b>repolarisation</b>; ready for next stimulus'}],
 234: [{'h': 'Conduction', 'c': 't', 'b': ['Current flows from site A to next site B → impulse travels along the axon']},
       {'h': 'Synapse (Fig 18.3)', 'c': 'p', 'b': ['Pre-synaptic + post-synaptic membranes', 'May have a gap = <b>synaptic cleft</b>'], 'tb': [['Electrical', 'membranes very close; faster; rare'], ['Chemical', 'cleft; neurotransmitters']]}],
 235: [{'h': 'Chemical synapse', 'c': 't', 'ck': ['Impulse at axon terminal → vesicles fuse with membrane', 'Neurotransmitters released into cleft', 'Bind <b>receptors</b> on post-synaptic membrane', 'Ion channels open → new potential (excitatory or inhibitory)']},
       {'h': 'Brain protection', 'c': 'p', 'b': ['Skull + cranial <b>meninges</b>'], 'tb': [['Dura mater', 'outer'], ['Arachnoid', 'middle, thin'], ['Pia mater', 'inner, in contact with brain']]},
       {'h': 'Brain parts (Fig 18.4)', 'c': 'o', 'b': ['<b>Forebrain</b>, <b>midbrain</b>, <b>hindbrain</b>'], 'tip': 'Brain: central information processing organ, "command and control" system'}],
 236: [{'h': 'Forebrain', 'c': 't', 'b': ['<b>Cerebrum</b>: two <b>cerebral hemispheres</b> joined by <b>corpus callosum</b>', 'Cerebral cortex: grey matter, convolutions', 'Motor, sensory and large <b>association areas</b> (memory, communication)', '<b>Thalamus</b>: major coordinating centre for sensory and motor signals', '<b>Hypothalamus</b>: body temperature, urge for eating and drinking; neurosecretory cells → hormones'], 'tip': 'Limbic system (amygdala, hippocampus) + hypothalamus: sexual behaviour, emotions (excitement, pleasure, rage, fear)'},
       {'h': 'Midbrain', 'c': 'p', 'b': ['Between thalamus/hypothalamus and pons', '<b>Cerebral aqueduct</b> passes through', 'Dorsal: four lobes = <b>corpora quadrigemina</b>']},
       {'h': 'Hindbrain', 'c': 'o', 'tb': [['Pons', 'fibre tracts connecting brain regions'], ['Cerebellum', 'convoluted surface; most neurons'], ['Medulla', 'connects to spinal cord; respiration, cardiovascular reflexes, gastric secretions']], 'tip': 'Midbrain + pons + medulla = <b>brain stem</b>'}],
 237: [{'h': 'Summary', 'c': 't', 'b': ['Neuron: structural and functional unit', 'Impulse: Na⁺ in (depolarisation), K⁺ out (repolarisation)', 'Synapse: electrical or chemical']}],
 238: [{'h': 'Exercises: focus', 'c': 'b', 'ck': ['Draw neuron and synapse', 'Myelinated vs non-myelinated axon', 'Functions of forebrain, midbrain, hindbrain parts']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2018-b112': 232})
