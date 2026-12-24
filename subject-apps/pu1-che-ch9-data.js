/* BAIO · I PUC Chemistry · Chapter 9: Hydrocarbons — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-che-ch9", subject:"Chemistry", cls:'I PUC', ch:9, title:"Hydrocarbons",
  premiumKey:"pu1chech9_premium_unlock", codeKey:"CHE-CH9-PU1-PREMIUM", icon:"⛽",
  intro:"Classification of hydrocarbons; alkanes — preparation, properties, conformations of ethane; alkenes — structure, geometrical isomerism, preparation and reactions including Markovnikov and anti-Markovnikov addition and ozonolysis; alkynes — acidic character and reactions; aromatic hydrocarbons — structure of benzene, aromaticity (Hückel rule), electrophilic substitution, directive influence of groups, and carcinogenicity.",

  notes:[
    {t:"Classification", b:[
      "Hydrocarbons contain only carbon and hydrogen. Sources: petroleum, natural gas (CNG, LPG) and coal.",
      "<b>Saturated</b> (alkanes, C<sub>n</sub>H<sub>2n+2</sub>; cycloalkanes) — only C–C single bonds.",
      "<b>Unsaturated</b>: alkenes (C<sub>n</sub>H<sub>2n</sub>, C=C) and alkynes (C<sub>n</sub>H<sub>2n−2</sub>, C≡C).",
      "<b>Aromatic</b> (arenes): benzene and its derivatives with a delocalised π system."]},
    {t:"Alkanes", b:[
      "Preparation: hydrogenation of alkenes/alkynes (Ni, Pt or Pd); reduction of alkyl halides with Zn/HCl; <b>Wurtz reaction</b> (2RX + 2Na → R–R + 2NaX, dry ether) gives higher alkanes with an even number of C; <b>decarboxylation</b> (RCOONa + NaOH, CaO → R–H + Na<sub>2</sub>CO<sub>3</sub>) gives one carbon fewer; <b>Kolbe’s electrolysis</b> of sodium carboxylates.",
      "Physical: non-polar; boiling point rises with molecular mass and falls with branching (smaller surface area). Insoluble in water.",
      "Halogenation (free radical, in light): CH<sub>4</sub> + Cl<sub>2</sub> → CH<sub>3</sub>Cl + HCl (initiation, propagation, termination). Reactivity F<sub>2</sub> > Cl<sub>2</sub> > Br<sub>2</sub> > I<sub>2</sub>; 3° H > 2° H > 1° H.",
      "Combustion gives CO<sub>2</sub> + H<sub>2</sub>O and heat; controlled oxidation gives alcohols, aldehydes or acids; isomerisation (AlCl<sub>3</sub>/HCl), aromatisation (n-hexane → benzene, Cr<sub>2</sub>O<sub>3</sub>/V<sub>2</sub>O<sub>5</sub>, 773 K) and pyrolysis (cracking).",
      "<b>Conformations of ethane:</b> rotation about the C–C σ bond gives the <b>staggered</b> form (more stable, minimum torsional strain) and the <b>eclipsed</b> form (least stable). The energy difference is about 12.5 kJ mol<sup>−1</sup>, so they cannot be isolated. Represented by Sawhorse and Newman projections."]},
    {t:"Alkenes", b:[
      "C=C: one σ bond (sp<sup>2</sup>–sp<sup>2</sup>) + one π bond; bond length 134 pm. Planar about the double bond.",
      "<b>Geometrical isomerism:</b> restricted rotation about C=C gives cis (same groups on one side) and trans forms when each carbon carries two different groups. Cis isomers are more polar; trans isomers usually have higher melting points.",
      "Preparation: partial hydrogenation of alkynes (Lindlar’s catalyst gives cis, Na/liquid NH<sub>3</sub> gives trans); dehydrohalogenation of alkyl halides with alcoholic KOH; dehalogenation of vicinal dihalides with Zn; acidic dehydration of alcohols (conc. H<sub>2</sub>SO<sub>4</sub>).",
      "Electrophilic addition: H<sub>2</sub>, X<sub>2</sub> (Br<sub>2</sub> water is decolourised — test for unsaturation), HX, H<sub>2</sub>O (acid catalysed), H<sub>2</sub>SO<sub>4</sub>.",
      "<b>Markovnikov’s rule:</b> in the addition of HX to an unsymmetrical alkene, the negative part goes to the carbon with fewer hydrogens (via the more stable carbocation). CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub>.",
      "<b>Anti-Markovnikov (peroxide/Kharash effect):</b> HBr in the presence of peroxide adds the other way by a free-radical mechanism: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br. Not shown by HCl or HI.",
      "Oxidation: cold dilute alkaline KMnO<sub>4</sub> (Baeyer’s reagent) gives diols (pink colour disappears); hot acidic KMnO<sub>4</sub> cleaves the double bond. <b>Ozonolysis</b> (O<sub>3</sub> then Zn/H<sub>2</sub>O) gives aldehydes/ketones that reveal the position of the double bond.",
      "Polymerisation: n CH<sub>2</sub>=CH<sub>2</sub> → polythene."]},
    {t:"Alkynes", b:[
      "C≡C: one σ + two π bonds; sp hybridised, linear, bond length 120 pm.",
      "Preparation: CaC<sub>2</sub> + 2H<sub>2</sub>O → C<sub>2</sub>H<sub>2</sub> + Ca(OH)<sub>2</sub>; dehydrohalogenation of vicinal dihalides with alcoholic KOH then NaNH<sub>2</sub>.",
      "<b>Acidic character:</b> H attached to sp carbon (50 % s-character) is weakly acidic. Ethyne reacts with Na or NaNH<sub>2</sub> to give sodium acetylide; terminal alkynes give precipitates with ammoniacal AgNO<sub>3</sub>/Cu<sub>2</sub>Cl<sub>2</sub>. Acidity: HC≡CH > CH<sub>2</sub>=CH<sub>2</sub> > CH<sub>3</sub>–CH<sub>3</sub>.",
      "Addition of H<sub>2</sub>, X<sub>2</sub>, HX (Markovnikov, twice) and water: HC≡CH + H<sub>2</sub>O (Hg<sup>2+</sup>, H<sub>2</sub>SO<sub>4</sub>, 333 K) → CH<sub>3</sub>CHO; propyne gives propanone.",
      "Cyclic polymerisation: 3 HC≡CH → benzene (red-hot iron tube, 873 K)."]},
    {t:"Benzene and aromaticity", b:[
      "Benzene C<sub>6</sub>H<sub>6</sub>: Kekulé proposed alternating single and double bonds; actually all C–C bonds are equal (139 pm), between single (154) and double (134). Each C is sp<sup>2</sup>; six p electrons are delocalised above and below the ring.",
      "Benzene is a resonance hybrid, unusually stable, and prefers substitution to addition.",
      "<b>Hückel rule:</b> a compound is aromatic if it is cyclic, planar, fully conjugated and has (4n + 2) π electrons (n = 0, 1, 2…). Benzene (6), naphthalene (10), cyclopentadienyl anion (6) and tropylium cation (6) are aromatic.",
      "Preparation: cyclic polymerisation of ethyne; decarboxylation of sodium benzoate with soda lime; reduction of phenol with zinc dust."]},
    {t:"Electrophilic substitution in benzene", b:[
      "Mechanism: (1) generation of the electrophile; (2) attack forms a carbocation (arenium ion, σ-complex), which is resonance stabilised; (3) loss of H<sup>+</sup> restores aromaticity.",
      "<b>Nitration:</b> conc. HNO<sub>3</sub> + conc. H<sub>2</sub>SO<sub>4</sub> → nitrobenzene; electrophile NO<sub>2</sub><sup>+</sup> (nitronium ion).",
      "<b>Halogenation:</b> Cl<sub>2</sub> with anhydrous FeCl<sub>3</sub>/AlCl<sub>3</sub> → chlorobenzene; electrophile Cl<sup>+</sup>.",
      "<b>Sulphonation:</b> fuming H<sub>2</sub>SO<sub>4</sub> → benzenesulphonic acid; electrophile SO<sub>3</sub>.",
      "<b>Friedel–Crafts alkylation</b> (RCl, anhyd. AlCl<sub>3</sub> → alkylbenzene) and <b>acylation</b> (RCOCl, AlCl<sub>3</sub> → aryl ketone).",
      "Addition reactions occur only under drastic conditions: benzene + 3H<sub>2</sub> (Ni) → cyclohexane; + 3Cl<sub>2</sub> in UV light → BHC (C<sub>6</sub>H<sub>6</sub>Cl<sub>6</sub>). Combustion gives a sooty flame."]},
    {t:"Directive influence and carcinogenicity", b:[
      "<b>Ortho/para directors</b> (activating): –OH, –NH<sub>2</sub>, –OCH<sub>3</sub>, –CH<sub>3</sub>; they increase electron density at o and p positions by +R/+I effects.",
      "<b>Meta directors</b> (deactivating): –NO<sub>2</sub>, –CN, –CHO, –COOH, –SO<sub>3</sub>H; they withdraw electrons (−R), leaving the meta position relatively richer.",
      "<b>Halogens</b> are deactivating (strong −I) but ortho/para directing (+R).",
      "Polynuclear hydrocarbons with more than two fused benzene rings (e.g. 1,2-benzanthracene, 3-methylcholanthrene, benzpyrene) formed by incomplete combustion of tobacco, coal and petroleum are <b>carcinogenic</b>."]}
  ],

  formulas:[
    ["General formulas","alkane C<sub>n</sub>H<sub>2n+2</sub>;  alkene C<sub>n</sub>H<sub>2n</sub>;  alkyne C<sub>n</sub>H<sub>2n−2</sub>",""],
    ["Bond lengths","C–C 154 pm;  C=C 134 pm;  C≡C 120 pm;  benzene 139 pm",""],
    ["Wurtz reaction","2RX + 2Na → R–R + 2NaX","dry ether"],
    ["Decarboxylation","RCOONa + NaOH → RH + Na<sub>2</sub>CO<sub>3</sub>","CaO, heat"],
    ["Kolbe’s electrolysis","2RCOONa + 2H<sub>2</sub>O → R–R + 2CO<sub>2</sub> + H<sub>2</sub> + 2NaOH",""],
    ["Markovnikov addition","CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CHBrCH<sub>3</sub>",""],
    ["Peroxide effect","CH<sub>3</sub>CH=CH<sub>2</sub> + HBr → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br","(PhCO)<sub>2</sub>O<sub>2</sub>"],
    ["Ozonolysis","R<sub>2</sub>C=CR′<sub>2</sub> → R<sub>2</sub>C=O + O=CR′<sub>2</sub>","O<sub>3</sub>, Zn/H<sub>2</sub>O"],
    ["Hydration of ethyne","HC≡CH + H<sub>2</sub>O → CH<sub>3</sub>CHO","Hg<sup>2+</sup>, H<sub>2</sub>SO<sub>4</sub>"],
    ["Calcium carbide","CaC<sub>2</sub> + 2H<sub>2</sub>O → C<sub>2</sub>H<sub>2</sub> + Ca(OH)<sub>2</sub>",""],
    ["Hückel rule","(4n + 2) π electrons","aromatic"],
    ["Nitration","C<sub>6</sub>H<sub>6</sub> + HNO<sub>3</sub> → C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + H<sub>2</sub>O","NO<sub>2</sub><sup>+</sup>"],
    ["Friedel–Crafts","C<sub>6</sub>H<sub>6</sub> + RCl → C<sub>6</sub>H<sub>5</sub>R + HCl","anhyd. AlCl<sub>3</sub>"],
    ["Directive groups","o/p: –OH, –NH<sub>2</sub>, –CH<sub>3</sub>, –X;  m: –NO<sub>2</sub>, –CN, –CHO, –COOH",""]
  ],

  numericals:[
    {q:"Write the products of the Wurtz reaction of CH<sub>3</sub>Br with sodium in dry ether.",
     s:["2CH<sub>3</sub>Br + 2Na → CH<sub>3</sub>–CH<sub>3</sub> + 2NaBr"], a:"Ethane"},
    {q:"What alkane is obtained by decarboxylation of sodium propanoate?",
     s:["CH<sub>3</sub>CH<sub>2</sub>COONa + NaOH (CaO) → CH<sub>3</sub>CH<sub>3</sub> + Na<sub>2</sub>CO<sub>3</sub>","One carbon fewer"], a:"Ethane"},
    {q:"Predict the major product of HBr addition to propene (a) without (b) with peroxide.",
     s:["(a) Markovnikov: 2° carbocation ⇒ 2-bromopropane","(b) Free-radical: 2° radical intermediate ⇒ 1-bromopropane"], a:"2-bromopropane; 1-bromopropane"},
    {q:"An alkene on ozonolysis gives propanone and ethanal. Identify it.",
     s:["Join the carbonyl carbons by a double bond: (CH<sub>3</sub>)<sub>2</sub>C=O + O=CHCH<sub>3</sub>","(CH<sub>3</sub>)<sub>2</sub>C=CHCH<sub>3</sub>"], a:"2-methylbut-2-ene"},
    {q:"An alkene C<sub>4</sub>H<sub>8</sub> gives only ethanal on ozonolysis. Identify it.",
     s:["Two identical C<sub>2</sub> fragments CH<sub>3</sub>CHO","CH<sub>3</sub>CH=CHCH<sub>3</sub>"], a:"But-2-ene"},
    {q:"Which of the following show geometrical isomerism: CH<sub>2</sub>=CHCl, CH<sub>3</sub>CH=CHCH<sub>3</sub>, (CH<sub>3</sub>)<sub>2</sub>C=CH<sub>2</sub>?",
     s:["Each double-bond carbon must carry two different groups","Only CH<sub>3</sub>CH=CHCH<sub>3</sub> satisfies this"], a:"But-2-ene only"},
    {q:"Find the product when propyne is hydrated (Hg<sup>2+</sup>/H<sub>2</sub>SO<sub>4</sub>).",
     s:["Markovnikov addition gives the enol CH<sub>3</sub>C(OH)=CH<sub>2</sub>","It tautomerises to CH<sub>3</sub>COCH<sub>3</sub>"], a:"Propanone"},
    {q:"Apply Hückel’s rule to the cyclopentadienyl anion.",
     s:["Cyclic, planar, fully conjugated","π electrons = 4 (two C=C) + 2 (lone pair) = 6 = 4n + 2 with n = 1"], a:"Aromatic"},
    {q:"Name the electrophile and product in the nitration of benzene.",
     s:["HNO<sub>3</sub> + 2H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup> + H<sub>3</sub>O<sup>+</sup> + 2HSO<sub>4</sub><sup>−</sup>","NO<sub>2</sub><sup>+</sup> attacks benzene ⇒ nitrobenzene"], a:"NO<sub>2</sub><sup>+</sup>; nitrobenzene"},
    {q:"Predict the major products of nitration of (a) toluene (b) nitrobenzene.",
     s:["(a) –CH<sub>3</sub> is o/p directing ⇒ o- and p-nitrotoluene","(b) –NO<sub>2</sub> is m directing ⇒ m-dinitrobenzene"], a:"o/p-nitrotoluene; m-dinitrobenzene"},
    {q:"Arrange in order of decreasing boiling point: n-pentane, isopentane, neopentane.",
     s:["Branching reduces surface area and van der Waals forces","n-pentane (309 K) > isopentane (301 K) > neopentane (282.5 K)"], a:"n-pentane > isopentane > neopentane"}
  ],

  mcq:[
    ["The general formula of alkynes is","C<sub>n</sub>H<sub>2n−2</sub>|C<sub>n</sub>H<sub>2n</sub>|C<sub>n</sub>H<sub>2n+2</sub>|C<sub>n</sub>H<sub>n</sub>",0,"Two degrees of unsaturation."],
    ["The Wurtz reaction uses","zinc and HCl|soda lime|alcoholic KOH|sodium in dry ether",3,"2RX + 2Na."],
    ["Decarboxylation of sodium ethanoate gives","ethane|propane|methane|ethene",2,"One C fewer."],
    ["Chlorination of methane in sunlight proceeds by a","nucleophilic mechanism|free-radical mechanism|electrophilic mechanism|ionic mechanism",1,"Cl• radicals."],
    ["The more stable conformation of ethane is","eclipsed|staggered|skew|all equally stable",1,"Minimum torsional strain."],
    ["Which shows geometrical isomerism?","but-2-ene|but-1-ene|propene|ethene",0,"Two different groups on each C."],
    ["Lindlar’s catalyst converts alkynes into","trans-alkenes|alkanes|aldehydes|cis-alkenes",3,"Partial syn hydrogenation."],
    ["Addition of HBr to propene in the absence of peroxide gives","1-bromopropane|1,2-dibromopropane|2-bromopropane|propane",2,"Markovnikov."],
    ["The peroxide effect is shown only by","HCl|HI|HBr|HF",2,"Radical step feasible only for HBr."],
    ["Baeyer’s reagent is","acidic K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>|cold dilute alkaline KMnO<sub>4</sub>|bromine water|ammoniacal AgNO<sub>3</sub>",1,"Test for unsaturation."],
    ["Ozonolysis is used to locate","the position of the double bond|the number of H atoms|the molecular mass|optical activity",0,"Carbonyl fragments."],
    ["Ethyne is prepared in the laboratory from","ethanol and H<sub>2</sub>SO<sub>4</sub>|methane|ethyl bromide and Na|calcium carbide and water",3,"CaC<sub>2</sub> + 2H<sub>2</sub>O."],
    ["Hydration of ethyne gives","ethanol|ethanoic acid|propanone|ethanal",3,"Via vinyl alcohol."],
    ["Ethyne is acidic because its carbon is","sp<sup>2</sup> hybridised|sp<sup>3</sup> hybridised|sp hybridised|unhybridised",2,"50 % s-character."],
    ["All C–C bond lengths in benzene are","alternately 154 and 134 pm|equal (139 pm)|154 pm|120 pm",1,"Delocalisation."],
    ["According to Hückel’s rule, an aromatic compound has π electrons equal to","4n + 2|4n|2n|n + 2",0,"n = 0, 1, 2…"],
    ["The electrophile in nitration of benzene is","NO<sub>2</sub><sup>+</sup>|NO<sub>3</sub><sup>−</sup>|NO<sub>2</sub><sup>−</sup>|HNO<sub>3</sub>",0,"Nitronium ion."],
    ["Friedel–Crafts alkylation uses","aqueous AlCl<sub>3</sub>|Ni|Zn/HCl|anhydrous AlCl<sub>3</sub>",3,"Lewis acid catalyst."],
    ["–NO<sub>2</sub> group on benzene is","ortho/para directing and activating|ortho/para directing and deactivating|meta directing and deactivating|meta directing and activating",2,"−R, −I."],
    ["Halogens on benzene are","meta directing|ortho/para directing but deactivating|activating and meta directing|non-directing",1,"−I > +R."]
  ],

  neet:[
    ["The number of σ and π bonds in benzene are","6 σ, 6 π|12 σ, 3 π|9 σ, 3 π|12 σ, 6 π",1,"6 C–C σ + 6 C–H σ."],
    ["Which is the most acidic?","ethyne|ethene|ethane|methane",0,"sp C–H."],
    ["The product of the reaction of ethyne with excess HBr is","1,2-dibromoethane|bromoethene|ethane|1,1-dibromoethane",3,"Markovnikov twice on the same C."],
    ["Which is not aromatic?","benzene|tropylium cation|cyclooctatetraene|naphthalene",2,"8 π electrons and non-planar."],
    ["Kolbe’s electrolysis of sodium ethanoate gives at the anode","methane|ethene|ethane|propane",2,"2CH<sub>3</sub>• → C<sub>2</sub>H<sub>6</sub>."],
    ["But-2-yne on reduction with Na in liquid NH<sub>3</sub> gives","cis-but-2-ene|trans-but-2-ene|butane|but-1-ene",1,"Birch-type anti addition."],
    ["The correct order of reactivity towards electrophilic substitution is","phenol > toluene > benzene > nitrobenzene|nitrobenzene > benzene > toluene > phenol|benzene > phenol > toluene > nitrobenzene|toluene > phenol > benzene > nitrobenzene",0,"+R of OH strongest."],
    ["Dehydrohalogenation of 2-bromobutane with alcoholic KOH gives mainly","but-1-ene|butane|butan-2-ol|but-2-ene",3,"Saytzeff: more substituted alkene."],
    ["Ozonolysis of 2,3-dimethylbut-2-ene gives","ethanal only|propanal and propanone|methanal and propanone|propanone only",3,"Symmetrical tetrasubstituted alkene."],
    ["Which reagent distinguishes but-1-yne from but-2-yne?","bromine water|Baeyer’s reagent|ammoniacal AgNO<sub>3</sub>|H<sub>2</sub>/Ni",2,"Only terminal alkynes give a precipitate."],
    ["The energy difference between staggered and eclipsed ethane is about","125 kJ mol<sup>−1</sup>|12.5 kJ mol<sup>−1</sup>|1.25 kJ mol<sup>−1</sup>|50 kJ mol<sup>−1</sup>",1,"Too small to isolate them."],
    ["Benzene reacts with Cl<sub>2</sub> in UV light to give","benzene hexachloride|chlorobenzene|dichlorobenzene|toluene",0,"Addition, not substitution."]
  ],

  kcet:[
    ["Alkanes are also called","olefins|acetylenes|paraffins|arenes",2,"Little affinity (reactivity)."],
    ["Alkenes are called olefins because they","are oily liquids|form oily products with halogens|are aromatic|are unreactive",1,"Oil-forming."],
    ["Branching in alkanes","lowers the boiling point|raises the boiling point|does not affect it|makes them polar",0,"Smaller surface area."],
    ["Bromine water is decolourised by","ethane|methane|benzene (under normal conditions)|ethene",3,"Addition to C=C."],
    ["The hybridisation of carbon in ethene is","sp<sup>3</sup>|sp|sp<sup>3</sup>d|sp<sup>2</sup>",3,"Planar."],
    ["Markovnikov’s rule is applicable to the addition of HX to","symmetrical alkenes|alkanes|unsymmetrical alkenes|benzene",2,"Regioselectivity."],
    ["Polythene is formed by polymerisation of","ethyne|ethene|ethane|propene",1,"n CH<sub>2</sub>=CH<sub>2</sub>."],
    ["Benzene is obtained by passing ethyne through a","red-hot iron tube|cold copper tube|solution of KMnO<sub>4</sub>|solution of NaOH",0,"Cyclic trimerisation."],
    ["Benzene undergoes mainly","electrophilic substitution|nucleophilic substitution|addition|elimination",0,"Retains aromaticity."],
    ["The –CH<sub>3</sub> group in toluene directs the incoming group to","meta position|only ortho|only para|ortho and para positions",3,"+I and hyperconjugation."],
    ["Polynuclear hydrocarbons like benzpyrene are","harmless|used as food|carcinogenic|fertilisers",2,"Cause cancer."],
    ["Sulphonation of benzene uses","dilute H<sub>2</sub>SO<sub>4</sub>|fuming sulphuric acid|HNO<sub>3</sub>|SO<sub>2</sub>",1,"Electrophile SO<sub>3</sub>."]
  ],

  board:[
    [1,"State Markovnikov’s rule.",["In the addition of HX to an unsymmetrical alkene, the negative part of the reagent attaches to the carbon atom bearing fewer hydrogen atoms."]],
    [1,"What is the peroxide effect?",["Addition of HBr to an unsymmetrical alkene in the presence of a peroxide occurs against Markovnikov’s rule (anti-Markovnikov), by a free-radical mechanism."]],
    [1,"State Hückel’s rule.",["A cyclic, planar, fully conjugated molecule is aromatic if it contains (4n + 2) π electrons, where n = 0, 1, 2, …"]],
    [2,"Explain the Wurtz reaction with an equation.",["Alkyl halides react with sodium in dry ether to give higher alkanes with double the number of carbons.","2CH<sub>3</sub>CH<sub>2</sub>Br + 2Na → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> + 2NaBr."]],
    [2,"Draw the Newman projections of the staggered and eclipsed conformations of ethane. Which is more stable?",["Staggered: the H atoms of the back carbon lie midway between those of the front carbon (dihedral angle 60°).","Eclipsed: the back H atoms lie directly behind the front ones (0°). The staggered form is more stable (less torsional strain)."]],
    [2,"Why is ethyne acidic? Give one reaction to show it.",["The C–H carbon in ethyne is sp hybridised (50 % s-character) and holds the bonding electrons closely, so H can leave as H<sup>+</sup>.","HC≡CH + 2Na → NaC≡CNa + H<sub>2</sub> (sodium acetylide)."]],
    [3,"What is ozonolysis? Write the products of ozonolysis of propene and but-2-ene.",["Ozonolysis: addition of ozone to an alkene forming an ozonide, followed by cleavage with Zn/H<sub>2</sub>O into carbonyl compounds; it locates the double bond.","Propene → ethanal + methanal (HCHO).","But-2-ene → two molecules of ethanal."]],
    [3,"Explain the directive influence of –OH and –NO<sub>2</sub> groups in electrophilic substitution of benzene.",["–OH has a +R effect: its lone pair is delocalised into the ring, increasing electron density at ortho and para positions; it is activating and o/p directing (phenol gives o- and p-products).","–NO<sub>2</sub> has −R and −I effects: it withdraws electrons, decreasing density most at o and p; the meta position is relatively richer.","So –NO<sub>2</sub> is deactivating and meta directing (nitrobenzene gives m-products)."]],
    [5,"Explain the mechanism of electrophilic substitution in benzene taking nitration as an example.",["Generation of electrophile: HNO<sub>3</sub> + 2H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup> + H<sub>3</sub>O<sup>+</sup> + 2HSO<sub>4</sub><sup>−</sup>.","Attack of electrophile: the π electrons of benzene attack NO<sub>2</sub><sup>+</sup>, forming a carbocation (arenium ion, σ-complex) in which one carbon becomes sp<sup>3</sup>.","The arenium ion is stabilised by resonance (positive charge spread over three carbons) but has lost aromaticity.","Removal of proton: HSO<sub>4</sub><sup>−</sup> removes H<sup>+</sup> from the sp<sup>3</sup> carbon, restoring the aromatic sextet.","Product: nitrobenzene. Halogenation (Cl<sup>+</sup>), sulphonation (SO<sub>3</sub>) and Friedel–Crafts reactions (R<sup>+</sup>, RCO<sup>+</sup>) follow the same steps."]],
    [5,"Explain the addition of HBr to propene according to Markovnikov’s rule and in the presence of peroxide, with mechanisms.",["Markovnikov (ionic): H<sup>+</sup> adds to the terminal CH<sub>2</sub>, giving the more stable 2° carbocation CH<sub>3</sub>C<sup>+</sup>HCH<sub>3</sub> rather than the 1° CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub><sup>+</sup>.","Br<sup>−</sup> attacks the carbocation ⇒ 2-bromopropane (major).","Peroxide (free radical): (C<sub>6</sub>H<sub>5</sub>CO)<sub>2</sub>O<sub>2</sub> → 2C<sub>6</sub>H<sub>5</sub>•; C<sub>6</sub>H<sub>5</sub>• + HBr → C<sub>6</sub>H<sub>6</sub> + Br•.","Br• adds to the terminal carbon giving the more stable 2° radical CH<sub>3</sub>C•HCH<sub>2</sub>Br, which takes H from HBr.","Product: 1-bromopropane (anti-Markovnikov). HCl and HI do not show this because one of their radical steps is energetically unfavourable."]]
  ]
};
