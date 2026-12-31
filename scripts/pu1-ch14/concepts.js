/* PU-I Ch14 Concept Builder (English): hook, chain, misconceptions, analogy, analytical questions per topic.
   Facts follow NCERT Class 11 Ch 14. KN/HI versions are in tr-kn-more.js / tr-hi-more.js. */
module.exports = {
  'organs': {
    hook:'A sponge has no nose, no lungs and no blood, yet it never runs out of oxygen. How does it breathe?',
    chain:[
      'Cells use oxygen to break down food molecules for energy and release harmful carbon dioxide.',
      'So oxygen must be supplied continuously and carbon dioxide removed; this exchange is breathing.',
      'Small, simple animals (sponges, coelenterates, flatworms) exchange gases by diffusion over the whole body surface.',
      'Larger animals need special surfaces: moist cuticle (earthworm), tracheal tubes (insects), gills (aquatic forms) or lungs (land forms).',
      'Frogs use both lungs and moist skin, so they show pulmonary and cutaneous respiration.'
    ],
    misconceptions:[
      {wrong:'Breathing and cellular respiration are the same thing.', right:'Breathing is the exchange of gases with the atmosphere; cellular respiration is the use of oxygen inside cells to release energy.'},
      {wrong:'All aquatic animals breathe through gills.', right:'Most aquatic arthropods, molluscs and fishes use gills, but frogs (amphibians) use lungs and moist skin.'},
      {wrong:'Insects carry oxygen in their blood like us.', right:'Insects carry atmospheric air directly to the tissues through a network of tracheal tubes.'}
    ],
    analogy:'A small hut needs only open windows for fresh air (diffusion through the body surface). A big building needs ducts and air-conditioning (tracheae, gills, lungs) to bring air to every room.',
    analytical:[
      {q:'Why can a flatworm rely on diffusion over its body surface but a human cannot?', a:'A flatworm is thin, so every cell is close to the surface. In a large animal most cells are far from the surface, so a special vascularised organ like the lungs is needed.'},
      {q:'Why must the skin of a frog stay moist?', a:'Gases dissolve in the moisture before diffusing across the skin; a dry skin cannot perform cutaneous respiration.'}
    ]
  },
  'human': {
    hook:'You can breathe and swallow through the same throat, yet food almost never goes into your windpipe. What guards the door?',
    chain:[
      'Air enters through the external nostrils, passes the nasal passage and nasal chamber, and reaches the pharynx.',
      'The pharynx is the common passage for food and air; it opens into the larynx (sound box).',
      'During swallowing the epiglottis covers the glottis, so food goes into the food pipe, not the larynx.',
      'The trachea divides at the 5th thoracic vertebra into bronchi, which branch into bronchioles and end in alveoli.',
      'Incomplete cartilaginous rings keep the airways open, and the double pleura with pleural fluid reduces friction.'
    ],
    misconceptions:[
      {wrong:'The trachea has complete rings of cartilage.', right:'The trachea, bronchi and initial bronchioles have incomplete cartilaginous rings.'},
      {wrong:'The trachea divides into bronchi just below the larynx.', right:'It divides in the mid-thoracic cavity at the level of the 5th thoracic vertebra.'},
      {wrong:'Pleural fluid helps in gas exchange.', right:'Pleural fluid reduces friction on the lung surface; gas exchange happens in the alveoli.'}
    ],
    analogy:'The airways are like the branches of an upside-down tree: the trachea is the trunk, the bronchi and bronchioles are branches, and the alveoli are millions of leaves where the real work happens.',
    analytical:[
      {q:'Why are the cartilaginous rings incomplete?', a:'They keep the airway from collapsing while the open part allows some flexibility; the rings support the trachea, bronchi and initial bronchioles.'},
      {q:'Why does food sometimes cause choking?', a:'If the epiglottis does not cover the glottis in time (for example while talking during swallowing), food can enter the larynx.'}
    ]
  },
  'steps': {
    hook:'We cannot squeeze or stretch our lungs directly, yet they fill and empty about 15 times every minute. How?',
    chain:[
      'The conducting part (nostrils to terminal bronchioles) carries, cleans, humidifies and warms the air.',
      'The exchange part (alveoli and their ducts) is where oxygen and carbon dioxide actually diffuse.',
      'The lungs sit in an air-tight thoracic chamber bounded by the vertebral column, sternum, ribs and diaphragm.',
      'Any change in thoracic volume is passed on to the lungs, so we change lung volume indirectly.',
      'Respiration has five steps: breathing, diffusion at alveoli, transport by blood, diffusion at tissues and cellular respiration.'
    ],
    misconceptions:[
      {wrong:'Gas exchange takes place in the trachea and bronchi too.', right:'Diffusion happens only in the alveoli; the conducting part only transports and conditions the air.'},
      {wrong:'The diaphragm forms the roof of the thorax.', right:'The dome-shaped diaphragm forms the floor (lower side) of the thoracic chamber.'},
      {wrong:'Respiration ends when air reaches the lungs.', right:'It continues through transport by blood, diffusion into tissues and use of oxygen by the cells.'}
    ],
    analogy:'The thorax is like a sealed box with a balloon inside. Pull the bottom of the box down and the balloon fills; push it back and the balloon empties, though you never touched the balloon.',
    analytical:[
      {q:'Why must the thoracic chamber be air-tight?', a:'Only an air-tight chamber passes a change in its volume to the lungs; a leak (as in a punctured chest wall) would stop the lungs from expanding.'},
      {q:'Why does gas exchange not happen in the bronchi?', a:'Their walls are thick and cartilage-supported with no thin vascular surface; only the very thin, vascularised alveoli allow diffusion.'}
    ]
  },
  'mechanism': {
    hook:'Air always moves from high pressure to low pressure. So how do your muscles make the air inside your lungs drop below the air outside?',
    chain:[
      'Air moves in or out because of a pressure gradient between the lungs and the atmosphere.',
      'In inspiration the diaphragm contracts (antero-posterior axis) and the external intercostals lift the ribs and sternum (dorso-ventral axis).',
      'Thoracic volume rises, so pulmonary volume rises and intra-pulmonary pressure falls below atmospheric pressure.',
      'Air rushes in; then the muscles relax, volumes fall and lung pressure rises slightly above atmospheric pressure.',
      'Air is pushed out; abdominal muscles can make breathing more forceful, and the normal rate is 12-16 per minute.'
    ],
    misconceptions:[
      {wrong:'Air is pushed into the lungs, which then expand.', right:'The lungs expand first (thoracic volume rises), pressure falls, and only then does air flow in.'},
      {wrong:'The diaphragm relaxes during inspiration.', right:'The diaphragm contracts during inspiration and relaxes during expiration.'},
      {wrong:'Normal expiration needs strong muscle contraction.', right:'Normal expiration is mainly relaxation of the diaphragm and intercostals; abdominal muscles help only in forceful breathing.'}
    ],
    analogy:'A syringe draws in water when you pull the plunger: volume up, pressure down, fluid in. Your diaphragm and intercostals are the plunger of your chest.',
    analytical:[
      {q:'Why does a fractured rib make breathing painful and shallow?', a:'The external intercostals must lift the ribs to increase thoracic volume; a broken rib cannot be raised properly, so the dorso-ventral expansion is reduced.'},
      {q:'What would happen if intra-pulmonary pressure equalled atmospheric pressure?', a:'There would be no pressure gradient, so no air would move in or out.'}
    ]
  },
  'volumes': {
    hook:'Even after you blow out as hard as you can, your lungs still hold over a litre of air. Why can you never empty them?',
    chain:[
      'A spirometer measures air volumes and helps in the clinical assessment of lung function.',
      'Tidal volume (about 500 mL) is the air in a normal breath; IRV and ERV are the extra air of forced breathing.',
      'Residual volume (1100-1200 mL) stays in the lungs even after a forcible expiration.',
      'Adding volumes gives capacities: IC = TV + IRV, EC = TV + ERV, FRC = ERV + RV.',
      'Vital capacity = ERV + TV + IRV; total lung capacity = VC + RV.'
    ],
    misconceptions:[
      {wrong:'Vital capacity is the total air in the lungs.', right:'Vital capacity leaves out the residual volume; total lung capacity = VC + RV.'},
      {wrong:'Functional residual capacity is the same as residual volume.', right:'FRC = ERV + RV, the air left after a normal (not forced) expiration.'},
      {wrong:'A healthy person breathes about 500 mL per minute.', right:'500 mL is per breath; at 12-16 breaths a minute it is about 6000-8000 mL per minute.'}
    ],
    analogy:'Think of the lungs as a water tank: the residual volume is the water below the tap that never drains, the tidal volume is what you use every few seconds, and the reserves are the extra you can draw in an emergency.',
    analytical:[
      {q:'Why is the residual volume useful?', a:'Air left in the alveoli keeps them from collapsing and allows gas exchange to continue between breaths.'},
      {q:'Calculate the vital capacity if TV = 500 mL, IRV = 2500 mL and ERV = 1000 mL.', a:'VC = ERV + TV + IRV = 1000 + 500 + 2500 = 4000 mL.'}
    ]
  },
  'exchange': {
    hook:'Oxygen in the alveoli has a pressure of 104 mm Hg, but in the blood coming to the lungs it is only 40. Which way will it move, and why so fast?',
    chain:[
      'Gases are exchanged by simple diffusion at the alveoli and at the tissues.',
      'Each gas moves down its own partial pressure gradient: O2 from alveoli to blood to tissues, CO2 the opposite way.',
      'CO2 is 20-25 times more soluble than O2, so much more CO2 diffuses per unit pressure difference.',
      'The diffusion membrane has three thin layers: alveolar epithelium, basement substance and capillary endothelium.',
      'Its total thickness is much less than a millimetre, so every factor favours fast diffusion.'
    ],
    misconceptions:[
      {wrong:'Oxygen is actively pumped into the blood.', right:'Oxygen moves by simple diffusion down its partial pressure gradient.'},
      {wrong:'CO2 needs a large pressure difference because it is a heavier gas.', right:'CO2 is 20-25 times more soluble, so even a small pCO2 difference (45 vs 40) moves enough CO2.'},
      {wrong:'The diffusion membrane is a single layer.', right:'It has three major layers: squamous epithelium of alveoli, basement substance and endothelium of capillaries.'}
    ],
    analogy:'Gases behave like people leaving a crowded hall for an empty corridor: they always spread from where they are crowded (high partial pressure) to where they are few (low partial pressure).',
    analytical:[
      {q:'Why does the pCO2 gradient (45 to 40 mm Hg) seem small compared with pO2 (104 to 40), yet CO2 is exchanged well?', a:'CO2 is 20-25 times more soluble than O2, so a small pressure difference is enough for large amounts of CO2 to diffuse.'},
      {q:'How would thickening of the alveolar walls affect a person?', a:'Diffusion would slow down because rate depends on membrane thickness; less oxygen would reach the blood (as in fibrosis).'}
    ]
  },
  'transport': {
    hook:'The same haemoglobin grabs oxygen in the lungs and lets it go in your muscles a few seconds later. How does it know where to let go?',
    chain:[
      'Blood carries gases: 97% of O2 by RBCs as oxyhaemoglobin and 3% dissolved in plasma.',
      'Haemoglobin binds up to four O2 reversibly; binding depends mainly on pO2 and is also affected by pCO2, H+ and temperature.',
      'The oxygen dissociation curve is sigmoid: high pO2, low pCO2, less H+ and lower temperature (lungs) favour binding.',
      'Low pO2, high pCO2, more H+ and higher temperature (tissues) favour release; 100 ml blood gives about 5 ml O2.',
      'CO2 travels 70% as bicarbonate (carbonic anhydrase), 20-25% as carbamino-haemoglobin and 7% dissolved; 100 ml blood gives about 4 ml CO2 to alveoli.'
    ],
    misconceptions:[
      {wrong:'Most CO2 is carried by haemoglobin.', right:'About 70% of CO2 is carried as bicarbonate; only 20-25% is carbamino-haemoglobin.'},
      {wrong:'Carbonic anhydrase is found only in plasma.', right:'RBCs contain a very high concentration of carbonic anhydrase; plasma has only minute quantities.'},
      {wrong:'Each haemoglobin molecule carries one oxygen molecule.', right:'Each haemoglobin molecule can carry a maximum of four molecules of O2.'}
    ],
    analogy:'Haemoglobin is like a delivery van: it loads parcels where there are many (lungs) and unloads them where they are needed and the street is busy and hot (active tissues with high CO2, H+ and temperature).',
    analytical:[
      {q:'Why do exercising muscles receive more oxygen from the same blood?', a:'Active muscles have lower pO2, higher pCO2, more H+ and higher temperature, all of which favour dissociation of oxygen from oxyhaemoglobin.'},
      {q:'What happens to the carbonic anhydrase reaction at the alveoli?', a:'pCO2 is low, so the reaction runs backwards: HCO3- and H+ form H2CO3, which gives CO2 and H2O, and CO2 diffuses into the alveoli.'}
    ]
  },
  'regulation': {
    hook:'You can hold your breath, but only for so long: something forces you to breathe again. Is it the lack of oxygen, or something else?',
    chain:[
      'The neural system keeps the respiratory rhythm suited to the needs of the tissues.',
      'The respiratory rhythm centre in the medulla is primarily responsible for this regulation.',
      'The pneumotaxic centre in the pons can shorten inspiration and so change the breathing rate.',
      'A chemosensitive area beside the rhythm centre, and receptors in the aortic arch and carotid artery, sense CO2 and H+.',
      'Rising CO2 and H+ make us breathe more; the role of oxygen in the rhythm is quite insignificant.'
    ],
    misconceptions:[
      {wrong:'Low oxygen is the main signal that controls normal breathing.', right:'CO2 and H+ concentration are the main signals; the role of O2 is quite insignificant.'},
      {wrong:'The pneumotaxic centre is in the medulla.', right:'The pneumotaxic centre is in the pons; the rhythm centre and chemosensitive area are in the medulla.'},
      {wrong:'Emphysema is an inflammation of the bronchi.', right:'Emphysema is damage to the alveolar walls; asthma is inflammation of the bronchi and bronchioles.'}
    ],
    analogy:'The medulla is the drummer keeping the beat, the pons is the conductor who can speed it up by shortening each beat, and the CO2 sensors are the audience shouting louder when the music is too slow.',
    analytical:[
      {q:'Why do we breathe faster during exercise?', a:'Exercising muscles produce more CO2 and H+; the chemosensitive area and the aortic and carotid receptors sense this and signal the rhythm centre to increase breathing.'},
      {q:'Why do stone-cutters develop lung fibrosis?', a:'Long exposure to dust overwhelms the defence mechanism, causing inflammation and proliferation of fibrous tissue in the lungs.'}
    ]
  }
};
