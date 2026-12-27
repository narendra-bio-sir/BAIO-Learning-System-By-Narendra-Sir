/* Plant Kingdom. Facts from NCERT Class XI Ch 3 (2026-27 reprint: algae, bryophytes, pteridophytes, gymnosperms, angiosperms). */
window.CAROUSELS['pu1-ch3'] = {
  ch: 3, title: 'PLANT KINGDOM',
  slides: [
    { type: 'cover', a: 'PLANT<br>KINGDOM', b: 'ALGAE TO ANGIOSPERMS', pill: 'FULL CHAPTER',
      list: ['Classification systems', 'Algae: 3 classes', 'Bryophytes: liverworts & mosses', 'Pteridophytes', 'Gymnosperms & angiosperms'] },

    { h: 'Classification Systems', k: 'Artificial → natural → phylogenetic',
      fig: { flow: [['Artificial', 'Linnaeus: habit, leaves, **androecium**', '🌿'], ['Natural', '**Bentham & Hooker**: anatomy, embryology, phytochemistry', '🔬'], ['Phylogenetic', '**evolutionary** relationships, common ancestor', '🧬']] },
      pts: ['**Numerical taxonomy**: all observable characters, coded and processed by **computers**, each given **equal importance**',
            '**Cytotaxonomy**: chromosome number, structure, behaviour · **Chemotaxonomy**: chemical constituents'],
      boxes: [['trap', 'Artificial systems gave **equal weightage to vegetative and sexual** characters; but vegetative characters are **more easily affected by environment**.']] },

    { h: 'Algae', k: 'Kinds of sexual reproduction', fig: 'c3-gametes',
      pts: ['Chlorophyll-bearing, simple, **thalloid**, autotrophic, largely **aquatic**; also on moist stones, with fungi (lichen), even on the **sloth bear**',
            'Vegetative: **fragmentation** · Asexual: spores, most commonly flagellated **zoospores**'],
      boxes: [['samjho', 'Gametes **same size** = iso, **alag size** = aniso, aur **bada ruka hua egg + chhota tairne wala male** = oogamy.']] },

    { h: 'Algae Are Useful', k: 'Food, oxygen and industry',
      fig: { cards: [['🌍', 'CO₂ fixation', 'at least **half** of the total CO₂ fixation on Earth'], ['🍽️', 'Food', '**Porphyra, Laminaria, Sargassum**: among 70 marine algae eaten'],
                     ['🧪', 'Hydrocolloids', '**algin** (brown algae), **carrageen** (red algae)'], ['🍨', 'Agar', 'from **Gelidium, Gracilaria**: grow microbes, ice-cream, jellies']] },
      pts: ['**Chlorella**, a protein-rich unicellular alga, is a food supplement even for **space travellers**'],
      boxes: [['trap', 'Agar comes from **red** algae (Gelidium, Gracilaria); **algin** from **brown** algae. Do not mix them up.']] },

    { h: 'Three Classes of Algae', k: 'NCERT Table 3.1',
      table: [['', 'Chlorophyceae', 'Phaeophyceae', 'Rhodophyceae'],
              ['Common name', 'Green algae', 'Brown algae', 'Red algae'],
              ['Pigments', 'Chl a, b', 'Chl a, c, fucoxanthin', 'Chl a, d, phycoerythrin'],
              ['Stored food', 'Starch', 'Mannitol, laminarin', 'Floridean starch'],
              ['Cell wall', 'Cellulose', 'Cellulose + algin', 'Cellulose, pectin, polysulphate esters'],
              ['Flagella', '2–8, equal, apical', '2, unequal, lateral', 'Absent'],
              ['Examples', 'Volvox, Spirogyra, Chara', 'Laminaria, Sargassum, Fucus', 'Porphyra, Gelidium, Gracilaria']],
      boxes: [['trap', 'Green algae store food in **pyrenoids** (protein + starch). Red algae have **no flagella**; floridean starch is like **amylopectin and glycogen**.']] },

    { h: 'Brown & Red Algae', k: 'Phaeophyceae and Rhodophyceae', fig: 'c3-kelp',
      pts: ['**Brown**: mostly marine; Ectocarpus to **kelps up to 100 m**; colour from **fucoxanthin**; gametes **pear-shaped** with two lateral flagella',
            '**Red**: **r-phycoerythrin**; mostly marine, near the surface and at **great depths**; sexual reproduction **oogamous** with complex post-fertilisation development'],
      boxes: [['samjho', 'Kelp ka body ek **ped** jaisa dikhta hai: **holdfast** jad jaisa, **stipe** tana jaisa, **frond** patti jaisa. Par yeh **true** root, stem, leaf nahi hain.']] },

    { h: 'Bryophytes', k: '“Amphibians of the plant kingdom”', fig: 'c3-bryo',
      pts: ['Live on land but need **water for sexual reproduction**; damp, shaded places',
            'Main plant body is the haploid **gametophyte**; **multicellular** sex organs'],
      boxes: [['trap', 'The zygote does **not** undergo meiosis at once: it forms a **sporophyte** that stays **attached** to the gametophyte and depends on it.']] },

    { h: 'Liverworts & Mosses', k: 'Two groups of bryophytes', fig: 'c3-livmoss',
      pts: ['**Liverworts**: thalloid, dorsiventral (Marchantia); asexual by **gemmae** in **gemma cups**',
            '**Mosses**: gametophyte in two stages, **protonema** (from spore) then **leafy stage**; more elaborate sporophyte (Funaria, Polytrichum, Sphagnum)'],
      boxes: [['trap', '**Sphagnum** gives **peat** (fuel, packing material: holds water). Mosses with lichens are the **first to colonise rocks**; moss mats stop **soil erosion**.']] },

    { h: 'Pteridophytes', k: 'First land plants with xylem & phloem',
      fig: { cards: [['🌱', 'Psilopsida', 'Psilotum'], ['🌿', 'Lycopsida', 'Selaginella, Lycopodium'], ['🎋', 'Sphenopsida', 'Equisetum (horsetail)'], ['☘️', 'Pteropsida', 'Dryopteris, Pteris, Adiantum']] },
      pts: ['Main body is the **sporophyte** with **true root, stem and leaves**; leaves microphylls (Selaginella) or macrophylls (ferns)',
            'Spores → small free-living gametophyte, the **prothallus**; water needed for fertilisation'],
      boxes: [['trap', '**Selaginella and Salvinia** are **heterosporous**: the female gametophyte is retained and the embryo forms inside it = **precursor to the seed habit**.']] },

    { h: 'Gymnosperms', k: 'gymnos = naked, sperma = seeds', fig: 'c3-gymno',
      pts: ['**Sequoia** (giant redwood) is one of the tallest trees; roots: **mycorrhiza** (Pinus), **coralloid roots** with N₂-fixing cyanobacteria (Cycas)',
            'Needle leaves, **thick cuticle** and **sunken stomata** reduce water loss'],
      boxes: [['trap', 'Male and female cones on the **same tree** in **Pinus**; on **different trees** in **Cycas**.']] },

    { h: 'Gymnosperm Reproduction', k: 'Pollen to naked seed',
      fig: { flow: [['Heterosporous', 'microspores and megaspores in strobili (cones)'], ['Pollen grain', 'the highly **reduced male gametophyte**'], ['Air to ovule', 'pollen tube carries male gametes to the **archegonia**'], ['Seed', 'zygote → embryo, ovule → **uncovered seed**']], v: 1 },
      boxes: [['samjho', 'Bryophyte aur pteridophyte ke gametophyte **akele** jeete hain, par gymnosperm mein dono gametophyte **sporophyte ke andar hi** rehte hain.']] },

    { h: 'Angiosperms & Comparison', k: 'Flowering plants',
      table: [['', 'Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms'],
              ['Main plant', 'Gametophyte', 'Sporophyte', 'Sporophyte', 'Sporophyte'],
              ['Vascular tissue', 'Absent', 'Present', 'Present', 'Present'],
              ['Seeds', 'No', 'No', 'Naked', 'In fruits'],
              ['Example', 'Funaria', 'Selaginella', 'Cycas, Pinus', 'Mango, wheat']],
      pts: ['Pollen and ovules develop in **flowers**; size from tiny **Wolffia** to **Eucalyptus** (over 100 m); two classes: **dicots and monocots**'],
      boxes: [['yaad', 'Water se chhutkara: **bryo** (paani chahiye) → **pterido** (paani chahiye) → **gymno** (pollen tube, hawa) → **angio** (phool aur phal).']] },

    { h: 'Quick Revision', k: 'NEET · KCET one-liners',
      table: [['Fact', 'Answer'],
              ['Natural classification', 'Bentham & Hooker'], ['Fucoxanthin', 'Brown algae'], ['r-phycoerythrin', 'Red algae'], ['Agar from', 'Gelidium, Gracilaria'],
              ['Food for space travellers', 'Chlorella'], ['Amphibians of plants', 'Bryophytes'], ['Gemma cups', 'Liverworts (Marchantia)'],
              ['Peat', 'Sphagnum'], ['First vascular land plants', 'Pteridophytes'], ['Coralloid roots', 'Cycas']] }
  ]
};
