/* Animal Kingdom, Part 1: basis of classification and non-chordates. Facts from NCERT Class XI Ch 4 (2026-27 reprint). */
window.CAROUSELS['pu1-ch4-p1'] = {
  ch: 4, title: 'ANIMAL KINGDOM', sub: 'I PUC · NEET · KCET · CHAPTER 4 · PART 1',
  slides: [
    { type: 'cover', a: 'ANIMAL<br>KINGDOM', b: 'BASIS & NON-CHORDATES', pill: 'PART 1 · BASIS & NON-CHORDATES',
      list: ['Levels of organisation', 'Symmetry & germ layers', 'Coelom, segmentation, notochord', 'Porifera to Aschelminthes', 'Annelida to Hemichordata'] },

    { h: 'Levels of Organisation', k: 'How cells are arranged', fig: 'c4-org',
      pts: ['**Incomplete** digestive system: one opening for mouth and anus (Platyhelminthes) · **Complete**: mouth + anus',
            '**Open** circulation: blood bathes cells directly · **Closed**: blood in vessels (arteries, veins, capillaries)'],
      boxes: [['samjho', 'Cells ka **jhund** (sponge) → **team** (tissue) → **department** (organ) → poori **company** (organ system).']] },

    { h: 'Symmetry', k: 'Asymmetrical, radial, bilateral', fig: 'c4-sym',
      pts: ['**Sponges**: mostly **asymmetrical**, no plane gives equal halves'],
      boxes: [['trap', '**Echinoderms**: adults are **radial** but larvae are **bilateral**. The symmetry depends on the stage.']] },

    { h: 'Germ Layers', k: 'Diploblastic vs triploblastic', fig: 'c4-layers',
      pts: ['Diploblastic: **ectoderm + endoderm**, with undifferentiated **mesoglea** between (coelenterates)',
            'Triploblastic: a third layer, **mesoderm** (platyhelminthes to chordates)'],
      boxes: [['trap', '**Mesoglea is not mesoderm.** It is an undifferentiated layer, so coelenterates stay diploblastic.']] },

    { h: 'Coelom', k: 'Body cavity between body wall and gut', fig: 'c4-coelom',
      pts: ['**Coelomates**: annelids, molluscs, arthropods, echinoderms, hemichordates, chordates',
            '**Metameric segmentation** (metamerism): serial repetition of organs, e.g., **earthworm** · **Notochord**: mesodermal dorsal rod in embryos of chordates'],
      boxes: [['yaad', '**A-P-C**: **A**coelomate = **P**latyhelminthes, **P**seudo = **A**schelminthes, then **C**oelom from annelids onward.']] },

    { h: 'Porifera', k: 'Sponges: water canal system', fig: 'c4-sponge',
      pts: ['Mostly marine, **cellular level**; **intracellular** digestion; skeleton of **spicules or spongin fibres**',
            '**Hermaphrodite**; internal fertilisation; indirect development · Sycon, **Spongilla** (fresh water), **Euspongia** (bath sponge)'],
      boxes: [['trap', 'Water goes **in through ostia** and **out through the osculum**. Students often swap the two.']] },

    { h: 'Coelenterata (Cnidaria)', k: 'Stinging cnidoblasts', fig: 'c4-polyp',
      pts: ['**Cnidoblasts** (nematocysts) for anchorage, defence, prey capture; **tissue level**, diploblastic; mouth on **hypostome**',
            'Physalia (**Portuguese man-of-war**), Adamsia (**sea anemone**), Pennatula (**sea-pen**), Gorgonia (**sea-fan**), Meandrina (**brain coral**)'],
      boxes: [['samjho', 'Polyp ek jagah **chipka** rehta hai, medusa **chhatri** ki tarah tairta hai. **Obelia** dono roop leta hai: yahi **metagenesis** hai.']] },

    { h: 'Ctenophora & Flatworms', k: 'Comb jellies · Platyhelminthes',
      fig: { vs: [['Ctenophora', '#0F8A76', ['Sea walnuts, comb jellies; **exclusively marine**', '**8 rows of ciliated comb plates**', '**Bioluminescence** well marked', 'Only sexual; external fertilisation', 'Pleurobrachia, Ctenoplana']],
                  ['Platyhelminthes', '#5B2EE0', ['**Dorso-ventrally flattened**; mostly endoparasites', 'Bilateral, triploblastic, **acoelomate**', '**Flame cells**: osmoregulation, excretion', 'Hooks, suckers; **Planaria** regenerates', 'Taenia, Fasciola']]] },
      boxes: [['trap', 'Ctenophores move with **comb plates**, not muscles or tentacles. **Flame cells** belong to flatworms; nephridia belong to annelids.']] },

    { h: 'Aschelminthes & Annelida', k: 'Roundworms · segmented worms',
      fig: { vs: [['Aschelminthes', '#0F8A76', ['**Circular** in cross-section (roundworms)', '**Pseudocoelomate**, organ-system level', 'Complete gut, **muscular pharynx**', '**Dioecious**; females often longer', 'Ascaris, Wuchereria, Ancylostoma']],
                  ['Annelida', '#5B2EE0', ['**Metamerically segmented**, coelomate', '**Parapodia** in Nereis for swimming', '**Closed** circulation; **nephridia**', '**Double ventral nerve cord**', 'Nereis, Pheretima, Hirudinaria']]] },
      boxes: [['trap', '**Nereis** is **dioecious**, but **earthworms and leeches** are **monoecious**.']] },

    { h: 'Arthropoda', k: 'Largest phylum: over two-thirds of species',
      fig: { cards: [['🦗', 'Body', '**chitinous exoskeleton**; head, thorax, abdomen; **jointed appendages**'], ['🫁', 'Respiration', 'gills, **book gills, book lungs**, tracheal system'],
                     ['🩸', 'Circulation', '**open** type'], ['🚰', 'Excretion', '**malpighian tubules**']] },
      pts: ['Apis (honey bee), Bombyx (silkworm), **Laccifer** (lac insect) · Vectors: Anopheles, Culex, Aedes · Pest: Locusta · **Living fossil: Limulus** (king crab)'],
      boxes: [['trap', '**Statocysts** are **balancing** organs in arthropods. Living fossil = **Limulus** (king crab); gregarious pest = **Locusta**.']] },

    { h: 'Mollusca & Echinodermata', k: '2nd largest phylum · spiny skinned',
      fig: { vs: [['Mollusca', '#0F8A76', ['**Calcareous shell**; unsegmented', 'Head, **muscular foot**, visceral hump', '**Mantle**, gills in the mantle cavity', '**Radula**: file-like rasping organ', 'Pila, Pinctada, Sepia, Loligo, Octopus']],
                  ['Echinodermata', '#5B2EE0', ['Endoskeleton of **calcareous ossicles**', 'All **marine**', '**Water vascular system**', '**No excretory system**', 'Asterias, Echinus, Antedon, Cucumaria, Ophiura']]] },
      boxes: [['trap', 'Common names: **Sepia = cuttlefish**, **Loligo = squid**, **Octopus = devil fish**; Antedon = **sea lily**, Ophiura = **brittle star**.']] },

    { h: 'Hemichordata', k: 'Once in Chordata, now a non-chordate phylum',
      fig: { flow: [['Proboscis', 'anterior part', '🔺'], ['Collar', 'has the **stomochord**', '⭕'], ['Trunk', 'long body', '➖']] },
      pts: ['Worm-like, **marine**; open circulation; **gills**; excretory organ: **proboscis gland**',
            'Separate sexes; external fertilisation · **Balanoglossus, Saccoglossus**'],
      boxes: [['trap', 'The **stomochord** is only **similar to** a notochord. That is why hemichordates are now placed under **non-chordates**.']] },

    { h: 'Quick Revision', k: 'Part 1 one-liners',
      table: [['Fact', 'Answer'],
              ['Cellular level', 'Porifera'], ['Choanocytes', 'Sponges'], ['Cnidoblasts', 'Coelenterates'], ['Comb plates', 'Ctenophora'],
              ['Flame cells', 'Platyhelminthes'], ['Pseudocoelom', 'Aschelminthes'], ['Parapodia', 'Nereis'], ['Malpighian tubules', 'Arthropods'],
              ['Radula', 'Molluscs'], ['Water vascular system', 'Echinoderms'], ['Proboscis gland', 'Hemichordates']] }
  ]
};
