window.CAROUSELS['pu2-ch12'] = {
  ch: 12, title: 'ECOSYSTEM',
  slides: [
    { type: 'cover', a: 'ECOSYSTEM', b: 'ENERGY & PYRAMIDS',
      list: ['Structure & function', 'Productivity', 'Decomposition', 'Energy flow', 'Ecological pyramids'] },

    { h: 'Ecosystem', k: 'Living + non-living as one unit',
      fig: { cards: [['🌳', 'Terrestrial', 'forest, grassland, desert'], ['🌊', 'Aquatic', 'pond, lake, wetland, river, estuary'], ['🌾', 'Man-made', 'crop fields, aquarium']], cols: 3 },
      pts: ['**Stratification**: vertical layers, e.g. trees on top, then shrubs, then herbs and grasses',
            'Four functions: **productivity, decomposition, energy flow, nutrient cycling**'] },

    { h: 'Productivity', k: 'Rate of biomass made',
      fig: { stats: [['GPP − R', '= NPP'], ['170 bn t', 'annual NPP of the biosphere'], ['55 bn t', 'from oceans, despite 70% cover']] },
      pts: ['**Primary production**: biomass made by plants per area in a time (g m⁻² yr⁻¹ or kcal m⁻² yr⁻¹)',
            '**Secondary productivity**: rate of new organic matter made by **consumers**'],
      box: ['trap', 'Oceans cover about 70% of Earth but give only about **55 billion tons**: they are poorly productive.'] },

    { h: 'Decomposition', k: 'Detritus → inorganic nutrients',
      fig: { flow: [['Fragmentation', '**detritivores** (earthworm) break detritus into small bits'], ['Leaching', 'water-soluble nutrients go down into the soil'],
                    ['Catabolism', 'bacterial and fungal **enzymes** break it down'], ['Humification', 'dark, spongy **humus** forms; decays very slowly'], ['Mineralisation', 'humus releases **inorganic** nutrients']], v: 1 },
      box: ['tip', 'Fast when detritus is rich in **nitrogen and sugars**, and it is **warm and moist**. Slow with lignin, chitin, cold and no oxygen.'] },

    { h: 'Energy Flow', k: 'Sun → plants → animals',
      fig: { stats: [['< 50%', 'of sunlight is PAR'], ['2–10%', 'of PAR is captured by plants'], ['10%', 'passed to the next level']] },
      pts: ['Energy flows **one way**: sun → producers → consumers',
            'Each level loses energy as **heat** (second law of thermodynamics)',
            'Producers make food; **consumers** (herbivores, carnivores) depend on them'],
      box: ['trap', 'Energy flow is **unidirectional**; nutrients are **recycled**.'] },

    { h: 'Food Chains', k: 'Grazing vs detritus',
      fig: { vs: [['Grazing food chain', '#0F8A76', ['Starts with **producers**', 'Grass → goat → man', 'Less energy than DFC on land']],
                  ['Detritus food chain', '#D2691E', ['Starts with **dead organic matter**', 'Decomposers: fungi, bacteria (saprotrophs)', 'Major energy route in **terrestrial** systems']]] },
      box: ['trap', 'An organism can be at more than one trophic level in a **food web** (e.g. a sparrow eats seeds and worms).'] },

    { h: 'Trophic Levels', k: 'Who eats whom',
      fig: { pyramid: [['Top carnivore', 'tertiary consumer · man, lion'], ['Carnivore', 'secondary consumer · bird, fish, wolf'], ['Herbivore', 'primary consumer · insects, cow'], ['Producer', 'phytoplankton, grass, trees']] },
      box: ['tip', 'The number of trophic levels is limited because of the **10% law**: little energy reaches the top.'] },

    { h: 'Ecological Pyramids', k: 'Upright or inverted?',
      table: [['Pyramid', 'Shape', 'Example'],
              ['Energy', 'Always **upright**', 'Every ecosystem'], ['Biomass', 'Usually upright', 'Grassland, forest'],
              ['Biomass', '**Inverted**', 'Sea: fish > phytoplankton'], ['Numbers', 'Usually upright', 'Grassland'], ['Numbers', '**Inverted**', 'One tree with many insects']],
      box: ['trap', 'Pyramids leave out **saprophytes** and the same species at two levels, and suit only **simple food chains**.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['NPP equals', 'GPP − R'], ['Annual NPP of biosphere', '~170 billion t'], ['Annual NPP of oceans', '~55 billion t'],
              ['First step of decomposition', 'Fragmentation'], ['Dark spongy layer', 'Humus'], ['Share of sunlight as PAR', '< 50%'],
              ['Energy passed on', '10%'], ['Always-upright pyramid', 'Energy'], ['Inverted biomass pyramid', 'Sea']] }
  ]
};
