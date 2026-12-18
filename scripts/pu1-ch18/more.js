/* PU-I Ch18 — Neural Control and Coordination: KCET practice, descriptive questions, board important, glossary,
   tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch18.html by build.js. */
const E='Easy', M='Medium', H='Hard';
const NA='Na<sup>+</sup>', K='K<sup>+</sup>';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'coord': [
    ['recall',E,'The process through which two or more organs interact and complement each other is:',['Coordination','Homeostasis','Excretion','Osmoregulation'],'NCERT definition.'],
    ['recall',M,'Point-to-point connections for quick coordination are provided by the:',['Neural system','Endocrine system','Circulatory system','Lymphatic system'],'NCERT.'],
    ['recall',M,'A network of neurons forms the neural system of:',['Hydra','Cockroach','Frog','Man'],'Lower invertebrate.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Neural: quick; endocrine: chemical.',['A. Neural system','B. Endocrine system'],['i. Chemical integration through hormones','ii. Quick point-to-point coordination']],
    ['statement',H,'Which of the following is/are correct?\n(i) Insects have a brain and ganglia\n(ii) Hydra has a brain\n(iii) Vertebrates have a more developed neural system',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Hydra has only a nerve net.'],
    ['diagram',M,'In this table comparing neural and endocrine coordination, the speed of neural coordination marked ? is:',['Very quick','Slower','Long lasting','Through blood'],'Neural coordination is quick.'],
    ['recall',M,'During exercise, the supply of oxygen increases. This needs an increase in:',['Rate of respiration and heart beat','Rate of digestion','Urine output','Sleep'],'NCERT.'],
    ['recall',E,'The neural system of all animals is made of specialised cells called:',['Neurons','Nephrons','Hepatocytes','Osteoblasts'],'NCERT.']
  ],
  'human': [
    ['recall',E,'The CNS includes:',['Brain and spinal cord','Brain and cranial nerves','All nerves of the body','Spinal nerves only'],'NCERT.'],
    ['recall',M,'Nerve fibres carrying impulses from tissues to the CNS are:',['Afferent','Efferent','Autonomic motor','Somatic motor'],'NCERT.'],
    ['recall',M,'The autonomic neural system relays impulses from the CNS to:',['Involuntary organs and smooth muscles','Skeletal muscles','Bones','Receptors'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Somatic: skeletal muscles; autonomic: involuntary organs.',['A. Somatic neural system','B. Autonomic neural system'],['i. Involuntary organs and smooth muscles','ii. Skeletal muscles']],
    ['statement',H,'Which of the following is/are correct?\n(i) PNS comprises all nerves associated with the CNS\n(ii) Efferent fibres carry impulses to the CNS\n(iii) Autonomic system has sympathetic and parasympathetic divisions',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Efferent fibres carry impulses from the CNS.'],
    ['diagram',M,'In this table of the divisions of the human neural system, the fibres marked ? carry impulses from tissues/organs to the CNS. They are:',['Afferent fibres','Efferent fibres','Somatic fibres','Autonomic fibres'],'Afferent = towards the CNS.'],
    ['recall',M,'The visceral nervous system is a part of the:',['Peripheral neural system','Central neural system','Brain stem','Cerebrum'],'NCERT.'],
    ['recall',H,'Which is NOT a part of the PNS?',['Spinal cord','Spinal nerves','Cranial nerves','Ganglia'],'Spinal cord is CNS.']
  ],
  'neuron': [
    ['recall',M,'Nissl&rsquo;s granules are found in:',['Cell body and dendrites','Axon','Myelin sheath','Synaptic cleft'],'NCERT.'],
    ['recall',M,'Bipolar neurons are found in the:',['Retina of the eye','Cerebral cortex','Embryo','Cerebellum'],'NCERT.'],
    ['recall',M,'Gaps between two adjacent myelin sheaths are:',['Nodes of Ranvier','Synapses','Nissl&rsquo;s granules','Synaptic knobs'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Multipolar: cortex; unipolar: embryo.',['A. Multipolar neuron','B. Unipolar neuron'],['i. Embryonic stage','ii. Cerebral cortex']],
    ['statement',H,'Which of the following is/are correct?\n(i) Dendrites carry impulses towards the cell body\n(ii) Myelinated fibres are found in spinal and cranial nerves\n(iii) Unmyelinated fibres lack Schwann cells',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'An unmyelinated fibre is enclosed by a Schwann cell without myelin.'],
    ['diagram',M,'In NCERT Fig. 18.1 (structure of a neuron), the gap marked ? between two myelin sheaths is the:',['Node of Ranvier','Schwann cell','Synaptic knob','Axon terminal'],'Nodes of Ranvier.'],
    ['diagram',H,'In NCERT Fig. 18.1, the granular bodies marked ? in the cell body are:',['Nissl&rsquo;s granules','Synaptic vesicles','Mitochondria','Schwann cells'],'Nissl&rsquo;s granules in the cell body and dendrites.'],
    ['recall',M,'Synaptic vesicles containing neurotransmitters are present in the:',['Synaptic knob','Dendrites','Cell body','Myelin'],'NCERT.']
  ],
  'impulse': [
    ['recall',M,'At rest, the axonal membrane is more permeable to:',[K,NA,'Negatively charged proteins','Ca<sup>2+</sup>'],'NCERT.'],
    ['recall',H,'The Na<sup>+</sup>-K<sup>+</sup> pump transports:',['3 '+NA+' out, 2 '+K+' in','2 '+NA+' out, 3 '+K+' in','3 '+K+' out, 2 '+NA+' in','1 '+NA+' out, 1 '+K+' in'],'NCERT.'],
    ['recall',M,'The electrical potential difference across a resting membrane is called:',['Resting potential','Action potential','Synaptic potential','Graded potential'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Polarised: outside +; depolarised: outside &minus;.',['A. Polarised membrane','B. Depolarised membrane'],['i. Outer surface negative, inner positive','ii. Outer surface positive, inner negative']],
    ['statement',H,'Which of the following is/are correct?\n(i) The axoplasm has high K<sup>+</sup> and low Na<sup>+</sup>\n(ii) The membrane is permeable to negatively charged proteins\n(iii) A stimulus makes the membrane freely permeable to Na<sup>+</sup>',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'The membrane is impermeable to the proteins.'],
    ['diagram',M,'In NCERT Fig. 18.2, the ion marked ? that rushes into the axon at site A is:',['Sodium (Na<sup>+</sup>)','Potassium (K<sup>+</sup>)','Calcium','Chloride'],'Na<sup>+</sup> influx causes depolarisation.'],
    ['recall',M,'The action potential is also called the:',['Nerve impulse','Resting potential','Synapse','Threshold'],'NCERT.'],
    ['recall',M,'Ionic gradients across the resting membrane are maintained by:',['Active transport by the Na<sup>+</sup>-K<sup>+</sup> pump','Passive diffusion','Osmosis','Neurotransmitters'],'NCERT.']
  ],
  'conduction': [
    ['recall',M,'On the inner surface of an axon, current flows from:',['Site A to site B','Site B to site A','Outside to inside','No current flows'],'NCERT.'],
    ['recall',M,'On the outer surface, current flows from site B to site A to:',['Complete the circuit','Stop the impulse','Release neurotransmitters','Form myelin'],'NCERT.'],
    ['recall',M,'The resting potential at the site of excitation is restored by:',[K+' diffusing out',NA+' diffusing in','Proteins diffusing out',K+' moving in'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Na<sup>+</sup> in: depolarisation; K<sup>+</sup> out: repolarisation.',['A. Na<sup>+</sup> influx','B. K<sup>+</sup> efflux'],['i. Repolarisation','ii. Depolarisation']],
    ['statement',H,'Which of the following is/are correct?\n(i) The rise in Na<sup>+</sup> permeability is extremely short-lived\n(ii) The impulse is conducted as a wave of depolarisation and repolarisation\n(iii) On the outer surface current flows from A to B',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Outside current: B to A.'],
    ['diagram',M,'In this table of events in impulse conduction, the result marked ? at step 5 (K<sup>+</sup> diffuses out) is:',['Resting potential restored','Action potential at B','Rapid Na<sup>+</sup> influx','Circuit completed'],'Repolarisation.'],
    ['recall',H,'In NCERT Fig. 18.2, the impulse generated at site A:',['Arrives at site B','Stays at A','Returns to the cell body','Stops'],'NCERT.'],
    ['recall',M,'The fibre becomes responsive to further stimulation after:',['The resting potential is restored','Na<sup>+</sup> permeability rises again','A new axon forms','Myelin is removed'],'NCERT.']
  ],
  'synapse': [
    ['recall',M,'A synapse is formed by the membranes of:',['Pre-synaptic and post-synaptic neurons','Two dendrites','An axon and its myelin','Two Schwann cells'],'NCERT.'],
    ['recall',M,'Impulse transmission across an electrical synapse is:',['Always faster than across a chemical synapse','Slower than a chemical synapse','Through neurotransmitters','Very common'],'NCERT.'],
    ['recall',M,'Neurotransmitters bind to receptors present on the:',['Post-synaptic membrane','Pre-synaptic membrane','Synaptic vesicles','Myelin sheath'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Electrical: direct current; chemical: neurotransmitters.',['A. Electrical synapse','B. Chemical synapse'],['i. Neurotransmitters across a fluid-filled cleft','ii. Current flows directly between neurons']],
    ['statement',H,'Which of the following is/are correct?\n(i) Electrical synapses are rare in our system\n(ii) Neurotransmitters are released into the synaptic cleft\n(iii) The new potential in the post-synaptic neuron is always excitatory',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'It may be excitatory or inhibitory.'],
    ['diagram',M,'In NCERT Fig. 18.3, the fluid-filled space marked ? between the pre- and post-synaptic membranes is the:',['Synaptic cleft','Synaptic vesicle','Axon terminal','Receptor'],'NCERT.'],
    ['diagram',H,'In NCERT Fig. 18.3, the structures marked ? on the post-synaptic membrane, to which neurotransmitters bind, are:',['Receptors','Synaptic vesicles','Nodes of Ranvier','Nissl&rsquo;s granules'],'Specific receptors.'],
    ['recall',M,'Binding of neurotransmitters to their receptors:',['Opens ion channels','Closes the synapse','Forms vesicles','Releases hormones'],'NCERT.']
  ],
  'forebrain': [
    ['recall',M,'The outermost cranial meninx is:',['Dura mater','Arachnoid','Pia mater','Corpus callosum'],'NCERT.'],
    ['recall',M,'The two cerebral hemispheres are connected by the:',['Corpus callosum','Pons','Cerebral aqueduct','Medulla'],'NCERT.'],
    ['recall',M,'Centres controlling body temperature, eating and drinking are in the:',['Hypothalamus','Thalamus','Cerebellum','Medulla'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Thalamus: coordinating centre; limbic: emotions.',['A. Thalamus','B. Limbic system'],['i. Emotions, sexual behaviour, motivation','ii. Coordinating centre for sensory and motor signals']],
    ['statement',H,'Which of the following is/are correct?\n(i) The cerebral cortex is grey matter\n(ii) White matter has myelinated fibre tracts\n(iii) Association areas control respiration',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Association areas: memory, communication.'],
    ['diagram',M,'In NCERT Fig. 18.4 (sagittal section of brain), the band of fibres marked ? connecting the two cerebral hemispheres is the:',['Corpus callosum','Cerebral aqueduct','Pons','Medulla'],'NCERT.'],
    ['diagram',H,'In NCERT Fig. 18.4, the part marked ? at the base of the thalamus is the:',['Hypothalamus','Midbrain','Pons','Cerebellum'],'NCERT.'],
    ['recall',M,'Amygdala and hippocampus are parts of the:',['Limbic system','Brain stem','Cerebellum','Midbrain'],'NCERT.']
  ],
  'midhind': [
    ['recall',M,'The cerebral aqueduct passes through the:',['Midbrain','Cerebrum','Cerebellum','Medulla'],'NCERT.'],
    ['recall',M,'Corpora quadrigemina are present in the:',['Dorsal portion of the midbrain','Hindbrain','Forebrain','Spinal cord'],'NCERT.'],
    ['recall',M,'The medulla contains centres that control:',['Respiration, cardiovascular reflexes and gastric secretions','Body temperature','Memory','Emotions'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-i','A-i, B-ii','Both i','Both ii'],'Pons: fibre tracts; cerebellum: convoluted.',['A. Pons','B. Cerebellum'],['i. Very convoluted surface for more neurons','ii. Fibre tracts interconnecting brain regions']],
    ['statement',H,'Which of the following is/are correct?\n(i) Brain stem = midbrain + pons + medulla\n(ii) The medulla is connected to the spinal cord\n(iii) The cerebellum is part of the brain stem',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'The cerebellum is not in the brain stem.'],
    ['diagram',M,'In NCERT Fig. 18.4, the convoluted part of the hindbrain marked ? behind the brain stem is the:',['Cerebellum','Pons','Thalamus','Cerebrum'],'NCERT.'],
    ['diagram',H,'In NCERT Fig. 18.4, the part of the hindbrain marked ? that is continuous with the spinal cord is the:',['Medulla','Pons','Cerebellum','Midbrain'],'NCERT.'],
    ['recall',M,'The brain stem forms the connection between:',['Brain and spinal cord','Two hemispheres','Cerebrum and cerebellum','Thalamus and hypothalamus'],'NCERT.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'coord': [
    [1,E,'Define coordination.','The process through which two or more organs interact and complement the functions of one another.'],
    [1,E,'Name the two systems that coordinate the body.','Neural system and endocrine system.'],
    [2,M,'How does the neural system differ from the endocrine system in coordination?','(i) Neural system: organised network of point-to-point connections for quick coordination. (ii) Endocrine system: chemical integration through hormones (slower).'],
    [2,M,'Give an example to show that organs work in a coordinated manner.','During physical exercise the energy demand rises, so oxygen supply, rate of respiration, heart beat and blood flow all increase; after exercise they return to normal.'],
    [2,M,'Describe the neural organisation in Hydra and insects.','(i) Hydra: a simple network of neurons. (ii) Insects: a brain with a number of ganglia and neural tissues.'],
    [3,M,'What is meant by coordination? Explain with the example of exercise.','(i) Coordination: two or more organs interact and complement each other. (ii) Exercise raises energy demand and oxygen need. (iii) Respiration rate, heart beat and blood flow increase together; muscles, lungs, heart, blood vessels and kidneys are coordinated.'],
    [3,H,'Why are both the neural and endocrine systems needed for coordination?','(i) Neural: quick, point-to-point control for fast responses. (ii) Endocrine: chemical, slower but long-lasting control through hormones. (iii) Together they coordinate and integrate all organ activities to maintain homeostasis.'],
    [5,H,'Write a note on coordination and the neural system in animals.','<b>Coordination</b>: organs interact and complement each other to maintain <b>homeostasis</b>. <b>Example</b>: in exercise, respiration, heart beat and blood flow increase together. <b>Systems</b>: neural (quick, point-to-point) and endocrine (chemical, hormones). <b>Neurons</b> detect, receive and transmit stimuli. <b>Evolution</b>: Hydra &ndash; nerve net; insects &ndash; brain + ganglia; vertebrates &ndash; most developed.']
  ],
  'human': [
    [1,E,'What does the CNS include?','Brain and spinal cord.'],
    [1,E,'What are afferent fibres?','Nerve fibres that transmit impulses from tissues/organs to the CNS.'],
    [2,M,'Distinguish between afferent and efferent fibres.','(i) Afferent: carry impulses from tissues/organs to the CNS. (ii) Efferent: carry regulatory impulses from the CNS to peripheral tissues/organs.'],
    [2,M,'Distinguish between somatic and autonomic neural systems.','(i) Somatic: relays impulses from the CNS to skeletal muscles. (ii) Autonomic: transmits impulses from the CNS to involuntary organs and smooth muscles.'],
    [2,M,'Differentiate between CNS and PNS.','(i) CNS: brain and spinal cord; site of information processing and control. (ii) PNS: all nerves associated with the CNS.'],
    [3,M,'Write a note on the visceral nervous system.','(i) Part of the PNS. (ii) Made of nerves, fibres, ganglia and plexuses. (iii) Carries impulses from the CNS to the viscera and from the viscera to the CNS.'],
    [3,H,'Classify the human neural system with a flow chart.','Neural system &rarr; CNS (brain, spinal cord) and PNS. PNS &rarr; afferent and efferent fibres; somatic and autonomic divisions. Autonomic &rarr; sympathetic and parasympathetic.'],
    [5,H,'Describe the organisation of the human neural system.','<b>CNS</b>: brain and spinal cord; information processing and control. <b>PNS</b>: all nerves linked to the CNS. <b>Fibres</b>: afferent (to CNS), efferent (from CNS). <b>Somatic</b>: to skeletal muscles. <b>Autonomic</b>: to involuntary organs and smooth muscles; sympathetic and parasympathetic. <b>Visceral nervous system</b>: two-way link between CNS and viscera.']
  ],
  'neuron': [
    [1,E,'What are Nissl&rsquo;s granules?','Granular bodies in the cytoplasm of the cell body and dendrites of a neuron.'],
    [1,E,'What are nodes of Ranvier?','Gaps between two adjacent myelin sheaths.'],
    [2,M,'Differentiate between dendrites and axon.','(i) Dendrites: short, repeatedly branched, contain Nissl&rsquo;s granules, carry impulses towards the cell body. (ii) Axon: long fibre, branched at the distal end, carries impulses away from the cell body.'],
    [2,M,'Differentiate between myelinated and non-myelinated nerve fibres.','(i) Myelinated: Schwann cells form a myelin sheath, nodes of Ranvier present; in spinal and cranial nerves. (ii) Non-myelinated: Schwann cell does not form myelin; in autonomous and somatic neural systems.'],
    [2,M,'What is a synaptic knob?','The bulb-like ending of each branch of the axon; it has synaptic vesicles containing neurotransmitters.'],
    [3,M,'Classify neurons based on the number of axons and dendrites.','(i) Multipolar: one axon, two or more dendrites; cerebral cortex. (ii) Bipolar: one axon, one dendrite; retina. (iii) Unipolar: cell body with one axon only; embryonic stage.'],
    [3,H,'Draw a neat labelled diagram of a neuron.','Labels: dendrites, Nissl&rsquo;s granules, cell body, nucleus, Schwann cell, axon, myelin sheath, node of Ranvier, axon terminal, synaptic knob (NCERT Fig. 18.1).'],
    [5,H,'Describe the structure of a neuron with a labelled diagram.','<b>Cell body</b>: cytoplasm, organelles, Nissl&rsquo;s granules. <b>Dendrites</b>: short branched fibres with Nissl&rsquo;s granules; carry impulses to the cell body. <b>Axon</b>: long fibre, branched distal end; synaptic knobs with vesicles of neurotransmitters; carries impulses away to a synapse or neuro-muscular junction. <b>Myelin</b>: Schwann cells; nodes of Ranvier. <b>Types</b>: multipolar, bipolar, unipolar. Diagram: NCERT Fig. 18.1.']
  ],
  'impulse': [
    [1,E,'What is resting potential?','The electrical potential difference across the resting plasma membrane.'],
    [1,E,'What is an action potential?','The potential difference across the membrane at a stimulated (depolarised) site; the nerve impulse.'],
    [2,M,'What is the role of the sodium-potassium pump?','(i) It actively transports 3 Na<sup>+</sup> outwards for 2 K<sup>+</sup> into the cell. (ii) It maintains the ionic gradients, keeping the outside positive and inside negative.'],
    [2,M,'Differentiate between polarisation and depolarisation.','(i) Polarisation: resting membrane, outside positive, inside negative. (ii) Depolarisation: Na<sup>+</sup> influx reverses polarity, outside negative, inside positive.'],
    [2,M,'What is the role of Na<sup>+</sup> in generating a nerve impulse?','A stimulus makes the membrane freely permeable to Na<sup>+</sup>; rapid Na<sup>+</sup> influx reverses the polarity and generates the action potential.'],
    [3,M,'Why is the membrane of a neuron polarised?','(i) Resting membrane is more permeable to K<sup>+</sup>, nearly impermeable to Na<sup>+</sup> and to negative proteins. (ii) Inside: high K<sup>+</sup>, negative proteins, low Na<sup>+</sup>; outside: high Na<sup>+</sup>, low K<sup>+</sup>. (iii) Na<sup>+</sup>-K<sup>+</sup> pump (3 Na<sup>+</sup> out, 2 K<sup>+</sup> in) keeps outside positive, inside negative.'],
    [3,H,'Distinguish between resting potential and action potential.','Resting: polarised, outside +, inside &minus;, more K<sup>+</sup> permeability. Action: depolarised, outside &minus;, inside +, Na<sup>+</sup> influx; it is the nerve impulse.'],
    [5,H,'Explain the generation of a nerve impulse.','<b>Ion channels</b> are selectively permeable. <b>Resting state</b>: more permeable to K<sup>+</sup>, nearly impermeable to Na<sup>+</sup>; axoplasm high K<sup>+</sup>, low Na<sup>+</sup>; outside high Na<sup>+</sup>. <b>Pump</b>: 3 Na<sup>+</sup> out, 2 K<sup>+</sup> in; outside positive, inside negative = resting potential. <b>Stimulus</b>: membrane freely permeable to Na<sup>+</sup>; rapid influx; polarity reversed (depolarised). <b>Action potential</b> = nerve impulse.']
  ],
  'conduction': [
    [1,E,'In which direction does current flow on the inner surface of an axon during conduction?','From site A (depolarised) to site B.'],
    [1,E,'How is the resting potential restored?','By K<sup>+</sup> diffusing outside the membrane.'],
    [2,M,'Why does an action potential develop at site B?','(i) Current flows inside A &rarr; B and outside B &rarr; A. (ii) This reverses the polarity at B and generates an action potential there.'],
    [2,M,'What is repolarisation?','After the short-lived rise in Na<sup>+</sup> permeability, K<sup>+</sup> permeability rises; K<sup>+</sup> diffuses out and restores the resting potential.'],
    [2,M,'Why is the nerve impulse called a wave?','It is conducted along the axon as a wave of depolarisation followed by repolarisation, repeated site after site.'],
    [3,M,'Explain the conduction of a nerve impulse along an axon (Fig. 18.2).','(i) Site A depolarised; site B polarised. (ii) Current: inside A &rarr; B, outside B &rarr; A; polarity at B reversed, action potential at B. (iii) Sequence repeats along the axon.'],
    [3,H,'How does a nerve fibre become responsive again after an impulse?','(i) Na<sup>+</sup> permeability rise is extremely short-lived. (ii) It is followed by a rise in K<sup>+</sup> permeability. (iii) K<sup>+</sup> diffuses out within a fraction of a second and restores the resting potential.'],
    [5,H,'Explain the conduction of a nerve impulse with a diagram.','<b>Site A</b>: stimulus, Na<sup>+</sup> influx, depolarised (outside &minus;, inside +). <b>Site B</b>: still polarised. <b>Local current</b>: inside A &rarr; B, outside B &rarr; A; completes circuit. <b>Site B</b> depolarised; impulse arrives at B. <b>Repeat</b> along the axon. <b>Repolarisation</b>: K<sup>+</sup> diffuses out, resting potential restored. Diagram: NCERT Fig. 18.2.']
  ],
  'synapse': [
    [1,E,'What is a synapse?','A junction formed by the membranes of a pre-synaptic and a post-synaptic neuron.'],
    [1,E,'What are neurotransmitters?','Chemicals involved in the transmission of impulses at chemical synapses.'],
    [2,M,'Differentiate between electrical and chemical synapses.','(i) Electrical: membranes very close, current flows directly, faster, rare. (ii) Chemical: fluid-filled synaptic cleft, neurotransmitters, slower, common.'],
    [2,M,'What is the synaptic cleft?','The fluid-filled space separating the pre- and post-synaptic membranes at a chemical synapse.'],
    [2,M,'What happens when neurotransmitters bind to receptors?','Ion channels open, ions enter, and a new potential (excitatory or inhibitory) is generated in the post-synaptic neuron.'],
    [3,M,'Explain how an impulse is transmitted across a chemical synapse.','(i) Impulse reaches the axon terminal; vesicles move to the membrane and fuse. (ii) Neurotransmitters released into the cleft. (iii) They bind specific receptors on the post-synaptic membrane, open ion channels; new potential forms.'],
    [3,H,'Draw a labelled diagram of an axon terminal and synapse.','Labels: axon, axon terminal, synaptic vesicles, pre-synaptic membrane, synaptic cleft, post-synaptic membrane, receptors, neurotransmitters (NCERT Fig. 18.3).'],
    [5,H,'Describe the transmission of impulses across synapses.','<b>Synapse</b>: pre- and post-synaptic membranes, may have a cleft. <b>Electrical</b>: very close membranes; direct current; like conduction along an axon; always faster; rare. <b>Chemical</b>: fluid-filled cleft; vesicles in axon terminals; impulse makes vesicles fuse and release neurotransmitters; they bind receptors; ion channels open; new excitatory or inhibitory potential. Diagram: NCERT Fig. 18.3.']
  ],
  'forebrain': [
    [1,E,'Name the cranial meninges.','Dura mater, arachnoid and pia mater.'],
    [1,E,'What is corpus callosum?','A tract of nerve fibres connecting the two cerebral hemispheres.'],
    [2,M,'Why is the cerebral cortex called grey matter? What is white matter?','(i) Cortex: neuron cell bodies are concentrated there, giving a grey colour. (ii) White matter: myelinated fibre tracts inside the hemisphere, opaque white.'],
    [2,M,'Differentiate between thalamus and hypothalamus.','(i) Thalamus: wrapped by the cerebrum; coordinating centre for sensory and motor signalling. (ii) Hypothalamus: at the base of the thalamus; controls temperature, eating, drinking; secretes hormones.'],
    [2,M,'What is the limbic system? Give its functions.','Inner parts of the cerebral hemispheres with amygdala, hippocampus, etc.; with the hypothalamus it regulates sexual behaviour, emotional reactions and motivation.'],
    [3,M,'List the functions of the brain.','Controls voluntary movements, balance, vital involuntary organs, thermoregulation, hunger and thirst, circadian rhythms, endocrine glands and behaviour; processes vision, hearing, speech, memory, intelligence, emotions and thoughts.'],
    [3,H,'Write a note on the cerebrum.','(i) Major part of the brain; left and right hemispheres joined by the corpus callosum. (ii) Cortex (grey matter) with motor, sensory and association areas. (iii) Inner white matter of myelinated tracts.'],
    [5,H,'Describe the structure of the forebrain.','<b>Meninges</b>: dura mater, arachnoid, pia mater. <b>Cerebrum</b>: two hemispheres, corpus callosum; folded cortex (grey matter) with motor, sensory and association areas; white matter. <b>Thalamus</b>: sensory and motor coordination. <b>Hypothalamus</b>: temperature, eating, drinking, hypothalamic hormones. <b>Limbic system</b>: amygdala, hippocampus; sexual behaviour, emotions, motivation. Diagram: NCERT Fig. 18.4.']
  ],
  'midhind': [
    [1,E,'What are corpora quadrigemina?','Four round swellings (lobes) on the dorsal portion of the midbrain.'],
    [1,E,'Name the parts of the brain stem.','Midbrain, pons and medulla oblongata.'],
    [2,M,'Give the location and one feature of the midbrain.','(i) Between the thalamus/hypothalamus and the pons. (ii) Cerebral aqueduct passes through it; dorsal corpora quadrigemina.'],
    [2,M,'Differentiate between cerebrum and cerebellum.','(i) Cerebrum: forebrain, major part, two hemispheres, cortex for sensory, motor and association functions. (ii) Cerebellum: hindbrain, very convoluted surface for more neurons; balance.'],
    [2,M,'What are the functions of the medulla?','Contains centres controlling respiration, cardiovascular reflexes and gastric secretions; connects to the spinal cord.'],
    [3,M,'Write a note on the hindbrain.','(i) Pons: fibre tracts interconnecting brain regions. (ii) Cerebellum: very convoluted, space for many more neurons. (iii) Medulla: connected to the spinal cord; respiration, cardiovascular reflexes, gastric secretions.'],
    [3,H,'What is the brain stem? Why is it important?','(i) Midbrain, pons and medulla oblongata. (ii) Connects the brain and spinal cord. (iii) Its medulla has vital centres for respiration and the heart.'],
    [5,H,'Briefly describe the structure of the brain (NCERT exercise).','<b>Protection</b>: skull, meninges. <b>Forebrain</b>: cerebrum (hemispheres, corpus callosum, cortex, white matter), thalamus, hypothalamus, limbic system. <b>Midbrain</b>: cerebral aqueduct, corpora quadrigemina. <b>Hindbrain</b>: pons, cerebellum, medulla. <b>Brain stem</b>: midbrain + pons + medulla. Diagram: NCERT Fig. 18.4.']
  ]
};

/* ---------- Board Important ---------- */
const board = {
  intro:'Chapter 18 carries <b>4 marks</b> in the 2026-27 I PUC blueprint: <b>one 1-mark</b> and <b>one 3-mark</b> question (the 3-mark answer is often a labelled diagram). Most frequent areas: the <b>structure of a neuron</b> (diagram), <b>resting vs action potential</b>, the <b>role of Na<sup>+</sup></b>, <b>electrical vs chemical synapse</b>, <b>parts of the brain</b> and their functions, and the NCERT exercise differences (thalamus vs hypothalamus, cerebrum vs cerebellum, afferent vs efferent).',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'Define coordination.', a:'Process by which two or more organs interact and complement each other&rsquo;s functions.'},
      {q:'What does the CNS include?', a:'Brain and spinal cord.'},
      {q:'What are afferent fibres?', a:'Fibres carrying impulses from tissues/organs to the CNS.'},
      {q:'Name the structural and functional unit of the neural system.', a:'Neuron.'},
      {q:'Where are bipolar neurons found?', a:'Retina of the eye.'},
      {q:'What are nodes of Ranvier?', a:'Gaps between adjacent myelin sheaths.'},
      {q:'What is resting potential?', a:'Potential difference across the resting plasma membrane.'},
      {q:'What is a synapse?', a:'Junction between pre- and post-synaptic neurons.'},
      {q:'Name the outermost cranial meninx.', a:'Dura mater.'},
      {q:'What connects the two cerebral hemispheres?', a:'Corpus callosum.'},
      {q:'Which part of the brain controls body temperature and the urge for eating and drinking?', a:'Hypothalamus.'},
      {q:'Name the parts of the brain stem.', a:'Midbrain, pons and medulla oblongata.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Distinguish between afferent and efferent neurons.', a:'Afferent: tissues &rarr; CNS. Efferent: CNS &rarr; tissues/organs.'},
      {q:'Distinguish between dendrites and axons.', a:'Dendrites: short, branched, towards the cell body. Axon: long, away from the cell body.'},
      {q:'Distinguish between myelinated and non-myelinated axons.', a:'Myelinated: myelin sheath by Schwann cells, nodes of Ranvier; spinal and cranial nerves. Non-myelinated: no myelin; autonomous and somatic systems.'},
      {q:'What is the role of Na<sup>+</sup> in the generation of an action potential?', a:'Stimulus makes membrane freely permeable to Na<sup>+</sup>; Na<sup>+</sup> influx reverses polarity.'},
      {q:'Distinguish between thalamus and hypothalamus.', a:'Thalamus: sensory and motor coordination centre. Hypothalamus: temperature, eating, drinking, hormones.'},
      {q:'Distinguish between cerebrum and cerebellum.', a:'Cerebrum: forebrain, hemispheres, cortex. Cerebellum: hindbrain, convoluted, more neurons.'},
      {q:'What is the limbic system?', a:'Inner hemispheres + amygdala, hippocampus; sexual behaviour, emotions, motivation.'}
    ]},
    {label:'Short Answer II / Explanatory (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Draw a labelled diagram of a neuron.', a:'Dendrites, Nissl&rsquo;s granules, cell body, nucleus, Schwann cell, axon, myelin sheath, node of Ranvier, axon terminal, synaptic knob.'},
      {q:'Explain polarisation, depolarisation and resting potential.', a:'Pump keeps outside +, inside &minus; (polarised; resting potential); Na<sup>+</sup> influx reverses polarity (depolarisation).'},
      {q:'Explain the transmission of an impulse across a chemical synapse.', a:'Vesicles fuse, neurotransmitters into cleft, bind receptors, ion channels open, new potential.'},
      {q:'Distinguish between electrical and chemical synapses (any three).', a:'Gap, mode, speed, occurrence, receptors.'},
      {q:'Classify neurons based on processes with locations.', a:'Multipolar (cortex), bipolar (retina), unipolar (embryo).'},
      {q:'Write a note on the hindbrain.', a:'Pons (fibre tracts), cerebellum (convoluted), medulla (respiration, cardiovascular reflexes, gastric secretion).'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Briefly describe the structure of the brain with a labelled diagram.', a:'Meninges; forebrain (cerebrum, thalamus, hypothalamus, limbic); midbrain (aqueduct, corpora quadrigemina); hindbrain (pons, cerebellum, medulla); brain stem.'},
      {q:'Explain the generation and conduction of a nerve impulse.', a:'Resting potential (pump), Na<sup>+</sup> influx at A, local currents A &rarr; B inside, B &rarr; A outside, action potential at B, K<sup>+</sup> efflux restores rest.'},
      {q:'Describe the structure of a neuron and its types.', a:'Cell body, dendrites, axon, synaptic knob, myelin, nodes; multipolar, bipolar, unipolar; myelinated vs non-myelinated.'}
    ]}
  ],
  diagrams:[
    {title:'Structure of a Neuron', labels:'Dendrites, Nissl&rsquo;s granules, Cell body, Nucleus, Schwann cell, Axon, Myelin sheath, Node of Ranvier, Axon terminal, Synaptic knob'},
    {title:'Sagittal Section of the Human Brain', labels:'Cerebrum, Cerebral hemisphere, Corpus callosum, Thalamus, Hypothalamus, Midbrain, Cerebral aqueduct, Pons, Cerebellum, Medulla, Spinal cord'},
    {title:'Axon Terminal and Synapse', labels:'Axon, Axon terminal, Synaptic vesicles, Pre-synaptic membrane, Synaptic cleft, Post-synaptic membrane, Receptors, Neurotransmitters'},
    {title:'Impulse Conduction Through an Axon', labels:'Site A (depolarised, Na<sup>+</sup> influx), Site B, + and &minus; charges on the membrane, local current arrows'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Coordination','The process through which two or more organs interact and complement the functions of one another.'],
  ['Homeostasis','Maintenance of a steady internal state of the body.'],
  ['Neural system','System of neurons giving quick point-to-point coordination.'],
  ['Endocrine system','System of glands giving chemical integration through hormones.'],
  ['Neuron','Structural and functional unit of the neural system; detects, receives and transmits stimuli.'],
  ['Central neural system (CNS)','Brain and spinal cord; site of information processing and control.'],
  ['Peripheral neural system (PNS)','All the nerves of the body associated with the CNS.'],
  ['Afferent fibres','Nerve fibres carrying impulses from tissues/organs to the CNS.'],
  ['Efferent fibres','Nerve fibres carrying regulatory impulses from the CNS to tissues/organs.'],
  ['Somatic neural system','Relays impulses from the CNS to skeletal muscles.'],
  ['Autonomic neural system','Transmits impulses from the CNS to involuntary organs and smooth muscles.'],
  ['Sympathetic neural system','One of the two divisions of the autonomic neural system.'],
  ['Parasympathetic neural system','The other division of the autonomic neural system.'],
  ['Visceral nervous system','Nerves, fibres, ganglia and plexuses linking the CNS and the viscera both ways.'],
  ['Cell body (cyton)','Part of the neuron with cytoplasm, organelles and Nissl&rsquo;s granules.'],
  ['Nissl&rsquo;s granules','Granular bodies in the cell body and dendrites of a neuron.'],
  ['Dendrites','Short, repeatedly branched fibres carrying impulses towards the cell body.'],
  ['Axon','Long fibre carrying impulses away from the cell body.'],
  ['Synaptic knob','Bulb-like end of an axon branch with synaptic vesicles.'],
  ['Synaptic vesicles','Vesicles in axon terminals filled with neurotransmitters.'],
  ['Neurotransmitters','Chemicals that transmit impulses across chemical synapses.'],
  ['Neuro-muscular junction','Junction between an axon and a muscle.'],
  ['Multipolar neuron','One axon and two or more dendrites; cerebral cortex.'],
  ['Bipolar neuron','One axon and one dendrite; retina of the eye.'],
  ['Unipolar neuron','Cell body with one axon only; embryonic stage.'],
  ['Schwann cell','Cell that forms the myelin sheath around a myelinated axon.'],
  ['Myelin sheath','Covering formed by Schwann cells around a myelinated axon.'],
  ['Nodes of Ranvier','Gaps between two adjacent myelin sheaths.'],
  ['Ion channels','Membrane channels selectively permeable to different ions.'],
  ['Axoplasm','Cytoplasm inside the axon.'],
  ['Sodium-potassium pump','Active transport of 3 Na<sup>+</sup> out for 2 K<sup>+</sup> in across the membrane.'],
  ['Polarised membrane','Resting membrane with positive outer and negative inner surface.'],
  ['Resting potential','Electrical potential difference across the resting plasma membrane.'],
  ['Depolarisation','Reversal of polarity at a stimulated site due to Na<sup>+</sup> influx.'],
  ['Action potential','Potential difference at a depolarised site; the nerve impulse.'],
  ['Repolarisation','Restoration of the resting potential by K<sup>+</sup> diffusing out.'],
  ['Synapse','Junction between the membranes of a pre-synaptic and a post-synaptic neuron.'],
  ['Synaptic cleft','Fluid-filled gap between pre- and post-synaptic membranes.'],
  ['Electrical synapse','Synapse with very close membranes where current flows directly; faster, rare.'],
  ['Chemical synapse','Synapse with a cleft where neurotransmitters carry the impulse.'],
  ['Receptors','Proteins on the post-synaptic membrane that bind neurotransmitters.'],
  ['Cranial meninges','Three brain coverings: dura mater, arachnoid, pia mater.'],
  ['Cerebrum','Major part of the brain with two cerebral hemispheres.'],
  ['Corpus callosum','Tract of nerve fibres connecting the two cerebral hemispheres.'],
  ['Cerebral cortex','Folded outer grey layer of the cerebrum with neuron cell bodies.'],
  ['White matter','Inner part of the cerebrum made of myelinated fibre tracts.'],
  ['Association areas','Cortex regions for intersensory associations, memory and communication.'],
  ['Thalamus','Major coordinating centre for sensory and motor signalling.'],
  ['Hypothalamus','Brain part at the base of the thalamus controlling temperature, eating, drinking; secretes hormones.'],
  ['Limbic system','Inner hemispheres with amygdala and hippocampus; emotions, sexual behaviour, motivation.'],
  ['Cerebral aqueduct','Canal passing through the midbrain.'],
  ['Corpora quadrigemina','Four round lobes on the dorsal midbrain.'],
  ['Pons','Hindbrain fibre tracts interconnecting different regions of the brain.'],
  ['Cerebellum','Hindbrain part with a very convoluted surface to hold many more neurons.'],
  ['Medulla oblongata','Hindbrain part connected to the spinal cord; controls respiration, cardiovascular reflexes, gastric secretions.'],
  ['Brain stem','Midbrain, pons and medulla oblongata; connects brain and spinal cord.']
];

/* ---------- Tree ---------- */
const tree = [
  {kingdom:'Coordination & Neural System', groups:[
    {name:'Coordination', detail:'Organs <b>interact and complement</b> each other; keeps <b>homeostasis</b>.'},
    {name:'Two systems', detail:'<b>Neural</b>: quick, point-to-point; <b>endocrine</b>: chemical, hormones.'},
    {name:'Evolution', detail:'<i>Hydra</i>: <b>nerve net</b>; insects: <b>brain + ganglia</b>; vertebrates: most developed.'}]},
  {kingdom:'Human Neural System', groups:[
    {name:'CNS', detail:'<b>Brain + spinal cord</b>: processing and control.'},
    {name:'PNS', detail:'All nerves; <b>afferent</b> (to CNS) and <b>efferent</b> (from CNS) fibres.'},
    {name:'Divisions', detail:'<b>Somatic</b> &rarr; skeletal muscles; <b>autonomic</b> &rarr; involuntary organs (sympathetic, parasympathetic).'}]},
  {kingdom:'Neuron', groups:[
    {name:'Parts', detail:'Cell body (<b>Nissl&rsquo;s granules</b>), dendrites (towards), axon (away), <b>synaptic knob</b>.'},
    {name:'Types', detail:'<b>Multipolar</b> cortex, <b>bipolar</b> retina, <b>unipolar</b> embryo.'},
    {name:'Fibres', detail:'<b>Myelinated</b> (Schwann cells, nodes of Ranvier) vs non-myelinated.'}]},
  {kingdom:'Nerve Impulse Generation', groups:[
    {name:'Resting', detail:'More permeable to <b>K<sup>+</sup></b>; pump <b>3 Na<sup>+</sup> out, 2 K<sup>+</sup> in</b>.'},
    {name:'Polarised', detail:'Outside <b>+</b>, inside <b>&minus;</b> = <b>resting potential</b>.'},
    {name:'Stimulus', detail:'<b>Na<sup>+</sup> influx</b>, polarity reversed = <b>action potential</b>.'}]},
  {kingdom:'Conduction', groups:[
    {name:'Local current', detail:'Inside <b>A &rarr; B</b>, outside <b>B &rarr; A</b>.'},
    {name:'Wave', detail:'Depolarisation and <b>repolarisation</b> along the axon.'},
    {name:'Recovery', detail:'<b>K<sup>+</sup> diffuses out</b>; resting potential restored.'}]},
  {kingdom:'Synapse', groups:[
    {name:'Electrical', detail:'Close membranes, direct current, <b>faster</b>, <b>rare</b>.'},
    {name:'Chemical', detail:'<b>Cleft</b>, vesicles, <b>neurotransmitters</b>, receptors.'},
    {name:'Result', detail:'Ion channels open: <b>excitatory or inhibitory</b> potential.'}]},
  {kingdom:'Forebrain', groups:[
    {name:'Meninges', detail:'<b>Dura mater</b>, arachnoid, <b>pia mater</b>.'},
    {name:'Cerebrum', detail:'Hemispheres, <b>corpus callosum</b>, cortex (grey), white matter.'},
    {name:'Deep parts', detail:'<b>Thalamus</b>, <b>hypothalamus</b>, <b>limbic system</b>.'}]},
  {kingdom:'Midbrain & Hindbrain', groups:[
    {name:'Midbrain', detail:'<b>Cerebral aqueduct</b>, <b>corpora quadrigemina</b>.'},
    {name:'Hindbrain', detail:'<b>Pons</b>, <b>cerebellum</b>, <b>medulla</b>.'},
    {name:'Brain stem', detail:'Midbrain + pons + medulla: brain &harr; spinal cord.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'CNS', organ:'Brain + spinal cord', purpose:'Information processing and control', structuralChange:'Protected by skull, meninges, vertebral column', keyFeature:'Command and control system', example:'Brain, spinal cord'},
  {name:'PNS', organ:'All nerves linked to the CNS', purpose:'Connects the CNS with the body', structuralChange:'Afferent and efferent fibres', keyFeature:'Somatic and autonomic divisions', example:'Cranial and spinal nerves'},
  {name:'Multipolar neuron', organ:'Neuron type', purpose:'Integration', structuralChange:'One axon, two or more dendrites', keyFeature:'Most common in CNS', example:'Cerebral cortex'},
  {name:'Bipolar neuron', organ:'Neuron type', purpose:'Sensory relay', structuralChange:'One axon, one dendrite', keyFeature:'Two processes', example:'Retina of the eye'},
  {name:'Unipolar neuron', organ:'Neuron type', purpose:'Early development', structuralChange:'Cell body with one axon only', keyFeature:'Single process', example:'Embryonic stage'},
  {name:'Resting potential', organ:'Membrane state', purpose:'Ready to fire', structuralChange:'Outside +, inside &minus; (polarised)', keyFeature:'Na<sup>+</sup>-K<sup>+</sup> pump 3:2', example:'Resting axon'},
  {name:'Action potential', organ:'Membrane state', purpose:'Nerve impulse', structuralChange:'Outside &minus;, inside + (depolarised)', keyFeature:'Rapid Na<sup>+</sup> influx', example:'Stimulated site A'},
  {name:'Electrical synapse', organ:'Junction', purpose:'Fast transmission', structuralChange:'Membranes very close', keyFeature:'Current flows directly; rare', example:'Few sites in our body'},
  {name:'Chemical synapse', organ:'Junction', purpose:'Chemical transmission', structuralChange:'Fluid-filled synaptic cleft', keyFeature:'Neurotransmitters + receptors', example:'Most synapses'},
  {name:'Thalamus', organ:'Forebrain', purpose:'Sensory and motor coordination', structuralChange:'Wrapped by the cerebrum', keyFeature:'Relay centre', example:'Routes sensory signals'},
  {name:'Hypothalamus', organ:'Forebrain', purpose:'Temperature, hunger, thirst', structuralChange:'Base of the thalamus', keyFeature:'Neurosecretory cells, hormones', example:'Body temperature control'},
  {name:'Cerebellum', organ:'Hindbrain', purpose:'Balance and posture', structuralChange:'Very convoluted surface', keyFeature:'Space for many more neurons', example:'Not part of brain stem'},
  {name:'Medulla oblongata', organ:'Hindbrain, brain stem', purpose:'Vital reflexes', structuralChange:'Connected to the spinal cord', keyFeature:'Respiration, cardiovascular, gastric centres', example:'Breathing centre'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Neural Control and Coordination',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Split the chapter into three blocks: <b>organisation</b> (coordination, CNS, PNS), the <b>neuron and impulse</b> (structure, resting and action potential, conduction, synapse) and the <b>brain</b> (forebrain, midbrain, hindbrain).',
    'Draw the <b>neuron</b> (Fig. 18.1) from memory with all ten labels until you can do it in two minutes. Board papers ask this diagram again and again.',
    'For the impulse, make a two-column chart: <b>resting</b> (outside +, inside &minus;, K<sup>+</sup> permeability, pump 3 Na<sup>+</sup> out : 2 K<sup>+</sup> in) and <b>action</b> (Na<sup>+</sup> influx, outside &minus;, inside +). Then add the <b>local current</b> arrows of Fig. 18.2.',
    'Write the <b>chemical synapse</b> as a five-step flow: impulse &rarr; vesicles fuse &rarr; neurotransmitters in cleft &rarr; bind receptors &rarr; ion channels open (excitatory or inhibitory).',
    'Make a <b>brain table</b> with three columns: part, location, function. Practise the NCERT exercise pairs: thalamus vs hypothalamus, cerebrum vs cerebellum, afferent vs efferent, dendrite vs axon.'
  ],
  neet:[
    'Number traps: the pump moves <b>3 Na<sup>+</sup> out for 2 K<sup>+</sup> in</b>; there are <b>three meninges</b> (dura, arachnoid, pia from outside); <b>four</b> lobes in the corpora quadrigemina; <b>three</b> parts in the brain stem.',
    'Direction traps: dendrites carry impulses <b>towards</b> the cell body; afferent fibres go <b>to</b> the CNS; inside current flows <b>A &rarr; B</b>, outside <b>B &rarr; A</b>; K<sup>+</sup> moves <b>out</b> during repolarisation.',
    'Location traps: bipolar neurons in the <b>retina</b>, multipolar in the <b>cerebral cortex</b>, unipolar in the <b>embryo</b>; myelinated fibres in <b>spinal and cranial nerves</b>; the <b>cerebellum is not</b> part of the brain stem.',
    'Function matching is common: <b>hypothalamus</b> (temperature, hunger, thirst, hormones), <b>medulla</b> (respiration, cardiovascular reflexes, gastric secretion), <b>pons</b> (fibre tracts), <b>limbic system</b> (emotions), <b>corpus callosum</b> (joins hemispheres).'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch18-assets/ncert-fig-18-*.jpg); every diagram of this chapter has an NCERT figure */
const diagrams = [
  {key:'tier1', fig:'Structure of a Neuron', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Dendrites, Nissl&rsquo;s granules, Cell body, Nucleus, Schwann cell, Axon, Myelin sheath, Node of Ranvier, Axon terminal, Synaptic knob', src:'ncert-fig-18-1.jpg', ncert:'Fig. 18.1'},
  {key:'tier1', fig:'Sagittal Section of the Human Brain', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Forebrain (Cerebrum, Thalamus, Hypothalamus), Cerebral hemisphere, Corpus callosum, Midbrain, Cerebral aqueduct, Hindbrain (Pons, Cerebellum, Medulla), Spinal cord', src:'ncert-fig-18-4.jpg', ncert:'Fig. 18.4'},
  {key:'tier2', fig:'Axon Terminal and Synapse', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Axon, Axon terminal, Synaptic vesicles, Pre-synaptic membrane, Synaptic cleft, Post-synaptic membrane, Receptors, Neurotransmitters, Synapse', src:'ncert-fig-18-3.jpg', ncert:'Fig. 18.3'},
  {key:'tier2', fig:'Impulse Conduction Through an Axon (Points A and B)', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Site A with Na<sup>+</sup> entering, Site B, + and &minus; charges on the outer and inner surfaces, local current arrows (inside A &rarr; B, outside B &rarr; A)', src:'ncert-fig-18-2.jpg', ncert:'Fig. 18.2'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
