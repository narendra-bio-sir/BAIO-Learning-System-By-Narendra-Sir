/* PU-I Ch16 Concept Builder (English): hook, chain, misconceptions, analogy, analytical questions per topic.
   Facts follow NCERT Class 11 Ch 16. KN/HI versions are in tr-kn-more.js / tr-hi-more.js. */
module.exports = {
  'wastes': {
    hook:'A fish lets ammonia simply leak out into the water, but a bird packs its waste into a white paste. Why do animals throw out nitrogen in such different forms?',
    chain:[
      'Breaking down proteins produces nitrogen-containing waste, first as ammonia.',
      'Ammonia is the most toxic and must be diluted with a lot of water.',
      'Animals with plenty of water (bony fishes, aquatic amphibians and insects) release ammonia directly by diffusion.',
      'Land animals must save water, so they convert ammonia into less toxic urea (mammals) or uric acid (reptiles, birds, insects).',
      'So the form of nitrogenous waste depends mainly on the availability of water in the habitat.'
    ],
    misconceptions:[
      {wrong:'Kidneys remove ammonia in ammonotelic animals.', right:'Ammonia is excreted mainly by diffusion across body surfaces or gills as ammonium ions; kidneys play no significant role.'},
      {wrong:'All fishes are ammonotelic.', right:'Many bony fishes are ammonotelic, but marine fishes are mainly ureotelic.'},
      {wrong:'Urea is made in the kidney.', right:'Urea is made from ammonia in the liver and then filtered out by the kidneys.'}
    ],
    analogy:'Ammonia is like loose, smelly garbage that must be washed away with lots of water; uric acid is like garbage compressed into a dry brick that can be thrown out with almost no water.',
    analytical:[
      {q:'Why are birds uricotelic?', a:'Uric acid is the least toxic and can be removed as a paste with minimum loss of water, which suits flight and life on land.'},
      {q:'Why do some ureotelic animals keep urea in the kidney matrix?', a:'To maintain a desired osmolarity in the kidney, which helps in concentrating urine.'}
    ]
  },
  'system': {
    hook:'Your two kidneys together weigh less than a mango, yet they filter about 180 litres of fluid a day. How is such a small organ built for so much work?',
    chain:[
      'The excretory system has two kidneys, two ureters, a urinary bladder and a urethra.',
      'Each kidney is bean shaped, 10-12 cm long, lying against the back wall between the last thoracic and third lumbar vertebrae.',
      'Vessels, nerves and the ureter enter at the hilum, which leads into the renal pelvis with its calyces.',
      'Inside, an outer cortex and an inner medulla with medullary pyramids are found; the cortex dips between pyramids as columns of Bertini.',
      'About a million nephrons packed into this space do the actual filtering.'
    ],
    misconceptions:[
      {wrong:'Columns of Bertini are part of the medulla.', right:'They are extensions of the cortex between the medullary pyramids.'},
      {wrong:'The kidneys are in the front of the abdomen.', right:'They lie close to the dorsal inner wall of the abdominal cavity.'},
      {wrong:'The ureter starts at the outer convex surface.', right:'The ureter, vessels and nerves enter through the hilum on the inner concave surface.'}
    ],
    analogy:'The kidney is like a water treatment plant: pipes enter at one gate (hilum), a million small filter units (nephrons) work in the outer and inner halls (cortex and medulla), and cleaned waste water leaves through one main drain (ureter).',
    analytical:[
      {q:'Where do the collecting ducts finally open?', a:'Many collecting ducts converge and open into the renal pelvis through the medullary pyramids in the calyces.'},
      {q:'What would happen if one ureter were blocked?', a:'Urine from that kidney could not reach the bladder and would collect in the renal pelvis of that kidney.'}
    ]
  },
  'nephron': {
    hook:'One nephron is thinner than a hair, yet it has a filter, a winding tube and a hairpin loop. Why does it need so many parts?',
    chain:[
      'Blood enters the glomerulus through the afferent arteriole and leaves through the efferent arteriole.',
      'Bowman\'s capsule surrounds the glomerulus to catch the filtrate; together they form the Malpighian body.',
      'The filtrate then flows through the PCT, Henle\'s loop, the DCT and finally the collecting duct, which change its composition.',
      'Most nephrons are cortical with short loops; juxta medullary nephrons have long loops reaching deep into the medulla.',
      'The efferent arteriole forms peritubular capillaries and the U-shaped vasa recta that runs beside Henle\'s loop.'
    ],
    misconceptions:[
      {wrong:'Blood leaves the glomerulus through a venule.', right:'It leaves through the efferent arteriole, which then forms the peritubular capillaries.'},
      {wrong:'Most nephrons are juxta medullary.', right:'Most nephrons are cortical with short loops; only some are juxta medullary.'},
      {wrong:'The loop of Henle lies in the cortex.', right:'The Malpighian body, PCT and DCT are in the cortex; the loop of Henle dips into the medulla.'}
    ],
    analogy:'A nephron is like a sieve followed by a long sorting conveyor belt: the sieve (glomerulus) lets almost everything through, and workers along the belt (tubule) pick back the useful items.',
    analytical:[
      {q:'Why is the vasa recta reduced in cortical nephrons?', a:'Their loops of Henle are very short and barely enter the medulla, so a long parallel vessel is not needed.'},
      {q:'Which nephrons help most in concentrating urine, and why?', a:'Juxta medullary nephrons, because their long loops and vasa recta reach deep into the medulla where the osmotic gradient is built.'}
    ]
  },
  'formation': {
    hook:'Your kidneys filter about 180 litres a day, yet you pass only about one and a half litres of urine. Where does the rest go?',
    chain:[
      'Glomerular blood pressure pushes plasma through three layers into Bowman\'s capsule.',
      'Podocytes leave fine slit pores, so everything except proteins passes: ultra filtration.',
      'About 125 ml of filtrate forms each minute (GFR), which is 180 litres a day.',
      'The tubules reabsorb nearly 99%: glucose, amino acids and sodium actively; water and nitrogenous wastes passively.',
      'Tubular cells also secrete H+, K+ and ammonia, keeping the ionic and acid-base balance.'
    ],
    misconceptions:[
      {wrong:'Plasma proteins are filtered into Bowman\'s capsule.', right:'Almost all plasma constituents except the proteins are filtered.'},
      {wrong:'Glucose is reabsorbed passively.', right:'Glucose, amino acids and Na+ are reabsorbed actively; nitrogenous wastes passively.'},
      {wrong:'GFR is the volume of blood filtered per minute.', right:'GFR is the volume of filtrate formed per minute (about 125 ml); about 1100-1200 ml of blood is filtered per minute.'}
    ],
    analogy:'Filtration is like emptying a whole cupboard onto the floor; reabsorption is putting back everything useful, and only the junk left behind is thrown away as urine.',
    analytical:[
      {q:'Why is glomerular filtration called ultra filtration?', a:'Blood is filtered so finely through the three layers and the slit pores that all plasma constituents except proteins pass through.'},
      {q:'How does the JGA respond to a fall in GFR?', a:'The JG cells release renin, which increases glomerular blood flow and brings GFR back to normal.'}
    ]
  },
  'tubules': {
    hook:'The same filtrate becomes more concentrated going down Henle\'s loop and more dilute coming back up. How can one tube do opposite things?',
    chain:[
      'The PCT has a brush border and reabsorbs nearly all nutrients and 70-80% of electrolytes and water.',
      'The descending limb lets water out but not salts, so the filtrate becomes concentrated.',
      'The ascending limb lets salts out but not water, so the filtrate becomes dilute and the medulla becomes salty.',
      'The DCT reabsorbs Na+ and water conditionally and secretes H+, K+ and NH3.',
      'The collecting duct can reabsorb large amounts of water, producing concentrated urine.'
    ],
    misconceptions:[
      {wrong:'The ascending limb is permeable to water.', right:'The ascending limb is impermeable to water; the descending limb is permeable to water.'},
      {wrong:'Maximum reabsorption occurs in the DCT.', right:'Maximum reabsorption (nutrients, 70-80% electrolytes and water) occurs in the PCT.'},
      {wrong:'The collecting duct only carries urine and does nothing else.', right:'It reabsorbs much water, passes some urea to the medulla and secretes H+ and K+.'}
    ],
    analogy:'The descending limb is like a sponge squeezed of water, and the ascending limb is like a salt shaker emptied into the surroundings.',
    analytical:[
      {q:'Why does the PCT have a brush border?', a:'Microvilli increase the surface area for the large amount of reabsorption that occurs there.'},
      {q:'How does the PCT help keep blood pH normal?', a:'It secretes H+ and ammonia into the filtrate and absorbs HCO3- from it.'}
    ]
  },
  'concentration': {
    hook:'A camel or a desert rat can make very concentrated urine to save water. How do our kidneys pull water back out of urine?',
    chain:[
      'Filtrate flows down and up the two limbs of Henle\'s loop in opposite directions: a counter current.',
      'Blood in the vasa recta also flows in a counter current beside the loop.',
      'The ascending limb pumps NaCl into the medulla, and the vasa recta recycles it; urea from the collecting duct adds to it.',
      'This builds an osmotic gradient from 300 mOsmol per litre in the cortex to about 1200 in the inner medulla.',
      'As the collecting duct passes through this salty medulla, water leaves it easily, so urine becomes up to four times concentrated.'
    ],
    misconceptions:[
      {wrong:'The gradient is caused only by NaCl.', right:'The gradient is mainly caused by NaCl and urea.'},
      {wrong:'Medullary osmolarity is highest in the cortex.', right:'It is lowest in the cortex (300) and rises to about 1200 mOsmol per litre in the inner medulla.'},
      {wrong:'Human urine can be made ten times more concentrated than the filtrate.', right:'Human kidneys can make urine nearly four times as concentrated as the initial filtrate.'}
    ],
    analogy:'The counter current is like two people passing buckets in opposite directions along a line: salt keeps being handed back into the medulla, so it piles up there instead of being washed away.',
    analytical:[
      {q:'Why must blood in the vasa recta flow in a counter current?', a:'So it gives back the NaCl it picks up to the interstitium and does not wash away the medullary gradient.'},
      {q:'What role does urea play in the counter current mechanism?', a:'Small amounts of urea enter the thin ascending limb and are returned to the interstitium by the collecting tubule, adding to the osmotic gradient.'}
    ]
  },
  'regulation': {
    hook:'After a long game in the sun you pass very little dark urine, but after drinking lots of water you pass a lot of pale urine. Who gives the kidneys these orders?',
    chain:[
      'Osmoreceptors sense changes in blood volume, body fluid volume and ionic concentration.',
      'On fluid loss the hypothalamus releases ADH from the neurohypophysis, so the later tubule reabsorbs more water.',
      'When GFR falls, JG cells release renin: angiotensinogen → angiotensin I → angiotensin II.',
      'Angiotensin II constricts vessels and makes the adrenal cortex release aldosterone, which saves Na+ and water.',
      'When the atria are stretched, ANF causes vasodilation and lowers BP, acting as a check on this system.'
    ],
    misconceptions:[
      {wrong:'ADH is made and released by the adenohypophysis.', right:'ADH is released from the neurohypophysis under the control of the hypothalamus.'},
      {wrong:'Aldosterone comes from the adrenal medulla.', right:'Aldosterone is released by the adrenal cortex when activated by angiotensin II.'},
      {wrong:'ANF raises blood pressure.', right:'ANF causes vasodilation and decreases blood pressure, opposing the renin-angiotensin mechanism.'}
    ],
    analogy:'ADH and aldosterone are like water-saving taps that close when the tank runs low; ANF is the overflow valve that opens when the tank is too full.',
    analytical:[
      {q:'Why does a person with low ADH pass large volumes of dilute urine?', a:'Without ADH, less water is reabsorbed from the latter parts of the tubule, so diuresis occurs.'},
      {q:'How does angiotensin II raise GFR in two ways?', a:'It constricts blood vessels, raising glomerular blood pressure, and it triggers aldosterone release, which increases Na+ and water reabsorption and blood volume.'}
    ]
  },
  'micturition': {
    hook:'A kidney patient can live for years with a machine cleaning the blood a few times a week. How can a cellophane tube do the job of a kidney?',
    chain:[
      'When the bladder fills, stretch receptors signal the CNS, which makes the bladder contract and the urethral sphincter relax: micturition.',
      'Normal urine is 1-1.5 litres a day, slightly acidic (pH 6.0), with 25-30 g urea.',
      'Lungs, liver, skin and even saliva help the kidneys remove wastes.',
      'If kidneys fail, urea collects in blood (uremia).',
      'In haemodialysis, blood flows through a cellophane tube in dialysing fluid without nitrogenous wastes, so wastes diffuse out down their concentration gradient.'
    ],
    misconceptions:[
      {wrong:'Dialysing fluid is pure water.', right:'Dialysing fluid has the same composition as plasma except the nitrogenous wastes.'},
      {wrong:'Heparin is added before returning blood to the body.', right:'Heparin (anticoagulant) is added before dialysis; anti-heparin is added before the blood is returned through a vein.'},
      {wrong:'Glycosuria indicates kidney stones.', right:'Glycosuria and ketonuria indicate diabetes mellitus; kidney stones are renal calculi.'}
    ],
    analogy:'Haemodialysis is like soaking dirty clothes in clean water: dirt moves from the clothes into the water because the water has none, while the clothes themselves stay in.',
    analytical:[
      {q:'Why is a close relative preferred as a kidney donor?', a:'It minimises the chances of rejection of the new kidney by the immune system of the host.'},
      {q:'Why does dialysing fluid contain salts like plasma?', a:'So that only nitrogenous wastes move out by concentration gradient while useful salts are not lost from the blood.'}
    ]
  }
};
