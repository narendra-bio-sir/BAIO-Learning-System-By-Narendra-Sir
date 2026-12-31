/* PU-I Chapter 15 — Body Fluids and Circulation: topics and Study Mode text (English).
   Source: NCERT Class 11 Biology Ch 15 (reprint 2026-27, sections 15.1-15.6) + Narendra Sir's BAIO notes.
   Used for Study Mode, the typed / colour / handwritten notes and the class presentation decks. */
const O2 = 'O<sub>2</sub>', CO2 = 'CO<sub>2</sub>', CA = 'Ca<sup>++</sup>', MM3 = 'mm<sup>&minus;3</sup>';
const topics = [
  {id:'plasma', name:'Blood & Plasma'},
  {id:'formed', name:'Formed Elements'},
  {id:'groups', name:'Blood Groups: ABO & Rh'},
  {id:'clotting', name:'Coagulation & Lymph'},
  {id:'pathways', name:'Circulatory Pathways'},
  {id:'heart', name:'Human Heart'},
  {id:'cycle', name:'Cardiac Cycle & ECG'},
  {id:'circulation', name:'Double Circulation, Regulation & Disorders'}
];

const study = {
  'plasma': {
    recap: [
      `All living cells need <b>nutrients, ${O2}</b> and other substances, and their <b>wastes must be removed</b> continuously`,
      `Sponges and coelenterates circulate <b>water</b> from their surroundings through body cavities`,
      `<b>Blood</b> is a special <b>connective tissue</b>: a fluid matrix, <b>plasma</b>, and <b>formed elements</b>`,
      `Plasma is a <b>straw coloured, viscous</b> fluid, nearly <b>55 per cent</b> of blood; <b>90-92%</b> water and <b>6-8%</b> proteins`,
      `<b>Serum</b> = plasma without the clotting factors`
    ],
    sections: [
      {h:'Why Body Fluids?', body:`All living cells have to be provided with <b>nutrients, ${O2}</b> and other essential substances, and the <b>waste or harmful substances</b> produced have to be removed continuously. Simple organisms like <b>sponges and coelenterates</b> circulate <b>water</b> from their surroundings through their body cavities. More complex organisms use <b>special fluids</b> within their bodies. <b>Blood</b> is the most commonly used body fluid; another body fluid, <b>lymph</b>, also helps in transport.`},
      {h:'Blood Is a Connective Tissue', body:`Blood is a <b>special connective tissue</b> consisting of a <b>fluid matrix, plasma</b>, and <b>formed elements</b>. Plasma is a <b>straw coloured, viscous</b> fluid constituting nearly <b>55 per cent</b> of the blood. <b>90-92 per cent</b> of plasma is <b>water</b> and <b>proteins</b> contribute <b>6-8 per cent</b> of it.`},
      {h:'Plasma Proteins', body:`<b>Fibrinogen, globulins and albumins</b> are the major plasma proteins. <b>Fibrinogens</b> are needed for <b>clotting or coagulation</b> of blood. <b>Globulins</b> are primarily involved in the <b>defense mechanisms</b> of the body, and <b>albumins</b> help in <b>osmotic balance</b>.`},
      {h:'Other Contents of Plasma', body:`Plasma contains small amounts of <b>minerals</b> like Na<sup>+</sup>, ${CA}, Mg<sup>++</sup>, HCO<sub>3</sub><sup>&minus;</sup> and Cl<sup>&minus;</sup>. <b>Glucose, amino acids and lipids</b> are also present, as they are always <b>in transit</b> in the body. <b>Factors for coagulation</b> are present in plasma in an <b>inactive form</b>. Plasma without the clotting factors is called <b>serum</b>.`}
    ],
    table: {title:'Composition of Plasma', headers:['Component','Amount / examples','Role'], rows:[
      ['Plasma (whole)','~55% of blood','Fluid matrix of blood'],
      ['Water','90-92% of plasma','Medium of transport'],
      ['Proteins','6-8% of plasma','Fibrinogen, globulins, albumins'],
      ['Fibrinogen','Plasma protein','Clotting of blood'],
      ['Globulins','Plasma protein','Defense mechanisms'],
      ['Albumins','Plasma protein','Osmotic balance'],
      ['Minerals','Na<sup>+</sup>, Ca<sup>++</sup>, Mg<sup>++</sup>, HCO<sub>3</sub><sup>&minus;</sup>, Cl<sup>&minus;</sup>','Small amounts'],
      ['Serum','Plasma minus clotting factors','Cannot clot']
    ]},
    keyList: {title:'Remember: Plasma', items:[
      'Blood = plasma (~55%) + formed elements (~45%)',
      'Plasma: 90-92% water, 6-8% proteins',
      'Fibrinogen: clotting · globulins: defense · albumins: osmotic balance',
      'Serum = plasma without clotting factors'
    ]}
  },
  'formed': {
    recap: [
      `<b>Erythrocytes, leucocytes and platelets</b> are the formed elements, nearly <b>45 per cent</b> of blood`,
      `RBCs: <b>5-5.5 million ${MM3}</b>, formed in <b>red bone marrow</b>, biconcave, <b>no nucleus</b> in most mammals`,
      `<b>12-16 g haemoglobin</b> per 100 ml of blood; RBCs live <b>120 days</b> and are destroyed in the <b>spleen</b>`,
      `WBCs: <b>6000-8000 ${MM3}</b>, nucleated, short lived; <b>granulocytes</b> and <b>agranulocytes</b>`,
      `Platelets (<b>thrombocytes</b>): fragments of <b>megakaryocytes</b>, <b>1,50,000-3,50,000 ${MM3}</b>; help in clotting`
    ],
    sections: [
      {h:'Red Blood Cells', body:`<b>Erythrocytes</b> or red blood cells (RBC) are the <b>most abundant</b> of all the cells in blood. A healthy adult man has, on average, <b>5 millions to 5.5 millions</b> of RBCs ${MM3} of blood. RBCs are formed in the <b>red bone marrow</b> in adults. They are <b>devoid of nucleus</b> in most mammals and are <b>biconcave</b> in shape.`},
      {h:'Haemoglobin and RBC Life Span', body:`RBCs have a red coloured, <b>iron containing complex protein</b> called <b>haemoglobin</b>. A healthy individual has <b>12-16 gms of haemoglobin</b> in every 100 ml of blood; it plays a significant role in the <b>transport of respiratory gases</b>. RBCs have an average life span of <b>120 days</b>, after which they are destroyed in the <b>spleen</b> (<b>graveyard of RBCs</b>).`},
      {h:'White Blood Cells', body:`<b>Leucocytes</b> are colourless due to the lack of haemoglobin. They are <b>nucleated</b>, average <b>6000-8000 ${MM3}</b> and are generally <b>short lived</b>. <b>Neutrophils, eosinophils and basophils</b> are <b>granulocytes</b>; <b>lymphocytes and monocytes</b> are <b>agranulocytes</b>. <b>Neutrophils</b> are the most abundant (<b>60-65%</b>) and <b>basophils</b> the least (<b>0.5-1%</b>). Neutrophils and <b>monocytes</b> (6-8%) are <b>phagocytic</b>. Basophils secrete <b>histamine, serotonin, heparin</b> and are involved in <b>inflammatory reactions</b>. <b>Eosinophils</b> (2-3%) resist infections and are associated with <b>allergic reactions</b>. <b>Lymphocytes</b> (20-25%) are of two types, <b>B and T</b>; both are responsible for <b>immune responses</b>.`},
      {h:'Platelets', body:`<b>Platelets</b>, also called <b>thrombocytes</b>, are <b>cell fragments</b> produced from <b>megakaryocytes</b> (special cells in the bone marrow). Blood normally contains <b>1,50,000-3,50,000 platelets</b> ${MM3}. Platelets release substances most of which are involved in <b>coagulation</b>. A <b>reduction in their number</b> can lead to clotting disorders and <b>excessive loss of blood</b>.`}
    ],
    table: {title:'Formed Elements of Blood', headers:['Cell','Count / share','Key feature'], rows:[
      ['RBC (erythrocyte)','5-5.5 million mm<sup>&minus;3</sup>','Haemoglobin; 120 days; no nucleus'],
      ['WBC (leucocyte)','6000-8000 mm<sup>&minus;3</sup>','Nucleated, short lived'],
      ['Neutrophil','60-65% of WBC','Most abundant; phagocytic'],
      ['Eosinophil','2-3%','Resists infection; allergy'],
      ['Basophil','0.5-1%','Least; histamine, serotonin, heparin'],
      ['Lymphocyte (B, T)','20-25%','Immune responses'],
      ['Monocyte','6-8%','Phagocytic'],
      ['Platelet','1,50,000-3,50,000 mm<sup>&minus;3</sup>','From megakaryocytes; clotting']
    ]},
    keyList: {title:'Remember: Formed Elements', items:[
      'RBC: most abundant cell; spleen = graveyard of RBCs',
      'Granulocytes: neutrophil, eosinophil, basophil; agranulocytes: lymphocyte, monocyte',
      'Neutrophils most (60-65%), basophils least (0.5-1%)',
      'Platelets come from megakaryocytes and help clotting'
    ]}
  },
  'groups': {
    recap: [
      `Two groupings are widely used all over the world: <b>ABO</b> and <b>Rh</b>`,
      `ABO grouping is based on two <b>surface antigens A and B</b> on RBCs; plasma has natural <b>antibodies</b>`,
      `Group <b>O</b> = <b>universal donor</b>; group <b>AB</b> = <b>universal recipient</b>`,
      `Nearly <b>80 per cent</b> of humans carry the <b>Rh antigen</b> (Rh+ve)`,
      `Rh-ve mother with Rh+ve foetus: <b>erythroblastosis foetalis</b>, avoided by <b>anti-Rh antibodies</b> after the first delivery`
    ],
    sections: [
      {h:'ABO Grouping', body:`ABO grouping is based on the <b>presence or absence</b> of two <b>surface antigens</b> (chemicals that can induce immune response) on the RBCs, namely <b>A and B</b>. The plasma of different individuals contains two <b>natural antibodies</b> (proteins produced in response to antigens). The blood of a donor has to be carefully <b>matched</b> with the blood of a recipient before transfusion to avoid <b>clumping</b> (destruction of RBC).`},
      {h:'Universal Donor and Recipient', body:`Group <b>O</b> blood has <b>no antigens</b> and can be donated to persons with any other blood group, so O group individuals are called <b>universal donors</b>. Persons with <b>AB</b> group have <b>no antibodies</b> and can accept blood from AB as well as the other groups, so they are called <b>universal recipients</b> (NCERT Table 15.1).`},
      {h:'Rh Grouping', body:`Another antigen, the <b>Rh antigen</b>, similar to one present in <b>Rhesus monkeys</b>, is observed on the RBCs of nearly <b>80 per cent</b> of humans. Such individuals are <b>Rh positive (Rh+ve)</b>; those without it are <b>Rh negative (Rh-ve)</b>. An Rh-ve person, if exposed to Rh+ve blood, will form <b>specific antibodies</b> against the Rh antigens, so the Rh group should also be matched before transfusions.`},
      {h:'Erythroblastosis Foetalis', body:`A special case of <b>Rh incompatibility</b> is seen between an <b>Rh-ve pregnant mother</b> and an <b>Rh+ve foetus</b>. In the <b>first pregnancy</b> the two bloods are separated by the <b>placenta</b>, but during the <b>delivery</b> of the first child the mother may be exposed to small amounts of Rh+ve blood and starts making <b>anti-Rh antibodies</b>. In <b>subsequent pregnancies</b> these antibodies can leak into the foetus and <b>destroy foetal RBCs</b>, causing severe <b>anaemia and jaundice</b>. This is <b>erythroblastosis foetalis</b>; it can be avoided by giving <b>anti-Rh antibodies</b> to the mother <b>immediately after the first delivery</b>.`}
    ],
    table: {title:'Blood Groups and Donor Compatibility (NCERT Table 15.1)', headers:['Blood group','Antigens on RBCs','Antibodies in plasma','Donor&rsquo;s group'], rows:[
      ['A','A','anti-B','A, O'],
      ['B','B','anti-A','B, O'],
      ['AB','A, B','nil','AB, A, B, O'],
      ['O','nil','anti-A, B','O']
    ]},
    keyList: {title:'Remember: Blood Groups', items:[
      'O: no antigens → universal donor',
      'AB: no antibodies → universal recipient',
      'Rh+ve in about 80% of humans',
      'Erythroblastosis foetalis: Rh-ve mother, Rh+ve foetus (2nd pregnancy)'
    ]}
  },
  'clotting': {
    recap: [
      `<b>Coagulation</b> prevents excessive loss of blood after an injury or trauma`,
      `A clot (<b>coagulam</b>) is a network of <b>fibrin</b> threads trapping dead and damaged formed elements`,
      `<b>Thrombokinase</b> → prothrombin to <b>thrombin</b> → fibrinogen to <b>fibrin</b>; <b>calcium ions</b> are very important`,
      `<b>Tissue (interstitial) fluid</b> leaks out of capillaries, leaving the larger proteins and most formed elements behind`,
      `<b>Lymph</b>: colourless, has <b>lymphocytes</b>; fats are absorbed through lymph in the <b>lacteals</b>`
    ],
    sections: [
      {h:'What Is a Clot?', body:`Blood exhibits <b>coagulation or clotting</b> in response to an injury or trauma; this prevents <b>excessive loss of blood</b>. The dark reddish brown scum formed at a cut is a <b>clot or coagulam</b>, formed mainly of a network of threads called <b>fibrins</b> in which <b>dead and damaged formed elements</b> of blood are trapped.`},
      {h:'Cascade of Clotting', body:`Fibrins are formed from inactive <b>fibrinogens</b> by the enzyme <b>thrombin</b>. Thrombins are formed from another inactive plasma substance, <b>prothrombin</b>, by an enzyme complex, <b>thrombokinase</b>. Thrombokinase is formed by a series of linked enzymic reactions (<b>cascade process</b>) involving many factors present in plasma in an <b>inactive state</b>. An injury stimulates <b>platelets</b> to release factors that activate coagulation; factors from <b>injured tissues</b> can also start it. <b>Calcium ions</b> play a very important role in clotting.`},
      {h:'Tissue Fluid', body:`As blood passes through the <b>capillaries</b>, some <b>water</b> and many <b>small water soluble substances</b> move out into the spaces between cells, leaving the <b>larger proteins</b> and most of the <b>formed elements</b> in the vessels. This fluid is the <b>interstitial fluid or tissue fluid</b>. It has the <b>same mineral distribution</b> as plasma. Exchange of nutrients and gases between blood and cells always occurs <b>through this fluid</b>.`},
      {h:'Lymph and the Lymphatic System', body:`An elaborate network of vessels, the <b>lymphatic system</b>, collects the tissue fluid and drains it back to the <b>major veins</b>. The fluid in the lymphatic system is <b>lymph</b>, a <b>colourless</b> fluid containing specialised <b>lymphocytes</b> responsible for <b>immune responses</b>. Lymph is also a carrier for <b>nutrients and hormones</b>. <b>Fats</b> are absorbed through lymph in the <b>lacteals</b> of the intestinal villi.`}
    ],
    table: {title:'Blood vs Lymph', headers:['Feature','Blood','Lymph'], rows:[
      ['Colour','Red (haemoglobin in RBCs)','Colourless'],
      ['RBCs','Present','Absent'],
      ['Large proteins','Present','Mostly absent'],
      ['Cells','RBC, WBC, platelets','Mainly lymphocytes'],
      ['Flow','Closed vessels, pumped by heart','Lymphatic vessels to major veins'],
      ['Special role','Transport of gases','Fat absorption (lacteals), immunity']
    ]},
    keyList: {title:'Remember: Clotting & Lymph', items:[
      'Thrombokinase → thrombin → fibrin (from fibrinogen)',
      'Calcium ions are essential for clotting',
      'Tissue fluid: same minerals as plasma, fewer proteins',
      'Lymph drains into major veins; lacteals absorb fats'
    ]}
  },
  'pathways': {
    recap: [
      `Circulation is <b>open</b> (arthropods, molluscs) or <b>closed</b> (annelids, chordates)`,
      `Closed circulation is more advantageous: flow can be <b>more precisely regulated</b>`,
      `Fishes: <b>2-chambered</b> heart; amphibians and reptiles: <b>3-chambered</b>; crocodiles, birds, mammals: <b>4-chambered</b>`,
      `Fishes have <b>single circulation</b>; amphibians and reptiles have <b>incomplete double circulation</b>`,
      `Birds and mammals have <b>double circulation</b>, with no mixing of blood`
    ],
    sections: [
      {h:'Open and Closed Circulation', body:`Circulatory patterns are of two types, <b>open or closed</b>. The <b>open</b> system is present in <b>arthropods and molluscs</b>: blood pumped by the heart passes through large vessels into open spaces or body cavities called <b>sinuses</b>. <b>Annelids and chordates</b> have a <b>closed</b> system: blood always circulates through a closed network of vessels. The closed pattern is more advantageous because the flow can be <b>more precisely regulated</b>.`},
      {h:'Chambers of the Vertebrate Heart', body:`All vertebrates possess a <b>muscular chambered heart</b>. <b>Fishes</b> have a <b>2-chambered</b> heart with an atrium and a ventricle. <b>Amphibians and reptiles</b> (except crocodiles) have a <b>3-chambered</b> heart with two atria and a single ventricle. <b>Crocodiles, birds and mammals</b> possess a <b>4-chambered</b> heart with two atria and two ventricles.`},
      {h:'Single and Incomplete Double Circulation', body:`In <b>fishes</b> the heart pumps out <b>deoxygenated blood</b>, which is oxygenated by the gills and supplied to the body, and deoxygenated blood returns to the heart: <b>single circulation</b>. In <b>amphibians and reptiles</b>, the <b>left atrium</b> receives oxygenated blood from the gills, lungs or skin and the <b>right atrium</b> gets deoxygenated blood, but they <b>mix in the single ventricle</b>, which pumps out mixed blood: <b>incomplete double circulation</b>.`},
      {h:'Double Circulation', body:`In <b>birds and mammals</b>, oxygenated and deoxygenated blood received by the <b>left and right atria</b> passes to the ventricles of the <b>same sides</b>. The ventricles pump it out <b>without any mixing</b>, so two separate circulatory pathways are present: <b>double circulation</b>.`}
    ],
    table: {title:'Hearts and Circulation in Vertebrates', headers:['Animal','Heart chambers','Circulation'], rows:[
      ['Fishes','2 (1 atrium + 1 ventricle)','Single'],
      ['Amphibians','3 (2 atria + 1 ventricle)','Incomplete double'],
      ['Reptiles (except crocodiles)','3','Incomplete double'],
      ['Crocodiles','4','Double'],
      ['Birds','4','Double'],
      ['Mammals','4','Double']
    ]},
    keyList: {title:'Remember: Pathways', items:[
      'Open: arthropods, molluscs (sinuses) · closed: annelids, chordates',
      'Fish heart pumps only deoxygenated blood',
      'Crocodile is the reptile with a 4-chambered heart',
      'Mixing in the single ventricle = incomplete double circulation'
    ]}
  },
  'heart': {
    recap: [
      `Heart: <b>mesodermal</b>, in the thoracic cavity between the lungs, tilted to the left, size of a <b>clenched fist</b>`,
      `Protected by a double walled <b>pericardium</b> enclosing <b>pericardial fluid</b>`,
      `<b>Tricuspid</b> valve: right atrium to right ventricle; <b>bicuspid (mitral)</b> valve: left side; <b>semilunar</b> valves at the arteries`,
      `<b>Nodal tissue</b>: SAN, AVN, AV bundle (bundle of His) and <b>Purkinje fibres</b>`,
      `The <b>SAN</b> fires 70-75 action potentials per minute and is the <b>pacemaker</b>`
    ],
    sections: [
      {h:'Position and Chambers', body:`The human circulatory system (<b>blood vascular system</b>) has a muscular chambered <b>heart</b>, a network of closed branching <b>blood vessels</b> and <b>blood</b>. The heart is <b>mesodermally derived</b>, lies in the <b>thoracic cavity</b> between the two lungs, slightly tilted to the left, and has the size of a <b>clenched fist</b>. It is protected by a double walled membranous bag, the <b>pericardium</b>, enclosing the <b>pericardial fluid</b>. It has <b>two small upper atria</b> and <b>two larger lower ventricles</b>.`},
      {h:'Septa and Valves', body:`A thin muscular <b>inter-atrial septum</b> separates the atria, and a thick-walled <b>inter-ventricular septum</b> separates the ventricles. The atrium and ventricle of the same side are separated by a thick fibrous <b>atrio-ventricular septum</b>, which has an opening. The right opening is guarded by the <b>tricuspid valve</b> (three cusps) and the left by the <b>bicuspid or mitral valve</b>. The openings of the ventricles into the <b>pulmonary artery and aorta</b> have <b>semilunar valves</b>. Valves allow flow in <b>one direction only</b> and prevent backward flow.`},
      {h:'Nodal Tissue', body:`The entire heart is made of <b>cardiac muscles</b>; the ventricle walls are <b>much thicker</b> than the atria. A specialised musculature, the <b>nodal tissue</b>, is distributed in the heart (NCERT Fig. 15.2). The <b>sino-atrial node (SAN)</b> lies in the <b>right upper corner of the right atrium</b>. The <b>atrio-ventricular node (AVN)</b> lies in the <b>lower left corner of the right atrium</b>, close to the AV septum. The <b>AV bundle</b> runs from the AVN through the septa to the top of the inter-ventricular septum and divides into <b>right and left bundles</b>, which give rise to <b>Purkinje fibres</b> throughout the ventricles.`},
      {h:'The Pacemaker', body:`Nodal musculature can generate <b>action potentials without any external stimuli</b>; it is <b>autoexcitable</b>. The <b>SAN</b> can generate the <b>maximum number</b> of action potentials, <b>70-75 min<sup>&minus;1</sup></b>, and initiates and maintains the rhythmic contraction of the heart, so it is called the <b>pacemaker</b>. Our heart normally beats <b>70-75 times</b> a minute (average <b>72 beats min<sup>&minus;1</sup></b>).`}
    ],
    table: {title:'Parts of the Human Heart', headers:['Part','Location','Function'], rows:[
      ['Pericardium','Double walled bag around heart','Protection; holds pericardial fluid'],
      ['Tricuspid valve','Right atrium → right ventricle','Prevents backflow'],
      ['Bicuspid (mitral) valve','Left atrium → left ventricle','Prevents backflow'],
      ['Semilunar valves','Openings of pulmonary artery and aorta','Prevent backflow into ventricles'],
      ['SAN','Right upper corner of right atrium','Pacemaker (70-75 min<sup>&minus;1</sup>)'],
      ['AVN','Lower left corner of right atrium','Relays impulse to ventricles'],
      ['AV bundle, Purkinje fibres','Inter-ventricular septum, ventricle walls','Spread impulse in ventricles']
    ]},
    keyList: {title:'Remember: Heart', items:[
      'Inter-atrial septum thin; inter-ventricular septum thick',
      'Tricuspid on the right, bicuspid (mitral) on the left',
      'Nodal tissue is autoexcitable',
      'SAN = pacemaker; average 72 beats per minute'
    ]}
  },
  'cycle': {
    recap: [
      `<b>Cardiac cycle</b>: systole and diastole of both atria and ventricles, repeated <b>72 times a minute</b>; one cycle = <b>0.8 s</b>`,
      `Atrial systole increases flow into the ventricles by about <b>30 per cent</b>`,
      `<b>Stroke volume</b> about <b>70 mL</b>; <b>cardiac output</b> = stroke volume × heart rate ≈ <b>5 litres</b> per minute`,
      `<b>Lub</b>: closure of tricuspid and bicuspid valves; <b>dub</b>: closure of semilunar valves`,
      `ECG: <b>P-wave</b> atrial depolarisation, <b>QRS</b> ventricular depolarisation, <b>T-wave</b> ventricular repolarisation`
    ],
    sections: [
      {h:'Joint Diastole and Atrial Systole', body:`At first all four chambers are relaxed, in <b>joint diastole</b>. The tricuspid and bicuspid valves are <b>open</b>, so blood from the pulmonary veins and vena cava flows through the atria into the ventricles; the <b>semilunar valves are closed</b>. The <b>SAN</b> generates an action potential and both atria contract together (<b>atrial systole</b>), increasing the flow of blood into the ventricles by about <b>30 per cent</b>.`},
      {h:'Ventricular Systole and Diastole', body:`The action potential is conducted by the <b>AVN and AV bundle</b>, and the <b>bundle of His</b> transmits it through the ventricles, which contract (<b>ventricular systole</b>) while the atria relax. Rising pressure <b>closes the tricuspid and bicuspid valves</b> and then <b>forces open the semilunar valves</b>, so blood flows into the pulmonary artery and aorta. In <b>ventricular diastole</b> the pressure falls, the <b>semilunar valves close</b>, and then the AV valves are pushed open so blood moves again into the ventricles.`},
      {h:'Stroke Volume, Cardiac Output and Heart Sounds', body:`With <b>72 beats</b> per minute, one cardiac cycle lasts <b>0.8 seconds</b>. Each ventricle pumps about <b>70 mL</b> per cycle (<b>stroke volume</b>). <b>Stroke volume × heart rate = cardiac output</b>, the volume pumped by each ventricle per minute, about <b>5000 mL or 5 litres</b>; an <b>athlete</b> has a much higher cardiac output. The first heart sound <b>lub</b> is due to closure of the <b>tricuspid and bicuspid valves</b>; the second sound <b>dub</b> is due to closure of the <b>semilunar valves</b>. These sounds are of <b>clinical diagnostic</b> significance.`},
      {h:'Electrocardiogram (ECG)', body:`An <b>ECG</b> is a graphical representation of the <b>electrical activity</b> of the heart during a cardiac cycle, obtained with an <b>electro-cardiograph</b>. For a standard ECG the patient is connected with <b>three leads</b> (one to each wrist and to the left ankle). The <b>P-wave</b> is <b>depolarisation of the atria</b>, leading to atrial contraction. The <b>QRS complex</b> is <b>depolarisation of the ventricles</b>; contraction starts shortly after Q and marks the <b>beginning of systole</b>. The <b>T-wave</b> is <b>repolarisation</b> of the ventricles; its end marks the <b>end of systole</b>. Counting QRS complexes gives the <b>heart rate</b>, and any deviation in shape suggests an <b>abnormality</b> (NCERT Fig. 15.3).`}
    ],
    table: {title:'Waves of a Standard ECG', headers:['Wave','Represents','Result'], rows:[
      ['P-wave','Depolarisation of atria','Atrial contraction'],
      ['QRS complex','Depolarisation of ventricles','Ventricular contraction (systole begins after Q)'],
      ['T-wave','Repolarisation of ventricles','End of T-wave = end of systole'],
      ['Count of QRS','Beats in a given time','Heart rate']
    ]},
    keyList: {title:'Remember: Cardiac Cycle', items:[
      '72 cycles per minute, 0.8 s per cycle',
      'Stroke volume 70 mL × 72 ≈ 5 L cardiac output',
      'Lub = AV valves close; dub = semilunar valves close',
      'P atria · QRS ventricles depolarise · T ventricles repolarise'
    ]}
  },
  'circulation': {
    recap: [
      `Arteries and veins have three layers: <b>tunica intima, tunica media, tunica externa</b>; the media is thinner in veins`,
      `<b>Pulmonary circulation</b>: right ventricle → lungs → left atrium; <b>systemic circulation</b>: left ventricle → tissues → right atrium`,
      `<b>Hepatic portal system</b> carries blood from the intestine to the liver; <b>coronary system</b> supplies heart muscle`,
      `Heart is <b>myogenic</b>; the medulla moderates it through the <b>ANS</b> (sympathetic ↑, parasympathetic ↓)`,
      `Disorders: <b>hypertension</b> (140/90 or more), <b>CAD</b>, <b>angina</b>, <b>heart failure</b>`
    ],
    sections: [
      {h:'Blood Vessels', body:`Blood flows strictly by a fixed route through <b>arteries and veins</b>. Each has three layers: an inner lining of <b>squamous endothelium</b>, the <b>tunica intima</b>; a middle layer of <b>smooth muscle and elastic fibres</b>, the <b>tunica media</b>; and an external layer of <b>fibrous connective tissue</b> with collagen fibres, the <b>tunica externa</b>. The tunica media is <b>comparatively thin in veins</b> (NCERT Fig. 15.4).`},
      {h:'Pulmonary and Systemic Circulation', body:`The <b>right ventricle</b> pumps deoxygenated blood into the <b>pulmonary artery</b> to the lungs, and <b>pulmonary veins</b> carry oxygenated blood to the <b>left atrium</b>: <b>pulmonary circulation</b>. The <b>left ventricle</b> pumps oxygenated blood into the <b>aorta</b>; arteries, arterioles and capillaries take it to the tissues, and venules, veins and <b>vena cava</b> return deoxygenated blood to the <b>right atrium</b>: <b>systemic circulation</b>. A unique connection between the digestive tract and liver is the <b>hepatic portal system</b>; the <b>hepatic portal vein</b> carries blood from the <b>intestine to the liver</b>. A special <b>coronary system</b> circulates blood to and from the <b>cardiac musculature</b>.`},
      {h:'Regulation of Cardiac Activity', body:`Normal activities of the heart are <b>auto regulated</b> by the nodal tissue, so the heart is called <b>myogenic</b>. A special neural centre in the <b>medulla oblongata</b> moderates cardiac function through the <b>autonomic nervous system (ANS)</b>. <b>Sympathetic</b> signals <b>increase</b> the heart rate, strength of ventricular contraction and cardiac output. <b>Parasympathetic</b> signals <b>decrease</b> the heart rate, speed of conduction and cardiac output. <b>Adrenal medullary hormones</b> can also increase the cardiac output.`},
      {h:'Disorders of the Circulatory System', body:`<b>Hypertension</b>: blood pressure higher than normal (<b>120/80</b>; 120 mm Hg systolic, 80 mm Hg diastolic); repeated readings of <b>140/90</b> or higher show hypertension, which affects the heart, brain and kidney. <b>Coronary Artery Disease (CAD)</b>, or <b>atherosclerosis</b>: deposits of <b>calcium, fat, cholesterol and fibrous tissue</b> narrow the arteries supplying heart muscle. <b>Angina (angina pectoris)</b>: acute <b>chest pain</b> when not enough oxygen reaches the heart muscle. <b>Heart failure</b> (<b>congestive</b> heart failure): the heart does not pump effectively enough; it is <b>not the same</b> as cardiac arrest or a heart attack.`}
    ],
    table: {title:'Disorders of the Circulatory System', headers:['Disorder','Cause / feature','Note'], rows:[
      ['Hypertension','BP 140/90 or higher (normal 120/80)','Affects heart, brain, kidney'],
      ['Coronary artery disease','Calcium, fat, cholesterol, fibrous deposits narrow coronary arteries','Also called atherosclerosis'],
      ['Angina pectoris','Not enough O<sub>2</sub> to heart muscle','Acute chest pain'],
      ['Heart failure','Heart cannot pump enough blood','Congestion of lungs; not cardiac arrest'],
      ['Cardiac arrest','Heart stops beating','Different from heart failure'],
      ['Heart attack','Heart muscle suddenly damaged by poor blood supply','Different from heart failure']
    ]},
    keyList: {title:'Remember: Circulation', items:[
      'Tunica media is thinner in veins',
      'Hepatic portal vein: intestine → liver',
      'Sympathetic ↑ heart rate; parasympathetic ↓ heart rate',
      'Normal BP 120/80; hypertension ≥ 140/90'
    ]}
  }
};

module.exports = { topics, study };
