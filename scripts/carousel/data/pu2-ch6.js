window.CAROUSELS['pu2-ch6'] = {
  ch: 6, title: 'EVOLUTION',
  slides: [
    { type: 'cover', a: 'EVOLUTION', b: 'ORIGIN OF LIFE TO HUMANS',
      list: ['Origin of life & Miller', 'Evidences of evolution', 'Darwin & de Vries', 'Hardy–Weinberg principle', 'Human evolution'] },

    { h: 'Origin of Life', k: 'Chemical evolution',
      fig: { flow: [['Big Bang', '~20 billion years ago', '💥'], ['Earth forms', '~4.5 billion years ago', '🌍'], ['First life', '~4 billion years ago', '🦠']] },
      pts: ['**Oparin & Haldane**: first life came from non-living organic molecules (RNA, protein)',
            '**S. L. Miller (1953)**: CH₄, H₂, NH₃ and water vapour + electric discharge at **800 °C** → **amino acids**'],
      box: ['trap', 'Miller made **amino acids**, not life. It showed chemical evolution was possible on the early Earth.'] },

    { h: 'Evidences of Evolution', k: 'Fossils, anatomy, biochemistry',
      fig: { cards: [['🦴', 'Palaeontology', '**fossils** in rock layers of different ages'], ['🦇', 'Homologous organs', 'same structure, different job → **divergent** evolution'],
                     ['🦋', 'Analogous organs', 'different structure, same job → **convergent** evolution'], ['🧬', 'Biochemistry', 'similar proteins and genes show common ancestry']] } },

    { h: 'Homologous vs Analogous', k: 'Most asked comparison',
      fig: { vs: [['Homologous', '#5B2EE0', ['Forelimbs of **whale, bat, cheetah, human**', 'Vertebrate hearts and brains', 'Thorn of **Bougainvillea**, tendril of **Cucurbita**']],
                  ['Analogous', '#D2691E', ['Wings of **butterfly** and **bird**', 'Eye of **octopus** and mammals', 'Flippers of **penguin** and **dolphin**', '**Sweet potato** (root) and **potato** (stem)']]] },
      box: ['tip', 'Homologous = **same origin**, different use. Analogous = **same use**, different origin.'] },

    { h: 'Natural Selection in Action', k: 'Industrial melanism',
      fig: { vs: [['Before 1850', '#0F8A76', ['Tree trunks covered with white **lichens**', '**White-winged** moths hidden, more in number']],
                  ['After industrialisation', '#2A2150', ['Soot killed lichens; trunks turned dark', '**Dark-winged** moths hidden, more in number']]] },
      pts: ['Moth: **Biston betularia**, England', 'Other examples: **antibiotic-resistant bacteria**, herbicide and pesticide resistance'],
      box: ['trap', 'Selection did not make moths dark. Dark moths already existed; they **survived better** on dark trunks.'] },

    { h: 'Adaptive Radiation', k: 'One ancestor, many forms',
      fig: { cards: [['🐦', 'Darwin\u2019s finches', 'Galapagos Islands: many beak types from one seed-eating ancestor'], ['🦘', 'Australian marsupials', 'many marsupials from one ancestral stock'],
                     ['🐺', 'Convergent evolution', 'placental wolf and **Tasmanian wolf** (marsupial) look alike'], ['🌐', 'Idea', 'radiation into different habitats from one point']] },
      box: ['tip', 'Adaptive radiation = **divergent** evolution. Two radiations that look alike = **convergent** evolution.'] },

    { h: 'Theories of Evolution', k: 'Lamarck · Darwin · de Vries',
      table: [['Scientist', 'Idea', 'Example'],
              ['Lamarck', 'Use and disuse of organs', 'Long neck of giraffe'],
              ['Darwin', 'Natural selection; gradual change; fitness = reproductive fitness', 'Finches, Wallace too'],
              ['Hugo de Vries', 'Mutation; large sudden jumps (saltation)', 'Evening primrose (Oenothera)']],
      box: ['trap', 'Darwin\u2019s variations are **small and directional**; de Vries\u2019 mutations are **random and directionless**.'] },

    { h: 'Hardy–Weinberg Principle', k: 'Genetic equilibrium',
      fig: { stats: [['p² + 2pq + q²', '= 1 · genotype frequencies stay constant'], ['p + q', '= 1 · p = dominant, q = recessive allele']] },
      pts: ['Five factors disturb it: **gene flow, genetic drift, mutation, recombination, natural selection**',
            'Drift with a big change in a small new group = **founder effect**'],
      box: ['tip', 'If the frequencies change, **evolution** is happening. The change is the result of these five factors.'] },

    { h: 'Types of Natural Selection', k: 'Stabilising · directional · disruptive', fig: 'selection',
      pts: ['Grey dotted curve = population before selection; coloured curve = after selection'] },

    { h: 'Human Evolution', k: 'Ancestors to Homo sapiens',
      fig: { flow: [['Dryopithecus, Ramapithecus', '~15 mya · hairy, walked like gorillas'], ['Australopithecines', '~2 mya · East African grasslands'],
                    ['Homo habilis', '650–800 cc · first human-like, did not eat meat'], ['Homo erectus', '~1.5 mya · 900 cc · probably ate meat'],
                    ['Neanderthal man', '1400 cc · buried their dead'], ['Homo sapiens', 'Africa · ice age 75,000–10,000 years ago']], v: 1 },
      box: ['trap', 'Agriculture began about **10,000 years ago**, when human settlements started.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Amino acids from gases', 'S. L. Miller, 1953'], ['Industrial melanism moth', 'Biston betularia'], ['Thorn & tendril', 'Homologous'],
              ['Butterfly & bird wings', 'Analogous'], ['Galapagos finches', 'Adaptive radiation'], ['Mutation theory plant', 'Oenothera'],
              ['Hardy–Weinberg', 'p² + 2pq + q² = 1'], ['Brain 900 cc', 'Homo erectus'], ['Buried their dead', 'Neanderthal man']] }
  ]
};
