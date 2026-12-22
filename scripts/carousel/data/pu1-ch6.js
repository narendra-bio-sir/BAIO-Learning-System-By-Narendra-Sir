window.CAROUSELS['pu1-ch6'] = {
  ch: 6, title: 'ANATOMY OF FLOWERING PLANTS',
  slides: [
    { type: 'cover', a: 'ANATOMY OF<br>FLOWERING PLANTS', b: 'TISSUES INSIDE PLANTS',
      list: ['Meristematic tissues', 'Simple & complex tissues', 'Tissue systems', 'Root and stem anatomy', 'Leaf anatomy'] },

    { h: 'Meristems', k: 'Tissues that keep dividing',
      fig: { cards: [['⬆️', 'Apical', 'at **root and shoot tips**; increase length'], ['🌾', 'Intercalary', 'between mature tissues in **grasses**; regrow parts eaten by grazers'],
                     ['↔️', 'Lateral', '**cork cambium** and **vascular cambium**; increase girth (secondary growth)']], cols: 3 },
      box: ['tip', 'Apical and intercalary meristems = **primary** meristems; lateral = **secondary**.'] },

    { h: 'Simple Tissues', k: 'One type of cell each',
      fig: { vs: [['Parenchyma', '#0F8A76', ['Thin cellulose walls', 'Photosynthesis, storage, secretion']],
                  ['Collenchyma', '#5B2EE0', ['**Pectin** thickening at the **corners**', 'Young dicot stems, petioles; mechanical support']],
                  ['Sclerenchyma', '#C2185B', ['Thick **lignified** walls; dead', '**Fibres** and **sclereids** (guava, pear, sapota pulp, nuts, tea leaves)']]] } },

    { h: 'Xylem', k: 'Carries water and minerals',
      fig: { cards: [['🧵', 'Tracheids', 'elongated, lignified, dead'], ['🚰', 'Vessels', 'long tubes; **typical of angiosperms**'],
                     ['💪', 'Xylem fibres', 'thick walls, support'], ['🟢', 'Xylem parenchyma', 'only **living** element; stores food']] },
      pts: ['**Protoxylem** forms first, **metaxylem** later',
            '**Endarch** (protoxylem towards the centre): **stems**; **exarch** (towards the outside): **roots**'],
      box: ['trap', '**Gymnosperms have no vessels.**'] },

    { h: 'Phloem', k: 'Carries food',
      fig: { cards: [['🧪', 'Sieve tube elements', 'sieve plates; living, but **no nucleus** when mature'], ['🤝', 'Companion cells', 'keep sieve tubes working'],
                     ['🟢', 'Phloem parenchyma', 'stores food; **absent in most monocots**'], ['🧶', 'Phloem fibres (bast)', 'the only **dead** phloem cells']] },
      box: ['trap', 'Gymnosperms have **albuminous cells** and **sieve cells**; no sieve tubes or companion cells.'] },

    { h: 'Tissue Systems', k: 'Three systems',
      rows: [['Epidermal', 'epidermis + **cuticle** (absent in roots); **stomata**: bean-shaped guard cells, **dumb-bell** shaped in grasses; root hairs unicellular, stem hairs multicellular', '#0F8A76'],
             ['Ground', 'everything except epidermis and vascular bundles: **cortex, pericycle, pith, medullary rays**; in leaves = **mesophyll**', '#D2691E'],
             ['Vascular', '**radial** (roots); **conjoint** (stems, leaves); **open** with cambium (dicot stems), **closed** without (monocots)', '#5B2EE0']] },

    { h: 'Dicot vs Monocot Root', k: 'Roots in cross-section',
      fig: { vs: [['Dicot root', '#0F8A76', ['**2–4** xylem bundles', 'Pith small or absent', 'Pericycle forms lateral roots and cambium']],
                  ['Monocot root', '#2C6BD6', ['**More than 6** xylem bundles (polyarch)', 'Pith **large** and well developed', 'No secondary growth']]] },
      box: ['tip', '**Endodermis** has **Casparian strips** of **suberin**: water cannot pass between its cells.'] },

    { h: 'Dicot vs Monocot Stem', k: 'Stems in cross-section',
      fig: { vs: [['Dicot stem', '#5B2EE0', ['Hypodermis of **collenchyma**', 'Endodermis = **starch sheath**', 'Bundles in a **ring**: conjoint, **open**, endarch', 'Large pith']],
                  ['Monocot stem', '#D2691E', ['Hypodermis of **sclerenchyma**', 'Bundles **scattered**, with bundle sheath', 'Conjoint, **closed**; **water cavities** in bundles', 'Phloem parenchyma **absent**']]] } },

    { h: 'Leaf Anatomy', k: 'Dorsiventral vs isobilateral',
      fig: { vs: [['Dicot leaf (dorsiventral)', '#0F8A76', ['Mesophyll: **palisade** (upper) + **spongy** (lower)', 'More stomata on the **lower** surface', 'Reticulate venation']],
                  ['Monocot leaf (isobilateral)', '#C2185B', ['Mesophyll **not** split into palisade and spongy', 'Stomata on **both** surfaces', 'Parallel venation']]] },
      box: ['trap', '**Bulliform cells** in grass leaves lose water and make the leaf **roll in**, cutting water loss.'] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Meristem in grasses', 'Intercalary'], ['Pectin at corners', 'Collenchyma'], ['Only living xylem cells', 'Xylem parenchyma'],
              ['No vessels', 'Gymnosperms'], ['Dead phloem cells', 'Phloem fibres'], ['Casparian strips made of', 'Suberin'],
              ['Root xylem', 'Exarch'], ['Scattered bundles', 'Monocot stem'], ['Leaf rolling in grasses', 'Bulliform cells']] }
  ]
};
