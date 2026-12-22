window.CAROUSELS['pu1-ch11'] = {
  ch: 11, title: 'PHOTOSYNTHESIS IN HIGHER PLANTS',
  slides: [
    { type: 'cover', a: 'PHOTOSYNTHESIS<br>IN HIGHER PLANTS', b: 'LIGHT INTO FOOD',
      list: ['Early experiments', 'Pigments & light reaction', 'Photophosphorylation', 'Calvin cycle & C4', 'Photorespiration & factors'] },

    { h: 'Early Experiments', k: 'Who found what',
      rows: [['Priestley, 1770', 'mouse and candle in a bell jar: **plants restore the air**', '#5B2EE0'],
             ['Ingenhousz', '**sunlight** is needed; only **green parts** release oxygen', '#0F8A76'],
             ['Sachs, 1854', 'glucose is made and stored as **starch**; chlorophyll is in **chloroplasts**', '#D2691E'],
             ['Engelmann', '**Cladophora** + aerobic bacteria: first **action spectrum** (blue and red light)', '#C2185B'],
             ['van Niel', 'purple and green bacteria: **O₂ comes from water**, not CO₂', '#2C6BD6']],
      box: ['tip', 'Overall: **6CO₂ + 12H₂O → C₆H₁₂O₆ + 6H₂O + 6O₂** (with light).'] },

    { h: 'Site & Pigments', k: 'Chloroplasts in mesophyll cells',
      fig: { vs: [['Where', '#0F8A76', ['**Grana** (thylakoids): light reaction', '**Stroma**: sugar-making (dark) reactions']],
                  ['Pigments', '#5B2EE0', ['**Chlorophyll a**: blue-green, the chief pigment', '**Chlorophyll b**: yellow-green', '**Xanthophylls** (yellow), **carotenoids** (yellow-orange)']]] },
      box: ['trap', 'Accessory pigments absorb more wavelengths and **protect chlorophyll a from photo-oxidation**.'] },

    { h: 'Light Reaction', k: 'Photochemical phase',
      fig: { flow: [['Light absorbed', 'by **LHC** in PS I and PS II', '☀️'], ['Water split', '**2H₂O → 4H⁺ + O₂ + 4e⁻**', '💧'], ['ATP + NADPH', 'made for the Calvin cycle', '🔋']] },
      pts: ['**PS I**: reaction centre **P700**; **PS II**: reaction centre **P680**',
            'Water-splitting complex is linked to **PS II**, on the **inner side** of the thylakoid'] },

    { h: 'Z Scheme', k: 'Non-cyclic electron flow',
      fig: { flow: [['PS II (P680)', 'electrons excited by light'], ['Plastoquinone', ''], ['Cytochrome b₆f', ''], ['Plastocyanin', ''], ['PS I (P700)', 'excited again by light'], ['Ferredoxin → NADP⁺ reductase', 'NADP⁺ → **NADPH**']], v: 1 },
      box: ['trap', '**Cyclic** flow uses **only PS I**, makes **ATP only** (no NADPH, no O₂); happens in **stroma lamellae** or with light above 680 nm.'] },

    { h: 'Chemiosmosis', k: 'How ATP is made',
      pts: ['Protons pile up in the **lumen**: from water splitting, from the carrier pump, and NADP⁺ reductase uses H⁺ in the **stroma**',
            'The **proton gradient** drives ATP synthase',
            '**CF₀**: in the membrane, the proton channel; **CF₁**: on the stroma side, makes **ATP**'] },

    { h: 'Calvin Cycle (C3)', k: 'Melvin Calvin, using ¹⁴C in Chlorella',
      fig: { flow: [['Carboxylation', '**RuBP + CO₂ → 2 PGA** by **RuBisCO**', '1️⃣'], ['Reduction', 'PGA → sugar; uses ATP and NADPH', '2️⃣'], ['Regeneration', 'RuBP formed again; uses ATP', '3️⃣']], v: 1 },
      table: [['For', 'ATP', 'NADPH'], ['1 CO₂', '3', '2'], ['1 glucose (6 turns)', '18', '12']] },

    { h: 'C4 Pathway', k: 'Hatch and Slack pathway',
      pts: ['First product: **oxaloacetic acid (OAA), 4-C**; plants like **maize, sorghum**',
            '**Kranz anatomy**: large **bundle sheath** cells, many chloroplasts, thick walls, no air spaces',
            'Mesophyll: **PEP** (3-C) takes CO₂ with **PEPcase**; bundle sheath releases CO₂ to the **Calvin cycle**'],
      box: ['trap', 'Mesophyll cells **lack RuBisCO**; bundle sheath cells **lack PEPcase**.'] },

    { h: 'Photorespiration', k: 'A wasteful pathway',
      fig: { vs: [['C3 plants', '#C2185B', ['RuBisCO also binds **O₂**', 'RuBP → 1 PGA + **phosphoglycolate**', '**No sugar, no ATP**; ATP used, CO₂ lost']],
                  ['C4 plants', '#0F8A76', ['CO₂ is **concentrated** at RuBisCO', 'So RuBisCO acts only as a carboxylase', '**No photorespiration**; higher productivity']]] } },

    { h: 'Factors Affecting Photosynthesis', k: 'Law of limiting factors',
      fig: { cards: [['☀️', 'Light', 'rate rises with light until other factors limit it'], ['🫧', 'CO₂', 'air has **0.03–0.04%**; C3 plants gain from more CO₂'],
                     ['🌡️', 'Temperature', 'C4 plants have a **higher** optimum'], ['💧', 'Water', 'shortage closes **stomata**; affects indirectly']] },
      box: ['tip', '**Blackman (1905)**: the factor in shortest supply limits the rate. Tomato, bell pepper are grown in **CO₂-rich greenhouses**.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['O₂ comes from', 'Water (van Niel)'], ['Chief pigment', 'Chlorophyll a'], ['PS II reaction centre', 'P680'],
              ['Cyclic photophosphorylation', 'Only PS I, ATP only'], ['First CO₂ acceptor (C3)', 'RuBP'], ['First product (C3)', 'PGA'],
              ['First product (C4)', 'OAA'], ['Kranz anatomy', 'C4 plants'], ['Law of limiting factors', 'Blackman']] }
  ]
};
