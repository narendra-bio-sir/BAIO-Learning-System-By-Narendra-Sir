window.CAROUSELS['pu1-ch18'] = {
  ch: 18, title: 'NEURAL CONTROL AND COORDINATION',
  slides: [
    { type: 'cover', a: 'NEURAL CONTROL &<br>COORDINATION', b: 'THE BODY\u2019S WIRING',
      list: ['Neural system', 'The neuron', 'Nerve impulse', 'Synapse', 'The human brain'] },

    { h: 'The Neural System', k: 'From Hydra to humans',
      pts: ['**Hydra**: a simple network of neurons; insects: a brain and ganglia; vertebrates: well developed'],
      rows: [['CNS', '**brain + spinal cord**: processes information', '#5B2EE0'],
             ['PNS', 'all **cranial and spinal nerves**: afferent (to CNS) and efferent (from CNS)', '#0F8A76'],
             ['Somatic', 'CNS → **skeletal muscles** (voluntary)', '#D2691E'],
             ['Autonomic', 'CNS → **involuntary organs**, smooth muscles: **sympathetic** and **parasympathetic**', '#C2185B']] },

    { h: 'The Neuron', k: 'Structural and functional unit',
      fig: { flow: [['Dendrites', 'short; carry impulses **towards** the cell body', '🌿'], ['Cell body', 'has **Nissl\u2019s granules**', '⚪'], ['Axon', 'long; ends in **synaptic knobs** with neurotransmitters', '➖']] },
      table: [['Type', 'Found in'], ['Multipolar', 'Cerebral cortex'], ['Bipolar', 'Retina of the eye'], ['Unipolar', 'Embryonic stage']] },

    { h: 'Myelinated vs Non-myelinated', k: 'Two kinds of axons',
      fig: { vs: [['Myelinated', '#5B2EE0', ['Wrapped by **Schwann cells** (myelin sheath)', 'Gaps = **nodes of Ranvier**', 'In **spinal and cranial nerves**']],
                  ['Non-myelinated', '#0F8A76', ['Schwann cell around the axon but **no myelin sheath**', 'Common in **autonomic** and somatic neural systems']]] } },

    { h: 'Resting Potential', k: 'A polarised membrane',
      pts: ['At rest the membrane lets **K⁺** through easily, **Na⁺** hardly at all, and not the negative proteins',
            'Inside the axon: **high K⁺**, negative proteins, **low Na⁺**; outside: **high Na⁺**, low K⁺',
            '**Na⁺/K⁺ pump** moves **3 Na⁺ out** for every **2 K⁺ in**'],
      box: ['tip', 'Outside **positive**, inside **negative**: the membrane is **polarised**.'] },

    { h: 'Nerve Impulse', k: 'Action potential',
      fig: { flow: [['Stimulus', 'membrane becomes permeable to **Na⁺**'], ['Depolarisation', 'Na⁺ rushes in; inside turns **positive**'], ['Impulse moves', 'next part of the axon depolarises in turn'], ['Repolarisation', '**K⁺ moves out**; resting state restored']], v: 1 },
      box: ['trap', 'Depolarisation is due to **Na⁺ influx**; repolarisation is due to **K⁺ efflux**.'] },

    { h: 'Synapse', k: 'Where two neurons meet',
      fig: { vs: [['Electrical synapse', '#2C6BD6', ['Membranes very close together', 'Current flows **directly**', '**Faster**, but **rare** in our body']],
                  ['Chemical synapse', '#C2185B', ['Gap = **synaptic cleft**', 'Vesicles release **neurotransmitters** (e.g. acetylcholine)', 'They bind receptors and open **ion channels**']]] },
      box: ['tip', 'The new potential in the next neuron can be **excitatory** or **inhibitory**.'] },

    { h: 'The Forebrain', k: 'Cerebrum, thalamus, hypothalamus',
      rows: [['Meninges', '**dura mater** (outer), **arachnoid** (middle), **pia mater** (inner, touching the brain)', '#7A4B00'],
             ['Cerebrum', 'two hemispheres joined by the **corpus callosum**; **cerebral cortex** = grey matter with sensory, motor and association areas', '#5B2EE0'],
             ['Thalamus', 'major coordinating centre for **sensory and motor** signals', '#0F8A76'],
             ['Hypothalamus', 'controls **body temperature, hunger, thirst**; makes hypothalamic hormones', '#C2185B'],
             ['Limbic system', '**amygdala, hippocampus**: emotions, motivation, sexual behaviour', '#D2691E']] },

    { h: 'Midbrain & Hindbrain', k: 'The brain stem',
      fig: { cards: [['🔷', 'Midbrain', '**cerebral aqueduct** runs through it; **corpora quadrigemina** on top'], ['🌉', 'Pons', 'fibre tracts connecting brain regions'],
                     ['🎯', 'Cerebellum', 'very folded; has the **most neurons**'], ['❤️', 'Medulla', 'controls **breathing, heart reflexes** and gastric secretions']] },
      box: ['trap', '**Brain stem** = midbrain + pons + medulla oblongata. The cerebellum is **not** part of it.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Carries impulse to cell body', 'Dendrite'], ['Granules in cell body', 'Nissl\u2019s granules'], ['Bipolar neurons', 'Retina'],
              ['Myelin made by', 'Schwann cells'], ['Na⁺/K⁺ pump ratio', '3 Na⁺ out : 2 K⁺ in'], ['Depolarisation due to', 'Na⁺ influx'],
              ['Joins two hemispheres', 'Corpus callosum'], ['Temperature control', 'Hypothalamus'], ['Breathing centre', 'Medulla']] }
  ]
};
