window.CAROUSELS['pu2-ch11'] = {
  ch: 11, title: 'ORGANISMS AND POPULATIONS',
  slides: [
    { type: 'cover', a: 'ORGANISMS &<br>POPULATIONS', b: 'GROWTH & INTERACTIONS',
      list: ['Population attributes', 'Age pyramids', 'Growth models', 'Life history', 'Population interactions'] },

    { h: 'Population Attributes', k: 'A group has traits an individual lacks',
      fig: { cards: [['👶', 'Birth rate', 'births per individual per unit time'], ['⚰️', 'Death rate', 'deaths per individual per unit time'],
                     ['⚖️', 'Sex ratio', 'e.g. 60% females, 40% males'], ['📊', 'Age distribution', 'shown as an **age pyramid**']] },
      box: ['tip', 'Example: 20 lotus plants last year + 8 new = 28. Birth rate = 8/20 = **0.4 offspring per lotus per year**.'] },

    { h: 'Age Pyramids', k: 'Shape tells the future', fig: 'agepyr',
      pts: ['**Expanding** (triangular): many young, population grows',
            '**Stable** (bell): young ≈ reproductive', '**Declining** (urn): fewer young than adults'] },

    { h: 'Population Density', k: 'How we measure size',
      fig: { cards: [['🔢', 'Numbers', 'count them, e.g. **Siberian cranes** at Bharatpur'], ['⚖️', 'Biomass / % cover', 'when one big tree vs 200 Parthenium plants'],
                     ['🐾', 'Indirect signs', '**pug marks, faecal pellets** for tigers'], ['🧫', 'Relative density', 'e.g. fish caught per trap']] },
      pts: ['N(t+1) = Nt + [(B + I) − (D + E)]',
            'Density **rises** with natality (B) and immigration (I); **falls** with mortality (D) and emigration (E)'] },

    { h: 'Growth Models', k: 'Exponential vs logistic', fig: 'growth',
      pts: ['**Exponential (J)**: unlimited resources; Nt = N₀e^rt',
            '**Logistic (S, Verhulst-Pearl)**: limited resources; levels off at **K**, the carrying capacity',
            '**r** = intrinsic rate of natural increase'] },

    { h: 'Value of r', k: 'Asked in NEET',
      fig: { stats: [['0.015', 'Norway rat'], ['0.12', 'Flour beetle'], ['0.0205', 'India, 1981']] },
      pts: ['**r** = birth rate − death rate (per capita)', 'Higher r means the population grows faster'],
      box: ['trap', 'Most real populations follow the **logistic (S)** curve because resources run out.'] },

    { h: 'Life History Variation', k: 'Breeding strategies',
      fig: { vs: [['Breed once', '#5B2EE0', ['**Pacific salmon** fish', '**Bamboo**']],
                  ['Breed many times', '#0F8A76', ['Most **birds** and **mammals**']],
                  ['Many small / few large', '#C2185B', ['**Oysters, pelagic fish**: many small young', 'Birds, mammals: few large young']]] },
      box: ['tip', 'Natural selection shapes these traits to give the best **reproductive fitness** in each habitat.'] },

    { h: 'Population Interactions', k: 'Who gains, who loses',
      table: [['Interaction', 'Species A', 'Species B'],
              ['Mutualism', '+', '+'], ['Competition', '−', '−'], ['Predation', '+', '−'],
              ['Parasitism', '+', '−'], ['Commensalism', '+', '0'], ['Amensalism', '−', '0']] },

    { h: 'Predation', k: 'Nature\u2019s balance',
      pts: ['Predators keep prey in check: **prickly pear cactus** in Australia was controlled by a cactus-eating moth',
            'They keep **species diversity** high by lowering competition among prey',
            '**Monarch butterfly** tastes bad: it takes a poison from a weed as a caterpillar',
            '**Calotropis** makes cardiac glycosides; cattle and goats avoid it',
            'Prey defence: **camouflage** (cryptic colours) in frogs and insects'] },

    { h: 'Competition', k: 'When resources are limited',
      fig: { cards: [['🔬', 'Gause\u2019s principle', 'two species with the same resource cannot live together: the weaker goes **extinct**'],
                     ['🐢', 'Abingdon tortoise', 'Galapagos: died out within 10 years of **goats** arriving'],
                     ['🐚', 'Connell\u2019s barnacles', '**Balanus** pushed **Chthamalus** off the rocks, Scotland'],
                     ['🐦', 'MacArthur\u2019s warblers', '5 species on one tree: **resource partitioning**']] },
      box: ['trap', 'Competition can happen between **unrelated** species too, e.g. flamingos and fish for zooplankton.'] },

    { h: 'Parasitism', k: 'Living at the host\u2019s cost',
      fig: { cards: [['🪱', 'Liver fluke', 'needs **two intermediate hosts**: a snail and a fish'], ['🌿', 'Cuscuta', 'no chlorophyll; grows on **hedge plants**'],
                     ['🐦', 'Brood parasitism', '**cuckoo (koel)** lays eggs in the **crow\u2019s nest**'], ['🦟', 'Ecto vs endo', 'lice on humans vs tapeworm inside']] },
      box: ['trap', 'Parasites often **lose** organs they do not need: sense organs, digestive system. They have high **reproductive capacity**.'] },

    { h: 'Commensalism & Mutualism', k: 'Living together',
      fig: { vs: [['Commensalism (+, 0)', '#2C6BD6', ['**Orchid** on a mango branch', '**Barnacles** on a whale', '**Cattle egret** and grazing cattle', '**Clownfish** in sea anemone']],
                  ['Mutualism (+, +)', '#0F8A76', ['**Lichens**: fungus + alga', '**Mycorrhiza**: fungus + root', '**Fig and wasp**: pollination + egg site', '**Ophrys** orchid tricks bees (sexual deceit)']]] },
      box: ['tip', '**Amensalism** (−, 0): one is harmed, the other is not affected, e.g. Penicillium kills bacteria.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Logistic curve shape', 'S (sigmoid)'], ['Carrying capacity', 'K'], ['r of India, 1981', '0.0205'],
              ['Breeds once in life', 'Pacific salmon, bamboo'], ['Competitive exclusion', 'Gause'], ['Brood parasite', 'Cuckoo (koel)'],
              ['Pollinated by sexual deceit', 'Ophrys'], ['Fig is pollinated by', 'Fig wasp'], ['+ / 0 interaction', 'Commensalism']] }
  ]
};
