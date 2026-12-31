/* PU-I Ch17 Concept Builder (English): hook, chain, misconceptions, analogy, analytical questions per topic.
   Facts follow NCERT Class 11 Ch 17. KN/HI versions are in tr-kn-more.js / tr-hi-more.js. */
module.exports = {
  'types': {
    hook:'Your heart beats, food moves down your gut and white blood cells crawl to a wound, yet you never change your place. Are all these movements locomotion?',
    chain:[
      'Movement is any change in position of a body part or cell, like protoplasmic streaming or beating of cilia.',
      'Locomotion is a voluntary movement that changes the place of the whole organism.',
      'Some structures do both: cilia of Paramoecium move food and the animal; tentacles of Hydra catch prey and help locomotion.',
      'Human cells show amoeboid (leucocytes, macrophages), ciliary (trachea, oviduct) and muscular movement.',
      'So all locomotions are movements, but all movements are not locomotions.'
    ],
    misconceptions:[
      {wrong:'All movements are locomotion.', right:'Only voluntary movements that change place are locomotion; all locomotions are movements, but not all movements are locomotions.'},
      {wrong:'Amoeboid movement is seen only in Amoeba.', right:'Macrophages and leucocytes in human blood also show amoeboid movement using pseudopodia.'},
      {wrong:'Cilia are found only in unicellular organisms.', right:'Ciliated epithelium lines human tubular organs like the trachea and the female reproductive tract.'}
    ],
    analogy:'Movement is like moving your hands while sitting in a bus; locomotion is the bus itself carrying you to a new place.',
    analytical:[
      {q:'How does ciliary movement protect the lungs?', a:'Coordinated beating of cilia in the trachea removes dust particles and foreign substances inhaled with air.'},
      {q:'Why do animals perform locomotion?', a:'To search for food, shelter, mate, breeding grounds and favourable climate, or to escape from enemies and predators.'}
    ]
  },
  'muscle': {
    hook:'You can move your arm whenever you want, but you cannot stop your heart or your stomach. Why do some muscles obey you and others do not?',
    chain:[
      'Muscle is a mesodermal tissue that can be excited, contract, stretch and recoil.',
      'Skeletal muscles are attached to bones, look striped and are under voluntary control.',
      'Visceral muscles line hollow organs, look smooth and work involuntarily to push food and gametes.',
      'Cardiac muscle is striated and branched like skeletal muscle but is involuntary like visceral muscle.',
      'So both appearance (striated or smooth) and control (voluntary or involuntary) are used to classify muscles.'
    ],
    misconceptions:[
      {wrong:'All striated muscles are voluntary.', right:'Cardiac muscle is striated but involuntary.'},
      {wrong:'Visceral muscles are striated.', right:'Visceral muscles show no striations; they are smooth (non-striated) muscles.'},
      {wrong:'Muscles make up about 10% of body weight.', right:'Muscles contribute about 40-50 per cent of the body weight of an adult.'}
    ],
    analogy:'Skeletal muscles are like a car you drive yourself, visceral muscles are like an escalator that runs on its own, and cardiac muscle is like a self-running engine built from the same strong parts as the car.',
    analytical:[
      {q:'Why are cardiac muscles called involuntary even though they are striated?', a:'Because the nervous system does not control their activity directly.'},
      {q:'Name the four special properties of muscles.', a:'Excitability, contractility, extensibility and elasticity.'}
    ]
  },
  'fibre': {
    hook:'Under a microscope a skeletal muscle shows neat light and dark stripes, like a zebra crossing. What makes these stripes?',
    chain:[
      'A muscle is built of fascicles held by fascia, and each fascicle has many muscle fibres.',
      'Each fibre is a multinucleate syncitium packed with parallel myofibrils, and its sarcoplasmic reticulum stores calcium.',
      'Thin actin filaments form the light I band and thick myosin filaments form the dark A band.',
      'The Z line bisects each I band and the M line holds the thick filaments in the middle of the A band.',
      'The repeating unit from one Z line to the next is the sarcomere, the functional unit of contraction.'
    ],
    misconceptions:[
      {wrong:'The A band contains actin.', right:'The A (anisotropic) band contains myosin; the I (isotropic) band contains actin.'},
      {wrong:'The H zone has both thick and thin filaments.', right:'The H zone is the central part of the thick filaments not overlapped by thin filaments.'},
      {wrong:'A sarcomere lies between two M lines.', right:'A sarcomere is the portion of a myofibril between two successive Z lines.'}
    ],
    analogy:'A myofibril is like a long train: each sarcomere is one coach, joined to the next at the Z line.',
    analytical:[
      {q:'Why is a muscle fibre called a syncitium?', a:'Its sarcoplasm contains many nuclei.'},
      {q:'What is the role of the sarcoplasmic reticulum?', a:'It is the store house of calcium ions, which are released to start contraction.'}
    ]
  },
  'proteins': {
    hook:'At rest, actin and myosin lie side by side but do not grab each other. What keeps them apart until the muscle is told to contract?',
    chain:[
      'A thin filament has two F actins twisted together, each a chain of G actin beads.',
      'Two tropomyosin strands run along the actin, with troponin placed at regular intervals.',
      'At rest a subunit of troponin covers the myosin-binding sites on actin.',
      'A thick filament is built of meromyosins, each with a head and short arm (HMM) and a tail (LMM).',
      'The myosin head, or cross arm, is an ATPase with sites for ATP and for actin, ready to bind once the sites are uncovered.'
    ],
    misconceptions:[
      {wrong:'Troponin is found on the myosin filament.', right:'Troponin is on the tropomyosin of the thin (actin) filament.'},
      {wrong:'The tail of meromyosin is the heavy meromyosin.', right:'The head and short arm form the heavy meromyosin (HMM); the tail is the light meromyosin (LMM).'},
      {wrong:'F actin is a monomer.', right:'F actin is a polymer of monomeric G (globular) actins.'}
    ],
    analogy:'Troponin and tropomyosin are like a safety cover over a power socket; the plug (myosin head) can connect only when calcium lifts the cover.',
    analytical:[
      {q:'Which part of myosin has enzyme activity?', a:'The globular head, an ATPase with ATP binding sites and active sites for actin.'},
      {q:'Name the proteins present in a thin filament.', a:'Two F actins, two tropomyosin filaments and troponin.'}
    ]
  },
  'contraction': {
    hook:'When you lift a bag, millions of sarcomeres shorten, yet neither actin nor myosin filaments get shorter. How is this possible?',
    chain:[
      'A motor neuron releases acetylcholine at the neuromuscular junction, creating an action potential in the sarcolemma.',
      'The action potential releases calcium from the sarcoplasmic reticulum, and calcium binds troponin, uncovering actin.',
      'Myosin heads, energised by ATP hydrolysis, bind actin to form cross bridges and pull actin towards the centre of the A band.',
      'Z lines come closer, so the I band and H zone shorten while the A band keeps its length.',
      'A new ATP breaks each cross bridge and the cycle repeats until calcium is pumped back and the muscle relaxes.'
    ],
    misconceptions:[
      {wrong:'The A band shortens during contraction.', right:'The A band retains its length; the I band gets reduced.'},
      {wrong:'ATP is needed only to form the cross bridge.', right:'A new ATP binding is also needed to break the cross bridge.'},
      {wrong:'White muscle fibres are rich in myoglobin.', right:'Red fibres are rich in myoglobin and mitochondria; white fibres have little myoglobin and depend on anaerobic processes.'}
    ],
    analogy:'Cross bridges are like a team pulling a rope hand over hand: the rope (actin) slides, while the people (myosin) stay in place.',
    analytical:[
      {q:'Why do muscles get fatigued after repeated activity?', a:'Anaerobic breakdown of glycogen produces lactic acid, which accumulates in the muscle.'},
      {q:'Why are red fibres called aerobic muscles?', a:'They have much myoglobin storing oxygen and plenty of mitochondria that use it to make ATP.'}
    ]
  },
  'axial': {
    hook:'Your skull looks like one bone, but it is made of 22. How does the body protect the brain and spinal cord with so many pieces?',
    chain:[
      'The human skeleton has 206 bones; 80 of them lie along the main axis as the axial skeleton.',
      'The skull has 8 cranial bones protecting the brain and 14 facial bones, plus a U-shaped hyoid and three ear ossicles in each ear.',
      'The skull rests on the atlas by two occipital condyles (dicondylic skull).',
      'Twenty-six vertebrae (7, 12, 5, 1, 1) enclose the spinal cord in the neural canal.',
      'Twelve pairs of ribs, the thoracic vertebrae and the sternum form the rib cage that protects the heart and lungs.'
    ],
    misconceptions:[
      {wrong:'Humans have 11 pairs of ribs.', right:'Humans have 12 pairs of ribs.'},
      {wrong:'False ribs are not connected to anything ventrally.', right:'False (vertebrochondral) ribs 8-10 join the seventh rib by hyaline cartilage; only 11 and 12 are floating.'},
      {wrong:'The vertebral column has 33 separate vertebrae in adults.', right:'NCERT counts 26 vertebrae: cervical 7, thoracic 12, lumbar 5, sacral 1 (fused) and coccygeal 1 (fused).'}
    ],
    analogy:'The axial skeleton is like the trunk of a tree: the skull is the crown protecting the most precious part, the vertebral column is the trunk and the ribs are a cage of branches around the chest.',
    analytical:[
      {q:'Why are ribs called bicephalic?', a:'Each rib has two articulation surfaces on its dorsal end.'},
      {q:'Give the functions of the vertebral column.', a:'It protects the spinal cord, supports the head and gives attachment to the ribs and back muscles.'}
    ]
  },
  'appendicular': {
    hook:'Your arm and leg look very different, yet each has exactly 30 bones. How are they built on the same plan?',
    chain:[
      'Each limb has one upper bone, two lower bones, a group of wrist or ankle bones, five palm or sole bones and fourteen phalanges.',
      'Fore limb: humerus, radius, ulna, 8 carpals, 5 metacarpals, 14 phalanges.',
      'Hind limb: femur, tibia, fibula, 7 tarsals, 5 metatarsals, 14 phalanges and the patella.',
      'The pectoral girdle (clavicle + scapula) joins the arm to the axial skeleton at the glenoid cavity.',
      'The pelvic girdle (coxal bones of ilium, ischium, pubis) joins the leg at the acetabulum.'
    ],
    misconceptions:[
      {wrong:'There are 8 tarsals.', right:'There are 8 carpals in the wrist but 7 tarsals in the ankle.'},
      {wrong:'The clavicle articulates with the glenoid cavity.', right:'The clavicle articulates with the acromion; the glenoid cavity articulates with the head of the humerus.'},
      {wrong:'The tibia is the longest bone.', right:'The femur (thigh bone) is the longest bone.'}
    ],
    analogy:'The limbs are like two models of the same toy: the arm is built for skill, the leg for strength, but both use the same 30-piece kit.',
    analytical:[
      {q:'Where is the scapula located?', a:'In the dorsal part of the thorax between the second and seventh ribs.'},
      {q:'What is the acetabulum?', a:'A cavity at the point of fusion of ilium, ischium and pubis, to which the thigh bone articulates.'}
    ]
  },
  'joints': {
    hook:'You can swing your arm in a full circle, but your knee bends only one way and your skull bones do not move at all. Why?',
    chain:[
      'Joints are points of contact between bones, or bones and cartilages, and act as a fulcrum for muscle force.',
      'Fibrous joints, like skull sutures, allow no movement.',
      'Cartilaginous joints, like those between vertebrae, allow limited movement.',
      'Synovial joints have a fluid filled cavity and allow considerable movement.',
      'The shape of the synovial joint decides the movement: ball and socket, hinge, pivot, gliding or saddle.'
    ],
    misconceptions:[
      {wrong:'The joint between atlas and axis is a hinge joint.', right:'It is a pivot joint; the knee is a hinge joint.'},
      {wrong:'Gout is caused by low calcium.', right:'Gout is due to uric acid crystals in joints; tetany is due to low Ca++.'},
      {wrong:'Muscular dystrophy is an autoimmune disease.', right:'Muscular dystrophy is mostly genetic; myasthenia gravis is the autoimmune disorder of the neuromuscular junction.'}
    ],
    analogy:'A ball and socket joint is like a computer mouse ball that can roll in any direction, while a hinge joint is like a door that opens only one way.',
    analytical:[
      {q:'Name the joint between carpal and metacarpal of the thumb.', a:'Saddle joint.'},
      {q:'Why is osteoporosis common in elderly women?', a:'It is age-related, and decreased levels of estrogen are a common cause of reduced bone mass.'}
    ]
  }
};
