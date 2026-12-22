window.CAROUSELS['pu1-ch9'] = {
  ch: 9, title: 'BIOMOLECULES',
  slides: [
    { type: 'cover', a: 'BIO-<br>MOLECULES', b: 'CHEMISTRY OF LIFE',
      list: ['Chemical analysis', 'Amino acids & lipids', 'Proteins & polysaccharides', 'Nucleic acids', 'Enzymes'] },

    { h: 'Analysing a Tissue', k: 'Grind it in trichloroacetic acid',
      fig: { vs: [['Acid-soluble pool (filtrate)', '#0F8A76', ['**Micromolecules**: below 1,000 Da', 'Amino acids, sugars, nucleotides']],
                  ['Acid-insoluble (retentate)', '#5B2EE0', ['**Macromolecules**: proteins, nucleic acids, polysaccharides', 'Plus **lipids** (they form membranes)']]] },
      box: ['trap', '**Water** is the most abundant chemical in living things (70–90%). Lipids are **not** true macromolecules.'] },

    { h: 'Amino Acids', k: 'Building blocks of proteins',
      pts: ['α-carbon with an **amino** group, a **carboxyl** group, H and a variable **R group**',
            '**Glycine**: R = H; **alanine**: CH₃; **serine**: CH₂OH',
            'Types: **acidic** (glutamic acid), **basic** (lysine), **neutral** (valine), **aromatic** (tyrosine, phenylalanine, tryptophan)',
            'Charge changes with pH: the **zwitterion** form'] },

    { h: 'Lipids & Nucleotides', k: 'Fats, oils and building blocks of DNA',
      fig: { vs: [['Lipids', '#D2691E', ['Fatty acids: **palmitic (16 C)**, **arachidonic (20 C)**', 'Saturated or unsaturated', 'Glycerol + fatty acids = mono-, di-, **triglycerides**', 'Phospholipid: **lecithin**']],
                  ['Nucleotides', '#2C6BD6', ['**Base + sugar + phosphate**', 'Purines: **adenine, guanine**', 'Pyrimidines: **cytosine, uracil, thymine**', 'Base + sugar = **nucleoside**']]] } },

    { h: 'Proteins', k: 'Polymers of amino acids',
      rows: [['Collagen', 'the most abundant protein in **animals**', '#C2185B'], ['RuBisCO', 'the most abundant protein in the **whole biosphere**', '#0F8A76'], ['Peptide bond', 'joins one amino acid to the next', '#5B2EE0']],
      pts: ['Jobs: **transport** (GLUT-4 carries glucose), **hormone** (insulin), **enzyme** (trypsin), **antibody**, **receptor**',
            '**Essential** amino acids must come from food; non-essential ones the body makes'] },

    { h: 'Levels of Protein Structure', k: 'From a chain to a 3-D shape',
      fig: { flow: [['Primary', 'the **sequence**; first amino acid = N-terminal'], ['Secondary', 'chain folds into a **right-handed α-helix**'], ['Tertiary', 'whole chain folds into a **3-D** shape'], ['Quaternary', 'several chains together: haemoglobin = **2α + 2β**']], v: 1 } },

    { h: 'Polysaccharides', k: 'Chains of sugars (glycosidic bonds)',
      table: [['Polysaccharide', 'Made of / found in'],
              ['Cellulose', 'Glucose; plant cell walls; no colour with iodine'], ['Starch', 'Glucose; plant store; **blue** with iodine'], ['Glycogen', 'Glucose; animal store'],
              ['Inulin', 'Fructose'], ['Chitin', 'Complex (amino sugars); exoskeleton of arthropods']],
      box: ['trap', 'A polysaccharide chain has a **reducing end** (right) and a **non-reducing end** (left). Starch holds I₂ in its **helix**.'] },

    { h: 'Nucleic Acids', k: 'DNA and RNA',
      fig: { stats: [['10 bp', 'per turn of B-DNA'], ['3.4 nm', 'pitch of the helix'], ['0.34 nm', 'between base pairs']] },
      pts: ['Polymers of nucleotides joined by **phosphodiester** bonds',
            'DNA double helix (**Watson and Crick**): A=T (**2 H-bonds**), G≡C (**3 H-bonds**)'] },

    { h: 'Enzymes', k: 'Biological catalysts',
      pts: ['Almost all are **proteins**; some RNAs act as enzymes = **ribozymes**',
            'Substrate fits the **active site** → **ES complex** → product + free enzyme',
            'Enzymes **lower the activation energy**; they do not change the end result',
            '**Carbonic anhydrase**: about **600,000** reactions per second'],
      box: ['tip', 'Enzymes of **thermophilic** organisms stay stable even at **80–90 °C**.'] },

    { h: 'Factors & Inhibition', k: 'What changes enzyme activity',
      fig: { cards: [['🌡️', 'Temperature & pH', 'each enzyme has an **optimum**; heat denatures it'], ['📈', 'Substrate', 'rate rises to a maximum, **Vmax**'],
                     ['🚫', 'Competitive inhibitor', 'looks like the substrate: **malonate** blocks **succinic dehydrogenase**']], cols: 3 },
      table: [['Class', 'Job'],
              ['Oxidoreductases', 'Oxidation-reduction'], ['Transferases', 'Move a group'], ['Hydrolases', 'Break bonds with water'],
              ['Lyases', 'Remove groups, form double bonds'], ['Isomerases', 'Rearrange'], ['Ligases', 'Join two molecules']] },

    { h: 'Cofactors', k: 'Helpers of enzymes',
      fig: { cards: [['🧲', 'Prosthetic groups', 'tightly bound: **haem** in **peroxidase, catalase**'], ['💊', 'Co-enzymes', 'loosely bound: **NAD, NADP** contain **niacin**'], ['⚙️', 'Metal ions', '**zinc** for **carboxypeptidase**']], cols: 1 },
      box: ['tip', 'Protein part = **apoenzyme**. Apoenzyme + cofactor = **holoenzyme**.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Acid used for analysis', 'Trichloroacetic acid'], ['Simplest amino acid', 'Glycine'], ['Most abundant protein (biosphere)', 'RuBisCO'],
              ['Polymer of fructose', 'Inulin'], ['Turns blue with iodine', 'Starch'], ['G–C hydrogen bonds', '3'],
              ['RNA enzymes', 'Ribozymes'], ['Inhibitor of succinic dehydrogenase', 'Malonate'], ['Vitamin in NAD', 'Niacin']] }
  ]
};
