"""Animated NCERT Diagrams: which labels each figure keeps, and the concept steps (captions follow NCERT Class XI, 2026-27).

Per figure:
  e      emoji for the card
  L      labels kept from out/<id>.json: {index: text}, {index: (text, (x, y, w, h))} to correct the box,
         {(i, j): text} to join several boxes into one label
  add    labels the extractor missed: {key: (text, (x, y, w, h))}   (fractions of the image)
  cover  True: labels start hidden and are revealed step by step. False: labels stay visible (figures whose
         lettering is part of a small picture) and the steps use highlight rings instead
  steps  S(caption, a=camera area (x, y, w, h), s=labels revealed / glowing in this step, h=highlight rings)
Labels not listed in L or add are left as printed (panel letters, small symbols).
"""
def S(c, a=None, s=(), h=()):
    return {'c': c, 'a': a, 's': list(s), 'h': [list(x) for x in h]}

FIG = {}

# ---------------- Chapter 3: Plant Kingdom ----------------
FIG['1-3-1'] = dict(e='🌿', L={1: 'Daughter colony', 4: 'Parent colony', 8: 'Air bladder', 13: 'Frond', 16: 'Midrib', 21: 'Holdfast',
    17: 'Frond', 20: 'Stipe', 23: 'Holdfast', 10: 'Frond', 22: 'Stipe', 30: 'Frond', 29: 'Main axis', 31: 'Branches'}, steps=[
  S('Algae are chlorophyll-bearing, simple, thalloid, autotrophic and largely aquatic organisms. NCERT divides them into three classes: <b>green</b>, <b>brown</b> and <b>red</b> algae.'),
  S('Green algae (Chlorophyceae): <b>Volvox</b> is colonial; new <b>daughter colonies</b> develop inside the <b>parent colony</b>. <b>Ulothrix</b> is filamentous. Pigments: chlorophyll a and b; food is stored as starch.', a=(0, 0, .62, .3), s=[1, 4]),
  S('Brown algae (Phaeophyceae): <b>Laminaria</b> (a kelp). The plant body has a <b>holdfast</b> for attachment, a stalk called the <b>stipe</b>, and a leaf-like photosynthetic <b>frond</b>.', a=(0, .29, .32, .4), s=[17, 20, 23]),
  S('<b>Fucus</b>, another brown alga: <b>air bladders</b> keep it afloat, the <b>frond</b> has a <b>midrib</b>, and a <b>holdfast</b> attaches it. Brown algae have chlorophyll a, c and fucoxanthin; food is stored as laminarin or mannitol.', a=(.25, .31, .42, .39), s=[8, 13, 16, 21]),
  S('<b>Dictyota</b>, a brown alga with a branched <b>frond</b> on a <b>stipe</b>.', a=(.6, .33, .4, .37), s=[10, 22]),
  S('Red algae (Rhodophyceae): <b>Porphyra</b> has a flat <b>frond</b>; <b>Polysiphonia</b> has a <b>main axis</b> with many <b>branches</b>. The red pigment r-phycoerythrin gives the colour; food is stored as floridean starch.', a=(.08, .62, .86, .38), s=[30, 29, 31]),
  S('Recap: green algae (Volvox, Ulothrix), brown algae (Laminaria, Fucus, Dictyota) and red algae (Porphyra, Polysiphonia).')])

FIG['1-3-2'] = dict(e='🌱', L={0: 'Antheridiophore', 1: 'Archegoniophore', 2: 'Gemma cup', 3: 'Gemma cup', 4: 'Rhizoids', 5: 'Rhizoids', 8: 'Antheridial branch',
    9: 'Capsule', 10: 'Branches', 11: 'Sporophyte', 12: 'Seta', 13: 'Leaves', 14: 'Archegonial branch', 15: 'Gametophyte', 16: 'Main axis', 17: 'Rhizoids'}, steps=[
  S('Bryophytes are called the amphibians of the plant kingdom: they live in soil but depend on water for sexual reproduction. The main plant body is the haploid <b>gametophyte</b>.'),
  S('<b>Marchantia</b>, a liverwort (female thallus): a flat, dorsiventral thallus fixed by <b>rhizoids</b>. The <b>archegoniophore</b> carries the female sex organs (archegonia).', a=(0, 0, .5, .44), s=[1, 3, 5]),
  S('Male thallus: the <b>antheridiophore</b> carries antheridia. <b>Gemma cups</b> hold gemmae, green multicellular asexual buds that grow into new plants.', a=(.48, 0, .52, .44), s=[0, 2, 4]),
  S('<b>Funaria</b>, a moss: the leafy <b>gametophyte</b> has a <b>main axis</b> with spirally arranged <b>leaves</b> and multicellular <b>rhizoids</b>. The <b>sporophyte</b> (foot, <b>seta</b> and <b>capsule</b>) grows on it; spores form in the capsule by meiosis.', a=(0, .42, .5, .58), s=[11, 9, 12, 15, 13, 16, 17]),
  S('<b>Sphagnum</b>: a leafy moss with <b>antheridial</b> and <b>archegonial branches</b>. Sphagnum gives peat, used as fuel and as packing material because it holds water.', a=(.48, .42, .52, .58), s=[8, 10, 14]),
  S('Recap: liverworts (Marchantia) are thalloid; mosses (Funaria, Sphagnum) are leafy. In both, the sporophyte depends on the gametophyte.')])

FIG['1-3-3'] = dict(e='🌿', L={0: 'Strobilus', 1: 'Node', 2: 'Internode', 3: 'Branch', 4: 'Rhizome'},
    add={'lv': ('Leaves', (.183, .092, .074, .017)), 'st': ('Stem', (.118, .174, .058, .017)), 'rt': ('Roots', (.418, .211, .064, .017))}, steps=[
  S('Pteridophytes are the first terrestrial plants with vascular tissues, xylem and phloem. The main plant body is the diploid <b>sporophyte</b>, with true root, stem and leaves.'),
  S('<b>Selaginella</b>: true <b>roots</b>, <b>stem</b> and small <b>leaves</b> (microphylls). Selaginella is heterosporous: it forms large (macro) and small (micro) spores.', a=(0, 0, .5, .37), s=['lv', 'st', 'rt']),
  S('<b>Equisetum</b> (horsetail): an underground <b>rhizome</b>, a jointed stem with <b>nodes</b> and <b>internodes</b>, whorls of <b>branches</b>, and a compact <b>strobilus</b> (cone) of sporophylls at the tip.', a=(.52, 0, .48, .57), s=[0, 1, 2, 3, 4]),
  S('A <b>fern</b>: large leaves (macrophylls). Pteridophytes grow in cool, damp, shady places, though some flourish in sandy soil.', a=(0, .56, .4, .44)),
  S('<b>Salvinia</b>, a heterosporous water fern. Pteridophytes are used for medicinal purposes, as soil-binders and as ornamentals.', a=(.55, .55, .45, .45)),
  S('Recap: Selaginella, Equisetum, fern and Salvinia. The sporophyte is the dominant generation in pteridophytes.')])

FIG['1-3-4'] = dict(e='🌲', L={2: 'Dwarf shoot', 3: 'Long shoot', 4: 'Seeds'}, steps=[
  S('Gymnosperms (gymnos: naked, sperma: seeds): the ovules are not enclosed by an ovary wall, so the seeds stay exposed, before and after fertilisation.'),
  S('<b>Cycas</b>: an unbranched stem with pinnate leaves. Its coralloid roots are associated with N₂-fixing cyanobacteria.', a=(0, 0, 1, .3)),
  S('<b>Pinus</b>: a tall, branched conifer with needle-like leaves; thick cuticle and sunken stomata reduce water loss. Its roots have fungal association (mycorrhiza).', a=(0, .29, 1, .42)),
  S('<b>Ginkgo</b>: the figure shows <b>long shoots</b>, <b>dwarf shoots</b> and naked <b>seeds</b> (not covered by a fruit wall).', a=(0, .69, 1, .31), s=[2, 3, 4]),
  S('Gymnosperms are heterosporous: microsporophylls form male cones (strobili) and megasporophylls with ovules form female cones.')])

# ---------------- Chapter 9: Biomolecules ----------------
FIG['1-9-1'] = dict(e='🧪', L={9: 'Glucose', 13: 'Ribose', 15: 'Sugars (Carbohydrates)', 10: 'Glycine', 11: 'Alanine', 12: 'Serine', 14: 'Amino acids',
    20: 'Fatty acid (Palmitic acid)', 21: 'Glycerol', (22, 23): 'Triglyceride', 25: 'Phospholipid (Lecithin)', 24: 'Cholesterol', 26: 'Fats and oils (lipids)',
    38: 'Adenine (Purine)', 53: 'Uracil (Pyrimidine)', 55: 'Nitrogen bases', 39: 'Adenosine', 54: 'Uridine', 57: 'Nucleosides', 47: 'Adenylic acid', 56: 'Nucleotide'}, steps=[
  S('Grinding a living tissue in acid gives the acid-soluble pool: small organic compounds such as sugars, amino acids, lipids, nitrogen bases and nucleotides.'),
  S('Sugars: <b>glucose</b> (C₆H₁₂O₆, a hexose) and <b>ribose</b> (C₅H₁₀O₅, a pentose) are monosaccharides.', a=(0, 0, .46, .21), s=[9, 13, 15]),
  S('<b>Amino acids</b> carry an amino group and an acid group on the same α-carbon. The R group differs: hydrogen in <b>glycine</b>, a methyl group in <b>alanine</b>, hydroxymethyl in <b>serine</b>.', a=(.48, 0, .52, .21), s=[10, 11, 12, 14]),
  S('Lipids: a <b>fatty acid</b> such as palmitic acid (16 carbons including the carboxyl carbon) is esterified with <b>glycerol</b> (trihydroxy propane), e.g. in a <b>triglyceride</b>. <b>Lecithin</b> is a phospholipid; <b>cholesterol</b> is another lipid.', a=(0, .22, 1, .39), s=[20, 21, (22, 23), 25, 24, 26]),
  S('Nitrogen bases: <b>adenine</b> is a purine; <b>uracil</b> is a pyrimidine. (Guanine is also a purine; cytosine and thymine are pyrimidines.)', a=(0, .6, .36, .4), s=[38, 53, 55]),
  S('Base + sugar = <b>nucleoside</b> (<b>adenosine</b>, <b>uridine</b>). If a phosphate group is also esterified to the sugar, it is a <b>nucleotide</b>, e.g. <b>adenylic acid</b>.', a=(.34, .6, .66, .4), s=[39, 54, 57, 47, 56]),
  S('Recap: sugars, amino acids, lipids, nitrogen bases, nucleosides and nucleotides: the small molecules of living tissue.')])

FIG['1-9-3'] = dict(e='🧬', L={0: '(a) Primary', 1: 'Polypeptide', 2: '(b) Secondary', 3: 'Alpha-helix', 4: ('Beta-pleated sheet', (.64, .465, .36, .04)), 7: 'Tertiary', 6: 'Hydrogen bond', 8: 'Disulphide bond', 10: 'Quaternary'}, steps=[
  S('Proteins are polypeptides: linear chains of amino acids joined by peptide bonds. NCERT describes four levels of protein structure.'),
  S('<b>Primary structure</b>: the sequence of amino acids in the <b>polypeptide</b>. The first amino acid is the N-terminal and the last the C-terminal amino acid.', a=(0, 0, 1, .27), s=[0, 1]),
  S('<b>Secondary structure</b>: parts of the thread are folded into a helix, the <b>α-helix</b> (only right-handed helices are seen in proteins), or into other forms such as the <b>β-pleated sheet</b>.', a=(0, .24, 1, .27), s=[2, 3, 4]),
  S('<b>Tertiary structure</b>: the long chain folds upon itself like a hollow woollen ball, giving a 3-D shape. The figure shows <b>hydrogen bonds</b> and <b>disulphide bonds</b> holding the fold. It is necessary for the activity of many proteins.', a=(0, .5, 1, .28), s=[7, 6, 8]),
  S('<b>Quaternary structure</b>: an assembly of more than one polypeptide (subunits). Adult human haemoglobin has 4 subunits: two α and two β.', a=(0, .72, 1, .28), s=[10]),
  S('Recap: primary (sequence), secondary (helix or sheet), tertiary (3-D fold), quaternary (subunits together).')])

FIG['1-9-4'] = dict(e='⛰️', L={0: 'Transition state', 1: 'Activation energy without enzyme', 2: 'Activation energy with enzyme', 3: 'Substrate (S)', 4: 'Product (P)', 5: 'Progress of reaction'}, steps=[
  S('Every chemical reaction passes through an unstable, high-energy state between substrate and product. The graph shows potential energy (y-axis) against the progress of the reaction (x-axis).'),
  S('<b>Substrate (S)</b> changes into <b>product (P)</b>. Here P is at a lower energy level than S, so this is an exothermic reaction.', s=[3, 4, 5]),
  S('To change, S must first reach the <b>transition state</b>. The energy difference between S and the transition state is the <b>activation energy</b>; without an enzyme it is high.', a=(.1, 0, .9, .5), s=[0, 1]),
  S('An enzyme brings down this energy barrier: the <b>activation energy with enzyme</b> is lower, so S changes into P more easily and faster.', a=(.1, .2, .9, .45), s=[2]),
  S('Recap: enzymes speed up reactions by lowering the activation energy; they do not change the energy of S or P.')])

FIG['1-9-5'] = dict(e='📈', L={6: 'pH', 7: 'Temperature', 8: '[S]'}, steps=[
  S('Enzyme activity changes with conditions that alter the tertiary structure of the protein: pH, temperature and substrate concentration.'),
  S('(a) <b>pH</b>: each enzyme works best at its optimum pH; activity falls on either side of it.', a=(0, 0, .31, 1), s=[6]),
  S('(b) <b>Temperature</b>: activity is highest at the optimum temperature. Low temperature keeps the enzyme temporarily inactive; high temperature destroys it, because proteins are denatured by heat.', a=(.28, 0, .32, 1), s=[7]),
  S('(c) <b>Substrate concentration [S]</b>: the velocity rises at first, then reaches a maximum, <b>Vmax</b>, which is not exceeded, because the enzyme molecules are fewer than the substrate molecules.', a=(.58, 0, .42, 1), s=[8]),
  S('Recap: optimum pH, optimum temperature, and a maximum velocity (Vmax) with rising substrate concentration.')])

# ---------------- Chapter 11: Photosynthesis in Higher Plants ----------------
FIG['1-11-2'] = dict(e='🟢', L={0: 'Outer membrane', 1: 'Inner membrane', 2: 'Stromal lamella', 3: 'Grana', 4: 'Stroma', 5: 'Ribosomes', 6: 'Starch granule', 7: 'Lipid droplet'}, steps=[
  S('Inside the chloroplast there is a membrane system and a matrix, the stroma, with a clear division of labour between them.'),
  S('The chloroplast is bounded by two membranes: the <b>outer membrane</b> and the <b>inner membrane</b>.', a=(.3, 0, .7, .45), s=[0, 1]),
  S('<b>Grana</b> are stacks of thylakoids, joined by <b>stromal lamellae</b>. This membrane system traps light energy and makes ATP and NADPH (the light reactions).', a=(.3, 0, .7, .65), s=[3, 2]),
  S('In the <b>stroma</b>, enzymatic reactions synthesise sugar, which in turn forms starch (the carbon reactions).', a=(.2, .2, .8, .6), s=[4]),
  S('The stroma also contains <b>ribosomes</b>, <b>starch granules</b> and <b>lipid droplets</b>.', a=(.2, .3, .8, .7), s=[5, 6, 7]),
  S('Recap: membranes (grana, stroma lamellae) for the light reactions; stroma for making sugar.')])

FIG['1-11-3'] = dict(e='🌈', L={(0, 1): 'Chlorophyll b', 2: 'Carotenoids', 3: 'Chlorophyll a'}, steps=[
  S('Paper chromatography of leaf pigments gives chlorophyll a, chlorophyll b, xanthophylls and carotenoids. These graphs show how they use light.'),
  S('(a) Absorption spectrum: how much light of each wavelength each pigment absorbs. <b>Chlorophyll a</b> absorbs most in the blue and red regions; <b>chlorophyll b</b> and <b>carotenoids</b> absorb other wavelengths too.', a=(0, 0, 1, .32), s=[(0, 1), 2, 3]),
  S('(b) Action spectrum: the rate of photosynthesis at each wavelength. Maximum photosynthesis takes place in the blue and red regions.', a=(0, .3, 1, .34)),
  S('(c) The action spectrum laid over the absorption spectrum of chlorophyll a: they closely match, so <b>chlorophyll a is the chief pigment</b> of photosynthesis.', a=(0, .6, 1, .4)),
  S('The other (accessory) pigments absorb a wider range of light, pass the energy to chlorophyll a, and protect it from photo-oxidation.')])

FIG['1-11-4'] = dict(e='💡', L={0: 'Primary acceptor', 1: 'Reaction centre', 2: 'Photon', 3: 'Pigment molecules'}, steps=[
  S('Light-harvesting pigments are organised into two light harvesting complexes (LHC), in Photosystem I and Photosystem II.'),
  S('Each LHC has hundreds of <b>pigment molecules</b> bound to proteins. They form the antennae: a <b>photon</b> absorbed by any of them is passed on, pigment to pigment.', a=(0, .25, 1, .75), s=[2, 3]),
  S('The energy reaches one chlorophyll a molecule, the <b>reaction centre</b>. In PS I it absorbs best at 700 nm (P700); in PS II at 680 nm (P680).', a=(.3, .25, .7, .75), s=[1]),
  S('The excited reaction centre gives an electron to the <b>primary acceptor</b>.', a=(.2, 0, .8, .6), s=[0]),
  S('Many pigments absorbing different wavelengths make photosynthesis more efficient.')])

FIG['1-11-5'] = dict(e='⚡', L={0: 'Photosystem II', 1: 'Photosystem I', (5, 6): 'e⁻ acceptor', (2, 3): 'e⁻ acceptor', 4: 'NADPH', 7: 'NADP⁺', 8: 'ADP + iP', 9: 'ATP',
    10: 'Electron transport system', 11: 'LHC', 12: 'LHC', 14: 'H₂O', (15, 13): '2e⁻ + 2H⁺ + [O]'}, steps=[
  S('The Z scheme: the path of electrons in the light reaction, from PS II up and down to PS I and then to NADP⁺. Placed on a redox potential scale, it looks like the letter Z.'),
  S('Light is absorbed by the <b>LHC</b> of <b>Photosystem II</b>. Its reaction centre, P680, absorbs red light of 680 nm; electrons are excited and jump to an orbit farther from the nucleus.', a=(0, 0, .6, 1), s=[0, 12]),
  S('The excited electrons are picked up by an <b>electron acceptor</b> (uphill on the redox scale).', a=(0, 0, .6, .45), s=[(5, 6)]),
  S('They pass downhill through the <b>electron transport system</b> of cytochromes; this flow is coupled to making <b>ATP</b> from <b>ADP + iP</b>.', a=(.25, .1, .55, .6), s=[10, 8, 9]),
  S('Electrons reach <b>Photosystem I</b>. Its reaction centre, P700, is excited by red light of 700 nm, and passes electrons to another <b>acceptor</b> with greater redox potential.', a=(.4, 0, .6, .8), s=[1, 11, (2, 3)]),
  S('Finally the electrons reduce <b>NADP⁺</b> to <b>NADPH</b> + H⁺.', a=(.55, 0, .45, .4), s=[7, 4]),
  S('PS II replaces the electrons it lost by <b>splitting water</b> (<b>H₂O</b> → <b>2e⁻ + 2H⁺ + [O]</b>). Overall 2H₂O → 4H⁺ + O₂ + 4e⁻; oxygen is a by-product.', a=(0, .6, 1, .4), s=[14, (15, 13)]),
  S('Recap: non-cyclic flow uses both photosystems and makes ATP and NADPH; water splitting releases O₂.')])

FIG['1-11-6'] = dict(e='🔁', L={0: 'Photosystem I', 1: ('e⁻ acceptor', (.645, .25, .235, .05)), 2: 'Light', 3: 'Electron transport system', (4, 5): 'Chlorophyll P 700'}, steps=[
  S('Cyclic photophosphorylation: only Photosystem I is working.'),
  S('<b>Light</b> (wavelengths beyond 680 nm) excites <b>chlorophyll P700</b>, the reaction centre of PS I.', s=[2, (4, 5)]),
  S('The excited electron goes up to the <b>electron acceptor</b> of <b>Photosystem I</b>.', a=(.3, 0, .7, .5), s=[0, 1]),
  S('It does not pass on to NADP⁺. It is cycled back to the PS I complex through the <b>electron transport system</b>, and ATP is made from ADP + iP on the way.', a=(.25, .3, .75, .7), s=[3]),
  S('So cyclic flow makes <b>only ATP</b>, not NADPH + H⁺. It may happen in the stroma lamellae, whose membranes lack PS II and NADP reductase, and when only light beyond 680 nm is available.')])

FIG['1-11-7'] = dict(e='🔋', cover=False, steps=[
  S('Chemiosmosis: ATP synthesis is linked to a proton gradient across the thylakoid membrane. Here protons collect inside the thylakoid, in the lumen.'),
  S('(a) Water is split on the inner side of the membrane, at PS II. The protons (H⁺) from water collect in the <b>lumen</b>.', a=(0, 0, .55, .55), h=[(.17, .14, .16, .2), (.18, .35, .12, .13)]),
  S('(b) As electrons move through the photosystems, protons are carried across the membrane: the primary acceptor passes its electron to an H carrier (plastoquinone), which takes a proton from the stroma and releases it into the lumen.', a=(.15, 0, .55, .5), h=[(.31, .19, .15, .12), (.46, .06, .18, .19)]),
  S('(c) NADP reductase is on the <b>stroma</b> side. It uses protons to reduce NADP⁺ to NADPH + H⁺, removing more protons from the stroma.', a=(.5, 0, .5, .45), h=[(.76, .01, .22, .07), (.74, .13, .17, .2)]),
  S('Protons fall in the stroma and pile up in the lumen: a <b>proton gradient</b> forms across the membrane, with a fall in pH in the lumen.', a=(.2, .3, .8, .6), h=[(.42, .44, .46, .22), (.33, .6, .09, .25)]),
  S('The gradient breaks down as protons move back to the stroma through <b>CF₀</b>, the channel of ATP synthase. This changes the shape of <b>CF₁</b>, which makes ATP from ADP + Pi.', a=(.25, .5, .55, .5), h=[(.49, .73, .1, .2), (.43, .92, .22, .07)]),
  S('Recap: the energy of the proton gradient drives ATP synthesis. ATP and NADPH are then used in the stroma to fix CO₂.')])

FIG['1-11-8'] = dict(e='🔄', L={0: 'Atmosphere', 2: 'Ribulose-1,5-bisphosphate', 3: 'Carboxylation', 4: 'ADP', 5: 'Regeneration', 6: '3-phosphoglycerate', 7: 'ATP',
    (8, 10, 11): 'ATP + NADPH', 9: 'Reduction', 12: 'Triose phosphate', (13, 14, 15): ('ADP + Pi + NADP⁺', (.725, .814, .135, .078)), 16: 'Sucrose, starch'}, steps=[
  S('The Calvin cycle runs in the stroma, in all photosynthetic plants (C₃ and C₄). It has three stages.'),
  S('(1) <b>Carboxylation</b>: CO₂ from the <b>atmosphere</b> is fixed. The enzyme RuBisCO combines CO₂ with <b>ribulose-1,5-bisphosphate (RuBP)</b>.', a=(.2, 0, .8, .35), s=[0, 2, 3]),
  S('This gives two molecules of <b>3-phosphoglycerate (3-PGA)</b>, a 3-carbon compound and the first stable product.', a=(.4, .2, .6, .4), s=[6]),
  S('(2) <b>Reduction</b>: 3-PGA is reduced to <b>triose phosphate</b> using 2 ATP and 2 NADPH for each CO₂ fixed.', a=(.25, .5, .75, .45), s=[9, (8, 10, 11), 12, (13, 14, 15)]),
  S('Triose phosphate forms <b>sucrose and starch</b>. 6 CO₂ and 6 turns of the cycle make one molecule of glucose.', a=(.2, .65, .6, .35), s=[16]),
  S('(3) <b>Regeneration</b>: the CO₂ acceptor RuBP is formed again, using one more <b>ATP</b> per CO₂, so the cycle continues.', a=(0, .15, .5, .6), s=[5, 7, 4]),
  S('Totals: each CO₂ needs 3 ATP and 2 NADPH. One glucose needs 6 CO₂, 18 ATP and 12 NADPH.')])

FIG['1-11-9'] = dict(e='🌽', L={0: ('Atmospheric CO₂', (.243, .018, .245, .032)), 1: 'Plasma membrane', 2: 'Cell wall', 3: ('Phosphoenol pyruvate', (.41, .193, .19, .062)),
    4: 'HCO₃⁻', 9: 'Plasmodesmata', 10: 'Bundle sheath cell', (13, 14): 'Fixation by Calvin cycle'},
    add={'mes': ('Mesophyll cell', (.06, .07, .19, .067)), 'fix': ('Fixation', (.33, .318, .157, .047)), 'reg': ('Regeneration', (.56, .32, .203, .05)),
         'c4m': ('C₄ acid', (.35, .397, .1, .026)), 'c3m': ('C₃ acid', (.61, .397, .1, .026)), 'trm': ('Transport', (.326, .448, .161, .045)),
         'c4b': ('C₄ acid', (.35, .637, .1, .027)), 'trb': ('Transport', (.58, .624, .16, .046)), 'dec': ('Decarboxylation', (.283, .825, .243, .047)),
         'c3b': ('C₃ acid', (.612, .838, .105, .029)), 'co2': ('CO₂', (.533, .803, .059, .032))}, steps=[
  S('The C₄ (Hatch and Slack) pathway, in plants with Kranz anatomy: large bundle sheath cells around the vascular bundles. Two cell types share the work.'),
  S('In the <b>mesophyll cell</b>, the primary CO₂ acceptor is the 3-carbon <b>phosphoenol pyruvate (PEP)</b>. CO₂ from the atmosphere (as <b>HCO₃⁻</b>) is fixed by PEP carboxylase (PEPcase). Mesophyll cells lack RuBisCO.', a=(0, 0, 1, .45), s=['mes', 0, 4, 3]),
  S('<b>Fixation</b> gives the C₄ acid oxaloacetic acid (OAA), which forms other 4-carbon compounds such as malic acid or aspartic acid.', a=(.15, .2, .7, .35), s=['fix', 'c4m']),
  S('The <b>C₄ acids</b> are <b>transported</b> to the bundle sheath cells, through <b>plasmodesmata</b>.', a=(0, .35, .8, .4), s=['trm', 9, 'c4b']),
  S('In the <b>bundle sheath cell</b>, the C₄ acids are broken down (<b>decarboxylation</b>) to release <b>CO₂</b> and a 3-carbon molecule (<b>C₃ acid</b>).', a=(0, .5, .8, .5), s=[10, 'dec', 'co2', 'c3b']),
  S('The released CO₂ enters the Calvin cycle (<b>fixation by Calvin cycle</b>). Bundle sheath cells are rich in RuBisCO but lack PEPcase.', a=(.2, .55, .7, .4), s=[(13, 14)]),
  S('The 3-carbon molecule is <b>transported</b> back to the mesophyll and converted to PEP again (<b>regeneration</b>), completing the cycle.', a=(.4, .25, .6, .65), s=['trb', 'c3m', 'reg']),
  S('Recap (with <b>plasma membrane</b> and <b>cell wall</b>): C₄ plants have no photorespiration, tolerate higher temperatures, respond to high light and give more biomass.', s=[1, 2])])

FIG['1-11-10'] = dict(e='☀️', L={3: 'A', 1: 'B', 0: 'C', 5: 'D', 2: 'E', 6: 'Light intensity'}, steps=[
  S('The effect of light intensity on the rate of photosynthesis. Blackman\'s law of limiting factors: the rate is decided by the factor nearest to its minimal value.'),
  S('At low <b>light intensity</b> there is a linear relationship between incident light and the rate of CO₂ fixation (part <b>A</b>): light is the limiting factor.', s=[6, 3]),
  S('At higher light intensities the rate gradually stops increasing (<b>B</b>), as other factors become limiting.', a=(.2, .1, .6, .6), s=[1]),
  S('Beyond this (<b>C</b>), more light does not raise the rate. <b>D</b> marks the light intensity where the maximum rate <b>E</b> is first reached. Light saturation occurs at about 10 per cent of full sunlight.', s=[0, 5, 2]),
  S('Light is rarely limiting in nature, except in shade or dense forests. Very high light can break down chlorophyll and reduce photosynthesis.')])

# ---------------- Chapter 12: Respiration in Plants ----------------
FIG['1-12-1'] = dict(e='🍬', L={(0, 1): 'Glucose (6C)', 2: 'ATP', 3: 'ADP', 4: 'Glucose-6-phosphate (6C)', (5, 6): 'Fructose-6-phosphate (6C)', 7: 'ATP', 8: 'ADP',
    (9, 10): 'Fructose 1,6-bisphosphate (6C)', 12: 'Triose phosphate (glyceraldehyde-3-phosphate)', (11, 14): 'Triose phosphate (dihydroxy acetone phosphate)',
    13: 'NAD⁺', 15: 'NADH + H⁺', 16: '2 × Triose bisphosphate (1,3-bisphosphoglyceric acid)', 17: 'ADP', 18: 'ATP', 19: '2 × Triose phosphate (3-phosphoglyceric acid)',
    20: '2 × 2-phosphoglycerate', 21: 'H₂O', 22: '2 × phosphoenolpyruvate', 23: 'ADP', 24: 'ATP', 25: '2 × Pyruvic acid (3C)'}, steps=[
  S('Glycolysis (the EMP pathway): in the cytoplasm, glucose is partially oxidised to two molecules of pyruvic acid. In anaerobic organisms it is the only process of respiration.'),
  S('<b>Glucose</b> is phosphorylated to <b>glucose-6-phosphate</b> by the enzyme hexokinase, using one <b>ATP</b>.', a=(0, 0, 1, .2), s=[(0, 1), 2, 3, 4]),
  S('It isomerises to <b>fructose-6-phosphate</b>, which uses a second <b>ATP</b> to become <b>fructose 1,6-bisphosphate</b>.', a=(0, .1, 1, .2), s=[(5, 6), 7, 8, (9, 10)]),
  S('Fructose 1,6-bisphosphate splits into two triose phosphates: <b>dihydroxyacetone phosphate</b> and <b>3-phosphoglyceraldehyde (PGAL)</b>.', a=(0, .25, 1, .2), s=[12, (11, 14)]),
  S('PGAL is oxidised to <b>1,3-bisphosphoglycerate (BPGA)</b>: two redox equivalents are removed and passed to <b>NAD⁺</b>, forming <b>NADH + H⁺</b>.', a=(0, .32, 1, .22), s=[13, 15, 16]),
  S('BPGA → <b>3-phosphoglyceric acid (PGA)</b>: an energy-yielding step that makes <b>ATP</b>.', a=(0, .45, 1, .22), s=[17, 18, 19]),
  S('3-PGA → <b>2-phosphoglycerate</b> → <b>phosphoenolpyruvate (PEP)</b>, with loss of <b>water</b>.', a=(0, .62, 1, .22), s=[20, 21, 22]),
  S('PEP → <b>pyruvic acid</b>, making another <b>ATP</b>. Pyruvic acid is the key product of glycolysis.', a=(0, .78, 1, .22), s=[23, 24, 25]),
  S('Count per glucose: 2 ATP used and 4 ATP made (a net gain of 2 ATP), plus 2 NADH + H⁺.')])

FIG['1-12-2'] = dict(e='🍺', L={0: 'Glucose', (1, 3): 'Glyceraldehyde 3-Phosphate', 2: 'Lactic acid', 4: '3-Phosphoglyceric acid', 5: 'Pyruvic acid',
    (8, 10): 'Phosphoenol pyruvic acid', 9: ('Ethanol + CO₂', (.603, .872, .265, .042)), 6: 'NADH + H⁺', 7: ('NAD⁺', (.795, .815, .11, .035))}, steps=[
  S('Fermentation: the incomplete oxidation of glucose under anaerobic conditions. It begins with glycolysis.'),
  S('<b>Glucose</b> → <b>glyceraldehyde 3-phosphate</b> → <b>3-phosphoglyceric acid</b> → <b>phosphoenol pyruvic acid</b>; NAD⁺ is reduced to NADH + H⁺ on the way.', a=(0, 0, .6, 1), s=[0, (1, 3), 4, (8, 10)]),
  S('Glycolysis ends in <b>pyruvic acid</b>. What happens to it decides the kind of fermentation.', a=(.4, .5, .6, .5), s=[5]),
  S('In animal cells such as muscle, when oxygen is not enough, pyruvic acid is reduced to <b>lactic acid</b> by lactate dehydrogenase. Some bacteria do this too.', a=(.4, 0, .6, .7), s=[2]),
  S('In yeast, pyruvic acid becomes CO₂ and <b>ethanol</b> (enzymes: pyruvic acid decarboxylase and alcohol dehydrogenase). In both, <b>NADH + H⁺</b> is reoxidised to <b>NAD⁺</b>.', a=(.4, .5, .6, .5), s=[9, 6, 7]),
  S('In both kinds, less than seven per cent of the energy in glucose is released, and the products (acid or alcohol) are hazardous. Yeasts poison themselves when alcohol reaches about 13 per cent.')])

FIG['1-12-3'] = dict(e='🍋', L={0: 'Pyruvate (3C)', 2: 'CoA', 1: 'NAD⁺', 3: 'NADH + H⁺', 4: 'CO₂', 5: 'Acetyl coenzyme A (2C)', (6, 7): 'Oxaloacetic acid (4C)',
    (8, 11): 'Citric acid (6C)', 10: 'CO₂', 12: 'NAD⁺', 14: 'NADH + H⁺', 15: 'α-ketoglutaric acid (5C)', 16: 'Malic acid (4C)', 17: 'Citric acid cycle',
    18: 'CO₂', 19: 'NAD⁺', 21: 'NADH + H⁺', 20: 'FADH₂', 22: 'FAD⁺', 23: 'Succinic acid (4C)', 24: 'GDP', 25: 'GTP', 9: 'NADH + H⁺', 13: 'NAD⁺'}, steps=[
  S('Pyruvic acid enters the mitochondrial matrix. There it is fully oxidised in the citric acid cycle (Krebs\' cycle, the TCA cycle).'),
  S('Oxidative decarboxylation: <b>pyruvate</b> + <b>CoA</b> + <b>NAD⁺</b> → <b>acetyl CoA</b> + <b>CO₂</b> + <b>NADH + H⁺</b>, by pyruvic dehydrogenase (needs Mg²⁺).', a=(.2, 0, .8, .32), s=[0, 2, 1, 3, 4, 5]),
  S('The acetyl group condenses with <b>oxaloacetic acid (OAA, 4C)</b> and water to form <b>citric acid (6C)</b>, by citrate synthase; CoA is released.', a=(0, .2, 1, .45), s=[(6, 7), (8, 11), 17]),
  S('Citrate isomerises to isocitrate. Two decarboxylations follow; the first gives <b>α-ketoglutaric acid (5C)</b>, releasing <b>CO₂</b> and <b>NADH + H⁺</b>.', a=(.45, .3, .55, .4), s=[10, 12, 14, 15]),
  S('The second gives succinyl-CoA (another <b>CO₂</b> and <b>NADH + H⁺</b>). Succinyl-CoA → <b>succinic acid</b>, making <b>GTP</b> from <b>GDP</b> (substrate-level phosphorylation); GTP then forms ATP.', a=(.35, .55, .65, .45), s=[18, 19, 21, 23, 24, 25]),
  S('Succinic acid → fumaric acid (<b>FAD⁺</b> is reduced to <b>FADH₂</b>) → <b>malic acid (4C)</b>.', a=(0, .5, .6, .45), s=[20, 22, 16]),
  S('Malic acid → OAA, reducing <b>NAD⁺</b> to <b>NADH + H⁺</b>. OAA is regenerated, so the cycle continues.', a=(0, .3, .5, .35), s=[13, 9]),
  S('Per pyruvic acid: 3 CO₂, 4 NADH + H⁺, 1 FADH₂ and 1 ATP. Pyruvic acid + 4NAD⁺ + FAD⁺ + 2H₂O + ADP + Pi → 3CO₂ + 4NADH + 4H⁺ + FADH₂ + ATP.')])

FIG['1-12-4'] = dict(e='⛓️', cover=False, steps=[
  S('The electron transport system (ETS) lies in the inner mitochondrial membrane. Here the NADH + H⁺ and FADH₂ from glycolysis and the citric acid cycle are oxidised.'),
  S('Electrons from NADH are taken by <b>Complex I</b> (NADH dehydrogenase) and passed to ubiquinone.', a=(.12, .1, .8, .3), h=[(.2, .155, .47, .135), (.62, .225, .32, .045)]),
  S('<b>FADH₂</b> from the citric acid cycle gives its electrons through <b>Complex II</b> (succinate dehydrogenase) to ubiquinone. Reduced ubiquinone (ubiquinol) is oxidised by Complex III.', a=(.12, .27, .8, .4), h=[(.28, .54, .32, .1), (.38, .29, .08, .11)]),
  S('<b>Complex III</b> (cytochrome bc₁) passes electrons to <b>cytochrome c</b>, a small protein on the outer surface of the inner membrane, the mobile carrier between Complex III and IV.', a=(.1, .38, .8, .3), h=[(.2, .405, .4, .105), (.2, .495, .09, .045), (.2, .625, .09, .04)]),
  S('<b>Complex IV</b> (cytochrome c oxidase, with cytochromes a and a₃ and two copper centres) passes the electrons to <b>oxygen</b>, the final hydrogen acceptor; water is formed.', a=(.12, .62, .8, .28), h=[(.21, .68, .4, .115), (.63, .69, .15, .08)]),
  S('As electrons pass from carrier to carrier, protons (H⁺) are moved into the intermembrane space, building an electrochemical proton gradient.', a=(0, .1, .7, .8), h=[(.08, .155, .08, .035), (.08, .435, .08, .035), (.08, .705, .08, .035)]),
  S('Protons flow back through <b>ATP synthase (Complex V)</b>, which makes ATP from ADP + Pi: oxidative phosphorylation. One NADH gives 3 ATP; one FADH₂ gives 2 ATP. Oxygen is needed at the very end, to remove hydrogen.', a=(.12, .72, .8, .28), h=[(.25, .83, .37, .095), (.64, .835, .14, .065)])])

FIG['1-12-5'] = dict(e='⚙️', L={0: 'Outer side', 1: 'ATP', 2: '4H⁺', 3: 'Inner mitochondrial membrane', 4: 'Pi', 5: 'ADP', 6: 'Matrix'},
    add={'f0': ('F₀', (.365, .5, .056, .072)), 'f1': ('F₁', (.548, .5, .056, .072))}, steps=[
  S('ATP synthase (Complex V) of the inner mitochondrial membrane makes ATP using the proton gradient built by the ETS.'),
  S('The <b>inner mitochondrial membrane</b> separates the <b>outer side</b> (intermembrane space) from the <b>matrix</b>.', s=[3, 0, 6]),
  S('<b>F₀</b> is an integral membrane protein complex: a channel through which protons cross the inner membrane. For each ATP made, <b>4H⁺</b> pass through F₀ from the intermembrane space to the matrix.', a=(0, .25, .7, .5), s=['f0', 2]),
  S('<b>F₁</b> is a peripheral membrane protein complex, the headpiece. It contains the site for making <b>ATP</b> from <b>ADP</b> and inorganic phosphate (<b>Pi</b>).', a=(.35, 0, .65, .9), s=['f1', 5, 4, 1]),
  S('The flow of protons through the F₀ channel is coupled to the catalytic site of F₁, which produces ATP.')])

FIG['1-12-6'] = dict(e='🕸️', L={0: 'Glucose 6-phosphate', 1: 'Fructose 1,6 bisphosphate', 2: 'Glyceraldehyde 3-phosphate', (3, 4): 'Dihydroxy acetone phosphate',
    (6, 5): 'Pyruvic acid', (7, 8): 'Acetyl CoA', 9: 'H₂O', 10: 'CO₂'},
    add={'fat': ('Fats', (.182, .127, .105, .045)), 'carb': ('Carbohydrates', (.467, .127, .18, .045)), 'pro': ('Proteins', (.839, .127, .111, .045)),
         'fa': ('Fatty acids and glycerol', (.013, .234, .296, .048)), 'ss': ('Simple sugars e.g. Glucose', (.463, .222, .178, .077)),
         'aa': ('Amino acids', (.813, .222, .171, .048)), 'kc': ('Krebs\' cycle', (.608, .86, .096, .08))}, steps=[
  S('Respiration can break down fats and proteins as well as carbohydrates, so the respiratory pathway is called an <b>amphibolic</b> pathway: it is used in both breakdown and synthesis.'),
  S('<b>Carbohydrates</b> are converted to <b>simple sugars</b> such as glucose, which enter glycolysis: <b>glucose 6-phosphate</b> → <b>fructose 1,6-bisphosphate</b> → <b>glyceraldehyde 3-phosphate</b> → <b>pyruvic acid</b>.', a=(.3, 0, .7, .75), s=['carb', 'ss', 0, 1, 2, (6, 5)]),
  S('<b>Fats</b> are broken into <b>glycerol and fatty acids</b>. Glycerol enters the pathway after being converted to PGAL (via <b>dihydroxy acetone phosphate</b> in the figure); fatty acids are degraded to <b>acetyl CoA</b>.', a=(0, 0, .75, .85), s=['fat', 'fa', (3, 4), (7, 8)]),
  S('<b>Proteins</b> are broken into <b>amino acids</b>, which (after deamination) enter at pyruvic acid, at acetyl CoA, or within the Krebs\' cycle.', a=(.5, 0, .5, .85), s=['pro', 'aa']),
  S('All the pathways meet at acetyl CoA and the <b>Krebs\' cycle</b>, which releases <b>CO₂</b> and, through the ETS, <b>H₂O</b>.', a=(.3, .6, .7, .4), s=['kc', 10, 9]),
  S('In synthesis the same intermediates are withdrawn: acetyl CoA is withdrawn to make fatty acids. So respiration is both catabolic and anabolic.')])
