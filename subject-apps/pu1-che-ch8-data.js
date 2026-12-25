/* BAIO · I PUC Chemistry · Chapter 8: Organic Chemistry: Some Basic Principles and Techniques — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-che-ch8", subject:"Chemistry", cls:'I PUC', ch:8, title:"Organic Chemistry: Some Basic Principles and Techniques",
  premiumKey:"pu1chech8_premium_unlock", codeKey:"CHE-CH8-PU1-PREMIUM", icon:"🌿",
  intro:"Tetravalence of carbon and hybridisation, structural representations, classification and IUPAC nomenclature of organic compounds, isomerism, fission of covalent bonds, nucleophiles and electrophiles, electronic displacements (inductive, resonance, electromeric and hyperconjugation effects), types of organic reactions, and methods of purification, qualitative and quantitative analysis.",

  notes:[
    {t:"Tetravalence of carbon and structure", b:[
      "Carbon has 4 valence electrons and forms four covalent bonds. In compounds it is sp<sup>3</sup> (tetrahedral, 109.5°, e.g. CH<sub>4</sub>), sp<sup>2</sup> (trigonal planar, 120°, e.g. C<sub>2</sub>H<sub>4</sub>) or sp (linear, 180°, e.g. C<sub>2</sub>H<sub>2</sub>) hybridised.",
      "Greater s-character means a shorter, stronger bond and a more electronegative carbon: sp (50 % s) > sp<sup>2</sup> (33 %) > sp<sup>3</sup> (25 %).",
      "A π bond forms by sideways overlap of unhybridised p orbitals; it restricts rotation and is the reactive centre of alkenes and alkynes.",
      "Structural formulas: complete (all bonds shown), condensed (CH<sub>3</sub>CH<sub>2</sub>OH) and bond-line (zig-zag, carbons at corners and ends, H on C not shown).",
      "Three-dimensional representation uses wedge (towards the viewer) and dashed (away) bonds."]},
    {t:"Classification of organic compounds", b:[
      "Acyclic (open chain, aliphatic) and cyclic compounds. Cyclic: alicyclic (cyclohexane) and aromatic — benzenoid (benzene, naphthalene) and non-benzenoid (tropolone); heterocyclic aromatic (furan, thiophene, pyridine).",
      "A <b>functional group</b> is an atom or group of atoms that decides the characteristic chemical properties (–OH, –CHO, >C=O, –COOH, –NH<sub>2</sub>).",
      "A <b>homologous series</b> is a family with the same functional group, successive members differing by –CH<sub>2</sub>–, similar chemical properties and a gradation in physical properties."]},
    {t:"IUPAC nomenclature", b:[
      "Name = prefix(es) + word root (number of C in the parent chain: meth, eth, prop, but, pent…) + primary suffix (-ane, -ene, -yne) + secondary suffix (functional group).",
      "Choose the longest chain containing the functional group; number it to give the functional group (then multiple bonds, then substituents) the lowest locants.",
      "Substituents are listed in alphabetical order; di-, tri- are ignored for alphabetisation.",
      "Priority of functional groups: –COOH > –SO<sub>3</sub>H > –COOR > –COCl > –CONH<sub>2</sub> > –CN > –CHO > >C=O > –OH > –NH<sub>2</sub> > C=C > C≡C.",
      "Examples: CH<sub>3</sub>CH(CH<sub>3</sub>)CH<sub>3</sub> = 2-methylpropane; CH<sub>3</sub>COCH<sub>3</sub> = propanone; CH<sub>3</sub>CH<sub>2</sub>CHO = propanal; CH<sub>2</sub>=CHCH<sub>2</sub>OH = prop-2-en-1-ol.",
      "Benzene derivatives use ortho (1,2), meta (1,3) and para (1,4) in common names."]},
    {t:"Isomerism", b:[
      "Compounds with the same molecular formula but different properties are <b>isomers</b>.",
      "<b>Structural isomerism:</b> chain (butane, isobutane), position (propan-1-ol, propan-2-ol), functional group (ethanol, methoxymethane; propanal, propanone) and metamerism (diethyl ether, methyl propyl ether).",
      "<b>Stereoisomerism:</b> same structure but different spatial arrangement — geometrical (cis-trans) and optical isomerism."]},
    {t:"Fission of bonds and reactive species", b:[
      "<b>Heterolytic cleavage:</b> the bond breaks so that one atom keeps both electrons, giving ions — a <b>carbocation</b> (C<sup>+</sup>, sp<sup>2</sup>, planar) or a <b>carbanion</b> (C<sup>−</sup>, sp<sup>3</sup>, pyramidal).",
      "Carbocation stability: 3° > 2° > 1° > CH<sub>3</sub><sup>+</sup> (alkyl groups donate electrons). Carbanion stability is the reverse.",
      "<b>Homolytic cleavage:</b> each atom keeps one electron, giving <b>free radicals</b>. Stability: 3° > 2° > 1° > CH<sub>3</sub>•.",
      "A <b>nucleophile</b> (nucleus-loving) is an electron-pair donor: OH<sup>−</sup>, CN<sup>−</sup>, NH<sub>3</sub>, H<sub>2</sub>O, R–O<sup>−</sup>.",
      "An <b>electrophile</b> (electron-loving) is an electron-pair acceptor: H<sup>+</sup>, NO<sub>2</sub><sup>+</sup>, carbocations, BF<sub>3</sub>, AlCl<sub>3</sub>."]},
    {t:"Electronic displacement effects", b:[
      "<b>Inductive effect:</b> permanent displacement of σ electrons along a chain due to an electronegative or electropositive group. −I groups (withdraw): –NO<sub>2</sub> > –CN > –COOH > –F > –Cl > –Br > –I > –OH. +I groups (donate): alkyl groups. It decreases rapidly with distance.",
      "<b>Resonance effect (mesomeric):</b> delocalisation of π or lone-pair electrons in a conjugated system. +R groups (donate): –OH, –OR, –NH<sub>2</sub>, halogens; −R groups (withdraw): –NO<sub>2</sub>, –CHO, –COOH, –CN.",
      "Resonance structures differ only in the position of electrons; the actual molecule is a <b>resonance hybrid</b>, more stable than any contributing structure (resonance energy). Benzene is the classic example.",
      "<b>Electromeric effect:</b> temporary, complete transfer of a π electron pair to one atom when an attacking reagent approaches; it disappears when the reagent is removed.",
      "<b>Hyperconjugation:</b> delocalisation of σ electrons of a C–H bond adjacent to a carbocation or a double bond (no-bond resonance). It explains why more alkyl-substituted carbocations and alkenes are more stable."]},
    {t:"Types of organic reactions", b:[
      "Substitution (one atom or group replaced by another), addition (to a multiple bond), elimination (loss of a small molecule forming a multiple bond) and rearrangement.",
      "Reactions are described by the reagent: nucleophilic, electrophilic or free-radical."]},
    {t:"Purification of organic compounds", b:[
      "<b>Sublimation:</b> for solids that sublime (camphor, naphthalene, iodine).",
      "<b>Crystallisation:</b> based on different solubilities in a suitable solvent at high and low temperature.",
      "<b>Distillation:</b> simple (liquids with very different boiling points, or volatile from non-volatile); fractional (close boiling points, e.g. crude oil); under reduced pressure (liquids that decompose below their boiling point, e.g. glycerol); steam distillation (steam-volatile, water-immiscible liquids like aniline).",
      "<b>Differential extraction:</b> with an immiscible solvent in a separating funnel.",
      "<b>Chromatography:</b> separation based on different adsorption or partition between a stationary and a mobile phase. Column, thin-layer (TLC) and paper chromatography. R<sub>f</sub> = distance moved by the substance/distance moved by the solvent front."]},
    {t:"Qualitative and quantitative analysis", b:[
      "<b>Lassaigne’s test</b> (sodium fusion): N, S and halogens are converted to NaCN, Na<sub>2</sub>S and NaX.",
      "Nitrogen: Prussian blue colour with FeSO<sub>4</sub> and FeCl<sub>3</sub> in acid. Sulphur: violet colour with sodium nitroprusside, or black PbS with lead acetate. Halogens: precipitate with AgNO<sub>3</sub> (AgCl white, AgBr pale yellow, AgI yellow).",
      "If N and S are both present, blood-red colour (Fe(SCN)<sup>2+</sup>) is seen.",
      "Carbon and hydrogen: heating with CuO gives CO<sub>2</sub> (turns lime water milky) and H<sub>2</sub>O (turns anhydrous CuSO<sub>4</sub> blue).",
      "Quantitative: C and H by Liebig’s combustion; N by Dumas or Kjeldahl method; halogens by Carius method; S by Carius method (as BaSO<sub>4</sub>).",
      "Percentages: %C = (12/44) × (mass of CO<sub>2</sub>/mass of compound) × 100; %H = (2/18) × (mass of H<sub>2</sub>O/mass) × 100."]}
  ],

  formulas:[
    ["Hybridisation and angle","sp<sup>3</sup> 109.5°;  sp<sup>2</sup> 120°;  sp 180°",""],
    ["s-character","sp 50 % > sp<sup>2</sup> 33 % > sp<sup>3</sup> 25 %",""],
    ["Carbocation stability","3° > 2° > 1° > CH<sub>3</sub><sup>+</sup>","benzyl, allyl very stable"],
    ["Carbanion stability","CH<sub>3</sub><sup>−</sup> > 1° > 2° > 3°",""],
    ["Free radical stability","3° > 2° > 1° > CH<sub>3</sub>•",""],
    ["−I order","–NO<sub>2</sub> > –CN > –COOH > –F > –Cl > –Br > –I",""],
    ["Functional group priority","–COOH > –COOR > –CONH<sub>2</sub> > –CN > –CHO > >C=O > –OH > –NH<sub>2</sub>",""],
    ["R<sub>f</sub> value","R<sub>f</sub> = distance by substance/distance by solvent front","< 1"],
    ["% Carbon","%C = (12/44) × (m<sub>CO2</sub>/m) × 100",""],
    ["% Hydrogen","%H = (2/18) × (m<sub>H2O</sub>/m) × 100",""],
    ["% Nitrogen (Dumas)","%N = (28/22400) × (V<sub>N2</sub> at STP in mL/m) × 100",""],
    ["% Nitrogen (Kjeldahl)","%N = 1.4 × M × 2(V − V<sub>1</sub>/2)/m","acid M, V mL"],
    ["% Halogen (Carius)","%X = (at. mass of X/mol. mass of AgX) × (m<sub>AgX</sub>/m) × 100",""],
    ["% Sulphur","%S = (32/233) × (m<sub>BaSO4</sub>/m) × 100",""]
  ],

  numericals:[
    {q:"Write the IUPAC name of CH<sub>3</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH<sub>3</sub>.",
     s:["Longest chain: 4 carbons (butane)","Methyl on C-2 (lowest locant)"], a:"2-methylbutane"},
    {q:"Write the IUPAC name of CH<sub>3</sub>–CH(OH)–CH<sub>2</sub>–CHO.",
     s:["Principal group –CHO gets C-1; chain of 4 C: butanal","–OH on C-3 as prefix hydroxy"], a:"3-hydroxybutanal"},
    {q:"Find the hybridisation of each carbon in CH<sub>2</sub>=CH–C≡N.",
     s:["C-1 (=CH<sub>2</sub>) and C-2 (=CH–): sp<sup>2</sup>","C-3 (–C≡N): sp"], a:"sp<sup>2</sup>, sp<sup>2</sup>, sp"},
    {q:"Count the σ and π bonds in CH<sub>2</sub>=CH–CH=CH<sub>2</sub>.",
     s:["C–H bonds: 6 σ; C–C bonds: 3 σ","Two double bonds ⇒ 2 π"], a:"9 σ, 2 π"},
    {q:"0.246 g of a compound gave 0.198 g of CO<sub>2</sub> and 0.1014 g of H<sub>2</sub>O. Find %C and %H.",
     s:["%C = (12/44) × (0.198/0.246) × 100 = 21.95 %","%H = (2/18) × (0.1014/0.246) × 100 = 4.58 %"], a:"C 21.95 %; H 4.58 %"},
    {q:"0.3 g of an organic compound gave 50 mL of N<sub>2</sub> at STP in Dumas’ method. Find %N.",
     s:["%N = (28/22400) × (50/0.3) × 100","= 20.8 %"], a:"≈ 20.8 %"},
    {q:"In Carius method, 0.15 g of a compound gave 0.12 g of AgBr. Find % bromine (AgBr = 188).",
     s:["%Br = (80/188) × (0.12/0.15) × 100","= 34.04 %"], a:"≈ 34 %"},
    {q:"0.157 g of a compound gave 0.4813 g of BaSO<sub>4</sub>. Find % sulphur (BaSO<sub>4</sub> = 233).",
     s:["%S = (32/233) × (0.4813/0.157) × 100","≈ 42.1 %"], a:"≈ 42.1 %"},
    {q:"In a paper chromatogram the solvent moved 10 cm and a spot moved 4 cm. Find its R<sub>f</sub>.",
     s:["R<sub>f</sub> = 4/10","= 0.4"], a:"0.4"},
    {q:"Arrange in order of increasing stability: CH<sub>3</sub><sup>+</sup>, (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>, (CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup>, CH<sub>3</sub>CH<sub>2</sub><sup>+</sup>.",
     s:["More alkyl groups ⇒ more +I and hyperconjugation ⇒ more stable","CH<sub>3</sub><sup>+</sup> < 1° < 2° < 3°"], a:"CH<sub>3</sub><sup>+</sup> < CH<sub>3</sub>CH<sub>2</sub><sup>+</sup> < (CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup> < (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup>"},
    {q:"Which is the stronger acid: ClCH<sub>2</sub>COOH or CH<sub>3</sub>COOH? Explain.",
     s:["Cl is −I: it pulls electron density away, stabilising the carboxylate anion","So ClCH<sub>2</sub>COOH loses H<sup>+</sup> more easily"], a:"ClCH<sub>2</sub>COOH"}
  ],

  mcq:[
    ["The hybridisation of carbon in methane is","sp<sup>3</sup>|sp<sup>2</sup>|sp|dsp<sup>2</sup>",0,"Four σ bonds."],
    ["The bond angle in ethyne is","120°|109.5°|90°|180°",3,"sp hybridised, linear."],
    ["Which carbon is most electronegative?","sp<sup>2</sup>|sp<sup>3</sup>|sp|all equal",2,"Highest s-character."],
    ["The IUPAC name of CH<sub>3</sub>COCH<sub>3</sub> is","acetone|propanone|propanal|dimethyl ketone",1,"Common name acetone."],
    ["Ethanol and methoxymethane are","chain isomers|functional group isomers|position isomers|metamers",1,"C<sub>2</sub>H<sub>6</sub>O."],
    ["Propan-1-ol and propan-2-ol are","position isomers|chain isomers|functional isomers|optical isomers",0,"–OH position differs."],
    ["Heterolytic fission produces","free radicals|atoms only|neutral molecules only|ions",3,"Both electrons to one atom."],
    ["A carbocation has carbon that is","sp<sup>3</sup> and pyramidal|sp and linear|sp<sup>2</sup> hybridised and planar|sp<sup>3</sup>d",2,"Six valence electrons."],
    ["The most stable carbocation is","secondary|primary|tertiary|methyl",2,"+I and hyperconjugation."],
    ["Which is a nucleophile?","H<sup>+</sup>|OH<sup>−</sup>|BF<sub>3</sub>|NO<sub>2</sub><sup>+</sup>",1,"Electron-pair donor."],
    ["Which is an electrophile?","NO<sub>2</sub><sup>+</sup>|NH<sub>3</sub>|CN<sup>−</sup>|H<sub>2</sub>O",0,"Electron-pair acceptor."],
    ["The inductive effect involves displacement of","π electrons|lone pairs only|protons|σ electrons",3,"Along the chain."],
    ["The temporary effect operating only in the presence of a reagent is","inductive effect|resonance|hyperconjugation|electromeric effect",3,"Complete π-pair shift."],
    ["Hyperconjugation involves delocalisation of","π electrons only|lone pairs|σ electrons of C–H bonds|d electrons",2,"No-bond resonance."],
    ["Camphor is purified by","crystallisation|sublimation|steam distillation|fractional distillation",1,"It sublimes."],
    ["Aniline is purified by","steam distillation|sublimation|crystallisation|simple distillation",0,"Steam-volatile, water-immiscible."],
    ["Glycerol is purified by","distillation under reduced pressure|steam distillation|sublimation|chromatography",0,"Decomposes at its boiling point."],
    ["In Lassaigne’s test, nitrogen gives a","violet colour|blood-red colour|white precipitate|Prussian blue colour",3,"Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub>."],
    ["If both N and S are present, Lassaigne’s extract gives a","Prussian blue colour|black precipitate|blood-red colour with FeCl<sub>3</sub>|yellow precipitate",2,"NaSCN forms."],
    ["R<sub>f</sub> value is always","greater than 1|less than 1|equal to 1|negative",1,"Spot moves less than solvent."]
  ],

  neet:[
    ["Which effect explains the greater stability of (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> over CH<sub>3</sub><sup>+</sup>?","−R effect|hyperconjugation and +I effect|electromeric effect|−I effect",1,"Nine α C–H bonds."],
    ["The correct order of acidic strength is","FCH<sub>2</sub>COOH > ClCH<sub>2</sub>COOH > BrCH<sub>2</sub>COOH > CH<sub>3</sub>COOH|CH<sub>3</sub>COOH > BrCH<sub>2</sub>COOH > ClCH<sub>2</sub>COOH > FCH<sub>2</sub>COOH|ClCH<sub>2</sub>COOH > FCH<sub>2</sub>COOH > BrCH<sub>2</sub>COOH > CH<sub>3</sub>COOH|all equal",0,"−I order F > Cl > Br."],
    ["The number of structural isomers of C<sub>5</sub>H<sub>12</sub> is","2|4|5|3",3,"Pentane, isopentane, neopentane."],
    ["Which is the most stable free radical?","tertiary butyl|isopropyl|benzyl|methyl",2,"Resonance with the ring."],
    ["The hybridisation of the carbon atoms in CH<sub>2</sub>=C=CH<sub>2</sub> (allene) are","sp<sup>2</sup>, sp<sup>2</sup>, sp<sup>2</sup>|sp, sp, sp|sp<sup>2</sup>, sp, sp<sup>2</sup>|sp<sup>3</sup>, sp, sp<sup>3</sup>",2,"Central C has two π bonds."],
    ["In Kjeldahl’s method, nitrogen is converted to","N<sub>2</sub> gas|ammonium sulphate|NaCN|NO<sub>2</sub>",1,"Then NH<sub>3</sub> is liberated."],
    ["Kjeldahl’s method is not used for compounds containing nitrogen in","nitro and azo groups and the pyridine ring|amines|amides|proteins",0,"N not converted to (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>."],
    ["The IUPAC name of CH<sub>2</sub>=CH–CH<sub>2</sub>–OH is","prop-1-en-3-ol|allyl alcohol|propenol-3|prop-2-en-1-ol",3,"–OH gets the lowest locant."],
    ["Which group shows both −I and +R effects?","–NO<sub>2</sub>|–CH<sub>3</sub>|–CHO|–Cl",3,"Electronegative with lone pairs."],
    ["Carbanions are stabilised by","electron-donating groups|alkyl groups|electron-withdrawing groups|hyperconjugation",2,"Disperse negative charge."],
    ["In Carius method, halogen is estimated as","sodium halide|silver halide|halogen gas|hydrogen halide",1,"Precipitated with AgNO<sub>3</sub>."],
    ["Diethyl ether and methyl propyl ether are","metamers|chain isomers|position isomers|functional isomers",0,"Different alkyl groups on the same functional group."]
  ],

  kcet:[
    ["The functional group in aldehydes is",">C=O (ketonic)|–COOH|–CHO|–OH",2,"Formyl group."],
    ["Successive members of a homologous series differ by","–CH<sub>3</sub>|–CH<sub>2</sub>–|–C<sub>2</sub>H<sub>5</sub>|–H",1,"14 u."],
    ["Pyridine is a","heterocyclic aromatic compound|alicyclic compound|benzenoid hydrocarbon|aliphatic compound",0,"N in the ring."],
    ["Homolytic fission gives","carbocations|carbanions|ions|free radicals",3,"One electron each."],
    ["The −I effect is shown by","–CH<sub>3</sub>|–C<sub>2</sub>H<sub>5</sub>|–H|–NO<sub>2</sub>",3,"Electron-withdrawing."],
    ["The resonance hybrid is","less stable|equal in stability to one structure|more stable than any contributing structure|a real alternating structure",2,"Resonance energy."],
    ["Fractional distillation is used to separate liquids with","very different boiling points|close boiling points|same boiling point|no boiling point",1,"Crude oil fractions."],
    ["Sodium fusion extract with lead acetate gives a black precipitate. This shows the presence of","sulphur|nitrogen|chlorine|phosphorus",0,"PbS."],
    ["Carbon in an organic compound is detected by heating with","CuO|CuSO<sub>4</sub>|NaOH|Na",0,"Gives CO<sub>2</sub>."],
    ["The adsorbent commonly used in column chromatography is","charcoal only|sand|paper|alumina or silica gel",3,"Stationary phase."],
    ["The –OH group attached to benzene shows","−R effect|no effect|+R effect|only −I effect",2,"Lone pair delocalises into the ring."],
    ["The common name of CH<sub>3</sub>COOH is","formic acid|acetic acid|propionic acid|butyric acid",1,"IUPAC: ethanoic acid."]
  ],

  board:[
    [1,"What is a functional group?",["An atom or group of atoms in a molecule that is responsible for its characteristic chemical properties, e.g. –OH, –CHO, –COOH."]],
    [1,"What are nucleophiles?",["Electron-rich species that donate an electron pair to an electron-deficient centre, e.g. OH<sup>−</sup>, CN<sup>−</sup>, NH<sub>3</sub>."]],
    [1,"Which method is used to purify a liquid that decomposes below its boiling point?",["Distillation under reduced pressure (vacuum distillation), e.g. glycerol."]],
    [2,"Distinguish between homolytic and heterolytic fission.",["Homolytic: the shared pair splits equally, each atom keeping one electron; free radicals are formed (usually in non-polar solvents, light or heat).","Heterolytic: one atom keeps both electrons; ions (carbocation and carbanion) are formed (usually in polar solvents)."]],
    [2,"What is the inductive effect? Give one example each of +I and −I groups.",["Permanent displacement of σ electrons along a carbon chain due to the presence of an electron-withdrawing or electron-donating group.","+I: –CH<sub>3</sub>, –C<sub>2</sub>H<sub>5</sub>; −I: –NO<sub>2</sub>, –Cl, –COOH."]],
    [2,"Write the IUPAC names: (a) CH<sub>3</sub>CH<sub>2</sub>CHO (b) CH<sub>3</sub>CH(Cl)CH<sub>3</sub>.",["(a) Propanal.","(b) 2-chloropropane."]],
    [3,"Explain hyperconjugation with an example. How does it explain carbocation stability?",["Hyperconjugation is the delocalisation of σ electrons of a C–H bond on a carbon adjacent to a carbocation (or a double bond) into the empty p orbital (or π system).","In CH<sub>3</sub>CH<sub>2</sub><sup>+</sup>, the three C–H bonds of the CH<sub>3</sub> group overlap with the empty p orbital, spreading the positive charge.","More α-hydrogens ⇒ more hyperconjugative structures ⇒ more stability: (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> (9 α-H) > (CH<sub>3</sub>)<sub>2</sub>CH<sup>+</sup> (6) > CH<sub>3</sub>CH<sub>2</sub><sup>+</sup> (3) > CH<sub>3</sub><sup>+</sup>."]],
    [3,"Explain Lassaigne’s test for nitrogen, sulphur and halogens.",["The compound is fused with sodium: N, S and X become NaCN, Na<sub>2</sub>S and NaX; the fused mass is extracted with water (sodium fusion extract).","N: boil the extract with FeSO<sub>4</sub>, acidify with H<sub>2</sub>SO<sub>4</sub> — Prussian blue colour. S: sodium nitroprusside gives violet colour (or lead acetate gives black PbS).","Halogens: acidify with HNO<sub>3</sub>, add AgNO<sub>3</sub> — white (AgCl, soluble in NH<sub>3</sub>), pale yellow (AgBr, sparingly soluble) or yellow (AgI, insoluble) precipitate."]],
    [5,"Explain the following purification methods: (a) crystallisation (b) steam distillation (c) chromatography.",["(a) Crystallisation: the impure solid is dissolved in a minimum of hot solvent in which it is sparingly soluble at room temperature; on cooling, pure crystals separate and impurities remain in solution.","(b) Steam distillation: for substances that are steam-volatile and immiscible with water (aniline, essential oils). Steam is passed through the mixture; the liquid boils below its normal boiling point because the vapour pressures of water and the substance add up to atmospheric pressure.","(c) Chromatography: separation based on different distribution of components between a stationary phase and a mobile phase.","Adsorption chromatography: column or thin-layer on alumina/silica gel; components adsorbed to different extents move at different rates.","Partition (paper) chromatography: based on different partition between water held on the paper and the moving solvent; R<sub>f</sub> = distance by substance/distance by solvent."]],
    [5,"Describe Dumas and Kjeldahl methods for the estimation of nitrogen.",["Dumas: the compound is heated with CuO in an atmosphere of CO<sub>2</sub>; nitrogen is set free as N<sub>2</sub> (oxides of N reduced by hot copper gauze).","The gas is collected over KOH solution (which absorbs CO<sub>2</sub>); its volume is reduced to STP: %N = (28 × V/22400) × 100/m.","Kjeldahl: the compound is heated with conc. H<sub>2</sub>SO<sub>4</sub> (with CuSO<sub>4</sub>/K<sub>2</sub>SO<sub>4</sub>) to convert N into (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>.","The mixture is heated with excess NaOH; the NH<sub>3</sub> liberated is absorbed in a known volume of standard H<sub>2</sub>SO<sub>4</sub>, and the excess acid is titrated with standard alkali.","%N = 1.4 × M × 2(V − V<sub>1</sub>/2)/m. Kjeldahl’s method does not work for nitro, azo compounds or N in rings (pyridine)."]]
  ]
};
