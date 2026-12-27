/* Photosynthesis in Higher Plants, Part 2: dark (biosynthetic) reaction. Facts from NCERT Class XI Ch 11 (2026-27 reprint). */
window.CAROUSELS['pu1-ch11-p2'] = {
  ch: 11, title: 'PHOTOSYNTHESIS IN HIGHER PLANTS', sub: 'I PUC · NEET · KCET · CHAPTER 11 · PART 2',
  slides: [
    { type: 'cover', a: 'PHOTOSYNTHESIS', b: 'IN HIGHER PLANTS', pill: 'PART 2 · DARK REACTION',
      list: ['Calvin cycle (C3)', 'ATP & NADPH count', 'C4 pathway & Kranz', 'Photorespiration', 'C3 vs C4 · limiting factors'] },

    { h: 'Biosynthetic Phase', k: 'Where are ATP & NADPH used?', fig: 'ps-l2d',
      pts: ['ATP and NADPH from the light reaction drive **CO₂ fixation into sugars** in the **stroma**',
            '**Melvin Calvin** used radioactive **¹⁴C** in algae: first product = **3-PGA (3C)** → **C3 pathway**',
            'In some plants the first product is **OAA (4C)** → **C4 pathway**',
            'Primary CO₂ acceptor in C3 = **RuBP** (5-carbon ketose sugar)'],
      boxes: [['trap', 'Scientists first hunted for a **2-carbon** acceptor for years; the real acceptor was the **5-carbon RuBP**.']] },

    { h: 'Calvin Cycle', k: 'C3 cycle · 3 stages', fig: 'ps-calvin',
      pts: ['**Carboxylation**: CO₂ + **RuBP** → 2 × **3-PGA** by **RuBisCO**, the most crucial step',
            'Occurs in **all** photosynthetic plants, C3 and C4'],
      boxes: [['samjho', 'Calvin cycle ek **chakki** jaisi hai: RuBP CO₂ pakadta hai, sugar banti hai, aur RuBP **wapas ban jaata hai** taaki cycle chalti rahe.']] },

    { h: 'Counting ATP & NADPH', k: 'What goes in, what comes out',
      fig: { stats: [['3 ATP', 'per CO₂'], ['2 NADPH', 'per CO₂'], ['6 turns', 'for 1 glucose']] },
      table: [['In', 'Out'], ['6 CO₂', '1 glucose'], ['18 ATP', '18 ADP'], ['12 NADPH', '12 NADP']],
      boxes: [['trap', 'The Calvin cycle needs **more ATP than NADPH** (3 : 2). Cyclic photophosphorylation probably makes up this extra ATP.'],
              ['yaad', 'Reduction = **2 ATP + 2 NADPH**, regeneration = **1 ATP**, per CO₂.']] },

    { h: 'Kranz Anatomy', k: 'Leaf of a C4 plant', fig: 'ps-kranz',
      pts: ['**C4 plants** (dry tropical regions), e.g. **maize, sorghum**: large **bundle sheath cells** around the vascular bundles',
            'They tolerate **higher temperatures**, respond to **high light**, lack **photorespiration** and give **more biomass**'],
      boxes: [['trap', 'A bundle sheath around the vascular bundles helps you **identify a C4 plant** under the microscope.']] },

    { h: 'C4 Pathway', k: 'Hatch and Slack pathway', fig: 'ps-c4',
      pts: ['Mesophyll: **PEP (3C)** + CO₂ → **OAA (4C)** by **PEPcase**; then malic or aspartic acid moves to the bundle sheath',
            'Bundle sheath: the C4 acid releases **CO₂** for the **Calvin cycle**; the **3C molecule** returns to make PEP'],
      boxes: [['samjho', 'Mesophyll ek **CO₂ pump** hai: bundle sheath mein CO₂ badha deta hai, taaki RuBisCO **O₂ se na jude**.']] },

    { h: 'Photorespiration', k: 'RuBisCO’s “mistake”', fig: 'ps-photoresp',
      pts: ['RuBisCO binds **CO₂ and O₂** at the same active site; it prefers CO₂ when CO₂ : O₂ is nearly equal',
            'In **C3** plants some O₂ binds: **no sugar, no ATP, no NADPH**; ATP is used and **CO₂ released**',
            'Its **biological function is not known yet**'],
      boxes: [['trap', '**C4 plants have RuBisCO** (in the bundle sheath) but **no photorespiration**: CO₂ is high at the enzyme site, so RuBisCO acts as a **carboxylase**.']] },

    { h: 'C3 vs C4 Plants', k: 'Most asked comparison',
      table: [['Feature', 'C3', 'C4'],
              ['Calvin cycle in', 'Mesophyll', 'Bundle sheath'],
              ['Initial carboxylation in', 'Mesophyll', 'Mesophyll'],
              ['Cell types fixing CO₂', 'One', 'Two'],
              ['Primary CO₂ acceptor', 'RuBP (5C)', 'PEP (3C)'],
              ['First product', '3-PGA (3C)', 'OAA (4C)'],
              ['RuBisCO / PEPcase', 'Yes / No', 'Yes / Yes'],
              ['Photorespiration', 'High', 'Negligible'],
              ['Temperature optimum', '20–25 °C', '30–40 °C']],
      boxes: [['yaad', 'C4 = **2 cells, 2 carboxylations** (PEPcase in mesophyll, RuBisCO in bundle sheath). C3 = everything in the **mesophyll**.']] },

    { h: 'Factors Affecting Photosynthesis', k: 'Blackman’s law (1905) · light', fig: 'ps-light',
      pts: ['**Law of limiting factors**: the rate is set by the factor **nearest to its minimal value**',
            '**Light**: linear at low light; saturation at **10% of full sunlight**, so light is rarely limiting except in shade or dense forests'],
      boxes: [['samjho', 'Jo factor **sabse kam** hai, wahi “bottleneck” hai: wahi rate decide karega. Yahi Blackman ka law hai.']] },

    { h: 'CO₂, Temperature, Water', k: 'The other factors', fig: 'ps-co2',
      pts: ['**CO₂** is the **major limiting factor** (only **0.03–0.04%** in air); up to **0.05%** raises the rate',
            '**Temperature**: dark reactions are enzymatic; **C4** and tropical plants have a **higher optimum**',
            '**Water** stress closes **stomata** (less CO₂) and wilts leaves'],
      boxes: [['trap', 'C3 plants gain from more CO₂, so **tomatoes and bell pepper** are grown in **CO₂-enriched greenhouses**.']] },

    { h: 'Quick Revision', k: 'Part 2 one-liners',
      table: [['Fact', 'Answer'],
              ['First product of C3 cycle', '3-PGA (3C)'], ['Primary CO₂ acceptor (C3)', 'RuBP (5C)'], ['First product of C4', 'OAA (4C)'],
              ['Primary CO₂ acceptor (C4)', 'PEP (3C)'], ['Most abundant enzyme', 'RuBisCO'], ['ATP : NADPH per CO₂', '3 : 2'],
              ['For one glucose', '18 ATP, 12 NADPH'], ['Kranz means', 'Wreath'], ['Light saturation at', '10% of full sunlight'], ['Law of limiting factors', 'Blackman (1905)']],
      boxes: [['next', 'Revise **Part 1** (light reaction) once more, then try the **NEET / KCET MCQs** of this chapter in the BAIO app →']] }
  ]
};
