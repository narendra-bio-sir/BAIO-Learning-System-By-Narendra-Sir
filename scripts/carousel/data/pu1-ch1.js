window.CAROUSELS['pu1-ch1'] = {
  ch: 1, title: 'THE LIVING WORLD',
  slides: [
    { type: 'cover', a: 'THE LIVING<br>WORLD', b: 'WHAT IS LIVING?',
      list: ['Features of living beings', 'Diversity of life', 'Binomial nomenclature', 'Taxonomy & systematics', 'Taxonomic hierarchy'] },

    { h: 'What Is Living?', k: 'Defining vs non-defining features',
      fig: { vs: [['Defining features', '#0F8A76', ['**Cellular organisation**: every living thing is made of cells', '**Metabolism**: all the chemical reactions in the body', '**Consciousness**: sensing and responding to the surroundings']],
                  ['Not defining', '#C2185B', ['**Growth**: mountains, sand mounds and crystals also grow (from outside)', '**Reproduction**: mules, worker bees and infertile couples do not reproduce']]] },
      box: ['trap', 'Living things grow from **inside**; non-living things grow by adding material on the **outside**.'] },

    { h: 'Growth & Reproduction', k: 'Two features of life',
      fig: { cards: [['📈', 'Growth', 'increase in **mass and number** of cells; in plants it goes on **throughout life**, in animals only up to an age'],
                     ['🌱', 'Asexual reproduction', '**fragmentation** in fungi, filamentous algae, protonema of mosses; **budding** in yeast and Hydra'],
                     ['🧬', 'Regeneration', '**Planaria** (flatworm) re-forms a whole body from a fragment'],
                     ['🙋', 'Consciousness', 'humans are the only organisms **aware of themselves**']] } },

    { h: 'Diversity of Life', k: 'Biodiversity',
      fig: { stats: [['1.7–1.8 M', 'species known and described'], ['2', 'name codes: ICBN, ICZN'], ['1', 'unique scientific name for each organism']] },
      pts: ['**Biodiversity** = the number and types of organisms on Earth',
            'Local names vary from place to place, so scientists need **one standard name**',
            '**ICBN**: International Code for Botanical Nomenclature; **ICZN**: for Zoological Nomenclature'] },

    { h: 'Binomial Nomenclature', k: 'Given by Carolus Linnaeus',
      fig: { flow: [['Mangifera', 'Generic name (genus)', '🥭'], ['indica', 'Specific epithet (species)', '🔤'], ['Linn.', 'Author who described it', '✍️']] },
      pts: ['Names are in **Latin** (or Latinised) and printed in **italics**',
            'Generic name starts with a **capital** letter; specific epithet with a **small** letter',
            'When **handwritten**, underline the two words **separately**'] },

    { h: 'Taxonomy', k: 'Four basic processes',
      fig: { flow: [['Characterisation', 'study external and internal features'], ['Identification', 'find the correct place of an organism'], ['Classification', 'group organisms by easily seen features'], ['Nomenclature', 'give it a correct scientific name']], v: 1 },
      box: ['tip', '**Systematics** (from Latin __systema__) also studies **evolutionary relationships**. Linnaeus wrote **Systema Naturae**.'] },

    { h: 'Taxonomic Hierarchy', k: 'From broad to specific',
      fig: { pyramid: [['Species', 'the basic unit'], ['Genus'], ['Family'], ['Order'], ['Class'], ['Phylum / Division', 'Division for plants'], ['Kingdom', 'the highest category']] },
      box: ['trap', 'Going **up** from species to kingdom, the number of **common characters decreases**.'] },

    { h: 'Species to Family', k: 'Examples from NCERT',
      rows: [['Species', 'Panthera **leo** (lion), P. **tigris** (tiger), P. **pardus** (leopard); Solanum **tuberosum** (potato), S. **melongena** (brinjal)', '#5B2EE0'],
             ['Genus', '**Panthera** has lion, tiger and leopard; **Felis** has cats', '#0F8A76'],
             ['Family', '**Felidae** = Panthera + Felis; **Canidae** = dogs. **Solanaceae** = Solanum, Petunia, Datura', '#D2691E'],
             ['Order', '**Carnivora** = Felidae + Canidae; **Polymoniales** = Solanaceae + Convolvulaceae', '#C2185B'],
             ['Class', '**Mammalia** = orders like Carnivora and Primata (monkey, gorilla, gibbon)', '#2C6BD6']] },

    { h: 'Organisms in the Hierarchy', k: 'NCERT Table 1.1',
      table: [['Common name', 'Biological name', 'Family', 'Order'],
              ['Man', 'Homo sapiens', 'Hominidae', 'Primata'], ['Housefly', 'Musca domestica', 'Muscidae', 'Diptera'],
              ['Mango', 'Mangifera indica', 'Anacardiaceae', 'Sapindales'], ['Wheat', 'Triticum aestivum', 'Poaceae', 'Poales']],
      pts: ['Classes: Man = **Mammalia**, Housefly = **Insecta**, Mango = **Dicotyledonae**, Wheat = **Monocotyledonae**',
            'Phylum: Chordata (man), Arthropoda (housefly); Division: **Angiospermae** (mango, wheat)'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Defining feature of life', 'Cellular organisation, metabolism'], ['Aware of self', 'Only humans'], ['Binomial nomenclature', 'Carolus Linnaeus'],
              ['Code for plants', 'ICBN'], ['Code for animals', 'ICZN'], ['Basic unit of classification', 'Species'],
              ['Highest category', 'Kingdom'], ['Order of housefly', 'Diptera'], ['Family of wheat', 'Poaceae']] }
  ]
};
