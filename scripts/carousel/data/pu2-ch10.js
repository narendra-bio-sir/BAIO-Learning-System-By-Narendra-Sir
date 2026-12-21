window.CAROUSELS['pu2-ch10'] = {
  ch: 10, title: 'BIOTECHNOLOGY AND ITS APPLICATIONS',
  slides: [
    { type: 'cover', a: 'BIOTECHNOLOGY', b: 'AND ITS APPLICATIONS',
      list: ['GM crops & Bt cotton', 'RNA interference', 'Insulin & gene therapy', 'Transgenic animals', 'Ethics & biopiracy'] },

    { h: 'Biotech in Agriculture', k: 'Three options for more food',
      fig: { cards: [['🧪', 'Agrochemicals', 'fertilisers and pesticides'], ['🌱', 'Organic farming', 'no chemicals'], ['🧬', 'GM crops', 'genetically engineered plants']], cols: 3 },
      pts: ['**GMOs**: organisms whose genes are changed by manipulation',
            'GM plants: tolerate **drought, cold, salt, heat**; resist pests; lose less after harvest; use minerals better; more nutritious',
            '**Golden rice**: rich in **vitamin A** (β-carotene)'] },

    { h: 'Bt Cotton', k: 'Bacillus thuringiensis toxin',
      fig: { flow: [['Cry protein', 'made as an **inactive protoxin** in Bt', '🦠'], ['Insect eats it', '**alkaline pH** of the gut activates it', '🐛'], ['Toxin binds the gut', 'pores form; cells swell, burst; insect dies', '☠️']] },
      table: [['Gene', 'Controls'], ['cryIAc, cryIIAb', 'Cotton bollworms'], ['cryIAb', 'Corn borer']],
      box: ['trap', 'The toxin does not kill Bt itself because it is stored as an **inactive protoxin**.'] },

    { h: 'Pest-resistant Plants: RNAi', k: 'Silencing the nematode',
      fig: { flow: [['Nematode', '**Meloidogyne incognita** infects tobacco roots', '🪱'], ['Agrobacterium vector', 'puts nematode-specific genes into the host', '🧬'], ['dsRNA made', 'sense + antisense RNA pair up', '🔗'], ['mRNA silenced', 'nematode cannot survive', '🚫']], v: 1 },
      box: ['tip', '**RNA interference** is a natural defence in all eukaryotes; the source of dsRNA may be a virus or a transposon.'] },

    { h: 'Genetically Engineered Insulin', k: 'Medicine from bacteria',
      fig: { vs: [['Natural insulin', '#5B2EE0', ['Made as **proinsulin** with an extra **C peptide**', 'C peptide is removed when it matures', 'Two chains, **A and B**, joined by disulphide bridges']],
                  ['Humulin (Eli Lilly, 1983)', '#0F8A76', ['DNA for chains **A and B** put into **E. coli** plasmids', 'Chains made separately, then joined', 'No allergy, unlike insulin from cattle and pigs']]] },
      box: ['trap', 'In 1983 **Eli Lilly** made the A and B chains **separately**, then joined them with **disulphide bonds**.'] },

    { h: 'Gene Therapy', k: 'Correcting a gene defect',
      fig: { stats: [['1990', 'first clinical gene therapy'], ['4 yr', 'age of the ADA-deficient girl'], ['ADA', 'adenosine deaminase']] },
      pts: ['**ADA deficiency** wrecks the immune system',
            'Lymphocytes from the patient get a working **ADA cDNA** by a **retroviral vector** and go back in',
            'Not permanent: cells die and must be given again. A **permanent cure** needs the gene in **early embryonic** cells'] },

    { h: 'Molecular Diagnosis', k: 'Finding disease early',
      fig: { cards: [['🧬', 'PCR', 'detects very low amounts of pathogen DNA: **HIV** in suspected AIDS, **cancer** mutations'],
                     ['🧷', 'Probe + autoradiography', 'radioactive probe binds the matching DNA; a **mutated gene** shows no signal'],
                     ['🧫', 'ELISA', 'based on **antigen–antibody** reaction'],
                     ['⏱️', 'Why it matters', 'serum and urine tests find a disease only **after symptoms** appear']] },
      box: ['tip', 'PCR finds the pathogen **before symptoms**, when there is very little of it.'] },

    { h: 'Transgenic Animals', k: 'Animals with a foreign gene',
      fig: { stats: [['> 95%', 'of transgenic animals are mice'], ['1997', 'Rosie, the first transgenic cow'], ['2.4 g/L', 'human α-lactalbumin in her milk']] },
      pts: ['Uses: study **normal physiology and disease**, make **biological products** (α-1-antitrypsin for emphysema), **vaccine safety** (polio, tried on mice) and **chemical safety** tests'],
      box: ['tip', 'Rosie\u2019s milk was more **nutritionally balanced** for human babies than normal cow milk.'] },

    { h: 'Ethics & Biopiracy', k: 'Rules for GM research',
      fig: { cards: [['🏛️', 'GEAC', 'Genetic Engineering Approval Committee: checks GM research and safety for public use'],
                     ['🍚', 'Basmati rice', '**27** varieties in India; a US company got a **patent in 1997**'],
                     ['🌿', 'Biopiracy', 'using bio-resources without permission or **payment** to the country'],
                     ['💊', 'Turmeric & neem', 'other traditional Indian resources at risk of being **patented** abroad']] },
      box: ['trap', 'The **Indian Patents Bill** was amended to cover patent terms, emergency provisions and research.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Vitamin-A rich GM rice', 'Golden rice'], ['Bollworm genes', 'cryIAc, cryIIAb'], ['Corn borer gene', 'cryIAb'],
              ['Activates Cry protoxin', 'Alkaline gut pH'], ['Nematode on tobacco', 'Meloidogyne incognita'], ['Humulin made by', 'Eli Lilly, 1983'],
              ['First gene therapy', 'ADA deficiency, 1990'], ['First transgenic cow', 'Rosie, 1997'], ['Approves GM crops in India', 'GEAC']] }
  ]
};
