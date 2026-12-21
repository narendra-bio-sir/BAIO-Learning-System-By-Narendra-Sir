window.CAROUSELS['pu2-ch4'] = {
  ch: 4, title: 'PRINCIPLES OF INHERITANCE AND VARIATION',
  slides: [
    { type: 'cover', a: 'INHERITANCE<br>& VARIATION', b: 'MENDEL TO DISORDERS',
      list: ['Mendel\u2019s laws', 'Mono- and dihybrid crosses', 'Incomplete & co-dominance', 'Sex determination', 'Genetic disorders'] },

    { h: 'Mendel\u2019s Experiments', k: 'Garden pea · Pisum sativum',
      fig: { stats: [['1856–63', 'years of pea experiments'], ['7', 'pairs of contrasting traits'], ['14', 'true-breeding varieties']] },
      pts: ['Mendel used **true-breeding** lines: they show the same trait for many generations',
            'He used **large samples** and **statistics**, which made his results reliable',
            'His work (1865) was rediscovered in **1900** by de Vries, Correns and von Tschermak'] },

    { h: 'Monohybrid Cross', k: 'Tall (TT) × dwarf (tt)',
      fig: { punnett: { top: ['T', 't'], left: ['T', 't'], cells: [['TT', 'Tt'], ['Tt', 'tt']], side: [['F1', 'All tall (Tt)'], ['F2 phenotype', '3 tall : 1 dwarf'], ['F2 genotype', '1 TT : 2 Tt : 1 tt']] } },
      pts: ['**Law of dominance**: in a heterozygote only the dominant trait shows',
            '**Law of segregation**: the two alleles separate when gametes form; each gamete gets one'],
      box: ['trap', 'The **dwarf trait reappears in F2**. It was hidden, not lost, in F1. That is why Mendel called it recessive.'] },

    { h: 'Test Cross & Dominance', k: 'Beyond simple dominance',
      fig: { vs: [['Test cross', '#5B2EE0', ['Cross with the **recessive parent** (tt)', 'Tt × tt → **1 tall : 1 dwarf**', 'Tells if a tall plant is TT or Tt']],
                  ['Incomplete dominance', '#C2185B', ['Snapdragon (<i>Antirrhinum</i>)', 'RR red × rr white → Rr **pink**', 'F2: **1 red : 2 pink : 1 white**']]] },
      pts: ['In incomplete dominance the **phenotype ratio = genotype ratio** (1 : 2 : 1)',
            '**Co-dominance**: both alleles show fully, as in the **AB blood group**'] },

    { h: 'ABO Blood Groups', k: 'Multiple alleles + co-dominance',
      table: [['Genotype', 'Blood group'],
              ['I<sup>A</sup> I<sup>A</sup> or I<sup>A</sup> i', 'A'], ['I<sup>B</sup> I<sup>B</sup> or I<sup>B</sup> i', 'B'], ['I<sup>A</sup> I<sup>B</sup>', 'AB'], ['i i', 'O']],
      pts: ['Gene **I** has **3 alleles** (I<sup>A</sup>, I<sup>B</sup>, i) but a person carries only two',
            '**6 genotypes, 4 phenotypes**; I<sup>A</sup> and I<sup>B</sup> are co-dominant, i is recessive'],
      box: ['tip', 'One gene can also affect many traits = **pleiotropy**, e.g. **phenylketonuria**.'] },

    { h: 'Dihybrid Cross', k: 'Round yellow (RRYY) × wrinkled green (rryy)',
      fig: { stats: [['9', 'Round yellow'], ['3', 'Round green'], ['3', 'Wrinkled yellow'], ['1', 'Wrinkled green']] },
      pts: ['F1: all **round yellow** (RrYy) · F1 makes **4 kinds of gametes**: RY, Ry, rY, ry',
            '**Law of independent assortment**: alleles of different genes separate independently',
            'Each trait alone still gives **3 : 1** in F2 (12 round : 4 wrinkled)'],
      box: ['trap', 'Dihybrid F2 phenotype **9 : 3 : 3 : 1**; genotypes = **9 kinds** in a 16-box Punnett square.'] },

    { h: 'Chromosomes & Linkage', k: 'Sutton, Boveri, Morgan',
      fig: { cards: [['🧩', 'Chromosomal theory', '**Sutton & Boveri**: genes sit on chromosomes and segregate with them'], ['🪰', 'Morgan', 'worked on **Drosophila**: short life cycle, many offspring, easy to grow'],
                     ['🔗', 'Linkage', 'genes on the same chromosome tend to be **inherited together**'], ['🗺️', 'Sturtevant', 'used recombination frequency to **map genes** on chromosomes']] },
      box: ['trap', 'Tightly linked genes show **low recombination**; loosely linked (far apart) genes show **high recombination**.'] },

    { h: 'Sex Determination', k: 'Who decides the sex',
      table: [['Organism', 'Female', 'Male', 'Type'],
              ['Humans, Drosophila', 'XX', 'XY', 'Male heterogametic'],
              ['Grasshopper', 'XX', 'XO', 'Male heterogametic'],
              ['Birds', 'ZW', 'ZZ', 'Female heterogametic']],
      pts: ['**Henking** (1891) first saw the "X body" in insects',
            'In humans the **sperm (X or Y)** decides the sex of the baby'] },

    { h: 'Mendelian Disorders', k: 'Single-gene disorders',
      table: [['Disorder', 'Inheritance'],
              ['Haemophilia', 'X-linked recessive'], ['Colour blindness', 'X-linked recessive'], ['Sickle-cell anaemia', 'Autosomal recessive'],
              ['Phenylketonuria', 'Autosomal recessive'], ['Thalassemia', 'Autosomal recessive'], ['Myotonic dystrophy', 'Autosomal dominant']],
      box: ['trap', 'Sickle-cell: **GAG → GUG** at the 6th codon of β-globin, so **glutamic acid → valine** at position 6.'] },

    { h: 'Chromosomal Disorders', k: 'Too many or too few chromosomes',
      table: [['Syndrome', 'Chromosomes', 'Key features'],
              ['Down\u2019s', 'Trisomy 21 (47)', 'Short, small round head, furrowed tongue, mental retardation'],
              ['Klinefelter\u2019s', '47, XXY', 'Male, gynaecomastia (breasts), sterile'],
              ['Turner\u2019s', '45, XO', 'Female, short, rudimentary ovaries, sterile']],
      pts: ['These arise when chromatids **fail to separate** in cell division (aneuploidy)',
            'Whole extra sets of chromosomes = **polyploidy**, common in plants'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Monohybrid F2 phenotype', '3 : 1'], ['Monohybrid F2 genotype', '1 : 2 : 1'], ['Dihybrid F2', '9 : 3 : 3 : 1'],
              ['Test cross (heterozygote)', '1 : 1'], ['Pink snapdragon', 'Incomplete dominance'], ['AB blood group', 'Co-dominance'],
              ['Birds: heterogametic sex', 'Female (ZW)'], ['Trisomy 21', 'Down\u2019s syndrome'], ['47, XXY', 'Klinefelter\u2019s syndrome']] }
  ]
};
