window.CAROUSELS['pu2-ch9'] = {
  ch: 9, title: 'BIOTECHNOLOGY: PRINCIPLES AND PROCESSES',
  slides: [
    { type: 'cover', a: 'BIOTECHNOLOGY', b: 'PRINCIPLES & PROCESSES',
      list: ['Tools of rDNA technology', 'Restriction enzymes', 'Vectors & pBR322', 'PCR & gel electrophoresis', 'Bioreactors'] },

    { h: 'Biotechnology Begins', k: 'Two core techniques',
      fig: { vs: [['Genetic engineering', '#5B2EE0', ['Change the **genetic material** (DNA/RNA)', 'Put a gene into a host and make it work there']],
                  ['Bioprocess engineering', '#0F8A76', ['Keep a **sterile**, contamination-free culture', 'Grow only the wanted microbe or cell in large amounts']]] },
      pts: ['**First recombinant DNA (1972)**: Stanley **Cohen** and Herbert **Boyer** linked an antibiotic-resistance gene to a native **plasmid of Salmonella typhimurium**',
            'Three basic steps: find the DNA with the gene, carry it into the host, keep it there and pass it on'] },

    { h: 'Restriction Enzymes', k: 'Molecular scissors',
      fig: { cards: [['🔎', 'First one', '**Hind II** cut DNA at one specific 6 bp sequence'], ['🧬', 'Today', 'more than **900** enzymes from over **230** strains of bacteria'],
                     ['✂️', 'Endonucleases', 'cut **inside** the DNA at a specific site'], ['🧹', 'Exonucleases', 'remove nucleotides from the **ends**']] },
      box: ['tip', 'Naming **EcoRI**: **E** = Escherichia, **co** = coli, **R** = strain RY 13, **I** = first enzyme found in it.'] },

    { h: 'Palindromes & Sticky Ends', k: 'How EcoRI cuts', fig: 'ecori',
      pts: ['A **palindrome** reads the same on both strands in the same direction (5′→3′)',
            'Cut vector and cut source DNA with the **same enzyme** so the sticky ends match'],
      box: ['trap', '**DNA ligase** joins the ends. Restriction enzymes cut; ligase pastes.'] },

    { h: 'Gel Electrophoresis', k: 'Separating DNA fragments',
      fig: { flow: [['Load DNA', 'into wells of **agarose gel** (from seaweed)', '🧪'], ['Apply current', 'DNA is negative, moves to the **anode (+)**', '⚡'], ['Sieve', 'smaller fragments move **farther**', '📏'], ['See bands', '**ethidium bromide** + UV = orange bands', '🟧']], v: 1 },
      box: ['tip', 'Cutting out a band and taking the DNA from the gel is called **elution**.'] },

    { h: 'Cloning Vector: pBR322', k: 'Features of a good vector', fig: 'pbr',
      pts: ['**ori**: where copying starts; it also sets the **copy number**',
            '**Selectable marker** (ampR, tetR) picks out transformants',
            '**Cloning sites**: one site for each enzyme you use'] },

    { h: 'Finding the Recombinants', k: 'Insertional inactivation',
      fig: { vs: [['Antibiotic test', '#C2185B', ['Gene inserted at **BamH I** inside **tetR**', 'Recombinants lose tetracycline resistance', 'They grow on ampicillin, **not** on tetracycline']],
                  ['Blue-white test', '#2C6BD6', ['Gene inserted inside **β-galactosidase** gene', 'No enzyme → **white colonies** = recombinant', 'Blue colonies = no insert']]] },
      box: ['trap', 'Replica plating with two antibiotics is slow; the **blue-white** colour test is quicker.'] },

    { h: 'Getting DNA into the Host', k: 'Making cells competent',
      fig: { cards: [['🧂', 'CaCl₂ + heat shock', 'ice → **42 °C** → ice: bacteria take up plasmid'], ['💉', 'Microinjection', 'DNA straight into an **animal cell nucleus**'],
                     ['🔫', 'Biolistics (gene gun)', 'gold or tungsten bullets coated with DNA: **plants**'], ['🦠', 'Disarmed pathogens', '**Agrobacterium Ti plasmid** (plants), **retroviruses** (animals)']] },
      box: ['tip', 'Agrobacterium tumefaciens makes tumours in dicots. Its **Ti plasmid** is disarmed and used as a vector.'] },

    { h: 'Steps of rDNA Technology', k: 'From gene to product',
      fig: { flow: [['Isolate DNA', 'lysozyme, cellulase, chitinase; RNase, protease; chilled ethanol precipitates DNA'], ['Cut DNA', 'restriction enzyme at specific sites'],
                    ['Amplify gene', 'PCR'], ['Ligate', 'gene + vector joined by DNA ligase'], ['Insert & grow', 'into host; obtain the product']], v: 1 } },

    { h: 'PCR', k: 'Polymerase chain reaction · Kary Mullis',
      fig: { flow: [['Denaturation', 'heat splits DNA into 2 strands', '🔥'], ['Annealing', '**primers** bind to the strands', '🧷'], ['Extension', '**Taq polymerase** builds new DNA', '🧬']] },
      pts: ['**Taq polymerase** comes from **Thermus aquaticus**; it stays active at high temperature',
            'Repeating the cycle about 30 times gives about **1 billion** copies'],
      box: ['trap', 'PCR needs **two primers**, **dNTPs**, template DNA and a **thermostable** DNA polymerase.'] },

    { h: 'Bioreactors', k: 'Making the product in bulk',
      fig: { stats: [['1000 L', 'large bioreactors hold 100–1000 litres'], ['pH', 'temperature, pH, foam kept at the best level'], ['O₂', 'stirrer spreads oxygen evenly']] },
      pts: ['A **stirred-tank** bioreactor mixes evenly and spreads **oxygen** well',
            'It controls temperature, pH, foam, oxygen and sampling',
            '**Downstream processing** gives the final product with preservatives and **clinical trials** for drugs'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['First rDNA', 'Cohen & Boyer, 1972'], ['First restriction enzyme', 'Hind II'], ['Molecular glue', 'DNA ligase'],
              ['DNA moves towards', 'Anode (+)'], ['Stain for DNA', 'Ethidium bromide'], ['Sites in tetR of pBR322', 'BamH I, Sal I'],
              ['Sites in ampR of pBR322', 'Pst I, Pvu I'], ['Natural plant vector', 'Ti plasmid (Agrobacterium)'], ['Heat-stable PCR enzyme', 'Taq polymerase']] }
  ]
};
