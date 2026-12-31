/* PU-I Ch15 config for the chapter kit (scripts/pu1-bio-kit): names, icons, figures, narration lines. */
module.exports = {
  ch: 15, word: { en: 'fifteen', kn: 'ಹದಿನೈದು', hi: 'पंद्रह' },
  title: 'Body Fluids and Circulation', titleKn: 'ದೇಹ ದ್ರವಗಳು ಮತ್ತು ಪರಿಚಲನೆ', titleHi: 'शरीर द्रव तथा परिसंचरण',
  big: ['Body Fluids and', 'Circulation'], icon: '❤️', color: '#b3262e', grad: ['#5c0b12', '#b3262e', '#e0565c'],
  slug: 'Body_Fluids_and_Circulation', short: 'Circulation',
  names: {
    kn: ['ರಕ್ತ ಮತ್ತು ಪ್ಲಾಸ್ಮಾ', 'ರೂಪುಗೊಂಡ ಘಟಕಗಳು', 'ರಕ್ತದ ಗುಂಪುಗಳು: ABO ಮತ್ತು Rh', 'ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ ಮತ್ತು ದುಗ್ಧರಸ', 'ಪರಿಚಲನಾ ಮಾರ್ಗಗಳು', 'ಮಾನವ ಹೃದಯ', 'ಹೃದಯ ಚಕ್ರ ಮತ್ತು ECG', 'ದ್ವಿ ಪರಿಚಲನೆ, ನಿಯಂತ್ರಣ ಮತ್ತು ಅಸ್ವಸ್ಥತೆಗಳು'],
    hi: ['रक्त और प्लाज्मा', 'संगठित पदार्थ', 'रक्त समूह: ABO और Rh', 'रक्त का स्कंदन और लसीका', 'परिसंचरण पथ', 'मानव हृदय', 'हृद चक्र और ECG', 'दोहरा परिसंचरण, नियमन और विकार']
  },
  icons: { plasma: '🧪', formed: '🔴', groups: '🅰️', clotting: '🩹', pathways: '🐟', heart: '❤️', cycle: '📈', circulation: '🔁' },
  /* NCERT figures: number -> caption (pu1-ch15-assets/ncert-fig-15-N.jpg) */
  figs: { '1': 'Diagrammatic representation of formed elements in blood', '2': 'Section of a human heart',
    '3': 'Diagrammatic presentation of a standard ECG', '4': 'Schematic plan of blood circulation in human' },
  /* figures shown after each topic in the notes */
  topicFigs: { formed: ['1'], heart: ['2'], cycle: ['3'], circulation: ['4'] },
  /* slide panel per Study section ('ncert:fig-15-N' or null) */
  vis: { plasma: [null, null, null, null], formed: ['ncert:fig-15-1', null, 'ncert:fig-15-1', null], groups: [null, null, null, null], clotting: [null, null, null, null],
    pathways: [null, null, null, null], heart: [null, 'ncert:fig-15-2', 'ncert:fig-15-2', null], cycle: [null, null, null, 'ncert:fig-15-3'],
    circulation: ['ncert:fig-15-4', 'ncert:fig-15-4', null, null] },
  coverFig: '2', coverChips: ['🩸 Blood <span>·</span> Groups <span>·</span> Clotting', '❤️ Heart, ECG &amp; Circulation'],
  draw: {
    plasma: 'Make a labelled pie chart of the composition of blood (plasma and formed elements) and of plasma (water, proteins, other substances), with the role of each plasma protein.',
    formed: 'Draw the formed elements of blood (NCERT Fig. 15.1). Label the RBC, platelets, neutrophil, eosinophil, basophil, monocyte and B and T lymphocytes, and write the count or percentage of each.',
    groups: 'Make a neat table of the ABO blood groups (NCERT Table 15.1) with antigens, antibodies and donor groups, and draw a flow chart of how erythroblastosis foetalis develops.',
    clotting: 'Make a flow chart of blood clotting from injury to fibrin clot, showing thrombokinase, prothrombin, thrombin, fibrinogen, fibrin and calcium ions.',
    pathways: 'Draw simple block diagrams of a 2-chambered, 3-chambered and 4-chambered heart, and name the circulation (single, incomplete double, double) and one animal for each.',
    heart: 'Draw a neat labelled diagram of the section of the human heart (NCERT Fig. 15.2). Label the aorta, vena cava, pulmonary artery, pulmonary veins, SAN, AVN, bundle of His, chordae tendinae, both atria and ventricles, inter-ventricular septum and apex.',
    cycle: 'Draw a standard ECG (NCERT Fig. 15.3). Label P, Q, R, S and T and write what each wave represents.',
    circulation: 'Draw the schematic plan of blood circulation in human (NCERT Fig. 15.4). Show the pulmonary and systemic circuits with arrows and colour oxygenated and deoxygenated blood differently.' },
  tipExamples: { 0: 'heart', 1: 'formed', 2: 'groups', 3: 'cycle', 4: 'circulation' },
  comparePick: 'Pick any two to generate',
  premium: 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=1999&cu=INR&tn=PU-I%20Ch%2015%20Premium',
  planner: { marks: 6, pattern: [1, 0, 0, 1] },
  qcard: { board: ['Section of the human heart (labelled diagram)', 'Formed elements and their functions', 'ABO and Rh blood groups', 'Mechanism of blood clotting', 'Cardiac cycle · heart sounds · ECG', 'Double circulation · regulation · disorders'],
    neet: ['Neutrophils 60-65% · basophils 0.5-1% (least)', 'O = universal donor · AB = universal recipient', 'Thrombokinase → thrombin → fibrin · Ca<sup>++</sup>', 'SAN and AVN both in the right atrium', 'Cycle 0.8 s · stroke volume 70 mL · output 5 L', 'P atria · QRS ventricles · T repolarisation'] },
  say: {
    en: { cover: 'Welcome, dear students, to Chapter 15, Body Fluids and Circulation. I am Narendra Sir, and this is the BAIO Learning System. In this chapter we will study blood and its plasma, the formed elements, blood groups, clotting and lymph, the types of circulation in animals, the structure of the human heart, the cardiac cycle and ECG, and double circulation with its regulation and disorders. Let us begin.',
          close: 'That brings us to the end of Chapter 15, Body Fluids and Circulation. Revise the plasma proteins, the counts of formed elements, the ABO table and Rh factor, the clotting steps, the vertebrate hearts, the parts and nodal tissue of the human heart, the cardiac cycle, the ECG waves and the circulatory disorders. All the best!' },
    kn: { cover: 'ಪ್ರೀತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳೇ, ಅಧ್ಯಾಯ ಹದಿನೈದು, ದೇಹ ದ್ರವಗಳು ಮತ್ತು ಪರಿಚಲನೆಗೆ ಸ್ವಾಗತ. ನಾನು ನರೇಂದ್ರ ಸರ್, ಇದು BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್. ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ರಕ್ತ ಮತ್ತು ಪ್ಲಾಸ್ಮಾ, ರೂಪುಗೊಂಡ ಘಟಕಗಳು, ರಕ್ತದ ಗುಂಪುಗಳು, ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ ಮತ್ತು ದುಗ್ಧರಸ, ಪ್ರಾಣಿಗಳಲ್ಲಿ ಪರಿಚಲನೆಯ ವಿಧಗಳು, ಮಾನವ ಹೃದಯದ ರಚನೆ, ಹೃದಯ ಚಕ್ರ ಮತ್ತು ECG, ಹಾಗೂ ದ್ವಿ ಪರಿಚಲನೆ, ಅದರ ನಿಯಂತ್ರಣ ಮತ್ತು ಅಸ್ವಸ್ಥತೆಗಳನ್ನು ಕಲಿಯೋಣ. ಆರಂಭಿಸೋಣ.',
          close: 'ಇದರೊಂದಿಗೆ ಅಧ್ಯಾಯ ಹದಿನೈದು, ದೇಹ ದ್ರವಗಳು ಮತ್ತು ಪರಿಚಲನೆ ಮುಗಿಯಿತು. ಪ್ಲಾಸ್ಮಾ ಪ್ರೋಟೀನುಗಳು, ರೂಪುಗೊಂಡ ಘಟಕಗಳ ಸಂಖ್ಯೆ, ABO ಕೋಷ್ಟಕ ಮತ್ತು Rh ಅಂಶ, ಹೆಪ್ಪುಗಟ್ಟುವ ಹಂತಗಳು, ಕಶೇರುಕಗಳ ಹೃದಯಗಳು, ಮಾನವ ಹೃದಯದ ಭಾಗಗಳು ಮತ್ತು ಗಂಟು ಅಂಗಾಂಶ, ಹೃದಯ ಚಕ್ರ, ECG ತರಂಗಗಳು ಮತ್ತು ಪರಿಚಲನಾ ಅಸ್ವಸ್ಥತೆಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ. ಶುಭವಾಗಲಿ!' },
    hi: { cover: 'प्यारे विद्यार्थियों, अध्याय पंद्रह, शरीर द्रव तथा परिसंचरण में आपका स्वागत है। मैं नरेंद्र सर हूँ, और यह BAIO लर्निंग सिस्टम है। इस अध्याय में हम रक्त और प्लाज्मा, संगठित पदार्थ, रक्त समूह, स्कंदन और लसीका, जंतुओं में परिसंचरण के प्रकार, मानव हृदय की रचना, हृद चक्र और ECG, तथा दोहरा परिसंचरण, उसका नियमन और विकार पढ़ेंगे। चलिए शुरू करते हैं।',
          close: 'इसके साथ अध्याय पंद्रह, शरीर द्रव तथा परिसंचरण पूरा हुआ। प्लाज्मा प्रोटीन, संगठित पदार्थों की संख्या, ABO तालिका और Rh कारक, स्कंदन के चरण, कशेरुकियों के हृदय, मानव हृदय के भाग और नोडल ऊतक, हृद चक्र, ECG की तरंगें और परिसंचरण के विकार दोहराइए। शुभकामनाएँ!' }
  },
  os: {
    en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 15, Body Fluids and Circulation, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
          outro: 'That completes the one-shot revision of Body Fluids and Circulation. Quickly recall the big ideas. Blood is plasma plus formed elements; plasma is mostly water with fibrinogen, globulins and albumins. Neutrophils are the most common white cells and basophils the least. Group O is the universal donor and AB the universal recipient. Thrombin turns fibrinogen into fibrin, and calcium ions are essential. Fishes have single circulation, amphibians incomplete double, and birds and mammals double circulation. The SAN in the right atrium is the pacemaker. One cardiac cycle takes zero point eight seconds and the cardiac output is about five litres a minute. Lub is the closing of the AV valves and dub the closing of the semilunar valves. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
    kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಹದಿನೈದು, ದೇಹ ದ್ರವಗಳು ಮತ್ತು ಪರಿಚಲನೆಯ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
          outro: 'ಇದರೊಂದಿಗೆ ದೇಹ ದ್ರವಗಳು ಮತ್ತು ಪರಿಚಲನೆಯ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ರಕ್ತ ಎಂದರೆ ಪ್ಲಾಸ್ಮಾ ಮತ್ತು ರೂಪುಗೊಂಡ ಘಟಕಗಳು. ನ್ಯೂಟ್ರೋಫಿಲ್‌ಗಳು ಅತಿ ಹೆಚ್ಚು, ಬೇಸೋಫಿಲ್‌ಗಳು ಅತಿ ಕಡಿಮೆ. O ಗುಂಪು ಸಾರ್ವತ್ರಿಕ ದಾನಿ, AB ಗುಂಪು ಸಾರ್ವತ್ರಿಕ ಸ್ವೀಕರಿಸುವವರು. ಥ್ರಾಂಬಿನ್ ಫೈಬ್ರಿನೋಜೆನ್ ಅನ್ನು ಫೈಬ್ರಿನ್ ಆಗಿ ಬದಲಿಸುತ್ತದೆ, ಕ್ಯಾಲ್ಸಿಯಂ ಅಯಾನುಗಳು ಅಗತ್ಯ. ಬಲ ಹೃತ್ಕರ್ಣದಲ್ಲಿರುವ SAN ಗತಿನಿಯಂತ್ರಕ. ಒಂದು ಹೃದಯ ಚಕ್ರ ಸೊನ್ನೆ ಪಾಯಿಂಟ್ ಎಂಟು ಸೆಕೆಂಡು, ಹೃದಯದ ಉತ್ಪಾದನೆ ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು ಐದು ಲೀಟರ್. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
    hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय पंद्रह, शरीर द्रव तथा परिसंचरण, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
          outro: 'इसके साथ शरीर द्रव तथा परिसंचरण का वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। रक्त प्लाज्मा और संगठित पदार्थों से बना है। न्यूट्रोफिल सबसे अधिक और बेसोफिल सबसे कम होते हैं। O समूह सर्वदाता और AB समूह सर्वग्राही है। थ्रोम्बिन फाइब्रिनोजन को फाइब्रिन में बदलता है, और कैल्शियम आयन आवश्यक हैं। दाएँ अलिंद में स्थित SAN गति-प्रेरक है। एक हृद चक्र शून्य दशमलव आठ सेकंड का होता है और हृद निकास लगभग पाँच लीटर प्रति मिनट है। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
  }
};
