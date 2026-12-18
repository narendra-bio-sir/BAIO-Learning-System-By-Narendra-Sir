/* PU-I Chapter 18 — Neural Control and Coordination: topics, Study Mode and Concepts (English).
   Source: Narendra Sir's BAIO notes + NCERT Class 11 Ch 18 (reprint 2026-27, rationalised: sections 18.1-18.4 only;
   no eye, ear or reflex-action sections). Built into pu1-ch18.html by build.js. */
const NA = 'Na<sup>+</sup>', K = 'K<sup>+</sup>';
const topics = [
  {id:'coord', name:'Coordination & Neural System'},
  {id:'human', name:'Human Neural System (CNS & PNS)'},
  {id:'neuron', name:'Neuron: Structure & Types'},
  {id:'impulse', name:'Generation of Nerve Impulse'},
  {id:'conduction', name:'Conduction of Nerve Impulse'},
  {id:'synapse', name:'Transmission of Impulses (Synapse)'},
  {id:'forebrain', name:'Brain & Forebrain'},
  {id:'midhind', name:'Midbrain, Hindbrain & Brain Stem'}
];

const study = {
  'coord': {
    recap: [
      '<b>Coordination</b>: the process by which two or more organs <b>interact and complement</b> the functions of one another',
      'Coordination keeps the body in <b>homeostasis</b> (a steady internal state)',
      'The <b>neural system</b> and the <b>endocrine system</b> jointly coordinate and integrate all activities of the organs',
      'Neural system: <b>point-to-point</b> connections for <b>quick</b> coordination; endocrine system: <b>chemical integration</b> through hormones',
      'Neural organisation: a <b>network of neurons</b> in <i>Hydra</i>, <b>brain + ganglia</b> in insects, most developed in <b>vertebrates</b>'
    ],
    sections: [
      {h:'What Is Coordination?', body:'The functions of the organs and organ systems in our body must be coordinated to maintain <b>homeostasis</b>. <b>Coordination</b> is the process through which <b>two or more organs interact and complement the functions of one another</b>. Because of coordination, the organs of the body work together in a <b>synchronised fashion</b>, as one unit.'},
      {h:'Example: Physical Exercise', body:'During <b>physical exercise</b> the energy demand rises to maintain increased <b>muscular activity</b>. The supply of <b>oxygen</b> also has to increase. This needs an increase in the <b>rate of respiration</b>, <b>heart beat</b> and <b>blood flow</b> through the blood vessels. When exercise stops, the activities of nerves, lungs, heart and kidneys <b>gradually return to normal</b>. So the functions of muscles, lungs, heart, blood vessels, kidneys and other organs are <b>coordinated</b> while we exercise.'},
      {h:'Two Coordinating Systems', body:'In our body the <b>neural system</b> and the <b>endocrine system</b> jointly coordinate and integrate all the activities of the organs. The <b>neural system</b> provides an organised network of <b>point-to-point connections</b> for a <b>quick coordination</b>. The <b>endocrine system</b> provides <b>chemical integration</b> through <b>hormones</b>, which is slower but longer lasting. This chapter deals with the neural system: its parts, the nerve impulse and transmission across a synapse.'},
      {h:'Neural System in Animals', body:'The neural system of all animals is made of highly specialised cells called <b>neurons</b>, which can <b>detect, receive and transmit</b> different kinds of stimuli. The neural organisation is <b>very simple in lower invertebrates</b>: in <b><i>Hydra</i></b> it is just a <b>network of neurons</b>. It is better organised in <b>insects</b>, where a <b>brain</b> is present along with a number of <b>ganglia</b> and neural tissues. The <b>vertebrates</b> have a <b>more developed</b> neural system.'}
    ],
    table: {title:'Neural vs Endocrine Coordination', headers:['Feature','Neural system','Endocrine system'], rows:[
      ['Messenger','Nerve impulse (electrical) and neurotransmitters','Hormones (chemical)'],
      ['Type of connection','Point-to-point network of neurons','Through blood to target organs'],
      ['Speed','Very quick','Slower'],
      ['Duration of effect','Short','Long lasting'],
      ['Made of','Neurons','Endocrine glands and cells'],
      ['Example','Quick withdrawal, breathing control','Growth, metabolism, reproduction']
    ]},
    keyList: {title:'Remember: Coordination', items:[
      'Coordination = organs interact and complement each other to keep homeostasis',
      'Exercise raises respiration, heart beat and blood flow together: a coordinated response',
      'Neural = quick, point-to-point; endocrine = chemical, through hormones',
      'Hydra: network of neurons; insects: brain + ganglia; vertebrates: most developed'
    ]}
  },

  'human': {
    recap: [
      'The human neural system has two parts: the <b>central neural system (CNS)</b> and the <b>peripheral neural system (PNS)</b>',
      '<b>CNS</b> = <b>brain + spinal cord</b>: the site of <b>information processing and control</b>',
      '<b>PNS</b> = all the <b>nerves</b> of the body associated with the CNS',
      '<b>Afferent</b> fibres carry impulses <b>to</b> the CNS; <b>efferent</b> fibres carry regulatory impulses <b>from</b> the CNS',
      'PNS divisions: <b>somatic</b> (to skeletal muscles) and <b>autonomic</b> (to involuntary organs and smooth muscles: <b>sympathetic</b> and <b>parasympathetic</b>)'
    ],
    sections: [
      {h:'CNS and PNS', body:'The human neural system is divided into two parts: (i) the <b>central neural system (CNS)</b> and (ii) the <b>peripheral neural system (PNS)</b>. The <b>CNS</b> includes the <b>brain and the spinal cord</b> and is the <b>site of information processing and control</b>. The <b>PNS</b> comprises <b>all the nerves of the body</b> associated with the CNS (brain and spinal cord).'},
      {h:'Afferent and Efferent Fibres', body:'The nerve fibres of the PNS are of two types: <b>afferent fibres</b> and <b>efferent fibres</b>. The <b>afferent</b> nerve fibres transmit impulses <b>from tissues and organs to the CNS</b> (they carry sensory information inwards). The <b>efferent</b> fibres transmit <b>regulatory impulses from the CNS to the concerned peripheral tissues and organs</b> (they carry commands outwards).'},
      {h:'Somatic and Autonomic Divisions', body:'The PNS is divided into two divisions: the <b>somatic neural system</b> and the <b>autonomic neural system</b>. The <b>somatic</b> neural system relays impulses from the CNS to <b>skeletal muscles</b> (voluntary actions). The <b>autonomic</b> neural system transmits impulses from the CNS to the <b>involuntary organs and smooth muscles</b> of the body. The autonomic neural system is further classified into the <b>sympathetic neural system</b> and the <b>parasympathetic neural system</b>.'},
      {h:'Visceral Nervous System', body:'The <b>visceral nervous system</b> is the part of the peripheral nervous system that comprises the whole complex of <b>nerves, fibres, ganglia and plexuses</b> by which impulses travel <b>from the CNS to the viscera</b> and <b>from the viscera to the CNS</b>. It links the CNS with the internal organs such as the heart, lungs and gut.'}
    ],
    table: {title:'Divisions of the Human Neural System', headers:['Division','Made of / carries','Function'], rows:[
      ['CNS','Brain and spinal cord','Information processing and control'],
      ['PNS','All nerves associated with the CNS','Links the CNS with the body'],
      ['Afferent fibres','Tissues/organs &rarr; CNS','Carry sensory impulses to the CNS'],
      ['Efferent fibres','CNS &rarr; tissues/organs','Carry regulatory impulses from the CNS'],
      ['Somatic neural system','CNS &rarr; skeletal muscles','Voluntary movements'],
      ['Autonomic neural system','CNS &rarr; involuntary organs, smooth muscles','Sympathetic and parasympathetic control'],
      ['Visceral nervous system','Nerves, fibres, ganglia, plexuses','Two-way link between CNS and viscera']
    ]},
    keyList: {title:'Remember: CNS and PNS', items:[
      'CNS = brain + spinal cord; PNS = all nerves linked to the CNS',
      'Afferent = towards the CNS; efferent = away from the CNS',
      'Somatic &rarr; skeletal muscles; autonomic &rarr; involuntary organs and smooth muscles',
      'Autonomic = sympathetic + parasympathetic'
    ]}
  },

  'neuron': {
    recap: [
      'The <b>neuron</b> is the <b>structural and functional unit</b> of the neural system',
      'Three parts: <b>cell body</b>, <b>dendrites</b> and <b>axon</b> (NCERT Fig. 18.1)',
      'Cell body and dendrites contain <b>Nissl&rsquo;s granules</b>; dendrites carry impulses <b>towards</b> the cell body',
      'Axon carries impulses <b>away</b> from the cell body; its branches end in <b>synaptic knobs</b> with <b>synaptic vesicles</b> of <b>neurotransmitters</b>',
      'Types: <b>multipolar</b> (cerebral cortex), <b>bipolar</b> (retina), <b>unipolar</b> (embryonic); axons are <b>myelinated</b> or <b>non-myelinated</b>'
    ],
    sections: [
      {h:'Cell Body and Dendrites', body:'A neuron is a <b>microscopic structure</b> composed of three major parts: <b>cell body, dendrites and axon</b> (NCERT Fig. 18.1). The <b>cell body</b> (cyton) contains cytoplasm with typical cell organelles and certain granular bodies called <b>Nissl&rsquo;s granules</b>. <b>Short fibres</b> which <b>branch repeatedly</b> and project out of the cell body also contain Nissl&rsquo;s granules and are called <b>dendrites</b>. These fibres transmit impulses <b>towards the cell body</b>.'},
      {h:'Axon and Synaptic Knob', body:'The <b>axon</b> is a <b>long fibre</b>, the <b>distal end</b> of which is <b>branched</b>. Each branch terminates as a <b>bulb-like structure</b> called the <b>synaptic knob</b>, which possesses <b>synaptic vesicles</b> containing chemicals called <b>neurotransmitters</b>. The axons transmit nerve impulses <b>away from the cell body</b> to a <b>synapse</b> or to a <b>neuro-muscular junction</b>.'},
      {h:'Types of Neurons', body:'Based on the number of axons and dendrites, neurons are of <b>three types</b>. <b>Multipolar</b> neurons have <b>one axon and two or more dendrites</b>; they are found in the <b>cerebral cortex</b>. <b>Bipolar</b> neurons have <b>one axon and one dendrite</b>; they are found in the <b>retina of the eye</b>. <b>Unipolar</b> neurons have a cell body with <b>one axon only</b>; they are found usually in the <b>embryonic stage</b>.'},
      {h:'Myelinated and Non-myelinated Fibres', body:'There are two types of axons: <b>myelinated</b> and <b>non-myelinated</b>. <b>Myelinated</b> nerve fibres are enveloped by <b>Schwann cells</b>, which form a <b>myelin sheath</b> around the axon. The gaps between two adjacent myelin sheaths are called <b>nodes of Ranvier</b>. Myelinated fibres are found in <b>spinal and cranial nerves</b>. An <b>unmyelinated</b> nerve fibre is enclosed by a Schwann cell that <b>does not form a myelin sheath</b> around the axon; it is commonly found in the <b>autonomous and the somatic neural systems</b>.'}
    ],
    table: {title:'Types of Neurons and Nerve Fibres', headers:['Type','Structure','Found in'], rows:[
      ['Multipolar neuron','One axon, two or more dendrites','Cerebral cortex'],
      ['Bipolar neuron','One axon, one dendrite','Retina of the eye'],
      ['Unipolar neuron','Cell body with one axon only','Embryonic stage'],
      ['Myelinated fibre','Schwann cells form a myelin sheath; nodes of Ranvier between sheaths','Spinal and cranial nerves'],
      ['Non-myelinated fibre','Enclosed by a Schwann cell, no myelin sheath','Autonomous and somatic neural systems']
    ]},
    keyList: {title:'Remember: Neuron', items:[
      'Dendrites: short, branched, carry impulses towards the cell body; have Nissl&rsquo;s granules',
      'Axon: long, carries impulses away; ends in synaptic knobs with neurotransmitter vesicles',
      'Multipolar: cerebral cortex; bipolar: retina; unipolar: embryo',
      'Nodes of Ranvier = gaps between adjacent myelin sheaths'
    ]}
  },

  'impulse': {
    recap: [
      'Neurons are <b>excitable cells</b> because their membranes are in a <b>polarised state</b>',
      'At rest the axonal membrane is more permeable to <b>' + K + '</b> and nearly <b>impermeable to ' + NA + '</b> and to negatively charged proteins',
      'Axoplasm: <b>high ' + K + '</b>, negative proteins, <b>low ' + NA + '</b>; outside fluid: <b>low ' + K + '</b>, <b>high ' + NA + '</b>',
      'The <b>sodium-potassium pump</b> sends <b>3 ' + NA + ' out</b> for <b>2 ' + K + ' in</b>: outside <b>positive</b>, inside <b>negative</b>',
      'Potential difference across the resting membrane = <b>resting potential</b>; reversal at a stimulated site = <b>action potential</b> (nerve impulse)'
    ],
    sections: [
      {h:'Why Is the Neural Membrane Polarised?', body:'Neurons are <b>excitable cells</b> because their membranes are in a <b>polarised state</b>. Different types of <b>ion channels</b> are present on the neural membrane, and they are <b>selectively permeable</b> to different ions. When a neuron is <b>resting</b> (not conducting any impulse), the axonal membrane is comparatively <b>more permeable to potassium ions (' + K + ')</b> and <b>nearly impermeable to sodium ions (' + NA + ')</b>. The membrane is also <b>impermeable to the negatively charged proteins</b> present in the axoplasm.'},
      {h:'Concentration Gradient', body:'Consequently, the <b>axoplasm</b> inside the axon contains a <b>high concentration of ' + K + '</b> and negatively charged proteins and a <b>low concentration of ' + NA + '</b>. In contrast, the <b>fluid outside</b> the axon contains a <b>low concentration of ' + K + '</b> and a <b>high concentration of ' + NA + '</b>, and thus forms a <b>concentration gradient</b>.'},
      {h:'Sodium-Potassium Pump and Resting Potential', body:'These ionic gradients across the resting membrane are maintained by the <b>active transport</b> of ions by the <b>sodium-potassium pump</b>, which transports <b>3 ' + NA + ' outwards for 2 ' + K + '</b> into the cell. As a result, the <b>outer surface</b> of the axonal membrane possesses a <b>positive charge</b> while its <b>inner surface</b> becomes <b>negatively charged</b>; the membrane is therefore <b>polarised</b>. The electrical potential difference across the resting plasma membrane is called the <b>resting potential</b>.'},
      {h:'Depolarisation and Action Potential', body:'When a <b>stimulus</b> is applied at a site (NCERT Fig. 18.2, point <b>A</b>) on the polarised membrane, the membrane at site A becomes <b>freely permeable to ' + NA + '</b>. This leads to a <b>rapid influx of ' + NA + '</b>, followed by the <b>reversal of polarity</b> at that site: the <b>outer surface becomes negative</b> and the <b>inner side becomes positive</b>. The membrane at site A is thus <b>depolarised</b>. The electrical potential difference across the membrane at site A is called the <b>action potential</b>, which is in fact termed the <b>nerve impulse</b>.'}
    ],
    table: {title:'Resting vs Action Potential', headers:['Feature','Resting potential','Action potential'], rows:[
      ['State of membrane','Polarised','Depolarised'],
      ['Outer surface','Positive','Negative'],
      ['Inner surface','Negative','Positive'],
      ['Permeability','More to ' + K + ', nearly none to ' + NA,'Freely permeable to ' + NA],
      ['Main ion movement','Pump: 3 ' + NA + ' out, 2 ' + K + ' in','Rapid influx of ' + NA],
      ['Meaning','Neuron at rest, ready to fire','Nerve impulse at the stimulated site']
    ]},
    keyList: {title:'Remember: Nerve Impulse Generation', items:[
      'Resting membrane: more permeable to K<sup>+</sup>, nearly impermeable to Na<sup>+</sup>',
      'Inside: high K<sup>+</sup>, negative proteins, low Na<sup>+</sup>; outside: high Na<sup>+</sup>, low K<sup>+</sup>',
      'Na<sup>+</sup>-K<sup>+</sup> pump: 3 Na<sup>+</sup> out, 2 K<sup>+</sup> in (active transport)',
      'Stimulus &rarr; Na<sup>+</sup> influx &rarr; polarity reversed = action potential'
    ]}
  },

  'conduction': {
    recap: [
      'At site <b>A</b> the membrane is depolarised; just ahead, at site <b>B</b>, it is still polarised (outside +, inside &minus;)',
      'Current flows on the <b>inner surface from A to B</b> and on the <b>outer surface from B to A</b>, completing the circuit',
      'The polarity at B reverses, so an <b>action potential is generated at B</b>: the impulse moves along the axon',
      'The rise in ' + NA + ' permeability is <b>extremely short-lived</b>; it is followed by a rise in <b>' + K + ' permeability</b>',
       K + ' <b>diffuses outside</b> and <b>restores the resting potential</b> (repolarisation): the fibre can be stimulated again'
    ],
    sections: [
      {h:'Sites A and B', body:'After the action potential develops at site <b>A</b>, the membrane at sites <b>immediately ahead</b> (for example, site <b>B</b>) still has a <b>positive charge on the outer surface</b> and a <b>negative charge on its inner surface</b> (NCERT Fig. 18.2). So two neighbouring sites of the same axon now have <b>opposite polarities</b>.'},
      {h:'Local Current Flow', body:'As a result, a <b>current flows on the inner surface from site A to site B</b>. On the <b>outer surface</b>, current flows <b>from site B to site A</b> to <b>complete the circuit</b> of current flow. Hence the polarity at site B is <b>reversed</b>, and an <b>action potential is generated at site B</b>. Thus the impulse generated at site A arrives at site B.'},
      {h:'The Impulse Travels Along the Axon', body:'The sequence is <b>repeated along the length of the axon</b>, and consequently the impulse is <b>conducted</b>. The nerve impulse is therefore conducted along the axon membrane in the form of a <b>wave of depolarisation and repolarisation</b>.'},
      {h:'Repolarisation: Back to Rest', body:'The rise in the stimulus-induced permeability to ' + NA + ' is <b>extremely short-lived</b>. It is quickly followed by a <b>rise in permeability to ' + K + '</b>. Within a <b>fraction of a second</b>, ' + K + ' <b>diffuses outside</b> the membrane and <b>restores the resting potential</b> of the membrane at the site of excitation, and the fibre becomes <b>once more responsive</b> to further stimulation.'}
    ],
    table: {title:'Events in Impulse Conduction (NCERT Fig. 18.2)', headers:['Step','What happens','Result'], rows:[
      ['1. Stimulus at A','Membrane at A becomes freely permeable to ' + NA,'Rapid ' + NA + ' influx'],
      ['2. Depolarisation at A','Outside negative, inside positive','Action potential at A'],
      ['3. Local current','Inside A &rarr; B; outside B &rarr; A','Circuit completed'],
      ['4. Action potential at B','Polarity at B reversed','Impulse arrives at B'],
      ['5. Repolarisation at A',K + ' permeability rises, ' + K + ' diffuses out','Resting potential restored'],
      ['6. Repeat','Sequence repeats along the axon','Impulse conducted']
    ]},
    keyList: {title:'Remember: Conduction', items:[
      'Inner surface current: A &rarr; B; outer surface current: B &rarr; A',
      'Impulse = wave of depolarisation and repolarisation',
      'Na<sup>+</sup> permeability rise is very short-lived; then K<sup>+</sup> permeability rises',
      'K<sup>+</sup> diffusing out restores the resting potential'
    ]}
  },

  'synapse': {
    recap: [
      'A nerve impulse passes from one neuron to another through junctions called <b>synapses</b>',
      'A synapse is formed by the membranes of a <b>pre-synaptic</b> and a <b>post-synaptic</b> neuron, which may or may not be separated by a <b>synaptic cleft</b>',
      '<b>Electrical synapse</b>: membranes very close; current flows directly; <b>always faster</b>; <b>rare</b> in our system',
      '<b>Chemical synapse</b>: membranes separated by a fluid-filled <b>synaptic cleft</b>; impulses carried by <b>neurotransmitters</b>',
      'Neurotransmitters bind to <b>receptors</b> on the post-synaptic membrane, open <b>ion channels</b>: new potential is <b>excitatory or inhibitory</b>'
    ],
    sections: [
      {h:'What Is a Synapse?', body:'A nerve impulse is transmitted from one neuron to another through junctions called <b>synapses</b>. A synapse is formed by the membranes of a <b>pre-synaptic neuron</b> and a <b>post-synaptic neuron</b>, which may or may not be separated by a gap called the <b>synaptic cleft</b>. There are two types of synapses: <b>electrical synapses</b> and <b>chemical synapses</b>.'},
      {h:'Electrical Synapse', body:'At electrical synapses, the membranes of the pre- and post-synaptic neurons are in <b>very close proximity</b>. <b>Electrical current can flow directly</b> from one neuron into the other across these synapses. Transmission of an impulse across an electrical synapse is <b>very similar to impulse conduction along a single axon</b>. Impulse transmission across an electrical synapse is <b>always faster</b> than across a chemical synapse. Electrical synapses are <b>rare</b> in our system.'},
      {h:'Chemical Synapse: Release of Neurotransmitters', body:'At a chemical synapse, the membranes of the pre- and post-synaptic neurons are separated by a <b>fluid-filled space</b> called the <b>synaptic cleft</b> (NCERT Fig. 18.3). Chemicals called <b>neurotransmitters</b> are involved in transmission. The <b>axon terminals</b> contain <b>vesicles</b> filled with these neurotransmitters. When an impulse (action potential) <b>arrives at the axon terminal</b>, it stimulates the movement of the <b>synaptic vesicles towards the membrane</b>, where they <b>fuse with the plasma membrane</b> and <b>release their neurotransmitters into the synaptic cleft</b>.'},
      {h:'Receptors and the New Potential', body:'The released neurotransmitters <b>bind to their specific receptors</b> present on the <b>post-synaptic membrane</b>. This binding <b>opens ion channels</b>, allowing the entry of ions which can generate a <b>new potential in the post-synaptic neuron</b>. The new potential developed may be either <b>excitatory</b> (it can fire the next neuron) or <b>inhibitory</b> (it makes firing harder).'}
    ],
    table: {title:'Electrical vs Chemical Synapse', headers:['Feature','Electrical synapse','Chemical synapse'], rows:[
      ['Gap between membranes','Very close proximity','Fluid-filled synaptic cleft'],
      ['How the impulse crosses','Current flows directly','Neurotransmitters diffuse across the cleft'],
      ['Speed','Always faster','Slower'],
      ['Similar to','Conduction along a single axon','A chemical relay'],
      ['Receptors needed','No','Yes, on the post-synaptic membrane'],
      ['Occurrence in our body','Rare','Common'],
      ['Effect on next neuron','Directly passes the impulse','Excitatory or inhibitory potential']
    ]},
    keyList: {title:'Remember: Synapse', items:[
      'Synapse = pre-synaptic membrane + post-synaptic membrane (+ synaptic cleft)',
      'Electrical: direct current, faster, rare',
      'Chemical: impulse &rarr; vesicles fuse &rarr; neurotransmitter into cleft &rarr; binds receptors &rarr; ion channels open',
      'New potential in the post-synaptic neuron: excitatory or inhibitory'
    ]}
  },

  'forebrain': {
    recap: [
      'The <b>brain</b> is the <b>central information processing organ</b>: the &lsquo;<b>command and control system</b>&rsquo;',
      'Protected by the <b>skull</b> and the <b>cranial meninges</b>: <b>dura mater</b> (outer), <b>arachnoid</b> (thin middle), <b>pia mater</b> (inner)',
      'Three parts: <b>forebrain</b>, <b>midbrain</b> and <b>hindbrain</b> (NCERT Fig. 18.4); forebrain = <b>cerebrum, thalamus, hypothalamus</b>',
      'Cerebrum: two <b>cerebral hemispheres</b> joined by the <b>corpus callosum</b>; <b>cortex = grey matter</b>, inner tracts = <b>white matter</b>',
      '<b>Thalamus</b>: sensory and motor coordinating centre; <b>hypothalamus</b>: temperature, eating, drinking, hormones; <b>limbic system</b>: emotions'
    ],
    sections: [
      {h:'The Brain: Command and Control System', body:'The brain is the <b>central information processing organ</b> of our body and acts as the <b>&lsquo;command and control system&rsquo;</b>. It controls <b>voluntary movements</b>, <b>balance</b> of the body, functioning of <b>vital involuntary organs</b> (lungs, heart, kidneys), <b>thermoregulation</b>, <b>hunger and thirst</b>, <b>circadian (24-hour) rhythms</b>, activities of several <b>endocrine glands</b> and <b>human behaviour</b>. It is also the site for processing of <b>vision, hearing, speech, memory, intelligence, emotions and thoughts</b>.'},
      {h:'Protection: Cranial Meninges', body:'The human brain is well protected by the <b>skull</b>. Inside the skull, the brain is covered by the <b>cranial meninges</b>, consisting of an <b>outer</b> layer called the <b>dura mater</b>, a <b>very thin middle</b> layer called the <b>arachnoid</b> and an <b>inner</b> layer (in contact with the brain tissue) called the <b>pia mater</b>. The brain can be divided into three major parts: (i) <b>forebrain</b>, (ii) <b>midbrain</b> and (iii) <b>hindbrain</b> (NCERT Fig. 18.4).'},
      {h:'Cerebrum, Cortex and White Matter', body:'The forebrain consists of the <b>cerebrum, thalamus and hypothalamus</b>. The <b>cerebrum</b> forms the <b>major part</b> of the human brain. A <b>deep cleft</b> divides it longitudinally into the <b>left and right cerebral hemispheres</b>, connected by a tract of nerve fibres called the <b>corpus callosum</b>. The layer of cells covering the hemisphere is the <b>cerebral cortex</b>, thrown into prominent <b>folds</b>; it is called <b>grey matter</b> because the <b>neuron cell bodies</b> are concentrated here. The cortex has <b>motor areas</b>, <b>sensory areas</b> and large <b>association areas</b> (neither clearly sensory nor motor) for <b>intersensory associations, memory and communication</b>. Myelinated fibres of the tracts form the inner part of the hemisphere, the <b>white matter</b>.'},
      {h:'Thalamus, Hypothalamus and Limbic System', body:'The cerebrum wraps around the <b>thalamus</b>, a <b>major coordinating centre for sensory and motor signalling</b>. The <b>hypothalamus</b> lies at the <b>base of the thalamus</b>; it contains centres that control <b>body temperature</b> and the <b>urge for eating and drinking</b>, and groups of <b>neurosecretory cells</b> that secrete <b>hypothalamic hormones</b>. The inner parts of the cerebral hemispheres and deep structures like the <b>amygdala</b> and <b>hippocampus</b> form the <b>limbic lobe or limbic system</b>. Along with the hypothalamus it regulates <b>sexual behaviour</b>, <b>emotional reactions</b> (excitement, pleasure, rage, fear) and <b>motivation</b>.'}
    ],
    table: {title:'Parts of the Forebrain', headers:['Part','Structure','Function'], rows:[
      ['Cerebral hemispheres','Left and right halves, joined by corpus callosum','Major part of the brain'],
      ['Cerebral cortex (grey matter)','Folded outer layer of neuron cell bodies','Motor, sensory and association areas'],
      ['White matter','Myelinated fibre tracts inside','Opaque white connections'],
      ['Thalamus','Wrapped by the cerebrum','Coordinating centre for sensory and motor signals'],
      ['Hypothalamus','At the base of the thalamus','Temperature, eating, drinking; hypothalamic hormones'],
      ['Limbic system','Inner hemispheres + amygdala, hippocampus','Sexual behaviour, emotions, motivation']
    ]},
    keyList: {title:'Remember: Forebrain', items:[
      'Meninges from outside: dura mater &rarr; arachnoid &rarr; pia mater',
      'Corpus callosum joins the two cerebral hemispheres',
      'Grey matter = cortex (cell bodies); white matter = myelinated tracts',
      'Hypothalamus: temperature, hunger, thirst, neurosecretory hormones'
    ]}
  },

  'midhind': {
    recap: [
      'The <b>midbrain</b> lies between the <b>thalamus/hypothalamus</b> of the forebrain and the <b>pons</b> of the hindbrain',
      'A canal called the <b>cerebral aqueduct</b> passes through the midbrain; its dorsal part has four lobes, the <b>corpora quadrigemina</b>',
      'The <b>hindbrain</b> = <b>pons, cerebellum and medulla oblongata</b>',
      'Pons: <b>fibre tracts</b> linking brain regions; cerebellum: very <b>convoluted</b> for more neurons; medulla: <b>respiration, cardiovascular reflexes, gastric secretions</b>',
      '<b>Brain stem</b> = <b>midbrain + pons + medulla oblongata</b>: connects the brain and the spinal cord'
    ],
    sections: [
      {h:'Midbrain', body:'The <b>midbrain</b> is located <b>between the thalamus/hypothalamus</b> of the forebrain and the <b>pons</b> of the hindbrain. A canal called the <b>cerebral aqueduct</b> passes through the midbrain. The <b>dorsal portion</b> of the midbrain consists mainly of <b>four round swellings (lobes)</b> called the <b>corpora quadrigemina</b>. The midbrain receives and integrates <b>visual, tactile and auditory</b> inputs.'},
      {h:'Hindbrain: Pons and Cerebellum', body:'The <b>hindbrain</b> comprises the <b>pons, cerebellum and medulla</b> (also called the medulla oblongata). The <b>pons</b> consists of <b>fibre tracts that interconnect different regions of the brain</b>. The <b>cerebellum</b> has a <b>very convoluted surface</b> in order to provide <b>additional space for many more neurons</b>; it integrates information for <b>balance and posture</b>.'},
      {h:'Medulla Oblongata', body:'The <b>medulla</b> of the brain is <b>connected to the spinal cord</b>. The medulla contains centres which control <b>respiration</b>, <b>cardiovascular reflexes</b> and <b>gastric secretions</b>. This is why an injury to the medulla can be fatal: breathing and heart control are lost.'},
      {h:'Brain Stem', body:'Three major regions make up the <b>brain stem</b>: the <b>midbrain</b>, the <b>pons</b> and the <b>medulla oblongata</b>. The brain stem forms the <b>connection between the brain and the spinal cord</b>. Note that the <b>cerebellum is part of the hindbrain but not of the brain stem</b>.'}
    ],
    table: {title:'Midbrain, Hindbrain and Brain Stem', headers:['Part','Belongs to','Key feature / function'], rows:[
      ['Cerebral aqueduct','Midbrain','Canal passing through the midbrain'],
      ['Corpora quadrigemina','Midbrain (dorsal)','Four round lobes; visual and auditory inputs'],
      ['Pons','Hindbrain, brain stem','Fibre tracts interconnecting brain regions'],
      ['Cerebellum','Hindbrain','Very convoluted surface: space for more neurons'],
      ['Medulla oblongata','Hindbrain, brain stem','Respiration, cardiovascular reflexes, gastric secretions'],
      ['Brain stem','Midbrain + pons + medulla','Connects brain and spinal cord']
    ]},
    keyList: {title:'Remember: Midbrain and Hindbrain', items:[
      'Midbrain: cerebral aqueduct + corpora quadrigemina (4 lobes)',
      'Hindbrain = pons + cerebellum + medulla oblongata',
      'Medulla: respiration, cardiovascular reflexes, gastric secretions',
      'Brain stem = midbrain + pons + medulla (not the cerebellum)'
    ]}
  }
};

const concepts = {
  'coord': {
    hook:'When you run for a bus, your legs move faster, you breathe harder and your heart races &mdash; all at once, without you planning any of it. Who is coordinating all these organs?',
    chain:[
      'Every organ must work in step with the others to keep the internal state steady (homeostasis).',
      'Coordination is the interaction of two or more organs so that they complement one another.',
      'Exercise raises the energy demand, so oxygen supply, breathing rate, heart beat and blood flow all rise together.',
      'The neural system gives quick, point-to-point control; the endocrine system gives slower chemical control through hormones.',
      'Neural organisation grows more complex from Hydra (a nerve net) to insects (brain + ganglia) to vertebrates.'
    ],
    misconceptions:[
      {wrong:'Only the neural system coordinates the body.', right:'The neural and endocrine systems jointly coordinate and integrate all organ activities.'},
      {wrong:'Hormones act as fast as nerve impulses.', right:'Neural coordination is quick and point-to-point; hormonal (chemical) integration is slower.'},
      {wrong:'Hydra has a brain like insects.', right:'Hydra has only a network of neurons; insects have a brain with ganglia.'}
    ],
    analogy:'The neural system is like a telephone line: a direct call to one person, instantly. The endocrine system is like a radio broadcast: slower, but heard by every organ that is tuned in.',
    analytical:[
      {q:'Why do breathing and heart rate fall back to normal some time after exercise stops?', a:'The extra oxygen demand ends, so the neural and endocrine systems reduce the respiration rate, heart beat and blood flow step by step to restore homeostasis.'},
      {q:'Why would point-to-point neural connections suit a quick reflex better than hormones?', a:'Nerve impulses travel directly along neurons to one target within a fraction of a second, while hormones must travel through the blood and act on many targets more slowly.'}
    ]
  },
  'human': {
    hook:'A mosquito bites your arm. You feel it, and your other hand slaps it. Which nerve fibres told the brain, and which ones told the hand to move?',
    chain:[
      'The CNS (brain and spinal cord) processes information and takes decisions.',
      'The PNS is the set of all nerves that connect the CNS with the rest of the body.',
      'Afferent fibres carry impulses from tissues and organs to the CNS.',
      'Efferent fibres carry regulatory impulses from the CNS to tissues and organs.',
      'The somatic system controls skeletal muscles; the autonomic system (sympathetic and parasympathetic) controls involuntary organs and smooth muscles.'
    ],
    misconceptions:[
      {wrong:'The spinal cord is a part of the PNS.', right:'The spinal cord, with the brain, forms the CNS.'},
      {wrong:'Afferent fibres carry commands to muscles.', right:'Afferent fibres carry impulses to the CNS; efferent fibres carry commands from the CNS.'},
      {wrong:'The autonomic system controls skeletal muscles.', right:'The somatic system controls skeletal muscles; the autonomic system controls involuntary organs and smooth muscles.'}
    ],
    analogy:'The CNS is the head office, afferent fibres are the incoming mail and efferent fibres are the outgoing orders. The somatic branch handles the jobs you choose to do; the autonomic branch runs the factory machines automatically.',
    analytical:[
      {q:'If the efferent fibres to a leg were cut but the afferent fibres were intact, what would happen?', a:'The person would still feel touch and pain in the leg (afferent intact) but could not move it voluntarily (no efferent commands reach the muscles).'},
      {q:'Why is the heart beat controlled by the autonomic and not the somatic neural system?', a:'The heart is an involuntary organ; the autonomic system carries impulses from the CNS to involuntary organs and smooth muscles, whereas the somatic system supplies skeletal muscles.'}
    ]
  },
  'neuron': {
    hook:'Some neurons in your body are longer than your arm, yet each is a single cell. How can one cell carry a message so far, and so fast?',
    chain:[
      'A neuron has a cell body, dendrites and an axon.',
      'Dendrites (short, branched, with Nissl&rsquo;s granules) bring impulses towards the cell body.',
      'The long axon carries impulses away; its branches end in synaptic knobs holding vesicles of neurotransmitters.',
      'Neurons are multipolar (cerebral cortex), bipolar (retina) or unipolar (embryo) by the number of processes.',
      'Schwann cells wrap myelinated fibres in a myelin sheath with gaps called nodes of Ranvier; non-myelinated fibres lack the sheath.'
    ],
    misconceptions:[
      {wrong:'Dendrites carry impulses away from the cell body.', right:'Dendrites carry impulses towards the cell body; the axon carries them away.'},
      {wrong:'Nissl&rsquo;s granules are found in the axon.', right:'Nissl&rsquo;s granules are found in the cell body and dendrites.'},
      {wrong:'Unmyelinated fibres have no Schwann cell at all.', right:'An unmyelinated fibre is enclosed by a Schwann cell that does not form a myelin sheath.'}
    ],
    analogy:'A neuron is like a tree turned sideways: the branching crown (dendrites) collects signals, the trunk (axon) carries them, and the roots (axon terminals with synaptic knobs) pass them on.',
    analytical:[
      {q:'A neuron in the retina has one axon and one dendrite. What type is it, and where else in NCERT is another type mentioned?', a:'It is bipolar. Multipolar neurons are found in the cerebral cortex and unipolar neurons in the embryonic stage.'},
      {q:'Why are nodes of Ranvier important for a myelinated fibre?', a:'They are the gaps between adjacent myelin sheaths where the axon membrane is exposed, so the impulse jumps from node to node and travels faster.'}
    ]
  },
  'impulse': {
    hook:'A resting neuron is like a charged battery: outside positive, inside negative. Who keeps it charged, and what happens when you press its switch?',
    chain:[
      'At rest the axon membrane lets K<sup>+</sup> through more easily but is nearly closed to Na<sup>+</sup> and to negative proteins.',
      'So the inside holds high K<sup>+</sup> and negative proteins; the outside holds high Na<sup>+</sup>.',
      'The Na<sup>+</sup>-K<sup>+</sup> pump actively moves 3 Na<sup>+</sup> out for every 2 K<sup>+</sup> in, keeping the outside positive: the resting potential.',
      'A stimulus makes the membrane at that site freely permeable to Na<sup>+</sup>, and Na<sup>+</sup> rushes in.',
      'The polarity reverses (outside negative, inside positive): this depolarisation is the action potential, the nerve impulse.'
    ],
    misconceptions:[
      {wrong:'At rest the membrane is equally permeable to Na<sup>+</sup> and K<sup>+</sup>.', right:'At rest it is more permeable to K<sup>+</sup> and nearly impermeable to Na<sup>+</sup>.'},
      {wrong:'The Na<sup>+</sup>-K<sup>+</sup> pump moves 2 Na<sup>+</sup> out and 3 K<sup>+</sup> in.', right:'It moves 3 Na<sup>+</sup> out for 2 K<sup>+</sup> in, by active transport.'},
      {wrong:'During the action potential the inside becomes more negative.', right:'Na<sup>+</sup> influx makes the inside positive and the outside negative.'}
    ],
    analogy:'The resting membrane is a dam: the pump keeps a high level of Na<sup>+</sup> outside. A stimulus opens the gates, Na<sup>+</sup> floods in, and that sudden flood is the action potential.',
    analytical:[
      {q:'Why does the outer surface of a resting axon carry a positive charge?', a:'The pump sends 3 Na<sup>+</sup> out for every 2 K<sup>+</sup> it brings in, and the negative proteins cannot leave the axoplasm, so more positive charge builds up outside.'},
      {q:'What would happen to the resting potential if the Na<sup>+</sup>-K<sup>+</sup> pump stopped working?', a:'The ionic gradients would slowly run down, the membrane would lose its polarity and the neuron could no longer generate impulses.'}
    ]
  },
  'conduction': {
    hook:'Light a line of dominoes at one end and the fall runs all the way to the other end. How does an impulse started at one point of an axon reach its far end?',
    chain:[
      'Site A is depolarised (outside negative, inside positive); site B just ahead is still polarised (outside positive, inside negative).',
      'Current flows on the inner surface from A to B and on the outer surface from B to A, completing the circuit.',
      'This reverses the polarity at B, so an action potential is generated at B.',
      'The sequence repeats along the axon: the impulse is a wave of depolarisation and repolarisation.',
      'Behind the impulse, K<sup>+</sup> permeability rises, K<sup>+</sup> diffuses out and the resting potential is restored.'
    ],
    misconceptions:[
      {wrong:'On the outer surface, current flows from A to B.', right:'Inside, current flows A &rarr; B; outside, it flows B &rarr; A.'},
      {wrong:'The membrane stays permeable to Na<sup>+</sup> for a long time after the stimulus.', right:'The rise in Na<sup>+</sup> permeability is extremely short-lived; K<sup>+</sup> permeability rises quickly after it.'},
      {wrong:'The resting potential is restored by Na<sup>+</sup> moving back out.', right:'It is restored mainly by K<sup>+</sup> diffusing out of the membrane.'}
    ],
    analogy:'Conduction is like a Mexican wave in a stadium: each section stands up (depolarises) when its neighbour does, then sits down again (repolarises), so the wave travels while each person stays in place.',
    analytical:[
      {q:'Why can a nerve fibre carry a second impulse only after a short gap?', a:'The site of excitation must first be repolarised: K<sup>+</sup> diffuses out and restores the resting potential, and only then is the fibre responsive again.'},
      {q:'In NCERT Fig. 18.2, why does the impulse move from A to B and not back towards A?', a:'The membrane behind (at A) is repolarising and not yet ready to respond, while the region ahead (B) is still polarised and can be depolarised by the local current.'}
    ]
  },
  'synapse': {
    hook:'Two neurons do not usually touch. So how does an impulse jump from one to the next?',
    chain:[
      'A synapse is formed by the membranes of a pre-synaptic and a post-synaptic neuron.',
      'At an electrical synapse the membranes are very close and current flows directly: fast but rare.',
      'At a chemical synapse a fluid-filled synaptic cleft separates the membranes.',
      'An arriving impulse moves vesicles to the membrane; they fuse and release neurotransmitters into the cleft.',
      'Neurotransmitters bind receptors on the post-synaptic membrane, open ion channels and create an excitatory or inhibitory potential.'
    ],
    misconceptions:[
      {wrong:'Chemical synapses are faster than electrical synapses.', right:'Transmission across an electrical synapse is always faster.'},
      {wrong:'Neurotransmitters are stored in the dendrites of the pre-synaptic neuron.', right:'They are stored in synaptic vesicles in the axon terminals (synaptic knobs).'},
      {wrong:'Every neurotransmitter excites the next neuron.', right:'The new potential may be excitatory or inhibitory.'}
    ],
    analogy:'A chemical synapse is like passing a message across a river by boat: the boats (vesicles) carry the message (neurotransmitter) across the water (cleft) to a dock (receptor) on the other bank. An electrical synapse is a bridge: faster, but there are only a few of them.',
    analytical:[
      {q:'Why is impulse transmission one-way across a chemical synapse?', a:'Neurotransmitters are stored only in the vesicles of the pre-synaptic axon terminal, and the receptors are only on the post-synaptic membrane.'},
      {q:'A drug blocks the receptors on the post-synaptic membrane. What will happen?', a:'Neurotransmitters will be released but cannot bind, so ion channels will not open and no new potential will form in the post-synaptic neuron.'}
    ]
  },
  'forebrain': {
    hook:'Your brain decides when you feel hungry, how hot you are, what you remember and how angry you get. Which part of the brain does which job?',
    chain:[
      'The brain, protected by the skull and three meninges (dura mater, arachnoid, pia mater), is the command and control system.',
      'The forebrain has the cerebrum, thalamus and hypothalamus.',
      'The two cerebral hemispheres are joined by the corpus callosum; the folded cortex (grey matter) has motor, sensory and association areas.',
      'The thalamus coordinates sensory and motor signals; the hypothalamus controls temperature, eating, drinking and secretes hormones.',
      'The limbic system (amygdala, hippocampus) with the hypothalamus controls sexual behaviour, emotions and motivation.'
    ],
    misconceptions:[
      {wrong:'The pia mater is the outermost meninx.', right:'The dura mater is outermost; the arachnoid is in the middle and the pia mater is innermost.'},
      {wrong:'White matter is grey because of cell bodies.', right:'Grey matter (cortex) has cell bodies; white matter is made of myelinated fibre tracts.'},
      {wrong:'The corpus callosum joins the cerebrum to the cerebellum.', right:'It joins the left and right cerebral hemispheres.'}
    ],
    analogy:'The cerebrum is the CEO&rsquo;s office, the thalamus is the reception desk that routes every call, the hypothalamus is the building&rsquo;s thermostat and canteen manager, and the limbic system is the mood room.',
    analytical:[
      {q:'Why is the cerebral cortex thrown into folds?', a:'Folding increases the surface area, so many more neuron cell bodies fit inside the skull.'},
      {q:'A person loses the urge to eat and cannot control body temperature. Which part of the brain is likely damaged?', a:'The hypothalamus, which has centres for body temperature and the urge for eating and drinking.'}
    ]
  },
  'midhind': {
    hook:'A blow to the back of the head can stop breathing, even though the lungs are not hurt. Why is this region of the brain so vital?',
    chain:[
      'The midbrain lies between the thalamus/hypothalamus and the pons; the cerebral aqueduct runs through it.',
      'Its dorsal part has four lobes, the corpora quadrigemina.',
      'The hindbrain has the pons (fibre tracts), the cerebellum (convoluted, many neurons) and the medulla oblongata.',
      'The medulla controls respiration, cardiovascular reflexes and gastric secretions, and joins the spinal cord.',
      'The midbrain, pons and medulla together form the brain stem, which connects the brain to the spinal cord.'
    ],
    misconceptions:[
      {wrong:'The cerebellum is part of the brain stem.', right:'The brain stem is the midbrain, pons and medulla; the cerebellum is part of the hindbrain only.'},
      {wrong:'Corpora quadrigemina are part of the hindbrain.', right:'They are four lobes on the dorsal side of the midbrain.'},
      {wrong:'Breathing is controlled by the cerebrum.', right:'Centres controlling respiration are in the medulla oblongata.'}
    ],
    analogy:'The brain stem is the main highway between the city (brain) and the rest of the country (spinal cord); the medulla is the toll booth that also runs the city&rsquo;s life-support systems.',
    analytical:[
      {q:'Why does the cerebellum have a very convoluted surface?', a:'The folds provide additional space for many more neurons, which it needs to integrate information for balance and posture.'},
      {q:'Why is damage to the medulla oblongata often fatal?', a:'It contains the centres that control respiration and cardiovascular reflexes, so breathing and heart control are lost.'}
    ]
  }
};

module.exports = {topics, study, concepts};
