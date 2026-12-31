/* PU-I Ch17 — Locomotion and Movement: KCET practice, descriptive questions, board important,
   glossary, tree, compare matrix, study tips and the Important Diagrams list. Built into pu1-ch17.html by the kit builder.
   Facts follow NCERT Class 11 Ch 17 (reprint 2026-27). */
const E='Easy', M='Medium', H='Hard';
const CA='Ca<sup>++</sup>';

/* ---------- KCET: [format, difficulty, q, [correct, ...wrong], explanation, colA?, colB?] ---------- */
const kcet = {
  'types': [
    ['recall',E,'Amoeboid movement in human beings is shown by:',['Macrophages','Erythrocytes','Platelets','Skeletal muscle fibres'],'NCERT 17.1.'],
    ['recall',M,'Ciliary movement helps in the passage of ova through the:',['Female reproductive tract','Urinary tract','Blood vessels','Trachea'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 17.1.',['A. Leucocytes','B. Trachea','C. Limbs and jaws'],['i. Muscular movement','ii. Amoeboid movement','iii. Ciliary movement']],
    ['statement',H,'Which of the following is/are correct?\n(i) All locomotions are movements\n(ii) All movements are locomotions\n(iii) Hydra uses tentacles for locomotion',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'All movements are not locomotions.'],
    ['recall',M,'Pseudopodia are formed by:',['Streaming of protoplasm','Beating of cilia','Contraction of myofibrils','Flagella'],'NCERT.'],
    ['recall',H,'In Paramoecium, cilia help in the movement of food through the:',['Cytopharynx','Contractile vacuole','Macronucleus','Pellicle'],'NCERT 17 intro.']
  ],
  'muscle': [
    ['recall',E,'Muscles are derived from:',['Mesoderm','Ectoderm','Endoderm','Neural crest'],'NCERT 17.2.'],
    ['recall',M,'Striated, branched and involuntary muscles are:',['Cardiac muscles','Skeletal muscles','Visceral muscles','Smooth muscles of gut'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 17.2.',['A. Skeletal muscle','B. Visceral muscle','C. Cardiac muscle'],['i. Wall of alimentary canal','ii. Heart','iii. Body posture']],
    ['statement',H,'Which of the following is/are correct?\n(i) Visceral muscles are smooth\n(ii) Skeletal muscles are involuntary\n(iii) Muscles form 40-50% of adult body weight',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Skeletal muscles are voluntary.'],
    ['recall',M,'Which is NOT a property of muscles?',['Secretion','Excitability','Extensibility','Elasticity'],'NCERT.'],
    ['recall',E,'Voluntary muscles are:',['Skeletal muscles','Cardiac muscles','Visceral muscles','Smooth muscles'],'NCERT.']
  ],
  'fibre': [
    ['diagram',M,'In NCERT Fig. 17.1 (diagrammatic cross sectional view of a muscle), the plasma membrane marked ? that lines each muscle fibre',['Sarcolemma','Fascia','Sarcoplasmic reticulum','Neurilemma'],'NCERT 17.2.1.'],
    ['recall',M,'The common collagenous connective tissue layer that holds fascicles together is:',['Fascia','Sarcolemma','Perichondrium','Tendon sheath'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 17.2.1.',['A. I band','B. M line','C. Sarcomere'],['i. Between two Z lines','ii. Actin','iii. Holds thick filaments']],
    ['statement',H,'Which of the following is/are correct?\n(i) A muscle fibre is a syncitium\n(ii) The A band is isotropic\n(iii) The Z line bisects the I band',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'The A band is anisotropic.'],
    ['recall',E,'The functional unit of muscle contraction is:',['Sarcomere','Myofibril','Fascicle','Motor unit'],'NCERT.'],
    ['recall',H,'The central part of the thick filament not overlapped by thin filaments is the:',['H zone','I band','Z line','Sarcomere'],'NCERT.']
  ],
  'proteins': [
    ['diagram',M,'In NCERT Fig. 17.3a (actin filament), the complex protein marked ? present at regular intervals on tropomyosin',['Troponin','Myosin','G actin','Meromyosin'],'NCERT 17.2.1.'],
    ['recall',M,'F actin is a polymer of:',['G actin','Meromyosin','Troponin','Tropomyosin'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 17.2.1.',['A. HMM','B. LMM','C. Troponin'],['i. Tail of meromyosin','ii. Masks binding sites on actin','iii. Head and short arm']],
    ['statement',H,'Which of the following is/are correct?\n(i) The myosin head is an ATPase\n(ii) Tropomyosin is a part of the thick filament\n(iii) Each actin filament has two F actins',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Tropomyosin is in the thin filament.'],
    ['recall',E,'The monomeric proteins of the thick filament are:',['Meromyosins','G actins','Troponins','Tropomyosins'],'NCERT.'],
    ['recall',H,'The globular head of myosin has binding sites for:',['ATP and actin','Troponin and Ca<sup>++</sup>','Tropomyosin and ATP','Z line and M line'],'NCERT.']
  ],
  'contraction': [
    ['diagram',M,'In NCERT Fig. 17.5 (sliding filament theory), the band marked ? whose length decreases as the muscle contracts',['I band','A band','Z line','M line'],'NCERT 17.2.2.'],
    ['recall',M,'The neurotransmitter released at the motor-end plate is:',['Acetylcholine','Noradrenaline','Dopamine','Glycine'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 17.2.2.',['A. Ca<sup>++</sup>','B. New ATP','C. Lactic acid'],['i. Fatigue','ii. Binds troponin','iii. Breaks cross bridge']],
    ['statement',H,'Which of the following is/are correct?\n(i) Red fibres are aerobic muscles\n(ii) The A band shortens during contraction\n(iii) White fibres have more sarcoplasmic reticulum',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'The A band retains its length.'],
    ['recall',E,'Muscle contraction is explained by the:',['Sliding filament theory','Pressure flow theory','Lock and key theory','Counter current theory'],'NCERT.'],
    ['recall',H,'Relaxation of a muscle fibre occurs when Ca<sup>++</sup> is:',['Pumped back to the sarcoplasmic cisternae','Released into the sarcoplasm','Bound to myosin heads','Bound to troponin'],'NCERT.']
  ],
  'axial': [
    ['diagram',M,'In NCERT Fig. 17.6 (diagrammatic view of human skull), the U-shaped bone marked ? at the base of the buccal cavity',['Hyoid bone','Mandible','Maxilla','Zygomatic bone'],'NCERT 17.3.'],
    ['recall',M,'The number of bones in the axial skeleton is:',['80','126','206','22'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 17.3.',['A. Cranial bones','B. Thoracic vertebrae','C. Lumbar vertebrae'],['i. 12','ii. 5','iii. 8']],
    ['statement',H,'Which of the following is/are correct?\n(i) The first 7 pairs of ribs are true ribs\n(ii) The 11th and 12th pairs are vertebrochondral ribs\n(iii) The human skull is dicondylic',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'11th and 12th pairs are floating ribs.'],
    ['recall',E,'The ear ossicles are:',['Malleus, incus and stapes','Atlas, axis and sacrum','Hyoid, mandible and maxilla','Ilium, ischium and pubis'],'NCERT.'],
    ['recall',H,'Each rib is bicephalic because it has:',['Two articulation surfaces at its dorsal end','Two heads at the sternum','Two curvatures','Two cartilages'],'NCERT.']
  ],
  'appendicular': [
    ['diagram',M,'In NCERT Fig. 17.10 (right pelvic girdle and lower limb bones), the cup shaped bone marked ? covering the knee ventrally',['Patella','Tibia','Fibula','Femur'],'NCERT 17.3.2.'],
    ['recall',M,'The number of tarsals in each foot is:',['7','8','5','14'],'NCERT.'],
    ['matching',M,'Match Column I with Column II:',['A-ii, B-iii, C-i','A-i, B-ii, C-iii','A-iii, B-i, C-ii','A-ii, B-i, C-iii'],'NCERT 17.3.2.',['A. Glenoid cavity','B. Acetabulum','C. Acromion'],['i. Articulates with clavicle','ii. Head of humerus','iii. Thigh bone']],
    ['statement',H,'Which of the following is/are correct?\n(i) Each limb has 30 bones\n(ii) The clavicle has two curvatures\n(iii) The scapula lies between the 8th and 12th ribs',['(i) and (ii) only','(iii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Scapula lies between the 2nd and 7th ribs.'],
    ['recall',E,'The longest bone in the human body is:',['Femur','Tibia','Humerus','Radius'],'NCERT.'],
    ['recall',H,'Each coxal bone is formed by the fusion of:',['Ilium, ischium and pubis','Clavicle and scapula','Sacrum and coccyx','Tibia and fibula'],'NCERT.']
  ],
  'joints': [
    ['diagram',M,'In NCERT Fig. 17.9 (right pectoral girdle and upper arm), the triangular flat bone marked ? whose glenoid cavity forms the shoulder joint with the humerus',['Scapula','Clavicle','Sternum','Ulna'],'NCERT 17.3.2, 17.4.'],
    ['recall',M,'The joint between atlas and axis is a:',['Pivot joint','Hinge joint','Saddle joint','Gliding joint'],'NCERT 17.4.'],
    ['matching',M,'Match Column I with Column II:',['A-iii, B-i, C-ii','A-i, B-ii, C-iii','A-ii, B-iii, C-i','A-iii, B-ii, C-i'],'NCERT 17.5.',['A. Gout','B. Tetany','C. Myasthenia gravis'],['i. Low Ca<sup>++</sup>','ii. Neuromuscular junction','iii. Uric acid crystals']],
    ['statement',H,'Which of the following is/are correct?\n(i) Fibrous joints do not allow any movement\n(ii) Knee joint is a ball and socket joint\n(iii) Synovial joints have a fluid filled cavity',['(i) and (iii) only','(ii) only','(i), (ii) and (iii)','(ii) and (iii) only'],'Knee joint is a hinge joint.'],
    ['recall',E,'Joints between adjacent vertebrae are:',['Cartilaginous joints','Fibrous joints','Pivot joints','Hinge joints'],'NCERT.'],
    ['recall',H,'Age-related disorder with decreased bone mass, often due to low estrogen, is:',['Osteoporosis','Arthritis','Gout','Muscular dystrophy'],'NCERT 17.5.']
  ]
};

/* ---------- Descriptive: [marks, difficulty, question, answer] ---------- */
const desc = {
  'types': [
    [1,E,'What is locomotion?','Voluntary movement resulting in a change of place or location.'],
    [1,E,'Name the cells of blood that show amoeboid movement.','Macrophages and leucocytes.'],
    [2,M,'Distinguish between movement and locomotion.','Movement: any change in position of a part or cell; locomotion: voluntary movement changing the place of the organism. All locomotions are movements but not vice versa.'],
    [2,M,'Where does ciliary movement occur in humans? Give its role.','In tubular organs lined by ciliated epithelium: trachea (removes dust) and female reproductive tract (passage of ova).'],
    [3,M,'Describe the types of movement shown by human cells.','Amoeboid (macrophages, leucocytes; pseudopodia, microfilaments), ciliary (trachea, oviduct) and muscular (limbs, jaws, tongue); locomotion needs muscular, skeletal and neural coordination.']
  ],
  'muscle': [
    [1,E,'Name the origin of muscle tissue.','Mesodermal.'],
    [1,E,'Which muscles are striated and involuntary?','Cardiac muscles.'],
    [2,M,'List the special properties of muscles.','Excitability, contractility, extensibility and elasticity.'],
    [2,M,'Why are visceral muscles called smooth and involuntary?','They show no striations and are not under voluntary control of the nervous system.'],
    [3,M,'Distinguish between skeletal, visceral and cardiac muscles.','Skeletal: striated, voluntary, attached to bones; visceral: smooth, involuntary, hollow organs; cardiac: striated, branched, involuntary, heart.']
  ],
  'fibre': [
    [1,E,'What is a sarcomere?','Portion of a myofibril between two successive Z lines; functional unit of contraction.'],
    [1,E,'What is sarcolemma?','The plasma membrane of a muscle fibre.'],
    [2,M,'Why is a muscle fibre called a syncitium? What stores Ca<sup>++</sup> in it?','It has many nuclei in its sarcoplasm; the sarcoplasmic reticulum stores Ca<sup>++</sup>.'],
    [2,M,'Distinguish between the A band and the I band.','A band: dark, anisotropic, has myosin (thick filaments); I band: light, isotropic, has actin (thin filaments).'],
    [3,H,'Describe the structure of a sarcomere with a diagram.','Fig. 17.2; Z lines at both ends bisecting I bands; A band in the centre with M line; H zone where thin filaments do not overlap.']
  ],
  'proteins': [
    [1,E,'What is F actin made of?','Polymer of G (globular) actins.'],
    [1,E,'What is the cross arm?','Head and short arm (HMM) of meromyosin projecting from the thick filament.'],
    [2,M,'Name the proteins of the thin filament.','Two F actins, two tropomyosin filaments and troponin.'],
    [2,M,'Distinguish between HMM and LMM.','HMM: globular head with short arm (cross arm); LMM: tail of meromyosin.'],
    [3,H,'Describe the structure of actin and myosin filaments.','Fig. 17.3; actin: two F actins of G actin, tropomyosin, troponin masking myosin sites; myosin: meromyosins with HMM head (ATPase, ATP and actin sites) and LMM tail.']
  ],
  'contraction': [
    [1,E,'Name the neurotransmitter at the neuromuscular junction.','Acetylcholine.'],
    [1,E,'What causes muscle fatigue?','Accumulation of lactic acid from anaerobic breakdown of glycogen.'],
    [2,M,'What is a motor unit? What is the motor-end plate?','A motor neuron with the muscle fibres it supplies; the junction between motor neuron and sarcolemma (neuromuscular junction).'],
    [2,M,'Distinguish between red and white muscle fibres.','Red: much myoglobin, many mitochondria, aerobic; white: little myoglobin, few mitochondria, more SR, anaerobic.'],
    [5,H,'Explain the mechanism of muscle contraction by the sliding filament theory.','Fig. 17.4, 17.5; CNS signal → acetylcholine → action potential → Ca<sup>++</sup> released → binds troponin → sites unmasked → ATP hydrolysis → cross bridge → actin pulled to centre → sarcomere shortens (I band shortens, A band same) → ADP + Pi released → new ATP breaks bridge → Ca<sup>++</sup> pumped back → relaxation.']
  ],
  'axial': [
    [1,E,'How many bones are there in the human skull?','22 (8 cranial and 14 facial).'],
    [1,E,'What are floating ribs?','11th and 12th pairs of ribs not connected ventrally.'],
    [2,M,'Write the vertebral formula of humans.','Cervical 7, thoracic 12, lumbar 5, sacral 1 (fused), coccygeal 1 (fused): 26 vertebrae.'],
    [2,M,'Distinguish between true, false and floating ribs.','True (1-7): joined to sternum by hyaline cartilage; false (8-10): joined to 7th rib; floating (11-12): not joined ventrally.'],
    [3,M,'Describe the human skull.','22 bones: 8 cranial (protect brain), 14 facial; U-shaped hyoid; ear ossicles malleus, incus, stapes; dicondylic (two occipital condyles).']
  ],
  'appendicular': [
    [1,E,'Name the longest bone of the body.','Femur.'],
    [1,E,'What is the patella?','Cup shaped bone covering the knee ventrally (knee cap).'],
    [2,M,'Name the bones of the fore limb with their number.','Humerus 1, radius 1, ulna 1, carpals 8, metacarpals 5, phalanges 14: total 30.'],
    [2,M,'What is the glenoid cavity and acetabulum?','Glenoid cavity: depression of scapula for head of humerus (shoulder joint); acetabulum: cavity of coxal bone for thigh bone.'],
    [3,M,'Describe the pectoral and pelvic girdles.','Pectoral: clavicle (collar bone, two curvatures) + scapula (triangular, 2nd-7th ribs; spine, acromion, glenoid cavity); pelvic: two coxal bones of ilium, ischium, pubis; acetabulum; pubic symphysis with fibrous cartilage.']
  ],
  'joints': [
    [1,E,'Name the joint between atlas and axis.','Pivot joint.'],
    [1,E,'What causes gout?','Accumulation of uric acid crystals in joints.'],
    [2,M,'Distinguish between fibrous and cartilaginous joints.','Fibrous: no movement, e.g., skull sutures; cartilaginous: limited movement, bones joined by cartilage, e.g., between vertebrae.'],
    [2,M,'What is myasthenia gravis?','Autoimmune disorder of the neuromuscular junction causing fatigue, weakening and paralysis of skeletal muscle.'],
    [5,H,'Describe the types of joints with examples and name four disorders of the muscular and skeletal system.','Fibrous (sutures), cartilaginous (vertebrae), synovial: ball and socket (humerus-pectoral girdle), hinge (knee), pivot (atlas-axis), gliding (carpals), saddle (carpal-metacarpal of thumb); disorders: myasthenia gravis, muscular dystrophy, tetany, arthritis, osteoporosis, gout.']
  ]
};

/* ---------- Board important ---------- */
const board = {
  intro:'Chapter 17 carries <b>6 marks</b> in the 2026-27 I PUC blueprint: <b>one 1-mark</b> and <b>one 5-mark</b> question. Most frequent areas: <b>types of muscles</b>, the <b>structure of a sarcomere</b>, <b>actin and myosin</b>, the <b>sliding filament mechanism</b>, <b>red and white fibres</b>, the <b>number of bones</b> in the skull, vertebral column, ribs and limbs, <b>types of joints</b> and the <b>disorders</b>. The labelled diagram of the <b>sarcomere</b> (Fig. 17.2b) is the most likely diagram, followed by <b>actin and myosin</b> (Fig. 17.3).',
  parts:[
    {label:'Very Short Answer (VSA — 1 Mark Each)', marks:1, items:[
      {q:'What is locomotion?', a:'Voluntary movement that changes place or location.'},
      {q:'Name the functional unit of contraction.', a:'Sarcomere.'},
      {q:'Where is Ca<sup>++</sup> stored in a muscle fibre?', a:'Sarcoplasmic reticulum.'},
      {q:'What is F actin made of?', a:'Polymer of G actins.'},
      {q:'Name the neurotransmitter at the neuromuscular junction.', a:'Acetylcholine.'},
      {q:'How many bones are present in the human skeleton?', a:'206.'},
      {q:'Name the ear ossicles.', a:'Malleus, incus and stapes.'},
      {q:'What is the knee cap called?', a:'Patella.'},
      {q:'Name the joint between atlas and axis.', a:'Pivot joint.'},
      {q:'What is tetany?', a:'Rapid spasms in muscle due to low Ca<sup>++</sup> in body fluid.'}
    ]},
    {label:'Short Answer I (SA-I — 2 Marks Each)', marks:2, items:[
      {q:'Distinguish between movement and locomotion.', a:'Movement: change in position of a part or cell; locomotion: voluntary movement changing place. All locomotions are movements, not vice versa.'},
      {q:'Distinguish between skeletal and visceral muscles.', a:'Skeletal: striated, voluntary, attached to bones; visceral: smooth, involuntary, in walls of hollow organs.'},
      {q:'Distinguish between red and white muscle fibres.', a:'Red: rich in myoglobin and mitochondria, aerobic; white: little myoglobin, few mitochondria, much SR, anaerobic.'},
      {q:'What are true, false and floating ribs?', a:'True: 1-7 pairs joined to sternum; false (vertebrochondral): 8-10 joined to 7th rib; floating: 11-12 not joined ventrally.'},
      {q:'What is the role of Ca<sup>++</sup> in muscle contraction?', a:'Ca<sup>++</sup> binds troponin and removes the masking of active sites on actin, allowing cross bridges to form.'},
      {q:'Name the bones of the pelvic girdle.', a:'Two coxal bones, each of ilium, ischium and pubis; they meet at the pubic symphysis.'}
    ]},
    {label:'Short Answer II (SA-II — 3 Marks Each)', marks:3, items:[
      {q:'Describe the structure of actin and myosin filaments.', a:'Actin: two F actins (G actin polymer), tropomyosin, troponin masking sites; myosin: meromyosins, HMM head with ATPase and actin site, LMM tail.'},
      {q:'Describe the vertebral column.', a:'26 vertebrae: cervical 7, thoracic 12, lumbar 5, sacral 1, coccygeal 1; neural canal for spinal cord; atlas first; protects spinal cord, supports head.'},
      {q:'Explain the synovial joints with examples.', a:'Fluid filled synovial cavity, considerable movement: ball and socket (humerus-pectoral girdle), hinge (knee), pivot (atlas-axis), gliding (carpals), saddle (thumb).'},
      {q:'Write notes on myasthenia gravis, muscular dystrophy and gout.', a:'Myasthenia gravis: autoimmune, neuromuscular junction; muscular dystrophy: genetic, progressive degeneration; gout: uric acid crystals in joints.'}
    ]},
    {label:'Long Answer (LA — 5 Marks Each)', marks:5, items:[
      {q:'Draw a labelled diagram of a sarcomere and explain the sliding filament theory.', a:'Fig. 17.2b, 17.5; Z line, A band, I band, H zone; Ca<sup>++</sup>, troponin, cross bridge, I band shortens, A band unchanged.'},
      {q:'Describe the mechanism of muscle contraction.', a:'Fig. 17.4; motor neuron → acetylcholine → action potential → Ca<sup>++</sup> → troponin → cross bridge with ATP → sliding → new ATP breaks bridge → relaxation.'},
      {q:'Describe the human axial skeleton.', a:'80 bones: skull 22 + hyoid + ear ossicles, vertebral column 26, sternum, 12 pairs of ribs; rib cage; Fig. 17.6-17.8.'}
    ]}
  ],
  diagrams:[
    {title:'Diagrammatic representation of a sarcomere (Fig. 17.2b)', labels:'Z line, A band, I band, H zone, sarcomere, thick filament, thin filament'},
    {title:'Actin (thin) filament and myosin monomer (meromyosin) (Fig. 17.3)', labels:'Troponin, tropomyosin, F actin, head, cross arm, actin binding sites, ATP binding sites'},
    {title:'Stages in cross bridge formation, rotation of head and breaking of cross bridge (Fig. 17.4)', labels:'Actin filament, myosin filament, cross bridge, myosin head, ATP, ADP, P, sliding/rotation'}
  ]
};

/* ---------- Glossary ---------- */
const glossary = [
  ['Movement','Change in position of a body part or cell; a significant feature of living beings.'],
  ['Locomotion','Voluntary movement that results in a change of place or location.'],
  ['Amoeboid movement','Movement by pseudopodia formed by streaming of protoplasm; macrophages, leucocytes.'],
  ['Pseudopodia','Temporary projections of protoplasm used in amoeboid movement.'],
  ['Ciliary movement','Movement by coordinated beating of cilia; trachea, female reproductive tract.'],
  ['Flagellar movement','Movement by flagella; sperm, sponge canal system, Euglena.'],
  ['Muscle','Specialised contractile tissue of mesodermal origin; 40-50% of adult body weight.'],
  ['Excitability','Ability of muscle to respond to a stimulus.'],
  ['Contractility','Ability of muscle to shorten.'],
  ['Skeletal muscle','Striated, voluntary muscle attached to the skeleton.'],
  ['Visceral muscle','Smooth, non-striated, involuntary muscle in walls of hollow organs.'],
  ['Cardiac muscle','Striated, branched, involuntary muscle of the heart.'],
  ['Fascicle','Muscle bundle containing many muscle fibres.'],
  ['Fascia','Collagenous connective tissue layer holding fascicles together.'],
  ['Sarcolemma','Plasma membrane of a muscle fibre.'],
  ['Sarcoplasm','Cytoplasm of a muscle fibre.'],
  ['Syncitium','A cell with many nuclei in a common cytoplasm; the muscle fibre.'],
  ['Sarcoplasmic reticulum','Endoplasmic reticulum of a muscle fibre; stores Ca<sup>++</sup>.'],
  ['Myofibril','Parallel contractile filaments in the sarcoplasm; also called myofilaments.'],
  ['I band','Light, isotropic band containing actin.'],
  ['A band','Dark, anisotropic band containing myosin.'],
  ['Z line','Elastic fibre bisecting the I band; thin filaments attached to it.'],
  ['M line','Thin fibrous membrane holding thick filaments in the middle of the A band.'],
  ['H zone','Central part of thick filaments not overlapped by thin filaments.'],
  ['Sarcomere','Portion of a myofibril between two successive Z lines; functional unit of contraction.'],
  ['Actin','Protein of thin filaments; two F actins helically wound.'],
  ['G actin','Globular monomer that polymerises into F actin.'],
  ['Tropomyosin','Protein filaments running along F actin.'],
  ['Troponin','Complex protein on tropomyosin; masks myosin-binding sites at rest.'],
  ['Myosin','Protein of thick filaments, made of meromyosins.'],
  ['Meromyosin','Monomer of myosin with HMM (head and short arm) and LMM (tail).'],
  ['Cross arm','HMM part of meromyosin projecting from the thick filament; head is an ATPase.'],
  ['Sliding filament theory','Contraction by sliding of thin filaments over thick filaments.'],
  ['Motor unit','A motor neuron and the muscle fibres connected to it.'],
  ['Neuromuscular junction','Junction between a motor neuron and the sarcolemma; motor-end plate.'],
  ['Acetylcholine','Neurotransmitter released at the neuromuscular junction.'],
  ['Cross bridge','Binding of the myosin head with the active site on actin.'],
  ['Fatigue','Tiredness of muscle due to lactic acid accumulation.'],
  ['Myoglobin','Red oxygen-storing pigment of muscle.'],
  ['Red fibres','Aerobic muscle fibres rich in myoglobin and mitochondria.'],
  ['White fibres','Anaerobic muscle fibres with little myoglobin and much sarcoplasmic reticulum.'],
  ['Axial skeleton','80 bones along the main axis: skull, vertebral column, sternum, ribs.'],
  ['Cranium','Part of skull formed by 8 cranial bones; protects the brain.'],
  ['Hyoid','Single U-shaped bone at the base of the buccal cavity.'],
  ['Ear ossicles','Malleus, incus and stapes in each middle ear.'],
  ['Dicondylic skull','Skull articulating with the vertebral column by two occipital condyles.'],
  ['Neural canal','Central hollow of a vertebra through which the spinal cord passes.'],
  ['Atlas','First vertebra; articulates with the occipital condyles.'],
  ['Sternum','Flat bone on the ventral midline of the thorax.'],
  ['Bicephalic','Having two articulation surfaces; said of ribs.'],
  ['True ribs','First 7 pairs, attached to sternum by hyaline cartilage.'],
  ['Vertebrochondral ribs','False ribs, 8th-10th pairs, joined to the 7th rib.'],
  ['Floating ribs','11th and 12th pairs, not connected ventrally.'],
  ['Rib cage','Thoracic vertebrae, ribs and sternum together.'],
  ['Appendicular skeleton','Bones of the limbs with their girdles.'],
  ['Femur','Thigh bone; the longest bone of the body.'],
  ['Patella','Cup shaped knee cap covering the knee ventrally.'],
  ['Clavicle','Long slender bone with two curvatures; collar bone.'],
  ['Scapula','Large triangular flat bone between the 2nd and 7th ribs.'],
  ['Acromion','Flat expanded process of the spine of scapula; articulates with clavicle.'],
  ['Glenoid cavity','Depression of scapula for the head of humerus; shoulder joint.'],
  ['Coxal bone','Bone of pelvic girdle formed by fusion of ilium, ischium and pubis.'],
  ['Acetabulum','Cavity of coxal bone to which the thigh bone articulates.'],
  ['Pubic symphysis','Ventral meeting of the two pelvic halves with fibrous cartilage.'],
  ['Joint','Point of contact between bones, or bones and cartilages; acts as a fulcrum.'],
  ['Fibrous joint','Joint allowing no movement; skull sutures.'],
  ['Cartilaginous joint','Joint with cartilage between bones; limited movement; vertebrae.'],
  ['Synovial joint','Joint with a fluid filled synovial cavity; considerable movement.'],
  ['Myasthenia gravis','Autoimmune disorder of the neuromuscular junction.'],
  ['Muscular dystrophy','Progressive degeneration of skeletal muscle, mostly genetic.'],
  ['Tetany','Rapid spasms in muscle due to low Ca<sup>++</sup>.'],
  ['Arthritis','Inflammation of joints.'],
  ['Osteoporosis','Age-related decrease in bone mass; low estrogen a common cause.'],
  ['Gout','Inflammation of joints due to uric acid crystals.']
];

/* ---------- Tree: 8 topics × 3 branches ---------- */
const tree = [
  {kingdom:'Types of Movement', groups:[
    {name:'Amoeboid', detail:'<b>Pseudopodia</b>; macrophages, leucocytes.'},
    {name:'Ciliary', detail:'<b>Trachea</b>, female reproductive tract.'},
    {name:'Muscular', detail:'Limbs, jaws, tongue; <b>locomotion</b>.'}]},
  {kingdom:'Types of Muscles', groups:[
    {name:'Skeletal', detail:'<b>Striated, voluntary</b>; posture.'},
    {name:'Visceral', detail:'<b>Smooth, involuntary</b>; hollow organs.'},
    {name:'Cardiac', detail:'<b>Striated, branched, involuntary</b>.'}]},
  {kingdom:'Muscle Fibre', groups:[
    {name:'Coverings', detail:'<b>Fascia</b>, fascicles, <b>sarcolemma</b>.'},
    {name:'Bands', detail:'<b>I band</b> actin, <b>A band</b> myosin.'},
    {name:'Sarcomere', detail:'<b>Z line to Z line</b>; H zone, M line.'}]},
  {kingdom:'Contractile Proteins', groups:[
    {name:'Actin', detail:'Two <b>F actins</b> of G actin.'},
    {name:'Regulators', detail:'<b>Tropomyosin</b>, <b>troponin</b> masks sites.'},
    {name:'Myosin', detail:'Meromyosin: <b>HMM</b> head, <b>LMM</b> tail.'}]},
  {kingdom:'Contraction', groups:[
    {name:'Signal', detail:'<b>Acetylcholine</b> → action potential → Ca<sup>++</sup>.'},
    {name:'Sliding', detail:'<b>Cross bridge</b>; I band shortens, A band same.'},
    {name:'Fibres', detail:'<b>Red</b> aerobic, <b>white</b> anaerobic.'}]},
  {kingdom:'Axial Skeleton', groups:[
    {name:'Skull', detail:'<b>22 bones</b>; hyoid, ear ossicles.'},
    {name:'Vertebral column', detail:'<b>26</b>: 7, 12, 5, 1, 1.'},
    {name:'Rib cage', detail:'<b>12 pairs</b> of ribs, sternum.'}]},
  {kingdom:'Appendicular Skeleton', groups:[
    {name:'Fore limb', detail:'Humerus, radius, ulna, <b>carpals 8</b>.'},
    {name:'Hind limb', detail:'<b>Femur</b>, tibia, fibula, <b>tarsals 7</b>, patella.'},
    {name:'Girdles', detail:'<b>Clavicle + scapula</b>; coxal bones.'}]},
  {kingdom:'Joints & Disorders', groups:[
    {name:'Fibrous, cartilaginous', detail:'<b>Sutures</b>; vertebrae.'},
    {name:'Synovial', detail:'Ball and socket, <b>hinge</b>, <b>pivot</b>, gliding, saddle.'},
    {name:'Disorders', detail:'<b>Myasthenia gravis</b>, tetany, gout.'}]}
];

/* ---------- Compare matrix ---------- */
const compare = [
  {name:'Skeletal muscle', organ:'Attached to bones', purpose:'Locomotion and posture', structuralChange:'Striated', keyFeature:'Voluntary', example:'Biceps'},
  {name:'Visceral muscle', organ:'Walls of hollow organs', purpose:'Moves food and gametes', structuralChange:'Smooth, non-striated', keyFeature:'Involuntary', example:'Alimentary canal'},
  {name:'Cardiac muscle', organ:'Heart', purpose:'Pumping of blood', structuralChange:'Striated, branched', keyFeature:'Involuntary', example:'Heart wall'},
  {name:'I band', organ:'Myofibril', purpose:'Light band', structuralChange:'Isotropic', keyFeature:'Contains actin', example:'Shortens on contraction'},
  {name:'A band', organ:'Myofibril', purpose:'Dark band', structuralChange:'Anisotropic', keyFeature:'Contains myosin', example:'Length unchanged'},
  {name:'Sarcomere', organ:'Between two Z lines', purpose:'Functional unit of contraction', structuralChange:'A band with half I bands', keyFeature:'Shortens on contraction', example:'Fig. 17.2'},
  {name:'Actin', organ:'Thin filament', purpose:'Slides over myosin', structuralChange:'Two F actins of G actin', keyFeature:'Tropomyosin, troponin', example:'I band'},
  {name:'Myosin', organ:'Thick filament', purpose:'Pulls actin', structuralChange:'Meromyosins', keyFeature:'Head is ATPase', example:'A band'},
  {name:'Red fibres', organ:'Skeletal muscle', purpose:'Long, aerobic work', structuralChange:'Rich in myoglobin', keyFeature:'Many mitochondria', example:'Aerobic muscles'},
  {name:'White fibres', organ:'Skeletal muscle', purpose:'Quick, anaerobic work', structuralChange:'Little myoglobin', keyFeature:'Much sarcoplasmic reticulum', example:'Anaerobic muscles'},
  {name:'Skull', organ:'Axial skeleton', purpose:'Protects brain', structuralChange:'22 bones (8 + 14)', keyFeature:'Dicondylic', example:'Hyoid, ear ossicles'},
  {name:'Vertebral column', organ:'Axial skeleton', purpose:'Protects spinal cord', structuralChange:'26 vertebrae', keyFeature:'Neural canal', example:'Atlas first'},
  {name:'Pectoral girdle', organ:'Shoulder', purpose:'Joins arm to axial skeleton', structuralChange:'Clavicle + scapula', keyFeature:'Glenoid cavity', example:'Shoulder joint'},
  {name:'Pelvic girdle', organ:'Hip', purpose:'Joins leg to axial skeleton', structuralChange:'Two coxal bones', keyFeature:'Acetabulum', example:'Pubic symphysis'},
  {name:'Synovial joint', organ:'Limbs, vertebral column top', purpose:'Considerable movement', structuralChange:'Fluid filled cavity', keyFeature:'Five types', example:'Knee (hinge)'}
];

/* ---------- Study tips ---------- */
const tips = {
  title:'Study Tips &ndash; Locomotion and Movement',
  intro:'How to study this chapter well, and what to focus on for the board exam, NEET and KCET.',
  theoryHead:'📘 Theory &mdash; How to Study This Chapter',
  neetHead:'🎯 NEET Strategy for This Chapter',
  theory:[
    'Draw NCERT <b>Fig. 17.2b</b> (sarcomere) from memory: Z lines, A band, I band, H zone and M line. It is the most likely 5-mark diagram with the sliding filament theory.',
    'Write the <b>contraction chain</b> as a flow chart: motor neuron → acetylcholine → action potential → Ca<sup>++</sup> → troponin → cross bridge → sliding → new ATP → relaxation.',
    'Make a <b>3-column table</b> of skeletal, visceral and cardiac muscles (location, appearance, control) and a 2-column table of red and white fibres.',
    'Learn the <b>bone numbers</b> as one line: 206 = axial 80 + appendicular 126; skull 22 (8 + 14); vertebrae 26 (7, 12, 5, 1, 1); ribs 12 pairs; each limb 30.',
    'Match each <b>synovial joint</b> with one example and each <b>disorder</b> with one cause in a quick two-column list.'
  ],
  neet:[
    'Band traps: <b>I band shortens</b>, <b>A band does not</b>, <b>H zone narrows</b>; I band = <b>actin, isotropic</b>; A band = <b>myosin, anisotropic</b>.',
    'Protein traps: <b>troponin masks</b> sites at rest; Ca<sup>++</sup> binds <b>troponin</b> (not tropomyosin); myosin <b>head is ATPase</b>; HMM = head + short arm.',
    'Number traps: <b>carpals 8, tarsals 7</b>, phalanges 14, <b>cranial 8</b>, facial 14, thoracic 12, <b>false ribs 8-10</b>, floating 11-12.',
    'Joint and disorder traps: <b>atlas-axis pivot</b>, <b>thumb saddle</b>, <b>knee hinge</b>, carpals gliding; <b>tetany = low Ca<sup>++</sup></b>, <b>gout = uric acid</b>, myasthenia gravis = <b>autoimmune</b>.'
  ]
};

/* Important diagrams: NCERT Class XI figures (pu1-ch17-assets/ncert-fig-17-*.jpg) */
const diagrams = [
  {key:'tier1', fig:'Muscle Fibre and Sarcomere', marks:'5 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Z line, A band, I band, H zone, Sarcomere, Thick filament, Thin filament', src:'ncert-fig-17-2.jpg', ncert:'Fig. 17.2'},
  {key:'tier1', fig:'Actin Filament and Myosin Monomer (Meromyosin)', marks:'3 M', pr:'high', prLabel:'★★★ Must Learn', labels:'Troponin, Tropomyosin, F actin, Head, Cross arm, Actin binding sites, ATP binding sites', src:'ncert-fig-17-3.jpg', ncert:'Fig. 17.3'},
  {key:'tier2', fig:'Cross Bridge Formation and Breaking', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Actin filament, Myosin filament, Cross bridge, Myosin head, ATP, ADP, P, Breaking of cross bridge, Formation of cross bridge, Sliding/rotation', src:'ncert-fig-17-4.jpg', ncert:'Fig. 17.4'},
  {key:'tier2', fig:'Sliding Filament Theory', marks:'3 M', pr:'med', prLabel:'★★☆ High Probability', labels:'I band, H zone, A band, Z line, Relaxed, Contracting, Maximally contracted, Two sarcomeres', src:'ncert-fig-17-5.jpg', ncert:'Fig. 17.5'},
  {key:'tier2', fig:'Cross Section of a Muscle', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Fascicle (muscle bundle), Muscle fibre (muscle cell), Sarcolemma, Blood capillary', src:'ncert-fig-17-1.jpg', ncert:'Fig. 17.1'},
  {key:'tier2', fig:'Human Skull', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Frontal, Parietal, Temporal, Occipital, Sphenoid, Ethmoid, Lacrimal, Nasal, Zygomatic bones, Maxilla, Mandible, Occipital condyle, Hyoid bone', src:'ncert-fig-17-6.jpg', ncert:'Fig. 17.6'},
  {key:'tier2', fig:'Vertebral Column', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Cervical vertebra, Thoracic vertebra, Lumbar vertebra, Intervertebral disc, Sacrum, Coccyx', src:'ncert-fig-17-7.jpg', ncert:'Fig. 17.7'},
  {key:'tier2', fig:'Ribs and Rib Cage', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'True ribs (1-7), False ribs (8-10), Floating ribs (11-12), Sternum, Ribs, Vertebral column', src:'ncert-fig-17-8.jpg', ncert:'Fig. 17.8'},
  {key:'tier2', fig:'Right Pectoral Girdle and Upper Arm', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Clavicle, Scapula, Humerus, Radius, Ulna, Carpals, Metacarpals, Phalanges', src:'ncert-fig-17-9.jpg', ncert:'Fig. 17.9'},
  {key:'tier2', fig:'Right Pelvic Girdle and Lower Limb', marks:'2 M', pr:'med', prLabel:'★★☆ High Probability', labels:'Ilium, Pubis, Ischium, Coxal bone, Sacrum, Femur, Patella, Tibia, Fibula, Tarsals, Metatarsals, Phalanges', src:'ncert-fig-17-10.jpg', ncert:'Fig. 17.10'}
];
const diagramSections = [{key:'tier1',title:'Tier 1 — Highest Priority'},{key:'tier2',title:'Tier 2 — High Probability'}];

module.exports = {kcet, desc, board, glossary, tree, compare, tips, diagrams, diagramSections};
