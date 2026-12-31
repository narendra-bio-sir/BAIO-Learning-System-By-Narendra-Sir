/* PU-I Ch15 Concept Builder (English): hook, chain, misconceptions, analogy, analytical questions per topic.
   Facts follow NCERT Class 11 Ch 15. KN/HI versions are in tr-kn-more.js / tr-hi-more.js. */
module.exports = {
  'plasma': {
    hook:'A sponge has no blood at all, yet each of its cells gets food and oxygen. Why do we need a special fluid when a sponge manages with sea water?',
    chain:[
      'Every living cell needs nutrients and oxygen, and its wastes must be removed continuously.',
      'Sponges and coelenterates simply circulate water from their surroundings through body cavities.',
      'Complex animals have cells far from the surface, so they use a body fluid, blood, to carry materials.',
      'Blood is a connective tissue: a fluid matrix, plasma (about 55%), with formed elements (about 45%).',
      'Plasma is mostly water (90-92%) with proteins (6-8%): fibrinogen for clotting, globulins for defense, albumins for osmotic balance.'
    ],
    misconceptions:[
      {wrong:'Plasma and serum are the same.', right:'Serum is plasma without the clotting factors; plasma still contains fibrinogen and the inactive clotting factors.'},
      {wrong:'Blood cannot be a connective tissue because it is a liquid.', right:'Blood has cells (formed elements) in a fluid matrix (plasma) and connects all parts of the body, so it is a special connective tissue.'},
      {wrong:'Plasma proteins are only food reserves.', right:'Plasma proteins have jobs: fibrinogen in clotting, globulins in defense and albumins in osmotic balance.'}
    ],
    analogy:'Plasma is like the water of a river: most of it is water, but it carries boats (cells), goods (glucose, amino acids) and dissolved salts to every town on its banks.',
    analytical:[
      {q:'A sample of blood left in a tube clots and a clear yellow fluid separates. Is this plasma or serum? Why?', a:'Serum, because the clotting factors and fibrinogen have been used up in forming the clot.'},
      {q:'Why are glucose and amino acids always found in plasma?', a:'They are always in transit in the body, being carried from the gut and liver to the cells.'}
    ]
  },
  'formed': {
    hook:'Your red blood cells have no nucleus, cannot divide, and die after about four months. Why would the body design its most important carrier this way?',
    chain:[
      'Formed elements are RBCs, WBCs and platelets, about 45% of blood.',
      'RBCs are the most abundant cells (5-5.5 million per cubic mm), made in the red bone marrow.',
      'In most mammals RBCs lose the nucleus and become biconcave, leaving more room for haemoglobin, which carries gases.',
      'RBCs live about 120 days and are destroyed in the spleen, the graveyard of RBCs.',
      'WBCs (6000-8000 per cubic mm) defend the body, and platelets from megakaryocytes help blood to clot.'
    ],
    misconceptions:[
      {wrong:'Lymphocytes are the most numerous white blood cells.', right:'Neutrophils are the most abundant WBCs (60-65%); lymphocytes are 20-25%.'},
      {wrong:'Platelets are complete cells with a nucleus.', right:'Platelets are cell fragments produced from megakaryocytes in the bone marrow.'},
      {wrong:'Monocytes are granulocytes.', right:'Monocytes and lymphocytes are agranulocytes; neutrophils, eosinophils and basophils are granulocytes.'}
    ],
    analogy:'Blood is a city: RBCs are delivery trucks carrying oxygen, WBCs are the police and army, and platelets are the repair crew that seals a burst pipe.',
    analytical:[
      {q:'A patient has a very low platelet count. What problem is expected and why?', a:'Clotting disorders with excessive loss of blood, because platelets release substances needed for coagulation.'},
      {q:'A blood report shows a high eosinophil count. What could it suggest?', a:'An infection or an allergic reaction, since eosinophils resist infections and are associated with allergy.'}
    ]
  },
  'groups': {
    hook:'Your blood looks the same as your friend\'s, yet a transfusion from the wrong friend can make your blood cells clump and burst. What makes blood different?',
    chain:[
      'RBCs carry surface antigens; for ABO grouping these are antigen A and antigen B.',
      'Plasma carries natural antibodies against the antigens the person lacks.',
      'If donor RBCs meet a matching antibody in the recipient, they clump and are destroyed.',
      'O has no antigens (universal donor) and AB has no antibodies (universal recipient).',
      'The Rh antigen is a second system; an Rh-ve person makes anti-Rh antibodies only after exposure to Rh+ve blood.'
    ],
    misconceptions:[
      {wrong:'Group O is the universal recipient.', right:'Group O is the universal donor; group AB is the universal recipient (NCERT Table 15.1).'},
      {wrong:'Erythroblastosis foetalis affects the first Rh+ve baby.', right:'The first baby is usually safe because the placenta separates the bloods; the mother is sensitised at delivery and later Rh+ve babies are at risk.'},
      {wrong:'An Rh-ve person always has anti-Rh antibodies.', right:'Anti-Rh antibodies form only after an Rh-ve person is exposed to Rh+ve blood.'}
    ],
    analogy:'Antigens are like ID cards on RBCs and antibodies are guards in the plasma. A guard attacks any ID card it was trained against, so a donor\'s ID cards must not match the recipient\'s guards.',
    analytical:[
      {q:'Why can a person of group A not receive blood from a group B donor?', a:'Group A plasma has anti-B antibodies, which react with antigen B on the donor RBCs and cause clumping.'},
      {q:'Why is anti-Rh antibody given to an Rh-ve mother right after her first Rh+ve delivery?', a:'It removes the Rh+ve foetal cells before she makes her own anti-Rh antibodies, protecting the next Rh+ve foetus.'}
    ]
  },
  'clotting': {
    hook:'Blood flows freely inside your vessels all day, yet a cut on your finger seals itself within minutes. How does blood know when to become solid?',
    chain:[
      'An injury makes platelets and damaged tissues release factors that start clotting.',
      'A cascade of linked enzymic reactions forms the enzyme complex thrombokinase.',
      'Thrombokinase converts inactive prothrombin into thrombin.',
      'Thrombin converts soluble fibrinogen into fibrin threads that trap dead and damaged formed elements: the clot.',
      'Calcium ions are needed at many steps, so clotting fails without them.'
    ],
    misconceptions:[
      {wrong:'Clotting factors are always active in the blood.', right:'They are present in the plasma in an inactive form and are activated only after injury.'},
      {wrong:'Lymph is the same as plasma.', right:'Lymph comes from tissue fluid; it lacks RBCs and most large proteins and contains mainly lymphocytes.'},
      {wrong:'Fats are absorbed directly into blood capillaries of the villi.', right:'Fats are absorbed through lymph in the lacteals of the intestinal villi.'}
    ],
    analogy:'Clotting is like a row of dominoes: one push (the injury) knocks each inactive factor into the next until the final domino, fibrin, builds a net over the cut.',
    analytical:[
      {q:'Why is sodium citrate, which removes calcium ions, added to blood stored in blood banks?', a:'Calcium ions are essential for clotting; removing them keeps the stored blood from clotting.'},
      {q:'If lymph vessels of a leg are blocked, why does the leg swell?', a:'Tissue fluid that leaks from capillaries is no longer drained back to the veins, so it collects in the tissues.'}
    ]
  },
  'pathways': {
    hook:'An insect\'s heart pumps blood that splashes around its organs in open spaces. Why did we evolve closed tubes instead?',
    chain:[
      'In open circulation (arthropods, molluscs) blood leaves vessels and fills body spaces called sinuses.',
      'In closed circulation (annelids, chordates) blood always stays inside vessels, so flow can be precisely regulated.',
      'Fishes have a 2-chambered heart that pumps only deoxygenated blood to the gills: single circulation.',
      'Amphibians and most reptiles have 3 chambers; blood mixes in the single ventricle: incomplete double circulation.',
      'Crocodiles, birds and mammals have 4 chambers, keeping the two bloods apart: double circulation.'
    ],
    misconceptions:[
      {wrong:'All reptiles have a 3-chambered heart.', right:'Crocodiles are reptiles with a 4-chambered heart.'},
      {wrong:'A fish heart pumps oxygenated blood to the body.', right:'A fish heart pumps deoxygenated blood to the gills; the gills send oxygenated blood on to the body.'},
      {wrong:'Annelids have open circulation like insects.', right:'Annelids and chordates have closed circulation; arthropods and molluscs have open circulation.'}
    ],
    analogy:'Open circulation is like flooding a field to water it; closed circulation is like drip irrigation through pipes, where you control exactly where the water goes.',
    analytical:[
      {q:'Why is double circulation an advantage for birds and mammals?', a:'Oxygenated and deoxygenated blood do not mix, so tissues receive fully oxygenated blood, which supports high energy needs and warm-bloodedness.'},
      {q:'Why do we call the circulation of frogs incomplete double circulation?', a:'There are two pathways (to lungs or skin and to the body), but blood mixes in the single ventricle.'}
    ]
  },
  'heart': {
    hook:'A heart removed from the body can keep beating for a while without any nerve. Where does the beat come from?',
    chain:[
      'The heart has two atria and two ventricles, separated by septa and guarded by valves.',
      'Valves (tricuspid, bicuspid, semilunar) let blood flow in one direction only.',
      'Specialised nodal tissue can produce action potentials without external stimuli: it is autoexcitable.',
      'The SAN produces the most action potentials (70-75 per minute), so it sets the rhythm: the pacemaker.',
      'The impulse passes to the AVN, AV bundle (bundle of His) and Purkinje fibres to make the ventricles contract.'
    ],
    misconceptions:[
      {wrong:'The bicuspid valve is on the right side of the heart.', right:'The tricuspid valve is on the right; the bicuspid (mitral) valve is between the left atrium and left ventricle.'},
      {wrong:'The brain starts every heartbeat.', right:'The SAN in the right atrium starts the beat; the brain only moderates the rate through the ANS.'},
      {wrong:'The AVN is in the left atrium.', right:'Both the SAN and the AVN are in the right atrium; the AVN is in its lower left corner near the AV septum.'}
    ],
    analogy:'The SAN is the drummer of a band: it beats fastest, so everyone else (AVN, bundle of His, Purkinje fibres) follows its rhythm.',
    analytical:[
      {q:'Why are the walls of the ventricles thicker than those of the atria?', a:'The ventricles pump blood out to the lungs and the whole body, so they need more muscle; the atria only push blood into the ventricles next to them.'},
      {q:'If the SAN stops working, why might the heart still beat, but slowly?', a:'Other nodal tissue such as the AVN is also autoexcitable but produces fewer action potentials, so it can take over at a slower rate.'}
    ]
  },
  'cycle': {
    hook:'A doctor can tell a lot just by listening to "lub-dub" through a stethoscope. What exactly makes those two sounds?',
    chain:[
      'In joint diastole all chambers relax and blood flows from the veins through the atria into the ventricles.',
      'The SAN fires and the atria contract, adding about 30% more blood to the ventricles.',
      'The ventricles contract; the AV valves close (lub) and the semilunar valves open to push blood into the arteries.',
      'The ventricles relax; the semilunar valves close (dub) and the AV valves open again.',
      'This cycle repeats 72 times a minute (0.8 s each), pumping about 70 mL per beat: about 5 L per minute.'
    ],
    misconceptions:[
      {wrong:'The lub sound is made by the semilunar valves.', right:'Lub is the closure of the tricuspid and bicuspid valves; dub is the closure of the semilunar valves.'},
      {wrong:'Cardiac output is the blood pumped in one beat.', right:'Blood pumped per beat is the stroke volume (about 70 mL); cardiac output is stroke volume × heart rate (about 5 L per minute).'},
      {wrong:'The T-wave shows atrial contraction.', right:'The P-wave shows atrial depolarisation; the T-wave shows repolarisation of the ventricles.'}
    ],
    analogy:'The cardiac cycle is like a two-stage water pump: a small tank (atrium) tops up the big tank (ventricle), and one-way flaps (valves) stop water from flowing back.',
    analytical:[
      {q:'An athlete has a resting stroke volume of 100 mL and a heart rate of 50 per minute. What is the cardiac output?', a:'100 mL × 50 = 5000 mL, or 5 litres per minute, the same output with fewer beats.'},
      {q:'How can an ECG be used to find the heart rate?', a:'By counting the number of QRS complexes in a given time period.'}
    ]
  },
  'circulation': {
    hook:'The blood from your intestine, rich with digested food, does not go straight to your heart. Where does it stop first, and why?',
    chain:[
      'Arteries and veins have three layers; the middle smooth-muscle layer (tunica media) is thinner in veins.',
      'Pulmonary circulation: right ventricle → pulmonary artery → lungs → pulmonary veins → left atrium.',
      'Systemic circulation: left ventricle → aorta → tissues → vena cava → right atrium.',
      'The hepatic portal vein takes blood from the intestine to the liver before it joins the systemic circulation.',
      'The heart is myogenic, but the medulla speeds it up (sympathetic) or slows it down (parasympathetic).'
    ],
    misconceptions:[
      {wrong:'All arteries carry oxygenated blood.', right:'The pulmonary artery carries deoxygenated blood to the lungs; the pulmonary veins carry oxygenated blood.'},
      {wrong:'Heart failure and cardiac arrest are the same.', right:'In heart failure the heart pumps poorly; in cardiac arrest it stops beating; a heart attack is sudden damage to heart muscle.'},
      {wrong:'Parasympathetic signals increase the heart rate.', right:'Sympathetic signals increase the heart rate and cardiac output; parasympathetic signals decrease them.'}
    ],
    analogy:'The heart is a two-way bus station: one route (pulmonary) goes to the lungs to refuel with oxygen, and the other (systemic) delivers passengers to every town in the body.',
    analytical:[
      {q:'Why is a blood pressure of 140/90 a warning sign?', a:'Repeated readings of 140/90 or more show hypertension, which leads to heart disease and affects the brain and kidneys.'},
      {q:'How does atherosclerosis lead to angina?', a:'Deposits of calcium, fat and cholesterol narrow the coronary arteries, so not enough oxygen reaches the heart muscle, causing chest pain.'}
    ]
  }
};
