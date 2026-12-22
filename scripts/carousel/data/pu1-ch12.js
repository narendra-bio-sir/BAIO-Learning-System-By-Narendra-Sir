window.CAROUSELS['pu1-ch12'] = {
  ch: 12, title: 'RESPIRATION IN PLANTS',
  slides: [
    { type: 'cover', a: 'RESPIRATION<br>IN PLANTS', b: 'FOOD INTO ENERGY',
      list: ['Do plants breathe?', 'Glycolysis', 'Fermentation', 'Krebs\u2019 cycle & ETS', 'Balance sheet & RQ'] },

    { h: 'Do Plants Breathe?', k: 'Yes, but without lungs',
      pts: ['Plants have **no special respiratory organs**; gases move through **stomata** and **lenticels**',
            'Each part looks after its own gas exchange; most cells are close to the surface',
            '**C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy**'],
      box: ['tip', 'Energy is not used directly: it is stored in **ATP**, the **energy currency** of the cell.'] },

    { h: 'Glycolysis', k: 'EMP pathway, in the cytoplasm',
      fig: { flow: [['Glucose (6C)', 'phosphorylated by **hexokinase**; 2 ATP used'], ['Fructose 1,6-bisphosphate', 'splits into DHAP + **PGAL** (3C)'], ['PGAL → BPGA', '**NADH** formed'], ['BPGA → PGA → PEP', '**ATP** formed'], ['PEP → Pyruvic acid (3C)', '**ATP** formed']], v: 1 },
      box: ['trap', 'Net from 1 glucose: **2 ATP + 2 NADH + 2 pyruvic acid**. Glycolysis happens in **all** living organisms.'] },

    { h: 'Fermentation', k: 'Without oxygen',
      fig: { vs: [['Alcoholic (yeast)', '#D2691E', ['Pyruvic acid → **ethanol + CO₂**', 'Enzymes: pyruvic acid decarboxylase, alcohol dehydrogenase', 'Yeasts die at about **13% alcohol**']],
                  ['Lactic acid (muscle)', '#C2185B', ['Pyruvic acid → **lactic acid**', 'Enzyme: **lactate dehydrogenase**', 'When muscles lack oxygen during exercise']]] },
      box: ['tip', 'Fermentation releases **less than 7%** of the energy in glucose.'] },

    { h: 'Link Reaction', k: 'Into the mitochondria',
      fig: { html: '<div style="text-align:center;font:800 34px/1.5 Poppins;color:#3B1E8F;background:#F3EEFF;border-radius:18px;padding:22px">Pyruvic acid + CoA + NAD⁺<br><span style="font-size:24px;color:#0F8A76">pyruvic dehydrogenase, Mg²⁺</span><br>→ Acetyl CoA + CO₂ + NADH + H⁺</div>' },
      pts: ['**Oxidative decarboxylation**: one CO₂ leaves each pyruvic acid',
            'Happens in the **mitochondrial matrix**'] },

    { h: 'Krebs\u2019 Cycle', k: 'TCA or citric acid cycle',
      fig: { stats: [['3', 'NADH'], ['1', 'FADH₂'], ['1', 'GTP → ATP'], ['2', 'CO₂']] },
      pts: ['Acetyl CoA (2C) + **oxaloacetic acid (4C)** → **citric acid (6C)** by **citrate synthase**',
            'Numbers above are **per pyruvic acid** (one turn); double them per glucose',
            'Discovered by **Hans Krebs**; in the **matrix**'] },

    { h: 'Electron Transport System', k: 'Inner mitochondrial membrane',
      fig: { flow: [['Complex I', 'NADH dehydrogenase'], ['Ubiquinone', 'also gets electrons from **FADH₂** via complex II'], ['Complex III', 'cytochrome bc₁'], ['Cytochrome c', ''], ['Complex IV', 'cytochrome c oxidase (a, a₃, copper)'], ['Complex V', '**ATP synthase** (F₀ + F₁)']], v: 1 },
      box: ['trap', '**Oxygen** is the final hydrogen acceptor, forming **water**. 1 NADH → **3 ATP**; 1 FADH₂ → **2 ATP**.'] },

    { h: 'Respiratory Balance Sheet', k: 'Net gain from one glucose',
      fig: { stats: [['38', 'ATP in aerobic respiration'], ['2', 'ATP in fermentation']] },
      pts: ['Assumes a fixed path, NADH from glycolysis enters the mitochondria, and **no intermediate** is used elsewhere',
            'In a living cell these do not hold, so 38 is a **theoretical** value'] },

    { h: 'Amphibolic Pathway & RQ', k: 'Breaking down and building up',
      pts: ['Fats → **glycerol** (enters as PGAL) + **fatty acids** (enter as acetyl CoA); proteins → amino acids enter at many points',
            'The same pathway is used to **build** molecules, so respiration is **amphibolic**, not just catabolic'],
      table: [['Respiratory substrate', 'RQ = CO₂ out ÷ O₂ in'], ['Carbohydrates', '1'], ['Fats (tripalmitin)', 'less than 1 (about 0.7)'], ['Proteins', 'about 0.9']] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Site of glycolysis', 'Cytoplasm'], ['Net ATP in glycolysis', '2'], ['Muscle fermentation product', 'Lactic acid'],
              ['Link reaction product', 'Acetyl CoA'], ['First product of Krebs\u2019 cycle', 'Citric acid'], ['Final electron acceptor', 'Oxygen'],
              ['ATP per glucose (aerobic)', '38'], ['RQ of carbohydrates', '1'], ['Amphibolic pathway', 'Respiration']] }
  ]
};
