/* PU-I Ch15 — Body Fluids and Circulation: KCET practice, descriptive questions, board important, glossary,
   tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch15.html by the kit builder.
   Facts follow NCERT Class 11 Ch 15 (reprint 2026-27). */
const E='Easy', M='Medium', H='Hard';
const MM3='mm<sup>&minus;3</sup>';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'plasma': [
    ['recall',E,'The straw coloured fluid matrix of blood is:',['Plasma','Serum','Lymph','Tissue fluid'],'NCERT 15.1.1.'],
    ['recall',M,'The major plasma proteins are:',['Fibrinogen, globulins and albumins','Haemoglobin, myoglobin and actin','Insulin, glucagon and albumin','Fibrin, thrombin and heparin'],'NCERT.'],
    ['recall',M,'Plasma without clotting factors is:',['Serum','Lymph','Plasma protein','Tissue fluid'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'Fibrinogen clotting, globulins defense, albumins osmotic balance.',['A. Fibrinogen','B. Globulins','C. Albumins'],['i. Osmotic balance','ii. Clotting','iii. Defense']],
    ['statement',H,'Which of the following is/are correct?\n(i) Plasma forms about 55% of blood\n(ii) 6-8% of plasma is water\n(iii) Clotting factors are present in plasma in an inactive form',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'90-92% of plasma is water.'],
    ['recall',M,'Blood is a special connective tissue because it has:',['A fluid matrix with formed elements','Only cells and no matrix','Fibres but no cells','A solid matrix'],'NCERT 15.1.']
  ],
  'formed': [
    ['diagram',M,'In NCERT Fig. 15.1 (formed elements), the granulocyte marked ? that secretes histamine, serotonin and heparin',['Basophil','Neutrophil','Monocyte','B lymphocyte'],'Basophils take part in inflammatory reactions.'],
    ['recall',E,'Graveyard of RBCs is:',['Spleen','Liver','Bone marrow','Kidney'],'NCERT.'],
    ['recall',M,'The most abundant leucocytes are:',['Neutrophils','Lymphocytes','Eosinophils','Basophils'],'60-65%.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'Eosinophils allergy, monocytes phagocytic, platelets clotting.',['A. Eosinophils','B. Monocytes','C. Platelets'],['i. Phagocytic','ii. Coagulation','iii. Allergic reactions']],
    ['statement',H,'Which of the following is/are correct?\n(i) RBCs live about 120 days\n(ii) Lymphocytes are granulocytes\n(iii) Platelets are produced from megakaryocytes',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(i) and (ii) only'],'Lymphocytes are agranulocytes.'],
    ['recall',M,'Normal RBC count in an adult man is:',['5-5.5 million '+MM3,'6000-8000 '+MM3,'1.5-3.5 lakh '+MM3,'12-16 million '+MM3],'NCERT.']
  ],
  'groups': [
    ['recall',E,'A person with blood group O has:',['No antigens on RBCs','Antigens A and B','Antigen A only','No antibodies'],'Table 15.1.'],
    ['recall',M,'Universal recipient is blood group:',['AB','O','A','B'],'No antibodies in plasma.'],
    ['matching',M,'Match the blood group with antibodies in plasma:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'Table 15.1.',['A. Group A','B. Group AB','C. Group O'],['i. Anti-A and anti-B','ii. Anti-B','iii. Nil']],
    ['statement',H,'Which of the following is/are correct?\n(i) Rh antigen is found in nearly 80% of humans\n(ii) Erythroblastosis foetalis affects the first child most\n(iii) Anti-Rh antibodies are given to the mother after the first delivery',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Later children are affected.'],
    ['recall',M,'Erythroblastosis foetalis is due to:',['Rh incompatibility between mother and foetus','ABO mismatch in transfusion','Platelet deficiency','Vitamin deficiency'],'NCERT.'],
    ['recall',H,'Group B blood can be donated to persons of group:',['B and AB','A and AB','O and B','O only'],'Table 15.1 read in reverse.']
  ],
  'clotting': [
    ['recall',E,'Calcium ions are essential for:',['Blood clotting','Formation of lymph','Production of RBCs','Phagocytosis'],'NCERT.'],
    ['recall',M,'The enzyme that converts fibrinogen into fibrin is:',['Thrombin','Thrombokinase','Prothrombin','Pepsin'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 15.1.4 and 15.2.',['A. Thrombokinase','B. Lacteals','C. Lymph'],['i. Fat absorption','ii. Colourless fluid with lymphocytes','iii. Converts prothrombin to thrombin']],
    ['statement',H,'Which of the following is/are correct?\n(i) Tissue fluid has the same mineral distribution as plasma\n(ii) Lymph contains RBCs\n(iii) Lymph drains into major veins',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(i) and (ii) only'],'Lymph has no RBCs.'],
    ['recall',M,'Fats are absorbed in the intestinal villi through:',['Lacteals','Blood capillaries','Crypts','Brunner\'s glands'],'NCERT.'],
    ['recall',H,'Clotting is initiated by factors released from:',['Platelets and injured tissues','RBCs only','Plasma albumin','Lymph nodes only'],'NCERT.']
  ],
  'pathways': [
    ['recall',E,'Open circulatory system is present in:',['Arthropods and molluscs','Annelids and chordates','Birds','Fishes'],'NCERT.'],
    ['recall',M,'A 4-chambered heart is present in:',['Crocodiles, birds and mammals','Fishes','Amphibians','Lizards and snakes'],'NCERT.'],
    ['matching',M,'Match the animal with the type of circulation:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 15.3.',['A. Fish','B. Frog','C. Bird'],['i. Double','ii. Single','iii. Incomplete double']],
    ['statement',H,'Which of the following is/are correct?\n(i) Annelids have closed circulation\n(ii) Fish heart pumps oxygenated blood\n(iii) Amphibians pump mixed blood from the ventricle',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Fish heart pumps deoxygenated blood.'],
    ['recall',M,'In open circulation, blood flows into:',['Sinuses','Capillaries','Alveoli','Lymph nodes'],'NCERT.'],
    ['recall',H,'Closed circulation is advantageous because:',['Flow can be more precisely regulated','It needs less blood','It has no valves','Blood mixes freely'],'NCERT.']
  ],
  'heart': [
    ['diagram',M,'In NCERT Fig. 15.2 (section of human heart), the nodal tissue marked ? in the upper corner of the right atrium',['Sino-atrial node','Atrio-ventricular node','Bundle of His','Chordae tendinae'],'The SAN is the pacemaker.'],
    ['diagram',M,'In NCERT Fig. 15.2, the nodal mass marked ? in the lower left corner of the right atrium',['Atrio-ventricular node','Sino-atrial node','Purkinje fibres','Apex'],'The AVN passes the impulse to the AV bundle.'],
    ['diagram',M,'In NCERT Fig. 15.2, the band of nodal fibres marked ? running down the inter-ventricular septum',['Bundle of His','Chordae tendinae','Pulmonary veins','Vena cava'],'The AV bundle divides into right and left bundles.'],
    ['diagram',H,'In NCERT Fig. 15.2, the thread-like cords marked ? attached to the valve cusps in the right ventricle',['Chordae tendinae','Purkinje fibres','Bundle of His','Pulmonary artery'],'They hold the cusps of the AV valves.'],
    ['recall',M,'The valve between the left atrium and left ventricle is:',['Bicuspid (mitral)','Tricuspid','Semilunar','Eustachian'],'NCERT.'],
    ['statement',H,'Which of the following is/are correct?\n(i) The heart is mesodermal\n(ii) The inter-atrial septum is thick\n(iii) The SAN generates 70-75 action potentials per minute',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'The inter-ventricular septum is thick.']
  ],
  'cycle': [
    ['diagram',M,'In NCERT Fig. 15.3 (standard ECG), the wave marked ? after the QRS complex represents',['Repolarisation of ventricles','Depolarisation of atria','Depolarisation of ventricles','Closure of AV valves'],'It is the T-wave; its end marks the end of systole.'],
    ['recall',E,'Stroke volume is about:',['70 mL','5 L','700 mL','0.8 L'],'NCERT.'],
    ['recall',M,'Cardiac output in a healthy person is about:',['5 litres per minute','70 mL per minute','500 mL per minute','15 litres per minute'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 15.3.2-15.3.3.',['A. Lub','B. Dub','C. P-wave'],['i. Atrial depolarisation','ii. Closure of AV valves','iii. Closure of semilunar valves']],
    ['statement',H,'Which of the following is/are correct?\n(i) One cardiac cycle takes 0.8 s\n(ii) Atrial systole adds about 70% of ventricular filling\n(iii) Standard ECG uses three leads',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Atrial systole adds about 30%.'],
    ['recall',H,'Heart rate from an ECG is found by counting:',['QRS complexes in a given time','P-waves only','T-waves only','Leads attached'],'NCERT.']
  ],
  'circulation': [
    ['recall',E,'The hepatic portal vein carries blood from:',['Intestine to liver','Liver to heart','Heart to lungs','Kidney to liver'],'NCERT 15.4.'],
    ['recall',M,'The tunica media is thinner in:',['Veins','Arteries','Aorta','Pulmonary artery'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 15.6.',['A. Angina','B. Atherosclerosis','C. Hypertension'],['i. Coronary artery disease','ii. BP 140/90 or more','iii. Chest pain from low O<sub>2</sub> to heart']],
    ['statement',H,'Which of the following is/are correct?\n(i) Sympathetic nerves increase heart rate\n(ii) Parasympathetic nerves increase cardiac output\n(iii) Adrenal medullary hormones increase cardiac output',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Parasympathetic decreases cardiac output.'],
    ['recall',M,'Pulmonary veins carry:',['Oxygenated blood to the left atrium','Deoxygenated blood to the lungs','Oxygenated blood to the right atrium','Deoxygenated blood to the left atrium'],'NCERT.'],
    ['recall',H,'The human heart is myogenic because:',['It is auto regulated by nodal tissue','It is controlled only by nerves','It needs hormones to beat','It is made of skeletal muscle'],'NCERT 15.5.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'plasma': [
    [1,E,'What is serum?','Plasma without the clotting factors.'],
    [1,E,'Name the plasma protein needed for blood clotting.','Fibrinogen.'],
    [2,M,'What is the importance of plasma proteins?','Fibrinogen helps in clotting, globulins in defense mechanisms and albumins in osmotic balance.'],
    [2,M,'Why do we consider blood a connective tissue?','It consists of a fluid matrix, plasma, in which formed elements (RBCs, WBCs, platelets) are suspended; it connects and serves all body parts.'],
    [3,M,'Describe the composition of plasma.','Straw coloured, viscous fluid, about 55% of blood; 90-92% water, 6-8% proteins (fibrinogen, globulins, albumins); minerals Na<sup>+</sup>, Ca<sup>++</sup>, Mg<sup>++</sup>, HCO<sub>3</sub><sup>&minus;</sup>, Cl<sup>&minus;</sup>; glucose, amino acids, lipids in transit; inactive clotting factors.']
  ],
  'formed': [
    [1,E,'Which organ is called the graveyard of RBCs?','Spleen.'],
    [1,E,'Name the cells that produce platelets.','Megakaryocytes in the bone marrow.'],
    [2,M,'Name the granulocytes and agranulocytes.','Granulocytes: neutrophils, eosinophils, basophils. Agranulocytes: lymphocytes, monocytes.'],
    [2,M,'Give the functions of neutrophils and basophils.','Neutrophils (60-65%) are phagocytic and destroy foreign organisms. Basophils (0.5-1%) secrete histamine, serotonin and heparin and take part in inflammatory reactions.'],
    [5,H,'Name the formed elements of blood and give one major function of each.','RBCs: 5-5.5 million mm<sup>&minus;3</sup>, haemoglobin, transport of respiratory gases, life 120 days. WBCs: 6000-8000 mm<sup>&minus;3</sup>; neutrophils and monocytes phagocytic; basophils histamine, inflammation; eosinophils resist infection, allergy; lymphocytes (B and T) immune responses. Platelets: 1,50,000-3,50,000 mm<sup>&minus;3</sup>, from megakaryocytes, release clotting factors.']
  ],
  'groups': [
    [1,E,'Which blood group is the universal donor?','Group O.'],
    [1,E,'What is an antigen?','A chemical that can induce an immune response.'],
    [2,M,'Why is group AB called the universal recipient?','Its plasma has no anti-A or anti-B antibodies, so it can accept blood from AB, A, B and O.'],
    [3,M,'Explain ABO blood grouping with a table.','Based on antigens A and B on RBCs and natural antibodies in plasma: A (antigen A, anti-B, receives A, O); B (antigen B, anti-A, receives B, O); AB (A and B, nil, receives all); O (nil, anti-A and anti-B, receives O). Mismatch causes clumping of RBCs.'],
    [3,H,'What is erythroblastosis foetalis? How can it be avoided?','Rh incompatibility between an Rh-ve mother and Rh+ve foetus. At the first delivery the mother is exposed to Rh+ve blood and forms anti-Rh antibodies; in later pregnancies these enter the foetus and destroy its RBCs, causing anaemia and jaundice. Avoided by giving anti-Rh antibodies to the mother immediately after the first delivery.']
  ],
  'clotting': [
    [1,E,'Which ions are essential for blood clotting?','Calcium ions.'],
    [1,E,'Where are fats absorbed in the intestine?','Through lymph in the lacteals of the villi.'],
    [2,M,'Distinguish between blood and lymph.','Blood: red, has RBCs, WBCs, platelets and large proteins; transports gases. Lymph: colourless, no RBCs, few proteins, mainly lymphocytes; carries fats, nutrients, hormones and drains into major veins.'],
    [3,M,'Explain the mechanism of blood clotting.','Injury makes platelets and tissues release factors; a cascade forms thrombokinase; thrombokinase converts inactive prothrombin to thrombin; thrombin converts soluble fibrinogen to fibrin threads; fibrin network traps dead and damaged formed elements forming a clot; Ca<sup>++</sup> essential.'],
    [3,M,'How is tissue fluid formed? What is lymph?','As blood passes through capillaries, water and small water-soluble substances move into spaces between cells, leaving large proteins and most formed elements behind: tissue fluid, with the same minerals as plasma. The lymphatic system collects it as lymph, a colourless fluid with lymphocytes, and drains it into major veins.']
  ],
  'pathways': [
    [1,E,'Name the animals with open circulation.','Arthropods and molluscs.'],
    [1,E,'Which reptile has a 4-chambered heart?','Crocodile.'],
    [2,M,'Distinguish between open and closed circulation.','Open: blood pumped into open spaces (sinuses); arthropods, molluscs. Closed: blood always in a closed network of vessels; annelids, chordates; flow precisely regulated.'],
    [2,M,'What is meant by double circulation? Give its significance.','Two separate pathways, pulmonary and systemic, with no mixing of oxygenated and deoxygenated blood (birds, mammals). Tissues get fully oxygenated blood.'],
    [3,H,'Describe the evolutionary change in the pattern of heart among vertebrates.','Fishes: 2-chambered (1 atrium, 1 ventricle), pump deoxygenated blood: single circulation. Amphibians and reptiles (except crocodiles): 3-chambered (2 atria, 1 ventricle), mixing in ventricle: incomplete double circulation. Crocodiles, birds, mammals: 4-chambered (2 atria, 2 ventricles), no mixing: double circulation.']
  ],
  'heart': [
    [1,E,'Which valve guards the opening between the right atrium and right ventricle?','Tricuspid valve.'],
    [1,E,'Why is the SAN called the pacemaker?','It generates the maximum number of action potentials (70-75 per minute) and sets the rhythm of the heart.'],
    [2,M,'What is the significance of the AVN and AV bundle?','The AVN receives the impulse from the atria and passes it through the AV bundle (bundle of His), right and left bundles and Purkinje fibres to the ventricles, so the ventricles contract after the atria.'],
    [3,M,'Describe the valves of the human heart.','Tricuspid (three cusps) between right atrium and ventricle; bicuspid or mitral between left atrium and ventricle; semilunar valves at the openings of the pulmonary artery and aorta. They allow one-way flow and prevent backflow.'],
    [5,H,'Describe the structure of the human heart with a labelled diagram.','Draw NCERT Fig. 15.2. Mesodermal, in thoracic cavity between lungs, tilted left, size of clenched fist, pericardium with pericardial fluid; two atria and two ventricles; thin inter-atrial and thick inter-ventricular septa; AV septum with openings; tricuspid, bicuspid and semilunar valves; thick ventricle walls; nodal tissue: SAN (pacemaker), AVN, AV bundle, Purkinje fibres.']
  ],
  'cycle': [
    [1,E,'What is stroke volume?','Blood pumped by each ventricle in one cardiac cycle: about 70 mL.'],
    [1,E,'What does the QRS complex represent?','Depolarisation of the ventricles.'],
    [2,M,'Define cardiac cycle and cardiac output.','Cardiac cycle: the cyclically repeated sequence of systole and diastole of atria and ventricles (0.8 s). Cardiac output: volume pumped by each ventricle per minute = stroke volume × heart rate (about 5 L).'],
    [2,M,'Explain the heart sounds.','Lub: first sound, closure of tricuspid and bicuspid valves at the start of ventricular systole. Dub: second sound, closure of semilunar valves at the start of ventricular diastole. Both are of clinical importance.'],
    [3,H,'Draw a standard ECG and explain its waves.','Draw NCERT Fig. 15.3. P-wave: atrial depolarisation, atrial contraction. QRS: ventricular depolarisation; contraction starts after Q (start of systole). T-wave: ventricular repolarisation; end of T = end of systole. Counting QRS gives heart rate; shape changes indicate disease.']
  ],
  'circulation': [
    [1,E,'What is the hepatic portal system?','A vascular connection in which the hepatic portal vein carries blood from the intestine to the liver.'],
    [1,E,'What is angina pectoris?','Acute chest pain when not enough oxygen reaches the heart muscle.'],
    [2,M,'Why is the heart called myogenic?','Its normal activity is auto regulated by specialised muscle, the nodal tissue, without nerve stimulation.'],
    [3,M,'Explain the regulation of cardiac activity.','Heart is myogenic (nodal tissue). Medulla oblongata moderates it through the ANS: sympathetic signals increase heart rate, strength of contraction and cardiac output; parasympathetic signals decrease heart rate, speed of conduction and cardiac output; adrenal medullary hormones increase cardiac output.'],
    [5,H,'Explain double circulation in man with a schematic diagram.','Draw NCERT Fig. 15.4. Pulmonary: right ventricle → pulmonary artery → lungs (oxygenation) → pulmonary veins → left atrium. Systemic: left ventricle → aorta → arteries, arterioles, capillaries → tissues → venules, veins, vena cava → right atrium. Vessel layers: tunica intima, media (thin in veins), externa. Hepatic portal and coronary systems.']
  ]
};

/* ---------- Board important ---------- */
const board = {
  intro:'Chapter 15 carries <b>6 marks</b> in the 2026-27 I PUC blueprint: <b>one 1-mark</b> and <b>one 5-mark</b> question. Most frequent areas: <b>formed elements</b> and their functions, <b>ABO and Rh blood groups</b>, <b>clotting</b>, the <b>structure of the heart</b>, <b>cardiac cycle</b> and <b>ECG</b>, and <b>double circulation</b>. The labelled diagram of the <b>section of the human heart</b> (Fig. 15.2) is the most likely diagram, followed by the <b>standard ECG</b> (Fig. 15.3).',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'What is serum?', a:'Plasma without clotting factors.'},
      {q:'Name the graveyard of RBCs.', a:'Spleen.'},
      {q:'Which blood group is the universal donor?', a:'Group O.'},
      {q:'Name the pacemaker of the heart.', a:'Sino-atrial node (SAN).'},
      {q:'What is the duration of one cardiac cycle?', a:'0.8 seconds.'},
      {q:'What is stroke volume?', a:'About 70 mL of blood pumped by each ventricle per beat.'},
      {q:'What does the P-wave represent?', a:'Depolarisation of the atria.'},
      {q:'Name the most abundant WBCs.', a:'Neutrophils.'},
      {q:'Which ions are needed for clotting?', a:'Calcium ions.'},
      {q:'What is normal blood pressure?', a:'120/80 mm Hg.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Give the functions of plasma proteins.', a:'Fibrinogen: clotting; globulins: defense; albumins: osmotic balance.'},
      {q:'Distinguish between blood and lymph.', a:'Blood has RBCs and large proteins and carries gases; lymph is colourless, has lymphocytes, few proteins, absorbs fats.'},
      {q:'Why is the heart myogenic?', a:'It is auto regulated by nodal tissue.'},
      {q:'Explain lub and dub.', a:'Lub: AV valves close; dub: semilunar valves close.'},
      {q:'Distinguish between systole and diastole.', a:'Systole: contraction of a chamber; diastole: relaxation of a chamber.'},
      {q:'Distinguish between P-wave and T-wave.', a:'P: atrial depolarisation; T: ventricular repolarisation.'}
    ]},
    {label:'Short Answer II (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Explain blood clotting.', a:'Thrombokinase (cascade) → prothrombin to thrombin → fibrinogen to fibrin network trapping cells; Ca<sup>++</sup> essential; started by platelet and tissue factors.'},
      {q:'Explain ABO grouping with donor compatibility.', a:'NCERT Table 15.1 with antigens, antibodies and donor groups; O universal donor, AB universal recipient.'},
      {q:'Explain erythroblastosis foetalis.', a:'Rh-ve mother, Rh+ve foetus; sensitisation at first delivery; antibodies destroy foetal RBCs in later pregnancies; prevented by anti-Rh antibodies after the first delivery.'},
      {q:'Describe the evolution of the vertebrate heart.', a:'2-chambered fish (single), 3-chambered amphibians and reptiles (incomplete double), 4-chambered crocodiles, birds, mammals (double).'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Draw a labelled diagram of the section of the human heart and explain the conducting system.', a:'Fig. 15.2 with aorta, vena cava, pulmonary artery and veins, atria, ventricles, SAN, AVN, bundle of His, chordae tendinae, inter-ventricular septum, apex; SAN → AVN → AV bundle → right and left bundles → Purkinje fibres.'},
      {q:'Explain the cardiac cycle.', a:'Joint diastole, atrial systole (30% more filling), ventricular systole (AV valves close, semilunar open), ventricular diastole (semilunar close, AV open); 0.8 s; stroke volume 70 mL; cardiac output 5 L; lub and dub.'},
      {q:'Describe double circulation with a schematic diagram.', a:'Fig. 15.4; pulmonary and systemic routes; vessel layers; hepatic portal and coronary systems.'}
    ]}
  ],
  diagrams:[
    {title:'Section of a human heart (Fig. 15.2)', labels:'Aorta, vena cava, pulmonary artery, pulmonary veins, sino-atrial node, right atrium, atrio-ventricular node, chordae tendinae, right ventricle, left atrium, bundle of His, left ventricle, inter-ventricular septum, apex'},
    {title:'Standard ECG (Fig. 15.3)', labels:'P-wave, Q, R, S (QRS complex), T-wave'},
    {title:'Schematic plan of blood circulation (Fig. 15.4)', labels:'Lungs, pulmonary artery, pulmonary vein, RA, LA, RV, LV, vena cava, dorsal aorta, body parts, artery, vein, capillary, lumen, smooth muscle'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Blood','A special connective tissue of fluid plasma and formed elements.'],
  ['Plasma','Straw coloured, viscous fluid matrix of blood; about 55% of blood.'],
  ['Serum','Plasma without the clotting factors.'],
  ['Fibrinogen','Plasma protein needed for clotting; converted to fibrin by thrombin.'],
  ['Globulins','Plasma proteins mainly involved in defense mechanisms.'],
  ['Albumins','Plasma proteins that help in osmotic balance.'],
  ['Formed elements','Erythrocytes, leucocytes and platelets; about 45% of blood.'],
  ['Erythrocytes','Red blood cells; most abundant blood cells; carry haemoglobin.'],
  ['Haemoglobin','Red, iron containing complex protein in RBCs; transports respiratory gases.'],
  ['Spleen','Organ where old RBCs are destroyed; graveyard of RBCs.'],
  ['Leucocytes','White blood cells; nucleated, colourless, generally short lived.'],
  ['Granulocytes','WBCs with granules: neutrophils, eosinophils, basophils.'],
  ['Agranulocytes','WBCs without granules: lymphocytes and monocytes.'],
  ['Neutrophils','Most abundant (60-65%) phagocytic WBCs.'],
  ['Eosinophils','WBCs (2-3%) that resist infection; linked with allergy.'],
  ['Basophils','Least abundant WBCs (0.5-1%); secrete histamine, serotonin, heparin.'],
  ['Lymphocytes','WBCs (20-25%) of B and T types; immune responses.'],
  ['Monocytes','Phagocytic agranulocytes (6-8%).'],
  ['Platelets','Thrombocytes; cell fragments from megakaryocytes; help clotting.'],
  ['Megakaryocytes','Special bone marrow cells that produce platelets.'],
  ['Antigen','A chemical that can induce an immune response.'],
  ['Antibody','A protein produced in response to an antigen.'],
  ['Universal donor','Group O; RBCs carry no A or B antigen.'],
  ['Universal recipient','Group AB; plasma has no anti-A or anti-B antibody.'],
  ['Rh factor','Antigen similar to one in Rhesus monkeys, on RBCs of about 80% of humans.'],
  ['Erythroblastosis foetalis','Destruction of foetal RBCs by maternal anti-Rh antibodies (Rh-ve mother, Rh+ve foetus).'],
  ['Coagulation','Clotting of blood to prevent excessive blood loss.'],
  ['Thrombin','Enzyme that converts fibrinogen into fibrin.'],
  ['Prothrombin','Inactive plasma substance converted to thrombin.'],
  ['Thrombokinase','Enzyme complex formed by a cascade; converts prothrombin to thrombin.'],
  ['Fibrin','Threads forming the network of a clot.'],
  ['Tissue fluid','Interstitial fluid that leaks from capillaries into spaces between cells.'],
  ['Lymph','Colourless fluid of the lymphatic system with lymphocytes.'],
  ['Lacteals','Lymph vessels in intestinal villi that absorb fats.'],
  ['Open circulation','Blood flows into open spaces (sinuses); arthropods, molluscs.'],
  ['Closed circulation','Blood always flows in vessels; annelids, chordates.'],
  ['Single circulation','Blood passes the heart once per circuit; fishes.'],
  ['Incomplete double circulation','Two pathways but mixing in one ventricle; amphibians, reptiles.'],
  ['Double circulation','Separate pulmonary and systemic pathways with no mixing.'],
  ['Pericardium','Double walled bag around the heart with pericardial fluid.'],
  ['Tricuspid valve','Valve of three cusps between right atrium and right ventricle.'],
  ['Bicuspid (mitral) valve','Valve between left atrium and left ventricle.'],
  ['Semilunar valves','Valves at the openings of the pulmonary artery and aorta.'],
  ['Nodal tissue','Specialised cardiac musculature that generates and conducts impulses.'],
  ['Sino-atrial node (SAN)','Pacemaker in the right upper corner of the right atrium.'],
  ['Atrio-ventricular node (AVN)','Nodal mass in the lower left corner of the right atrium.'],
  ['Bundle of His','AV bundle of nodal fibres passing to the inter-ventricular septum.'],
  ['Purkinje fibres','Minute nodal fibres throughout the ventricular muscle.'],
  ['Autoexcitable','Able to generate action potentials without external stimuli.'],
  ['Systole','Contraction of a heart chamber.'],
  ['Diastole','Relaxation of a heart chamber.'],
  ['Cardiac cycle','Repeated sequence of systole and diastole of atria and ventricles; 0.8 s.'],
  ['Stroke volume','Blood pumped by each ventricle per beat; about 70 mL.'],
  ['Cardiac output','Stroke volume × heart rate; about 5 L per minute.'],
  ['Electrocardiogram (ECG)','Graph of the electrical activity of the heart during a cardiac cycle.'],
  ['Tunica intima','Inner squamous endothelium of a blood vessel.'],
  ['Tunica media','Middle layer of smooth muscle and elastic fibres; thin in veins.'],
  ['Tunica externa','Outer fibrous connective tissue with collagen fibres.'],
  ['Hepatic portal vein','Carries blood from the intestine to the liver.'],
  ['Coronary system','Vessels that supply blood to and from the heart muscle.'],
  ['Myogenic heart','Heart whose beat is started by its own muscle (nodal tissue).'],
  ['Hypertension','Blood pressure repeatedly 140/90 or higher.'],
  ['Atherosclerosis','Coronary artery disease: deposits narrow the coronary arteries.'],
  ['Angina pectoris','Acute chest pain due to inadequate O<sub>2</sub> to heart muscle.'],
  ['Heart failure','Heart not pumping effectively; congestive heart failure.']
];

/* ---------- Tree: 8 topics × 3 branches ---------- */
const tree = [
  {kingdom:'Blood & Plasma', groups:[
    {name:'Blood', detail:'Connective tissue: <b>plasma 55%</b> + formed elements 45%.'},
    {name:'Plasma', detail:'<b>90-92% water</b>, 6-8% proteins, minerals, glucose.'},
    {name:'Proteins', detail:'<b>Fibrinogen</b> clotting, <b>globulins</b> defense, <b>albumins</b> osmosis.'}]},
  {kingdom:'Formed Elements', groups:[
    {name:'RBCs', detail:'<b>5-5.5 million</b>, 120 days, <b>spleen</b> graveyard.'},
    {name:'WBCs', detail:'<b>6000-8000</b>; neutrophils most, <b>basophils least</b>.'},
    {name:'Platelets', detail:'From <b>megakaryocytes</b>; 1.5-3.5 lakh; clotting.'}]},
  {kingdom:'Blood Groups: ABO & Rh', groups:[
    {name:'ABO', detail:'Antigens <b>A, B</b> on RBCs; antibodies in plasma.'},
    {name:'Universal', detail:'<b>O donor</b>, <b>AB recipient</b>.'},
    {name:'Rh', detail:'80% Rh+ve; <b>erythroblastosis foetalis</b>.'}]},
  {kingdom:'Coagulation & Lymph', groups:[
    {name:'Clotting', detail:'Thrombokinase → <b>thrombin</b> → <b>fibrin</b>; Ca<sup>++</sup>.'},
    {name:'Tissue fluid', detail:'Leaks from capillaries; same <b>minerals</b> as plasma.'},
    {name:'Lymph', detail:'Colourless, <b>lymphocytes</b>; fats via <b>lacteals</b>.'}]},
  {kingdom:'Circulatory Pathways', groups:[
    {name:'Open vs closed', detail:'Open: <b>arthropods, molluscs</b>; closed: <b>annelids, chordates</b>.'},
    {name:'Heart chambers', detail:'Fish <b>2</b>, amphibians/reptiles <b>3</b>, crocodiles/birds/mammals <b>4</b>.'},
    {name:'Circulation', detail:'<b>Single</b>, <b>incomplete double</b>, <b>double</b>.'}]},
  {kingdom:'Human Heart', groups:[
    {name:'Structure', detail:'Mesodermal, <b>pericardium</b>, 2 atria + 2 ventricles.'},
    {name:'Valves', detail:'<b>Tricuspid</b> right, <b>bicuspid</b> left, <b>semilunar</b> at arteries.'},
    {name:'Nodal tissue', detail:'<b>SAN</b> pacemaker → AVN → bundle of His → Purkinje.'}]},
  {kingdom:'Cardiac Cycle & ECG', groups:[
    {name:'Cycle', detail:'<b>0.8 s</b>; atrial systole adds <b>30%</b>.'},
    {name:'Output', detail:'Stroke volume <b>70 mL</b> × 72 = <b>5 L</b>/min; lub, dub.'},
    {name:'ECG', detail:'<b>P</b> atria, <b>QRS</b> ventricles, <b>T</b> repolarisation.'}]},
  {kingdom:'Double Circulation, Regulation & Disorders', groups:[
    {name:'Routes', detail:'<b>Pulmonary</b> (RV → lungs → LA) and <b>systemic</b> (LV → body → RA).'},
    {name:'Regulation', detail:'<b>Myogenic</b>; medulla via ANS: sympathetic ↑, parasympathetic ↓.'},
    {name:'Disorders', detail:'<b>Hypertension</b>, CAD, <b>angina</b>, heart failure.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'RBC', organ:'Red bone marrow (formed)', purpose:'Transport of respiratory gases', structuralChange:'Biconcave, no nucleus', keyFeature:'5-5.5 million per mm<sup>3</sup>', example:'Destroyed in spleen after 120 days'},
  {name:'Neutrophil', organ:'Blood (granulocyte)', purpose:'Phagocytosis', structuralChange:'Nucleated, granular', keyFeature:'Most abundant WBC (60-65%)', example:'Destroys bacteria'},
  {name:'Eosinophil', organ:'Blood (granulocyte)', purpose:'Resists infection', structuralChange:'Nucleated, granular', keyFeature:'2-3% of WBCs', example:'Allergic reactions'},
  {name:'Basophil', organ:'Blood (granulocyte)', purpose:'Inflammatory reactions', structuralChange:'Nucleated, granular', keyFeature:'Least WBC (0.5-1%)', example:'Histamine, serotonin, heparin'},
  {name:'Lymphocyte', organ:'Blood and lymph (agranulocyte)', purpose:'Immune responses', structuralChange:'B and T types', keyFeature:'20-25% of WBCs', example:'Antibody-related immunity'},
  {name:'Monocyte', organ:'Blood (agranulocyte)', purpose:'Phagocytosis', structuralChange:'Nucleated, no granules', keyFeature:'6-8% of WBCs', example:'Engulfs foreign organisms'},
  {name:'Platelet', organ:'From megakaryocytes', purpose:'Clotting', structuralChange:'Cell fragment', keyFeature:'1,50,000-3,50,000 per mm<sup>3</sup>', example:'Low count: bleeding'},
  {name:'Plasma', organ:'Fluid part of blood', purpose:'Carries cells and solutes', structuralChange:'90-92% water', keyFeature:'About 55% of blood', example:'Has inactive clotting factors'},
  {name:'Lymph', organ:'Lymphatic vessels', purpose:'Drains tissue fluid; immunity', structuralChange:'Colourless, no RBCs', keyFeature:'Has lymphocytes', example:'Fat absorption in lacteals'},
  {name:'SAN', organ:'Right upper corner of right atrium', purpose:'Starts each heartbeat', structuralChange:'Nodal tissue', keyFeature:'70-75 action potentials per minute', example:'Pacemaker'},
  {name:'AVN', organ:'Lower left corner of right atrium', purpose:'Passes impulse to ventricles', structuralChange:'Nodal tissue', keyFeature:'Near AV septum', example:'Leads to bundle of His'},
  {name:'Tricuspid valve', organ:'Right AV opening', purpose:'Stops backflow into right atrium', structuralChange:'Three cusps', keyFeature:'Closes at lub', example:'Right side of heart'},
  {name:'Semilunar valves', organ:'Pulmonary artery and aorta', purpose:'Stop backflow into ventricles', structuralChange:'Half-moon cusps', keyFeature:'Close at dub', example:'Open in ventricular systole'},
  {name:'Artery', organ:'Carries blood away from heart', purpose:'Distributes blood', structuralChange:'Thick tunica media', keyFeature:'Three layers', example:'Aorta'},
  {name:'Vein', organ:'Carries blood to heart', purpose:'Returns blood', structuralChange:'Thin tunica media', keyFeature:'Three layers', example:'Vena cava'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Body Fluids and Circulation',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Draw NCERT <b>Fig. 15.2</b> (section of the human heart) from memory with all 14 labels and trace the impulse path in yellow: <b>SAN → AVN → bundle of His → Purkinje fibres</b>. It is the most likely 5-mark diagram.',
    'Make one card of <b>numbers</b> for formed elements: RBC 5-5.5 million, WBC 6000-8000, platelets 1.5-3.5 lakh per mm<sup>3</sup>, and the WBC percentages in the order <b>N 60-65 > L 20-25 > M 6-8 > E 2-3 > B 0.5-1</b>.',
    'Learn NCERT <b>Table 15.1</b> as a 4-row grid (antigen, antibody, donor) and practise reading it both ways: who can receive and who can donate.',
    'Write the <b>cardiac cycle</b> as a 4-step flow with the state of the AV and semilunar valves at each step, and link lub to AV valve closure and dub to semilunar valve closure.',
    'Practise the <b>ECG</b> sketch (P, QRS, T) and the double circulation plan (<b>Fig. 15.4</b>) with arrows; label pulmonary artery as deoxygenated and pulmonary vein as oxygenated.'
  ],
  neet:[
    'Number traps: cardiac cycle <b>0.8 s</b>, stroke volume <b>70 mL</b>, cardiac output <b>5 L</b>, atrial systole adds <b>30%</b>, SAN <b>70-75</b>/min, Hb <b>12-16 g</b>/100 ml, RBC life <b>120 days</b>, Rh+ve <b>80%</b>.',
    'Location traps: <b>both SAN and AVN are in the right atrium</b> (SAN upper right, AVN lower left); tricuspid on the right, <b>bicuspid (mitral) on the left</b>.',
    'Circulation traps: fish heart pumps <b>deoxygenated</b> blood; <b>crocodiles</b> are the reptiles with 4 chambers; <b>open circulation</b> = arthropods and molluscs; pulmonary artery carries deoxygenated blood.',
    'Regulation traps: heart is <b>myogenic</b>; medulla moderates through ANS; <b>sympathetic ↑</b>, <b>parasympathetic ↓</b>; heart failure ≠ cardiac arrest ≠ heart attack; <b>CAD = atherosclerosis</b>.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch15-assets/ncert-fig-15-*.jpg) */
const diagrams = [
  {key:'tier1', fig:'Section of a Human Heart', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Aorta, Vena cava, Pulmonary artery, Pulmonary veins, Sino-atrial node, Right atrium, Atrio-ventricular node, Chordae tendinae, Right ventricle, Left atrium, Bundle of His, Left ventricle, Interventricular septum, Apex', src:'ncert-fig-15-2.jpg', ncert:'Fig. 15.2'},
  {key:'tier1', fig:'Standard ECG', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'P-wave (atrial depolarisation), Q, R, S (QRS complex: ventricular depolarisation), T-wave (ventricular repolarisation)', src:'ncert-fig-15-3.jpg', ncert:'Fig. 15.3'},
  {key:'tier2', fig:'Schematic Plan of Blood Circulation in Human', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Lungs, Pulmonary artery, Pulmonary vein, RA, LA, RV, LV, Heart, Vena cava (great veins), Dorsal aorta, Body parts, Vein, Artery, Capillary, Lumen, Smooth muscle', src:'ncert-fig-15-4.jpg', ncert:'Fig. 15.4'},
  {key:'tier2', fig:'Formed Elements in Blood', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'RBC, Platelets, Eosinophil, Basophil, Neutrophil, Monocyte, T lymphocyte, B lymphocyte', src:'ncert-fig-15-1.jpg', ncert:'Fig. 15.1'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
