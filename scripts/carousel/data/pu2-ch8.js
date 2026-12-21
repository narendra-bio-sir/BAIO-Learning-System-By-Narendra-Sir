window.CAROUSELS['pu2-ch8'] = {
  ch: 8, title: 'MICROBES IN HUMAN WELFARE',
  slides: [
    { type: 'cover', a: 'MICROBES IN<br>HUMAN WELFARE', b: 'CURD TO BIOGAS',
      list: ['Household products', 'Industrial products', 'Sewage treatment', 'Biogas', 'Biocontrol & biofertilisers'] },

    { h: 'Microbes at Home', k: 'Household products',
      table: [['Product', 'Microbe / fact'],
              ['Curd', 'Lactobacillus (LAB); raises vitamin B12'], ['Idli, dosa dough', 'Bacteria ferment it; CO₂ puffs it up'], ['Bread', 'Baker\u2019s yeast, Saccharomyces cerevisiae'],
              ['Toddy', 'Fermented sap of palms'], ['Swiss cheese (big holes)', 'Propionibacterium sharmanii (CO₂)'], ['Roquefort cheese', 'Ripened by specific fungi']],
      box: ['tip', 'LAB also check **disease-causing microbes in the stomach**.'] },

    { h: 'Industrial Products', k: 'Fermenters make them in bulk',
      table: [['Product', 'Microbe'],
              ['Wine, beer (no distillation)', 'Brewer\u2019s yeast, S. cerevisiae'], ['Whisky, brandy, rum', 'Yeast + distillation'], ['Citric acid', 'Aspergillus niger'],
              ['Acetic acid', 'Acetobacter aceti'], ['Butyric acid', 'Clostridium butylicum'], ['Lactic acid', 'Lactobacillus']],
      pts: ['**Penicillin**: Alexander Fleming saw **Penicillium notatum** kill Staphylococci; Chain and Florey made it a medicine (Nobel, 1945)'] },

    { h: 'Enzymes & Bioactive Molecules', k: 'Medicine and industry',
      fig: { cards: [['🧺', 'Lipases', 'in detergents: remove oily stains'], ['🧃', 'Pectinases, proteases', 'clear bottled juices'],
                     ['🩸', 'Streptokinase', 'from **Streptococcus**: dissolves clots in heart attack patients'], ['🫀', 'Cyclosporin A', 'from **Trichoderma polysporum**: immunosuppressant for transplants'],
                     ['💊', 'Statins', 'from **Monascus purpureus**: lower blood cholesterol']] },
      box: ['trap', 'Streptokinase is a **clot buster**. Cyclosporin A **suppresses** immunity; it does not boost it.'] },

    { h: 'Sewage Treatment', k: 'STPs clean waste water',
      fig: { flow: [['Primary treatment', 'filtering and settling → primary sludge'], ['Aeration tank', 'flocs (bacteria + fungal threads) eat organic matter; BOD falls'],
                    ['Settling tank', 'flocs settle = activated sludge; part sent back'], ['Anaerobic sludge digester', 'bacteria make biogas: CH₄, H₂S, CO₂'], ['Clean effluent', 'released into rivers']], v: 1 },
      box: ['trap', '**BOD** = oxygen needed by bacteria to break down organic matter. **High BOD = more polluted** water.'] },

    { h: 'Biogas', k: 'Gobar gas',
      fig: { flow: [['Cattle dung + water', 'slurry', '🐄'], ['Methanogens', 'Methanobacterium, no oxygen', '🦠'], ['Biogas', 'mostly methane', '🔥'], ['Uses', 'cooking and lighting; slurry = manure', '💡']] },
      pts: ['Methanogens also live in the **rumen of cattle** and help digest cellulose',
            'Biogas technology in India: **IARI** and **KVIC**'] },

    { h: 'Biocontrol Agents', k: 'Microbes and insects vs pests',
      fig: { cards: [['🐞', 'Ladybird', 'eats **aphids**'], ['🪰', 'Dragonflies', 'eat **mosquitoes**'], ['🐛', 'Bacillus thuringiensis (Bt)', 'kills **butterfly caterpillars**'],
                     ['🍄', 'Trichoderma', 'fungus that fights plant **fungal pathogens**'], ['🧫', 'Baculoviruses', '**Nucleopolyhedrovirus**: narrow-spectrum, safe for others']] },
      box: ['tip', 'Biocontrol is part of **IPM** (integrated pest management): fewer chemicals, more natural enemies.'] },

    { h: 'Biofertilisers', k: 'Enrich the soil naturally',
      fig: { cards: [['🫘', 'Rhizobium', 'symbiotic N₂ fixation in **root nodules** of legumes'], ['🌾', 'Azotobacter, Azospirillum', '**free-living** N₂ fixers in soil'],
                     ['🍄', 'Mycorrhiza (Glomus)', 'absorbs **phosphorus**; resists drought and root pathogens'], ['🟢', 'Cyanobacteria', '**Anabaena, Nostoc, Oscillatoria**: N₂ in paddy fields']] } },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Curd bacteria', 'Lactobacillus'], ['Swiss cheese holes', 'Propionibacterium sharmanii'], ['Citric acid', 'Aspergillus niger'],
              ['Penicillin discovered by', 'Alexander Fleming'], ['Clot buster', 'Streptokinase'], ['Cholesterol-lowering', 'Statins (Monascus)'],
              ['Biogas bacteria', 'Methanogens'], ['Fungal biocontrol', 'Trichoderma'], ['Phosphorus uptake', 'Mycorrhiza (Glomus)']] }
  ]
};
