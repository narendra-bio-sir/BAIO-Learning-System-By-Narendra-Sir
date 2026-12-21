/* Copy for the BAIO study carousels. **bold** = violet bold, __text__ = yellow highlight.
   Slide types: cover, end, and content slides (h, k, fig | table | rows, pts, box:[trap|tip|next, text]). */
window.CAROUSELS['pu2-ch1'] = {
  ch: 1, title: 'SEXUAL REPRODUCTION IN FLOWERING PLANTS',
  slides: [
      { type: 'cover', a: 'SEXUAL<br>REPRODUCTION', b: 'IN FLOWERING PLANTS',
        list: ['Anther & pollen grain', 'Ovule & embryo sac', 'Pollination & its agents', 'Double fertilisation', 'What becomes what'] },

      { h: 'The Anther', k: 'Where pollen grains are made', fig: 'anther',
        pts: ['A typical anther is **bilobed** and **dithecous**, with **4 microsporangia**',
              'Wall layers, outside → in: **epidermis, endothecium, middle layers, tapetum**',
              '**Tapetum** nourishes the developing pollen; its cells often have more than one nucleus'],
        box: ['tip', 'Wall layers in order: **E**very **E**ager **M**ind **T**hinks = Epidermis, Endothecium, Middle layers, Tapetum.'] },

      { h: 'The Pollen Grain', k: 'Male gametophyte', fig: 'pollen',
        pts: ['Pollen mother cell (2n) → **meiosis** → tetrad of 4 microspores (n) → pollen grains',
              'In over **60% of angiosperms** pollen is shed at the **2-celled stage**',
              'Viability: **rice, wheat ~30 min**; Rosaceae, Leguminosae, Solanaceae: months'],
        box: ['trap', '**Sporopollenin** is the most resistant organic material known. No enzyme can break it, so pollen survives as fossils. Pollen is stored in **liquid nitrogen at −196 °C**.'] },

      { h: 'The Ovule', k: 'Megasporangium · anatropous', fig: 'ovule',
        pts: ['Ovule hangs from the placenta by a stalk, the **funicle**; the joint is the **hilum**',
              '**Integuments** cover the ovule, leaving an opening at the tip: the **micropyle**',
              'The **chalaza** is opposite the micropyle; the **nucellus** inside holds the embryo sac'] },

      { h: 'The Embryo Sac', k: 'Female gametophyte · monosporic', fig: 'sac',
        pts: ['Only **1 megaspore** forms the embryo sac, so it is **monosporic** development',
              'Egg apparatus at the micropylar end = **2 synergids + 1 egg**'],
        box: ['trap', '**7 cells but 8 nuclei**: the central cell holds 2 polar nuclei. The **filiform apparatus** of the synergids guides the pollen tube in.'] },

      { h: 'Pollination', k: 'Pollen reaches the stigma', fig: 'pollination',
        pts: ['**Geitonogamy** is cross-pollination in function but **genetically like autogamy** (same plant)',
              'Only **xenogamy** brings genetically different pollen to the stigma'],
        box: ['tip', '**Cleistogamous** flowers never open, so they are always self-pollinated: **Viola, Oxalis, Commelina**. They set seed even without pollinators.'] },

      { h: 'Agents of Pollination', k: 'Wind · water · animals',
        table: [['Agent', 'Flower adaptations', 'Examples'],
                ['Wind', 'Light, non-sticky pollen; exposed stamens; large feathery stigma; 1 ovule', 'Maize (tassels), grasses'],
                ['Water', 'Pollen in mucilage; long ribbon-like pollen in sea grass', 'Vallisneria, Hydrilla, Zostera'],
                ['Insects', 'Large, colourful, fragrant, nectar-rich; foul smell for flies, beetles', 'Amorphophallus, Yucca (moth)'],
                ['Birds, bats', 'Nectar and pollen as rewards', 'Sunbirds, hummingbirds']],
        box: ['trap', '**Water lily** and **water hyacinth** grow in water but are pollinated by **insects or wind**, not water. Water pollination is seen in only about **30 genera**, mostly monocots.'] },

      { h: 'Outbreeding Devices', k: 'How plants avoid self-pollination',
        rows: [['Timing', 'Pollen is released before or after the **stigma is ready** (not synchronised)', '#5B2EE0'],
               ['Position', 'Anther and stigma are placed at **different positions**', '#0F8A76'],
               ['Self-incompatibility', 'A genetic block: own pollen **cannot germinate** or grow on the pistil', '#D2691E'],
               ['Unisexual flowers', '**Monoecious** (castor, maize): stops autogamy, not geitonogamy. **Dioecious** (papaya): stops both', '#C2185B']],
        box: ['tip', 'Inbreeding depression is the problem; these 4 devices are the cure. Only **dioecy** stops **both** autogamy and geitonogamy.'] },

      { h: 'Artificial Hybridisation', k: 'Crossing only the pollen we want', fig: 'hybrid',
        pts: ['Used in crop improvement to combine **desired characters** of two parents',
              'In **unisexual** flowers emasculation is not needed: just bag the female bud',
              '**Pollen-pistil interaction**: the pistil accepts the right pollen and rejects the wrong one'],
        box: ['trap', '**Emasculation** = removing anthers from a **bisexual** flower bud **before** they burst, with forceps.'] },

      { h: 'Double Fertilisation', k: 'Unique to flowering plants', fig: 'fert',
        pts: ['Pollen tube enters through the **micropyle** into a **synergid** and releases 2 male gametes',
              'Two fusions happen in one embryo sac, so it is called **double fertilisation**'],
        box: ['tip', '**1 + 1 = 2n** (zygote) and **1 + 2 = 3n** (PEN). Syngamy makes the baby, triple fusion makes its tiffin box (endosperm).'] },

      { h: 'What Becomes What', k: 'After fertilisation · most asked',
        table: [['Before', 'After'],
                ['Ovary', 'Fruit'], ['Ovary wall', 'Pericarp (fruit wall)'], ['Ovule', 'Seed'],
                ['Integuments', 'Seed coat (testa, tegmen)'], ['Zygote', 'Embryo'], ['PEN (3n)', 'Endosperm'], ['Micropyle', 'Pore in the seed coat']],
        box: ['trap', '**Endosperm forms before the embryo.** Coconut water = free-nuclear endosperm; white kernel = cellular endosperm. Leftover nucellus = **perisperm** (black pepper, beet).'] },

      { h: 'Embryo, Seed & Apomixis', k: 'After fertilisation',
        fig: { flow: [['Zygote', 'at the micropylar end'], ['Proembryo → globular → heart-shaped', 'stages of growth'], ['Mature embryo', 'dicot: 2 cotyledons']] },
        pts: ['Dicot embryo: **embryonal axis** with **plumule** (shoot tip) and **radicle** (root tip) + 2 cotyledons',
              'Monocot embryo: 1 cotyledon = **scutellum**; **coleoptile** covers the plumule, **coleorhiza** the radicle',
              'Seeds: **non-albuminous** (pea, groundnut) use up the endosperm; **albuminous** (wheat, maize, castor) keep it',
              '**Apomixis** = seed without fertilisation (Asteraceae, grasses) · **polyembryony** = many embryos (citrus, mango)'],
        box: ['trap', 'Oldest viable seed: **Lupinus arcticus** (~10,000 years). **Date palm** seed from King Herod’s palace near the Dead Sea: ~2,000 years.'] },

      { h: 'Quick Revision', k: 'NEET · KCET one-liners',
        table: [['Fact', 'Answer'],
                ['Hardest organic material', 'Sporopollenin'], ['Nourishes pollen', 'Tapetum'], ['Cells : nuclei in embryo sac', '7 : 8'],
                ['Guides the pollen tube', 'Filiform apparatus'], ['Always self-pollinated flowers', 'Cleistogamous'],
                ['Ploidy of endosperm', '3n'], ['Seed without fertilisation', 'Apomixis'], ['Many embryos in one seed', 'Polyembryony (citrus, mango)'],
                ['Fruit without fertilisation', 'Parthenocarpy (banana)']],
        box: ['tip', 'Board 5-markers from this chapter: **anther T.S.**, **embryo sac**, **double fertilisation**, **outbreeding devices**. Draw and label them twice.'] }
    ]
};
