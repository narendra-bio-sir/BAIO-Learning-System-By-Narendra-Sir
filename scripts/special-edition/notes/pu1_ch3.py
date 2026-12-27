# I PUC Ch 3 Plant Kingdom: Special Edition notes, keyed by NCERT page number.
SKIP = []
NOPYQ = [35, 36]
MOVE = {'a2014-46': 34, 'n2016a-63': 29, 'k2016-11': 32, 'n2016a-22': 33, 'n2016b-26': 33}
SEC = {23: 'Introduction: systems of classification', 24: '3.1 Algae', 25: '3.1 Algae (Figure 3.1)', 26: '3.1 Uses of algae · 3.1.1 Chlorophyceae · 3.1.2 Phaeophyceae',
       27: '3.1.2 Phaeophyceae · 3.1.3 Rhodophyceae (Table 3.1)', 28: '3.1.3 Rhodophyceae · 3.2 Bryophytes (Figure 3.2)', 29: '3.2 Bryophytes · 3.2.1 Liverworts',
       30: '3.2.2 Mosses · 3.3 Pteridophytes', 31: '3.3 Pteridophytes (Figure 3.3)', 32: '3.3 Pteridophytes · 3.4 Gymnosperms', 33: '3.4 Gymnosperms (Figure 3.4)',
       34: '3.5 Angiosperms · Summary', 35: 'Summary · Exercises', 36: 'Exercises'}
NOTES = {
 23: [{'h': 'Kingdom Plantae', 'c': 't', 'b': ['Algae, bryophytes, pteridophytes, gymnosperms, angiosperms', 'Fungi, Monera and Protista with cell walls now excluded']},
      {'h': 'Types of classification', 'c': 'p', 'tb': [['Artificial', 'few superficial characters (habit, colour, number of leaves); Linnaeus'], ['Natural', 'all characters incl. internal; Bentham &amp; Hooker'], ['Phylogenetic', '<b>evolutionary relationships</b>']]}],
 24: [{'h': 'New tools', 'c': 't', 'tb': [['Numerical taxonomy', 'computers; all characters given equal importance'], ['Cytotaxonomy', 'chromosome number, structure, behaviour'], ['Chemotaxonomy', 'chemical constituents']]},
      {'h': 'Algae', 'c': 'p', 'b': ['Chlorophyll, thalloid, autotrophic, mostly aquatic', 'Some with fungi (lichens) or animals (sloth bear)']},
      {'h': 'Reproduction', 'c': 'o', 'tb': [['Isogamous', 'similar gametes (<i>Spirogyra</i>: non-flagellated; <i>Ulothrix</i>)'], ['Anisogamous', 'dissimilar size (<i>Eudorina</i>)'], ['Oogamous', 'large non-motile egg + small motile male (<i>Volvox</i>, <i>Fucus</i>)']]}],
 25: [{'h': 'Figure 3.1: draw and label', 'c': 't', 'b': ['Green: <i>Volvox</i>, <i>Ulothrix</i>', 'Brown: <i>Laminaria</i>, <i>Fucus</i>, <i>Dictyota</i>', 'Red: <i>Porphyra</i>, <i>Polysiphonia</i>']},
      {'tip': 'Forms: colonial (Volvox), filamentous (Ulothrix, Spirogyra), massive (kelps)'}],
 26: [{'h': 'Uses of algae', 'c': 't', 'ck': ['Half of total CO₂ fixation on earth', 'Food: <i>Porphyra</i>, <i>Laminaria</i>, <i>Sargassum</i>', '<b>Algin</b> from brown, <b>carrageen</b> from red algae', 'Agar from <i>Gelidium</i>, <i>Gracilaria</i>', '<i>Chlorella</i>: protein-rich food supplement (even for astronauts)']},
      {'h': 'Chlorophyceae (green)', 'c': 'p', 'b': ['Chlorophyll a, b; starch in <b>pyrenoids</b>', 'Inner wall cellulose, outer pectose', 'Zoospores; iso-, aniso- or oogamous'], 'tip': '<i>Chlamydomonas</i>, <i>Volvox</i>, <i>Ulothrix</i>, <i>Spirogyra</i>, <i>Chara</i>'},
      {'h': 'Phaeophyceae (brown)', 'c': 'o', 'b': ['Mostly marine', 'Chlorophyll a, c, carotenoids, <b>fucoxanthin</b>', 'Body: <b>holdfast</b>, <b>stipe</b>, <b>frond</b>']}],
 27: [{'h': 'Brown algae', 'c': 't', 'b': ['Food: <b>laminarin</b> or <b>mannitol</b>', 'Wall covered by gelatinous algin', 'Pear-shaped biflagellate zoospores (lateral flagella)'], 'tip': '<i>Ectocarpus</i>, <i>Dictyota</i>, <i>Laminaria</i>, <i>Sargassum</i>, <i>Fucus</i>'},
      {'h': 'Rhodophyceae (red)', 'c': 'p', 'b': ['<b>r-phycoerythrin</b>; marine, also deep water', 'Food: <b>floridean starch</b>', 'Non-motile spores and gametes; oogamous'], 'tip': '<i>Polysiphonia</i>, <i>Porphyra</i>, <i>Gracilaria</i>, <i>Gelidium</i>'},
      {'h': 'Table 3.1: learn it', 'c': 'o', 'tb': [['Green', 'Chl a, b · starch · cellulose · 2–8 equal, apical'], ['Brown', 'Chl a, c, fucoxanthin · mannitol, laminarin · cellulose + algin · 2 unequal, lateral'], ['Red', 'Chl a, d, phycoerythrin · floridean starch · cellulose, pectin, polysulphate esters · none']]}],
 28: [{'h': 'Bryophytes', 'c': 't', 'b': ['Mosses and liverworts; moist shady areas', '"<b>Amphibians</b> of the plant kingdom": need water for fertilisation']},
      {'h': 'Figure 3.2: draw', 'c': 'p', 'b': ['<i>Marchantia</i> female and male thallus', '<i>Funaria</i> gametophyte with sporophyte', '<i>Sphagnum</i> gametophyte']}],
 29: [{'h': 'Plant body', 'c': 't', 'b': ['Thallus-like, prostrate or erect', '<b>Rhizoids</b>: no true roots, stems or leaves', 'Main body is haploid = <b>gametophyte</b>']},
      {'h': 'Sex organs', 'c': 'p', 'tb': [['Antheridium (male)', 'biflagellate <b>antherozoids</b>'], ['Archegonium (female)', 'flask-shaped; one egg']], 'tip': 'Zygote → sporophyte, attached to the gametophyte for food'},
      {'h': 'Importance', 'c': 'o', 'b': ['Mosses: food for animals', '<i>Sphagnum</i>: <b>peat</b> (fuel, packing material)', 'Pioneers on rocks with lichens; prevent soil erosion']},
      {'h': 'Liverworts', 'c': 'b', 'b': ['Thalloid, e.g. <i>Marchantia</i>', 'Asexual: <b>gemmae</b> in gemma cups']}],
 30: [{'h': 'Liverwort sporophyte', 'c': 't', 'b': ['Foot, seta and capsule', 'Meiosis in capsule → spores']},
      {'h': 'Mosses: two gametophyte stages', 'c': 'p', 'tb': [['Protonema', 'creeping, green, filamentous; from spore'], ['Leafy stage', 'upright stem, spirally arranged leaves; bears sex organs']], 'tip': '<i>Funaria</i>, <i>Polytrichum</i>, <i>Sphagnum</i>'},
      {'h': 'Pteridophytes', 'c': 'o', 'b': ['Horsetails and ferns; first terrestrial plants with <b>xylem and phloem</b>', 'Main body = sporophyte (root, stem, leaves)', 'Leaves: microphylls (<i>Selaginella</i>) or macrophylls (ferns)', 'Sporangia on <b>sporophylls</b>; strobili/cones in <i>Selaginella</i>, <i>Equisetum</i>']}],
 31: [{'h': 'Figure 3.3: draw and label', 'c': 't', 'b': ['<i>Selaginella</i>, <i>Equisetum</i>', 'Fern (<i>Dryopteris</i>), <i>Salvinia</i>']}],
 32: [{'h': 'Fern life cycle', 'c': 't', 'b': ['Spores → <b>prothallus</b> (small, free-living gametophyte)', 'Needs cool, damp, shady places', 'Water needed for antherozoids to reach archegonium']},
      {'h': 'Spores', 'c': 'p', 'tb': [['Homosporous', 'one kind; most pteridophytes'], ['Heterosporous', 'mega + micro spores; <i>Selaginella</i>, <i>Salvinia</i>']], 'tip': 'Heterospory = precursor to the <b>seed habit</b>'},
      {'h': 'Four classes', 'c': 'o', 'tb': [['Psilopsida', '<i>Psilotum</i>'], ['Lycopsida', '<i>Selaginella</i>, <i>Lycopodium</i>'], ['Sphenopsida', '<i>Equisetum</i>'], ['Pteropsida', '<i>Dryopteris</i>, <i>Pteris</i>, <i>Adiantum</i>']]},
      {'h': 'Gymnosperms', 'c': 'b', 'b': ['Ovules naked, not enclosed in ovary', 'Coralloid roots (<i>Cycas</i>): N₂-fixing cyanobacteria', '<i>Pinus</i> roots: mycorrhiza', 'Needle leaves, thick cuticle, sunken stomata → reduce water loss'], 'tip': '<i>Sequoia</i> (giant redwood): one of the tallest trees'}],
 33: [{'h': 'Gymnosperm cones', 'c': 't', 'tb': [['Male strobili', 'microsporophylls → microspores → <b>pollen grain</b>'], ['Female strobili', 'megasporophylls with ovules']], 'tip': 'Heterosporous: microspores and megaspores'},
      {'h': 'Fertilisation', 'c': 'p', 'b': ['Gametophytes are <b>not free-living</b>; stay within sporangia', 'Pollen tube carries male gametes to archegonia', 'Zygote → embryo; ovule → <b>naked seed</b>']},
      {'h': 'Figure 3.4: draw', 'c': 'o', 'b': ['<i>Cycas</i>, <i>Pinus</i>, <i>Ginkgo</i>']}],
 34: [{'h': 'Angiosperms', 'c': 't', 'b': ['Pollen grains and ovules in <b>flowers</b>', 'Seeds enclosed in fruits', 'Tiny <i>Wolffia</i> to tall <i>Eucalyptus</i> (over 100 m)']},
      {'h': 'Two classes', 'c': 'p', 'tb': [['Dicotyledons', '2 cotyledons, reticulate venation, tetramerous/pentamerous flowers'], ['Monocotyledons', '1 cotyledon, parallel venation, trimerous flowers']]}],
 35: [{'h': 'Summary', 'c': 't', 'tb': [['Algae', 'thalloid, aquatic'], ['Bryophytes', 'gametophyte dominant; need water'], ['Pteridophytes', 'sporophyte dominant; vascular'], ['Gymnosperms', 'naked seeds'], ['Angiosperms', 'seeds in fruits']]}],
 36: [{'h': 'Exercises: focus', 'c': 'b', 'ck': ['Ploidy of protonema, endosperm, leaf cells', 'Where meiosis occurs in each group', 'Table 3.1 algae comparison']}],
}
# NEET 2015 re-exam and 2017-2020 PYQs: pages where word overlap picked the wrong page
MOVE = dict(globals().get('MOVE', {}), **{'n2017-b148': 27, 'n2020-b44': 28, 'n2020-b77': 31})
