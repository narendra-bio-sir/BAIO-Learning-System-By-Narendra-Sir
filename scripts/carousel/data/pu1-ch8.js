window.CAROUSELS['pu1-ch8'] = {
  ch: 8, title: 'CELL: THE UNIT OF LIFE',
  slides: [
    { type: 'cover', a: 'CELL: THE<br>UNIT OF LIFE', b: 'INSIDE THE CELL',
      list: ['Cell theory', 'Prokaryotic cells', 'Membrane & wall', 'Organelles', 'Nucleus & chromosomes'] },

    { h: 'Cell Theory', k: 'How we came to know the cell',
      fig: { flow: [['Schleiden, 1838', 'plants are made of cells', '🌿'], ['Schwann, 1839', 'animals too; cell wall is unique to plants', '🐾'], ['Virchow, 1855', '__Omnis cellula-e cellula__', '🔁']] },
      pts: ['**Leeuwenhoek** first saw and described a live cell; **Robert Brown** found the nucleus',
            'Sizes: **Mycoplasma 0.3 µm** (smallest), bacteria 3–5 µm, human **RBC ~7 µm**; largest single cell: **ostrich egg**'] },

    { h: 'Prokaryotic Cell', k: 'Bacteria, blue-green algae, mycoplasma, PPLO',
      pts: ['No membrane-bound organelles; DNA naked in the cytoplasm; small DNA rings = **plasmids**',
            'Cell envelope: **glycocalyx** (slime layer or capsule) + cell wall + plasma membrane',
            '**Mesosome**: infolded membrane; helps wall formation, DNA replication, respiration',
            '**70S ribosomes** (50S + 30S); a chain of ribosomes on mRNA = **polysome**',
            'Inclusion bodies: phosphate, **cyanophycean** and glycogen granules; **gas vacuoles**'],
      box: ['tip', 'Gram staining: **Gram positive** takes up the stain; **Gram negative** does not.'] },

    { h: 'Cell Membrane', k: 'Fluid mosaic model',
      fig: { stats: [['1972', 'Singer & Nicolson'], ['52%', 'protein in RBC membrane'], ['40%', 'lipids in RBC membrane']] },
      pts: ['**Lipid bilayer** with **peripheral** and **integral** proteins; the lipids can move sideways (fluid)',
            'Transport: **passive** (diffusion, osmosis) and **active** (uses ATP, e.g. **Na⁺/K⁺ pump**)'] },

    { h: 'Cell Wall', k: 'Rigid outer layer of plants and fungi',
      pts: ['Plants: **cellulose, hemicellulose, pectins, proteins**; algae: cellulose, galactans, mannans, CaCO₃',
            'Layers: **primary wall** (young cell), **secondary wall** (inside), **middle lamella** (calcium pectate glues cells)',
            'Neighbouring cells connect through **plasmodesmata**'] },

    { h: 'Endomembrane System', k: 'Organelles that work together',
      rows: [['ER', '**RER**: ribosomes, makes proteins; **SER**: lipids, **steroid hormones** in animals', '#5B2EE0'],
             ['Golgi body', '**Camillo Golgi** (1898); **cis** (forming) and **trans** (maturing) faces; packages, makes **glycoproteins, glycolipids**', '#0F8A76'],
             ['Lysosomes', 'bags of **hydrolytic enzymes**, active at **acidic pH**', '#C2185B'],
             ['Vacuoles', '**tonoplast** membrane; up to **90%** of a plant cell; **contractile vacuole** in Amoeba', '#D2691E']],
      box: ['trap', '**Mitochondria, chloroplasts and peroxisomes** are **not** part of the endomembrane system.'] },

    { h: 'Mitochondria & Plastids', k: 'Energy organelles',
      fig: { vs: [['Mitochondria', '#C2185B', ['**Double membrane**; inner folds = **cristae**', 'Matrix: **circular DNA**, RNA, **70S ribosomes**', 'Site of **aerobic respiration**; divide by fission']],
                  ['Plastids', '#0F8A76', ['**Chloroplasts**: grana (thylakoid stacks), stroma', '**Chromoplasts**: carotene, xanthophyll', '**Leucoplasts**: amyloplasts (starch), elaioplasts (oils), aleuroplasts (proteins)']]] } },

    { h: 'Ribosomes & Cytoskeleton', k: 'Protein factories and cell support',
      pts: ['Ribosomes: **George Palade** (1953); RNA + protein, **no membrane**; eukaryotes **80S (60S + 40S)**',
            '**S** = Svedberg unit, a sedimentation coefficient (not a size)',
            'Cytoskeleton: **microtubules, microfilaments, intermediate filaments**',
            'Cilia and flagella: **9 + 2** axoneme from a **basal body**; centrioles have **9 triplets** (cartwheel)'] },

    { h: 'Nucleus & Chromosomes', k: 'Control centre',
      pts: ['**Robert Brown** (1831); chromatin named by **Flemming**',
            '**Double nuclear envelope** with **nuclear pores**; **nucleolus** makes rRNA',
            'Mature **mammalian RBCs** and **sieve tube cells** have **no nucleus**'],
      fig: { cards: [['➖', 'Metacentric', 'centromere in the **middle**'], ['➗', 'Sub-metacentric', 'slightly **off-centre**'], ['🔺', 'Acrocentric', 'close to **one end**'], ['📍', 'Telocentric', 'at the **tip**']] } },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Omnis cellula-e cellula', 'Rudolf Virchow'], ['Smallest cell', 'Mycoplasma'], ['Fluid mosaic model', 'Singer and Nicolson'],
              ['Glue between plant cells', 'Middle lamella (Ca pectate)'], ['Steroid hormones made in', 'SER'], ['Suicide bags', 'Lysosomes'],
              ['Ribosomes discovered by', 'George Palade'], ['Eukaryotic ribosome', '80S'], ['Cilia arrangement', '9 + 2']] }
  ]
};
