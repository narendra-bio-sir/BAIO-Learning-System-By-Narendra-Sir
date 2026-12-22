window.CAROUSELS['pu1-ch16'] = {
  ch: 16, title: 'EXCRETORY PRODUCTS AND THEIR ELIMINATION',
  slides: [
    { type: 'cover', a: 'EXCRETORY<br>PRODUCTS', b: 'HOW WE CLEAN OUR BLOOD',
      list: ['Modes of excretion', 'Kidney & nephron', 'Urine formation', 'Regulation', 'Other organs & disorders'] },

    { h: 'Modes of Excretion', k: 'Ammonia, urea, uric acid',
      rows: [['Ammono&shy;telic', 'excrete **ammonia**: most toxic, needs a lot of water. **Bony fishes, aquatic amphibians, aquatic insects**', '#2C6BD6'],
             ['Ureotelic', 'excrete **urea** (made in the **liver**). **Mammals, land amphibians, marine fishes**', '#0F8A76'],
             ['Uricotelic', 'excrete **uric acid** paste: least water lost. **Reptiles, birds, land snails, insects**', '#D2691E']],
      box: ['trap', 'Toxicity: **ammonia > urea > uric acid**. Water needed to remove them falls in the same order.'] },

    { h: 'Excretory Organs in Animals', k: 'From flame cells to kidneys',
      table: [['Structure', 'Animals'],
              ['Protonephridia (flame cells)', 'Flatworms (Planaria), rotifers, Amphioxus'], ['Nephridia', 'Annelids (earthworm)'],
              ['Malpighian tubules', 'Insects (cockroach)'], ['Antennal (green) glands', 'Crustaceans (prawn)'], ['Kidneys', 'Vertebrates']] },

    { h: 'The Human Kidney', k: 'A pair of bean-shaped organs',
      fig: { stats: [['10–12 cm', 'long'], ['120–170 g', 'weight'], ['~1 million', 'nephrons each']] },
      pts: ['Lie between the **last thoracic** and **third lumbar** vertebrae',
            'Outer **cortex**, inner **medulla** with **medullary pyramids**; cortex dips in as **columns of Bertini**',
            'Vessels and ureter enter at the **hilum**; inside is the **renal pelvis** with **calyces**'] },

    { h: 'The Nephron', k: 'Functional unit of the kidney',
      fig: { flow: [['Glomerulus + Bowman\u2019s capsule', '= **Malpighian body** (renal corpuscle)'], ['PCT', 'proximal convoluted tubule'], ['Henle\u2019s loop', 'descending and ascending limbs'], ['DCT', 'distal convoluted tubule'], ['Collecting duct', 'carries urine to the pelvis']], v: 1 },
      box: ['trap', '**Juxtamedullary** nephrons have long loops deep in the medulla. **Vasa recta** is absent or tiny in **cortical** nephrons.'] },

    { h: 'Urine Formation', k: 'Filtration, reabsorption, secretion',
      fig: { stats: [['125 mL', 'GFR per minute'], ['180 L', 'filtrate per day'], ['99%', 'of filtrate reabsorbed']] },
      pts: ['**Filtration** through 3 layers: capillary **endothelium**, **basement membrane**, **podocytes** of Bowman\u2019s capsule',
            '**Reabsorption**: active (glucose, amino acids, Na⁺) and passive (water, nitrogenous wastes)',
            '**Secretion**: H⁺, K⁺, ammonia, keeping **ionic and acid-base balance**'] },

    { h: 'Jobs of the Tubules', k: 'Who does what',
      rows: [['PCT', 'brush border; reabsorbs nearly all nutrients and **70–80%** of electrolytes and water', '#5B2EE0'],
             ['Descending limb', '**permeable to water**, almost not to electrolytes: filtrate gets **concentrated**', '#0F8A76'],
             ['Ascending limb', '**impermeable to water**, lets electrolytes out: filtrate gets **diluted**', '#D2691E'],
             ['DCT', 'conditional Na⁺ and water reabsorption; secretes H⁺, K⁺, NH₃', '#C2185B'],
             ['Collecting duct', 'reabsorbs much water → **concentrated urine**; passes some urea to the medulla', '#2C6BD6']] },

    { h: 'Counter-Current Mechanism', k: 'Concentrating the urine',
      pts: ['Flow in the two limbs of **Henle\u2019s loop** and in **vasa recta** runs in **opposite** directions',
            'Keeps a gradient in the medulla: **300 mOsm/L** (cortex) to **1200 mOsm/L** (inner medulla), mainly **NaCl and urea**',
            'Humans can make urine nearly **4 times** as concentrated as the filtrate'] },

    { h: 'Regulation of Kidney Function', k: 'Hormonal feedback',
      rows: [['ADH (vasopressin)', 'from the hypothalamus, released by the **neurohypophysis**: more **water reabsorption**', '#5B2EE0'],
             ['RAAS', '**JGA** releases **renin** → angiotensin I → **angiotensin II** (raises BP) → **aldosterone** (Na⁺ and water reabsorbed)', '#C2185B'],
             ['ANF', 'from the heart **atria**: widens vessels, **lowers BP**; checks the renin-angiotensin system', '#0F8A76']],
      box: ['trap', 'A defect in ADH causes **diabetes insipidus**: lots of dilute urine.'] },

    { h: 'Micturition & Other Organs', k: 'Removing wastes',
      pts: ['Adults pass **1–1.5 L** of urine a day with **25–30 g urea**; glucose or ketones in urine suggest **diabetes mellitus**'],
      fig: { cards: [['🫁', 'Lungs', 'about **200 mL CO₂** a minute, and water'], ['🟤', 'Liver', 'bile: **bilirubin, biliverdin**, cholesterol, old hormones, drugs'],
                     ['💧', 'Skin', 'sweat (NaCl, a little urea, lactic acid); **sebum** (sterols, waxes)'], ['👄', 'Saliva', 'small amounts of nitrogenous wastes']] } },

    { h: 'Disorders', k: 'When kidneys fail',
      fig: { cards: [['🧪', 'Uremia', 'urea builds up; treated by **haemodialysis** (artificial kidney with **heparin**)'], ['🔁', 'Kidney transplant', 'for acute renal failure; donor is best a **close relative**'],
                     ['🪨', 'Renal calculi', 'kidney **stones** of crystallised salts (oxalates)'], ['🔥', 'Glomerulonephritis', 'inflammation of the **glomeruli**']] } },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Birds excrete', 'Uric acid'], ['Urea made in', 'Liver'], ['Flame cells', 'Planaria'],
              ['Malpighian tubules', 'Insects'], ['GFR', '125 mL/min'], ['Impermeable to water', 'Ascending limb'],
              ['ADH also called', 'Vasopressin'], ['ANF made by', 'Heart atria'], ['Kidney stones', 'Renal calculi']] }
  ]
};
