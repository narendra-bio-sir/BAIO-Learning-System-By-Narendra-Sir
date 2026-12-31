/* PU-I Chapter 17 — Locomotion and Movement: topics and Study Mode text (English).
   Source: NCERT Class 11 Biology Ch 17 (reprint 2026-27, sections 17.1-17.5) + Narendra Sir's BAIO notes.
   Used for Study Mode, the typed / colour / handwritten notes and the class presentation decks. */
const CA = 'Ca<sup>++</sup>';
const topics = [
  {id:'types', name:'Types of Movement'},
  {id:'muscle', name:'Types of Muscles'},
  {id:'fibre', name:'Skeletal Muscle & Sarcomere'},
  {id:'proteins', name:'Contractile Proteins'},
  {id:'contraction', name:'Mechanism of Muscle Contraction'},
  {id:'axial', name:'Axial Skeleton'},
  {id:'appendicular', name:'Appendicular Skeleton'},
  {id:'joints', name:'Joints & Disorders'}
];

const study = {
  'types': {
    recap: [
      `Movement is a significant feature of living beings; voluntary movements that change place are <b>locomotion</b>`,
      `<b>All locomotions are movements but all movements are not locomotions</b>`,
      `Human cells show three movements: <b>amoeboid, ciliary</b> and <b>muscular</b>`,
      `<b>Amoeboid</b>: macrophages and leucocytes, by <b>pseudopodia</b> and microfilaments; <b>ciliary</b>: trachea and female reproductive tract`,
      `Locomotion needs coordinated activity of the <b>muscular, skeletal</b> and <b>neural</b> systems`
    ],
    sections: [
      {h:'Movement and Locomotion', body:`Movement is one of the significant features of living beings. <b>Streaming of protoplasm</b> in Amoeba is a simple form; movement of <b>cilia, flagella and tentacles</b> is shown by many organisms. Voluntary movements that result in a <b>change of place or location</b> are called <b>locomotion</b>: walking, running, climbing, flying and swimming. In <b>Paramoecium</b>, cilia help in moving food through the <b>cytopharynx</b> and in locomotion; <b>Hydra</b> uses its tentacles to capture prey and for locomotion. Hence <b>all locomotions are movements but all movements are not locomotions</b>.`},
      {h:'Why Animals Move', body:`Methods of locomotion vary with the <b>habitat</b> and the demand of the situation. Locomotion is generally in search of <b>food, shelter, mate, suitable breeding grounds, favourable climatic conditions</b> or to <b>escape from enemies or predators</b>.`},
      {h:'Amoeboid and Ciliary Movement', body:`Cells of the human body show three main movements: <b>amoeboid, ciliary and muscular</b>. <b>Macrophages and leucocytes</b> in blood show <b>amoeboid movement</b>, effected by <b>pseudopodia</b> formed by streaming of protoplasm; <b>microfilaments</b> of the cytoskeleton are also involved. <b>Ciliary movement</b> occurs in internal tubular organs lined by <b>ciliated epithelium</b>: cilia in the <b>trachea</b> remove dust and foreign particles, and ciliary movement helps the passage of <b>ova</b> through the female reproductive tract. <b>Flagellar</b> movement helps swimming of <b>spermatozoa</b>, the water current in the canal system of <b>sponges</b> and locomotion of <b>Euglena</b>.`},
      {h:'Muscular Movement', body:`Movement of our <b>limbs, jaws, tongue</b>, etc., needs <b>muscular movement</b>. The <b>contractile property</b> of muscles is used for locomotion and other movements by humans and most multicellular organisms. Locomotion requires a perfectly <b>coordinated activity of the muscular, skeletal and neural systems</b>.`}
    ],
    table: {title:'Types of Movement', headers:['Type','Where seen','How it works'], rows:[
      ['Amoeboid','Macrophages, leucocytes (Amoeba)','Pseudopodia by protoplasmic streaming; microfilaments'],
      ['Ciliary','Trachea, female reproductive tract','Coordinated beating of cilia'],
      ['Flagellar','Sperm, sponges, Euglena','Beating of flagella'],
      ['Muscular','Limbs, jaws, tongue','Contraction of muscles'],
      ['Locomotion','Walking, running, flying, swimming','Muscles, skeleton and nerves together']
    ]},
    keyList: {title:'Remember: Movement', items:[
      'Locomotion = voluntary movement that changes place',
      'All locomotions are movements, not vice versa',
      'Amoeboid: macrophages, leucocytes; ciliary: trachea, oviduct',
      'Flagellar: sperm, sponges, Euglena'
    ]}
  },
  'muscle': {
    recap: [
      `Muscle is a specialised tissue of <b>mesodermal</b> origin; <b>40-50%</b> of adult body weight`,
      `Properties: <b>excitability, contractility, extensibility</b> and <b>elasticity</b>`,
      `<b>Skeletal</b>: striated, voluntary; locomotion and posture`,
      `<b>Visceral</b>: smooth (non-striated), involuntary; walls of hollow organs`,
      `<b>Cardiac</b>: striated, branched, involuntary; heart muscle`
    ],
    sections: [
      {h:'Muscle as a Tissue', body:`Muscle is a specialised tissue of <b>mesodermal origin</b>. About <b>40-50 per cent</b> of the body weight of an adult human is contributed by muscles. They have special properties like <b>excitability, contractility, extensibility and elasticity</b>. Muscles are classified by <b>location, appearance</b> and <b>nature of regulation</b>; by location there are three types: <b>skeletal, visceral and cardiac</b>.`},
      {h:'Skeletal Muscles', body:`Skeletal muscles are closely associated with the <b>skeletal components</b> of the body. They have a <b>striped appearance</b> under the microscope and so are called <b>striated muscles</b>. Their activities are under the <b>voluntary control</b> of the nervous system, so they are also <b>voluntary muscles</b>. They are mainly involved in <b>locomotory actions</b> and changes of <b>body posture</b>.`},
      {h:'Visceral Muscles', body:`Visceral muscles are located in the inner walls of <b>hollow visceral organs</b> like the alimentary canal and reproductive tract. They show <b>no striation</b> and look smooth, so they are <b>smooth muscles (non-striated)</b>. They are not under voluntary control and are <b>involuntary muscles</b>. They help, for example, in moving <b>food</b> through the digestive tract and <b>gametes</b> through the genital tract.`},
      {h:'Cardiac Muscles', body:`<b>Cardiac muscles</b> are the muscles of the <b>heart</b>. Many cardiac muscle cells assemble in a <b>branching pattern</b> to form a cardiac muscle. By appearance they are <b>striated</b>. They are <b>involuntary</b> because the nervous system does not control their activities directly.`}
    ],
    table: {title:'Skeletal, Visceral and Cardiac Muscles', headers:['Feature','Skeletal','Visceral','Cardiac'], rows:[
      ['Location','Attached to skeleton','Walls of hollow visceral organs','Heart'],
      ['Appearance','Striated','Smooth (non-striated)','Striated, branched'],
      ['Control','Voluntary','Involuntary','Involuntary'],
      ['Function','Locomotion, posture','Move food and gametes','Pumping of heart']
    ]},
    keyList: {title:'Remember: Muscles', items:[
      'Mesodermal; 40-50% of body weight',
      'Excitability, contractility, extensibility, elasticity',
      'Skeletal: striated voluntary; visceral: smooth involuntary',
      'Cardiac: striated, branched, involuntary'
    ]}
  },
  'fibre': {
    recap: [
      `A muscle is made of <b>fascicles</b> held together by <b>fascia</b>; each fascicle has many <b>muscle fibres</b>`,
      `Muscle fibre: <b>sarcolemma</b>, sarcoplasm with many nuclei (<b>syncitium</b>); <b>sarcoplasmic reticulum</b> stores ${CA}`,
      `<b>I-band</b> (isotropic, light) has <b>actin</b>; <b>A-band</b> (anisotropic, dark) has <b>myosin</b>`,
      `<b>Z line</b> bisects the I band; <b>M line</b> holds thick filaments in the middle of the A band`,
      `<b>Sarcomere</b> = portion between two Z lines, the functional unit; <b>H zone</b> = thick filament not overlapped by thin`
    ],
    sections: [
      {h:'Organisation of a Skeletal Muscle', body:`Each organised skeletal muscle is made of a number of <b>muscle bundles or fascicles</b> held together by a common collagenous connective tissue layer called <b>fascia</b>. Each muscle bundle contains a number of <b>muscle fibres</b> (NCERT Fig. 17.1).`},
      {h:'The Muscle Fibre', body:`Each muscle fibre is lined by the plasma membrane called <b>sarcolemma</b> enclosing the <b>sarcoplasm</b>. The muscle fibre is a <b>syncitium</b> as its sarcoplasm contains <b>many nuclei</b>. Its endoplasmic reticulum, the <b>sarcoplasmic reticulum</b>, is the <b>store house of calcium ions</b>. A characteristic feature is a large number of parallel filaments in the sarcoplasm called <b>myofilaments or myofibrils</b>.`},
      {h:'Light and Dark Bands', body:`Each myofibril has alternate <b>dark and light bands</b>, due to the distribution of two proteins, <b>actin and myosin</b>. The light band contains actin and is the <b>I-band or isotropic band</b>; the dark band, the <b>A or anisotropic band</b>, contains myosin. Actin filaments are thinner than myosin filaments, so they are called <b>thin</b> and <b>thick filaments</b>. In the centre of each I band is an elastic fibre, the <b>Z line</b>, which bisects it; thin filaments are firmly attached to it. Thick filaments are held together in the middle of the A band by a thin fibrous membrane, the <b>M line</b>.`},
      {h:'The Sarcomere', body:`The portion of the myofibril between two successive <b>Z lines</b> is the functional unit of contraction, the <b>sarcomere</b> (NCERT Fig. 17.2). At rest, the edges of thin filaments on either side partially overlap the free ends of thick filaments, leaving the central part of the thick filaments free. This central part, <b>not overlapped by thin filaments</b>, is the <b>H zone</b>.`}
    ],
    table: {title:'Parts of a Muscle Fibre and Sarcomere', headers:['Part','What it is','Note'], rows:[
      ['Fascia','Collagenous connective tissue layer','Holds fascicles together'],
      ['Sarcolemma','Plasma membrane of muscle fibre','Encloses sarcoplasm'],
      ['Sarcoplasmic reticulum','ER of muscle fibre','Stores Ca<sup>++</sup>'],
      ['I band','Light, isotropic band','Contains actin (thin filaments)'],
      ['A band','Dark, anisotropic band','Contains myosin (thick filaments)'],
      ['Z line','Elastic fibre bisecting I band','Thin filaments attached'],
      ['M line','Thin fibrous membrane in A band','Holds thick filaments'],
      ['H zone','Central part of thick filaments','Not overlapped by thin filaments'],
      ['Sarcomere','Between two Z lines','Functional unit of contraction']
    ]},
    keyList: {title:'Remember: Sarcomere', items:[
      'Muscle → fascicles → muscle fibres → myofibrils',
      'Muscle fibre is a syncitium; SR stores Ca<sup>++</sup>',
      'I band: actin; A band: myosin',
      'Sarcomere = Z line to Z line'
    ]}
  },
  'proteins': {
    recap: [
      `Each <b>actin</b> (thin) filament: two <b>F actins</b> helically wound; each F actin is a polymer of <b>G actins</b>`,
      `Two <b>tropomyosin</b> filaments run along the F actins; <b>troponin</b> lies at regular intervals on tropomyosin`,
      `At rest a subunit of <b>troponin masks</b> the active binding sites for myosin on actin`,
      `<b>Myosin</b> (thick) filament is made of many <b>meromyosins</b>: head + short arm = <b>HMM</b>, tail = <b>LMM</b>`,
      `The <b>cross arm</b> head is an <b>ATPase</b> with ATP binding sites and active sites for actin`
    ],
    sections: [
      {h:'Actin (Thin) Filament', body:`Each actin filament is made of <b>two 'F' (filamentous) actins</b> helically wound to each other. Each F actin is a <b>polymer of monomeric 'G' (globular) actins</b> (NCERT Fig. 17.3a).`},
      {h:'Tropomyosin and Troponin', body:`Two filaments of another protein, <b>tropomyosin</b>, run close to the F actins throughout their length. A complex protein, <b>troponin</b>, is distributed at <b>regular intervals</b> on the tropomyosin. In the resting state a <b>subunit of troponin masks the active binding sites</b> for myosin on the actin filaments.`},
      {h:'Myosin (Thick) Filament', body:`Each myosin filament is also a <b>polymerised protein</b>. Many monomeric proteins called <b>meromyosins</b> make up one thick filament (NCERT Fig. 17.3b). Each meromyosin has a <b>globular head with a short arm</b> and a <b>tail</b>: the former is the <b>heavy meromyosin (HMM)</b> and the latter the <b>light meromyosin (LMM)</b>.`},
      {h:'The Cross Arm', body:`The HMM component, the head and short arm, projects outwards at regular distance and angle from the surface of a polymerised myosin filament and is called the <b>cross arm</b>. The <b>globular head</b> is an active <b>ATPase enzyme</b> and has <b>binding sites for ATP</b> and <b>active sites for actin</b>.`}
    ],
    table: {title:'Actin vs Myosin', headers:['Feature','Actin','Myosin'], rows:[
      ['Filament','Thin','Thick'],
      ['Band','I band (isotropic)','A band (anisotropic)'],
      ['Made of','Two F actins (polymers of G actin)','Many meromyosins'],
      ['Associated proteins','Tropomyosin, troponin','—'],
      ['Special parts','Active sites for myosin','Head (HMM) with ATPase, tail (LMM)'],
      ['Attached to','Z line','Held by M line']
    ]},
    keyList: {title:'Remember: Proteins', items:[
      'Thin filament = 2 F actins + tropomyosin + troponin',
      'Troponin masks myosin-binding sites at rest',
      'Meromyosin: HMM (head + short arm), LMM (tail)',
      'Myosin head = ATPase + ATP site + actin site'
    ]}
  },
  'contraction': {
    recap: [
      `<b>Sliding filament theory</b>: contraction by <b>sliding of thin filaments over thick filaments</b>`,
      `Signal from CNS via a <b>motor neuron</b>; <b>neuromuscular junction (motor-end plate)</b> releases <b>acetylcholine</b>`,
      `Action potential → ${CA} released → binds <b>troponin</b> → active sites unmasked → <b>cross bridge</b> forms using ATP energy`,
      `Z lines pulled inwards: sarcomere shortens; <b>I band shortens, A band keeps its length</b>`,
      `${CA} pumped back → relaxation; <b>lactic acid</b> → fatigue; <b>red fibres</b> aerobic, <b>white fibres</b> anaerobic`
    ],
    sections: [
      {h:'Signal and Motor Unit', body:`Contraction is best explained by the <b>sliding filament theory</b>: the thin filaments slide over the thick filaments. It is started by a signal from the <b>CNS</b> via a <b>motor neuron</b>. A motor neuron with the muscle fibres connected to it is a <b>motor unit</b>. The junction between a motor neuron and the sarcolemma is the <b>neuromuscular junction or motor-end plate</b>. A neural signal here releases the neurotransmitter <b>acetylcholine</b>, which generates an <b>action potential</b> in the sarcolemma.`},
      {h:'Cross Bridge Formation', body:`The action potential spreads through the fibre and causes the release of <b>calcium ions</b> into the sarcoplasm. ${CA} binds to a <b>subunit of troponin</b>, removing the masking of active sites for myosin. Using energy from <b>ATP hydrolysis</b>, the myosin head binds to the exposed sites on actin to form a <b>cross bridge</b> (NCERT Fig. 17.4). This pulls the actin filaments towards the <b>centre of the A band</b>; the Z lines are pulled inwards and the <b>sarcomere shortens</b>. During contraction the <b>I bands get reduced</b>, whereas the <b>A bands retain their length</b> (NCERT Fig. 17.5).`},
      {h:'Breaking of Cross Bridge and Relaxation', body:`The myosin releases <b>ADP and P<sub>i</sub></b> and goes back to its relaxed state. A <b>new ATP binds</b> and the cross bridge is broken. The ATP is again hydrolysed and the cycle of cross bridge formation and breakage repeats, causing further sliding. This continues till ${CA} is <b>pumped back to the sarcoplasmic cisternae</b>, masking the actin filaments again; the Z lines return to their original position: <b>relaxation</b>.`},
      {h:'Fatigue, Red and White Fibres', body:`Repeated activation can cause accumulation of <b>lactic acid</b> from <b>anaerobic breakdown of glycogen</b>, causing <b>fatigue</b>. Muscle contains a red oxygen-storing pigment, <b>myoglobin</b>. Muscles rich in myoglobin look reddish: <b>red fibres</b>; they have plenty of <b>mitochondria</b> and are <b>aerobic muscles</b>. Muscles with very little myoglobin look pale: <b>white fibres</b>; they have few mitochondria but a lot of <b>sarcoplasmic reticulum</b> and depend on <b>anaerobic</b> processes for energy.`}
    ],
    table: {title:'Red vs White Muscle Fibres', headers:['Feature','Red fibres','White fibres'], rows:[
      ['Myoglobin','High','Very less'],
      ['Colour','Reddish','Pale or whitish'],
      ['Mitochondria','Plenty','Few'],
      ['Sarcoplasmic reticulum','Less','High'],
      ['Energy','Aerobic','Anaerobic']
    ]},
    keyList: {title:'Remember: Contraction', items:[
      'Motor neuron → acetylcholine → action potential → Ca<sup>++</sup>',
      'Ca<sup>++</sup> + troponin unmasks actin → cross bridge',
      'I band shortens, A band unchanged, H zone narrows',
      'New ATP breaks the cross bridge; Ca<sup>++</sup> back → relaxation'
    ]}
  },
  'axial': {
    recap: [
      `Human skeleton: <b>206 bones</b> and a few cartilages; <b>axial skeleton</b> has <b>80 bones</b>`,
      `Skull: <b>22 bones</b> (<b>8 cranial</b>, <b>14 facial</b>); <b>hyoid</b> U-shaped; <b>ear ossicles</b>: malleus, incus, stapes`,
      `<b>Dicondylic</b> skull; vertebral column of <b>26 vertebrae</b>: cervical 7, thoracic 12, lumbar 5, sacral 1, coccygeal 1`,
      `<b>12 pairs of ribs</b>, bicephalic: <b>true</b> (1-7), <b>vertebrochondral/false</b> (8-10), <b>floating</b> (11-12)`,
      `Thoracic vertebrae + ribs + sternum = <b>rib cage</b>`
    ],
    sections: [
      {h:'Bone, Cartilage and the Skeleton', body:`The skeletal system is a framework of <b>bones and a few cartilages</b>. Bone has a very hard matrix due to <b>calcium salts</b>; cartilage has a slightly pliable matrix due to <b>chondroitin salts</b>. In humans it has <b>206 bones</b>, in two divisions: <b>axial</b> and <b>appendicular</b>. The <b>axial skeleton</b> has <b>80 bones</b> along the main axis: <b>skull, vertebral column, sternum and ribs</b>.`},
      {h:'The Skull', body:`The skull (NCERT Fig. 17.6) has two sets of bones, <b>cranial and facial</b>, totalling <b>22 bones</b>. <b>Cranial bones are 8</b> and form the cranium that protects the brain; the facial region has <b>14</b> skeletal elements. A single <b>U-shaped hyoid</b> bone is at the base of the buccal cavity. Each middle ear has three tiny bones, <b>malleus, incus and stapes</b>, the <b>ear ossicles</b>. The skull articulates with the vertebral column by two <b>occipital condyles</b> (<b>dicondylic skull</b>).`},
      {h:'The Vertebral Column', body:`The vertebral column (NCERT Fig. 17.7) is formed by <b>26 vertebrae</b> and is dorsally placed. Each vertebra has a central hollow <b>neural canal</b> through which the <b>spinal cord</b> passes. The first vertebra, the <b>atlas</b>, articulates with the occipital condyles. Regions: <b>cervical (7), thoracic (12), lumbar (5), sacral (1, fused)</b> and <b>coccygeal (1, fused)</b>. <b>Seven cervical vertebrae</b> occur in almost all mammals. It protects the spinal cord, supports the head and gives attachment to ribs and back muscles.`},
      {h:'Sternum and Ribs', body:`The <b>sternum</b> is a flat bone on the <b>ventral midline</b> of the thorax. There are <b>12 pairs of ribs</b>; each rib is connected dorsally to the vertebral column and ventrally to the sternum, and has two articulation surfaces dorsally, so it is <b>bicephalic</b>. The first <b>7 pairs are true ribs</b>, attached ventrally to the sternum by <b>hyaline cartilage</b>. The <b>8th, 9th and 10th</b> pairs join the seventh rib by hyaline cartilage: <b>vertebrochondral (false) ribs</b>. The <b>11th and 12th</b> pairs are not connected ventrally: <b>floating ribs</b>. Thoracic vertebrae, ribs and sternum form the <b>rib cage</b> (NCERT Fig. 17.8).`}
    ],
    table: {title:'Bones of the Axial Skeleton', headers:['Part','Number','Note'], rows:[
      ['Cranial bones','8','Form the cranium'],
      ['Facial bones','14','Front part of skull'],
      ['Hyoid','1','U-shaped, base of buccal cavity'],
      ['Ear ossicles','3 in each middle ear','Malleus, incus, stapes'],
      ['Vertebrae','26','C7, T12, L5, sacral 1, coccygeal 1'],
      ['Sternum','1','Flat bone, ventral midline'],
      ['Ribs','12 pairs','True 7, false 3, floating 2 pairs']
    ]},
    keyList: {title:'Remember: Axial Skeleton', items:[
      '206 bones; axial 80',
      'Skull 22 = cranial 8 + facial 14',
      'Vertebrae 26: 7, 12, 5, 1, 1',
      'Ribs: true 1-7, false 8-10, floating 11-12'
    ]}
  },
  'appendicular': {
    recap: [
      `<b>Appendicular skeleton</b>: bones of the <b>limbs</b> and their <b>girdles</b>; each limb has <b>30 bones</b>`,
      `Fore limb: humerus, radius, ulna, <b>carpals 8</b>, metacarpals 5, <b>phalanges 14</b>`,
      `Hind limb: <b>femur</b> (longest), tibia, fibula, <b>tarsals 7</b>, metatarsals 5, phalanges 14, <b>patella</b>`,
      `Pectoral girdle half: <b>clavicle</b> + <b>scapula</b>; <b>glenoid cavity</b> + head of humerus = shoulder joint`,
      `Pelvic girdle: two <b>coxal bones</b>, each of <b>ilium, ischium, pubis</b>; <b>acetabulum</b>; <b>pubic symphysis</b>`
    ],
    sections: [
      {h:'Bones of the Fore Limb', body:`The bones of the limbs with their girdles form the <b>appendicular skeleton</b>. <b>Each limb has 30 bones</b>. The bones of the hand (fore limb) are <b>humerus, radius and ulna, carpals</b> (wrist bones, <b>8</b>), <b>metacarpals</b> (palm bones, <b>5</b>) and <b>phalanges</b> (digits, <b>14</b>) (NCERT Fig. 17.9).`},
      {h:'Bones of the Hind Limb', body:`The bones of the leg are the <b>femur</b> (thigh bone, the <b>longest bone</b>), <b>tibia and fibula, tarsals</b> (ankle bones, <b>7</b>), <b>metatarsals</b> (<b>5</b>) and <b>phalanges</b> (<b>14</b>) (NCERT Fig. 17.10). A cup shaped bone, the <b>patella</b>, covers the knee ventrally (<b>knee cap</b>).`},
      {h:'Pectoral Girdle', body:`<b>Pectoral and pelvic girdles</b> help in the articulation of the upper and lower limbs with the axial skeleton; each girdle has two halves. Each half of the pectoral girdle has a <b>clavicle and a scapula</b>. The <b>scapula</b> is a large <b>triangular flat bone</b> in the dorsal part of the thorax between the <b>second and seventh ribs</b>. Its slightly elevated ridge, the <b>spine</b>, projects as a flat expanded process, the <b>acromion</b>, with which the clavicle articulates. Below the acromion is a depression, the <b>glenoid cavity</b>, which articulates with the head of the humerus to form the <b>shoulder joint</b>. The <b>clavicle</b> is a long slender bone with <b>two curvatures</b>, the <b>collar bone</b>.`},
      {h:'Pelvic Girdle', body:`The pelvic girdle has two <b>coxal bones</b> (NCERT Fig. 17.10). Each coxal bone is formed by the fusion of three bones: <b>ilium, ischium and pubis</b>. At the point of fusion is a cavity, the <b>acetabulum</b>, to which the <b>thigh bone</b> articulates. The two halves meet ventrally to form the <b>pubic symphysis</b>, containing <b>fibrous cartilage</b>.`}
    ],
    table: {title:'Bones of the Fore Limb and Hind Limb', headers:['Fore limb (hand)','Number','Hind limb (leg)','Number'], rows:[
      ['Humerus','1','Femur (longest bone)','1'],
      ['Radius and ulna','2','Tibia and fibula','2'],
      ['Carpals (wrist)','8','Tarsals (ankle)','7'],
      ['Metacarpals (palm)','5','Metatarsals','5'],
      ['Phalanges','14','Phalanges','14'],
      ['—','—','Patella (knee cap)','1'],
      ['Total','30','Total','30']
    ]},
    keyList: {title:'Remember: Limbs and Girdles', items:[
      'Each limb 30 bones; carpals 8, tarsals 7',
      'Femur is the longest bone; patella is the knee cap',
      'Scapula: spine, acromion, glenoid cavity',
      'Coxal bone = ilium + ischium + pubis; acetabulum'
    ]}
  },
  'joints': {
    recap: [
      `Joints are points of contact between <b>bones</b> or between <b>bones and cartilages</b>; the joint acts as a <b>fulcrum</b>`,
      `<b>Fibrous</b>: no movement (skull sutures); <b>cartilaginous</b>: limited movement (between vertebrae)`,
      `<b>Synovial</b>: fluid filled synovial cavity, considerable movement`,
      `Ball and socket (humerus and pectoral girdle), hinge (knee), pivot (atlas-axis), gliding (carpals), saddle (carpal-metacarpal of thumb)`,
      `Disorders: <b>myasthenia gravis, muscular dystrophy, tetany, arthritis, osteoporosis, gout</b>`
    ],
    sections: [
      {h:'Joints and their Types', body:`Joints are essential for all movements involving bony parts. They are points of contact between <b>bones, or between bones and cartilages</b>. Force generated by muscles is used for movement through joints, where the <b>joint acts as a fulcrum</b>. Structurally, joints are <b>fibrous, cartilaginous and synovial</b>. <b>Fibrous joints</b> do not allow any movement: flat skull bones fuse end-to-end by dense fibrous connective tissue as <b>sutures</b> to form the cranium. In <b>cartilaginous joints</b> bones are joined by <b>cartilages</b>, as between <b>adjacent vertebrae</b>; they permit <b>limited movement</b>.`},
      {h:'Synovial Joints', body:`<b>Synovial joints</b> have a <b>fluid filled synovial cavity</b> between the articulating surfaces of two bones, allowing <b>considerable movement</b>; they help in locomotion. Examples: <b>ball and socket joint</b> (between humerus and pectoral girdle), <b>hinge joint</b> (knee joint), <b>pivot joint</b> (between atlas and axis), <b>gliding joint</b> (between the carpals) and <b>saddle joint</b> (between carpal and metacarpal of thumb).`},
      {h:'Disorders of Muscles', body:`<b>Myasthenia gravis</b>: an <b>auto immune disorder</b> affecting the <b>neuromuscular junction</b>, leading to fatigue, weakening and paralysis of skeletal muscle. <b>Muscular dystrophy</b>: <b>progressive degeneration</b> of skeletal muscle, mostly due to a <b>genetic disorder</b>. <b>Tetany</b>: rapid spasms (wild contractions) in muscle due to <b>low ${CA}</b> in body fluid.`},
      {h:'Disorders of Bones and Joints', body:`<b>Arthritis</b>: <b>inflammation of joints</b>. <b>Osteoporosis</b>: an <b>age-related</b> disorder with <b>decreased bone mass</b> and increased chances of fractures; <b>decreased estrogen</b> is a common cause. <b>Gout</b>: inflammation of joints due to accumulation of <b>uric acid crystals</b>.`}
    ],
    table: {title:'Types of Joints', headers:['Joint','Movement','Example'], rows:[
      ['Fibrous','None','Sutures of skull (cranium)'],
      ['Cartilaginous','Limited','Between adjacent vertebrae'],
      ['Ball and socket (synovial)','Considerable','Humerus and pectoral girdle'],
      ['Hinge (synovial)','Considerable','Knee joint'],
      ['Pivot (synovial)','Considerable','Atlas and axis'],
      ['Gliding (synovial)','Considerable','Between carpals'],
      ['Saddle (synovial)','Considerable','Carpal and metacarpal of thumb']
    ]},
    keyList: {title:'Remember: Joints & Disorders', items:[
      'Fibrous: sutures; cartilaginous: vertebrae',
      'Pivot: atlas-axis; saddle: thumb; hinge: knee',
      'Tetany: low Ca<sup>++</sup>; gout: uric acid crystals',
      'Myasthenia gravis: autoimmune, neuromuscular junction'
    ]}
  }
};

module.exports = { topics, study };
