window.CAROUSELS['pu1-ch13'] = {
  ch: 13, title: 'PLANT GROWTH AND DEVELOPMENT',
  slides: [
    { type: 'cover', a: 'PLANT GROWTH &<br>DEVELOPMENT', b: 'HOW PLANTS GROW',
      list: ['Growth and its phases', 'Growth rates', 'Differentiation & plasticity', 'Five plant hormones', 'Their uses'] },

    { h: 'Growth', k: 'Irreversible, permanent increase in size',
      fig: { flow: [['Meristematic', 'cells keep dividing; large nuclei, thin walls'], ['Elongation', 'cells enlarge; new walls deposited'], ['Maturation', 'cells reach full size and shape']], v: 1 },
      pts: ['Plant growth is **open**: meristems keep adding cells throughout life',
            'Needs **water, oxygen, nutrients**, right temperature, light and gravity'] },

    { h: 'Growth Rates', k: 'Arithmetic vs geometric',
      fig: { vs: [['Arithmetic', '#0F8A76', ['Only one daughter cell keeps dividing', '**Lt = L₀ + rt**', 'Straight-line graph: a root growing at a steady rate']],
                  ['Geometric', '#5B2EE0', ['Both daughter cells keep dividing', '**W₁ = W₀ eʳᵗ**', '**Sigmoid** curve: lag → log (exponential) → stationary']]] },
      box: ['tip', '**Absolute** growth rate = growth per unit time; **relative** growth rate = growth per unit time ÷ initial size.'] },

    { h: 'Differentiation & Plasticity', k: 'Becoming specialised',
      rows: [['Differen&shy;tiation', 'cells become specialised, e.g. **tracheary elements** lose protoplasm', '#5B2EE0'],
             ['Dediffer&shy;entiation', 'living, specialised cells start dividing again: **interfascicular cambium, cork cambium**', '#0F8A76'],
             ['Rediffer&shy;entiation', 'these new cells specialise again', '#D2691E'],
             ['Plasticity', 'different forms of leaves = **heterophylly**: cotton, coriander, larkspur (age); **buttercup** (water vs air)', '#C2185B']] },

    { h: 'Plant Growth Regulators', k: 'Who discovered them',
      rows: [['Auxin', '**Darwins**: canary grass coleoptiles bend to light; **F.W. Went** isolated it from **oat** coleoptile tips', '#5B2EE0'],
             ['Gibberellin', '**bakanae** (foolish seedling) disease of rice by **Gibberella fujikuroi**: **E. Kurosawa**', '#0F8A76'],
             ['Cytokinin', '**Skoog and Miller**: **kinetin** from autoclaved **herring sperm DNA**; zeatin from corn and coconut milk', '#D2691E'],
             ['ABA', 'inhibitor-B, abscission II and dormin turned out to be the **same** chemical', '#C2185B'],
             ['Ethylene', '**Cousins**: gas from ripe **oranges** hastened ripening of **bananas**', '#2C6BD6']],
      box: ['trap', 'Promoters: **auxin, gibberellin, cytokinin**. Inhibitor: **ABA**. **Ethylene** does both, mostly inhibits.'] },

    { h: 'Auxins', k: 'IAA, IBA (natural); NAA, 2,4-D (synthetic)',
      pts: ['**Rooting** of stem cuttings; **flowering** in pineapple',
            'Prevent early **fruit and leaf drop**; promote abscission of old parts',
            '**Apical dominance**: removing the shoot tip makes the plant bushy (**tea, hedges**)',
            '**Parthenocarpy** in tomato; **xylem** differentiation'],
      box: ['trap', '**2,4-D** kills **dicot weeds**, not monocots: used to clear weeds from lawns and cereal fields.'] },

    { h: 'Gibberellins', k: 'More than 100 kinds; GA₃ studied most',
      fig: { cards: [['🍇', 'Grapes', 'increase **stalk length**'], ['🍎', 'Apples', 'elongate and improve shape'], ['🎋', 'Sugarcane', 'longer stems: up to **20 tonnes/acre** more'],
                     ['🍺', 'Brewing', 'speed up **malting**'], ['🌲', 'Conifers', 'early seed production'], ['🥬', 'Bolting', 'beet, cabbage: internodes elongate before flowering']], cols: 3 },
      box: ['tip', 'Gibberellins also **delay senescence**, so fruits stay on the tree longer.'] },

    { h: 'Cytokinins & ABA', k: 'Divide vs rest',
      fig: { vs: [['Cytokinins', '#0F8A76', ['**Cell division** (cytokinesis)', 'New leaves, chloroplasts, lateral shoots', '**Overcome apical dominance**', '**Delay senescence** by moving nutrients']],
                  ['Abscisic acid (ABA)', '#C2185B', ['**Stress hormone**', '**Closes stomata** in drought', '**Seed dormancy**; stops germination', 'Acts **against gibberellins**']]] } },

    { h: 'Ethylene', k: 'The gaseous hormone',
      pts: ['**Fruit ripening** (respiratory climacteric); **senescence** and **abscission** of leaves and flowers',
            'Breaks seed and bud **dormancy**; sprouting of **potato** tubers',
            'Elongation of internodes in **deep-water rice**; apical hook in dicot seedlings',
            'Flowering and fruit set in **pineapple**; flowering in **mango**; more **female flowers** in cucumber'],
      box: ['tip', '**Ethephon** releases ethylene: ripens **tomatoes and apples**, causes fruit drop in **cotton, cherry, walnut**.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Sigmoid growth curve', 'Geometric growth'], ['Heterophylly (environment)', 'Buttercup'], ['Auxin isolated by', 'F.W. Went (oat)'],
              ['Bakanae disease', 'Gibberella fujikuroi'], ['Kinetin from', 'Herring sperm DNA'], ['Dicot weedicide', '2,4-D'],
              ['Malting in brewing', 'Gibberellin'], ['Stress hormone', 'ABA'], ['Gaseous hormone', 'Ethylene']] }
  ]
};
