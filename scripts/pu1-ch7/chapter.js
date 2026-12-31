/* PU-I Ch7 config for the chapter kit (scripts/pu1-bio-kit): names, icons, figures, narration lines. */
module.exports = {
  ch: 7, word: { en: 'seven', kn: 'ಏಳು', hi: 'सात' },
  title: 'Structural Organisation in Animals', titleKn: 'ಪ್ರಾಣಿಗಳಲ್ಲಿ ರಚನಾತ್ಮಕ ಸಂಘಟನೆ', titleHi: 'प्राणियों में संरचनात्मक संगठन',
  big: ['Structural Organisation', 'in Animals'], icon: '🐸', color: '#558B2F', grad: ['#1f3d0c', '#558B2F', '#a5cf7a'],
  slug: 'Structural_Organisation_in_Animals', short: 'Animal Organisation',
  names: {
    kn: ['ಅಂಗ ಮತ್ತು ಅಂಗವ್ಯೂಹ', 'ಕಪ್ಪೆ: ವಾಸ ಮತ್ತು ಹೊಂದಾಣಿಕೆಗಳು', 'ಕಪ್ಪೆಯ ಬಾಹ್ಯ ರೂಪವಿಜ್ಞಾನ', 'ಜೀರ್ಣಾಂಗ ವ್ಯೂಹ', 'ಉಸಿರಾಟ ಮತ್ತು ರಕ್ತಪರಿಚಲನೆ', 'ವಿಸರ್ಜನಾ ವ್ಯೂಹ', 'ನಿಯಂತ್ರಣ, ಸಹಕಾರ ಮತ್ತು ಜ್ಞಾನೇಂದ್ರಿಯಗಳು', 'ಸಂತಾನೋತ್ಪತ್ತಿ ವ್ಯೂಹ ಮತ್ತು ಬೆಳವಣಿಗೆ'],
    hi: ['अंग एवं अंग तंत्र', 'मेंढक: स्वभाव एवं अनुकूलन', 'मेंढक की बाह्य आकारिकी', 'पाचन तंत्र', 'श्वसन एवं परिसंचरण', 'उत्सर्जन तंत्र', 'नियंत्रण, समन्वय एवं संवेदी अंग', 'जनन तंत्र एवं परिवर्धन']
  },
  icons: { organisation: '🧩', frog: '🐸', morphology: '🔍', digestion: '🍽️', respcirc: '🫀', excretion: '💧', coordination: '🧠', reproduction: '🥚' },
  /* NCERT figures: number -> caption (pu1-ch7-assets/ncert-fig-7-N.jpg) */
  figs: { '1': 'External features of frog',
    '2': 'Diagrammatic representation of internal organs of frog showing complete digestive system',
    '3': 'Male reproductive system', '4': 'Female reproductive system' },
  /* figures shown after each topic in the notes */
  topicFigs: { morphology: ['1'], digestion: ['2'], reproduction: ['3', '4'] },
  /* slide panel per Study section ('ncert:fig-7-N' or null) */
  vis: { organisation: [null, null, null, null], frog: [null, null, null, null],
    morphology: [null, 'ncert:fig-7-1', 'ncert:fig-7-1', 'ncert:fig-7-1'], digestion: ['ncert:fig-7-2', 'ncert:fig-7-2', 'ncert:fig-7-2', 'ncert:fig-7-2'],
    respcirc: ['ncert:fig-7-2', null, 'ncert:fig-7-2', null], excretion: ['ncert:fig-7-2', null, 'ncert:fig-7-3', 'ncert:fig-7-2'],
    coordination: ['ncert:fig-7-3', null, null, 'ncert:fig-7-1'], reproduction: ['ncert:fig-7-3', 'ncert:fig-7-3', 'ncert:fig-7-4', 'ncert:fig-7-4'] },
  coverFig: '2', coverChips: ['🐸 Frog <span>·</span> Morphology <span>·</span> Anatomy', '🫀 Organ Systems of Frog'],
  draw: {
    organisation: 'Draw a flow chart cell → tissue → organ → organ system → organism with one example at each level, and list the four tissues of the heart.',
    frog: 'Make a table of aestivation, hibernation, camouflage and poikilotherm with the meaning of each, and write the classification of Rana tigrina.',
    morphology: 'Draw the external features of frog (NCERT Fig. 7.1). Label head, trunk, eye, forelimb and hind limb, and write the number of digits on each limb.',
    digestion: 'Draw the digestive system of frog (NCERT Fig. 7.2, NCERT Exercise 1). Label oesophagus, liver, gall bladder, stomach, intestine, rectum and cloaca.',
    respcirc: 'Make a table of cutaneous vs pulmonary respiration, and draw a block diagram of the three-chambered heart with sinus venosus and conus arteriosus.',
    excretion: 'Draw a flow chart of urine from kidney to cloaca, and a two-column table comparing the ureters of male and female frogs.',
    coordination: 'Draw a block diagram of the frog brain (forebrain, midbrain, hindbrain with their parts), and a table of the five sense organs.',
    reproduction: 'Draw the male (NCERT Fig. 7.3) and female (NCERT Fig. 7.4) reproductive systems of frog, and write the path of sperms below the male system.' },
  tipExamples: { 0: 'digestion', 1: 'reproduction', 2: 'morphology', 3: 'excretion', 4: 'respcirc' },
  comparePick: 'Pick any two to generate',
  premium: 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=1999&cu=INR&tn=PU-I%20Ch%207%20Premium',
  planner: { marks: 3, pattern: [0, 0, 1, 0] },
  qcard: { board: ['Digestive system of frog (Fig. 7.2)', 'Male reproductive system (Fig. 7.3)', 'Female reproductive system (Fig. 7.4)', 'Function of ureters', 'Cutaneous vs pulmonary respiration', 'Brain and sense organs of frog'],
    neet: ['<i>Rana tigrina</i> · Amphibia · poikilotherm', 'Aestivation summer · hibernation winter', 'Forelimb 4 digits · hind limb 5 webbed', 'Heart 3 chambers · RBCs nucleated', 'Male ureter = urinogenital duct · ureotelic', '10 pairs cranial nerves · vasa efferentia 10-12'] },
  say: {
    en: { cover: 'Welcome, dear students, to Chapter 7, Structural Organisation in Animals. I am Narendra Sir, and this is the BAIO Learning System. In this chapter we will study organs and organ systems, and then the frog: its habit, external morphology, digestive system, respiration and circulation, excretory system, control and coordination with the sense organs, and the reproductive systems with development. Let us begin.',
          close: 'That brings us to the end of Chapter 7, Structural Organisation in Animals. Revise the four basic tissues, aestivation and hibernation, the external features of the frog, the digestive system diagram, cutaneous and pulmonary respiration, the three-chambered heart, the function of the ureters, the brain and sense organs, and the male and female reproductive systems. All the best!' },
    kn: { cover: 'ಪ್ರೀತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳೇ, ಅಧ್ಯಾಯ ಏಳು, ಪ್ರಾಣಿಗಳಲ್ಲಿ ರಚನಾತ್ಮಕ ಸಂಘಟನೆಗೆ ಸ್ವಾಗತ. ನಾನು ನರೇಂದ್ರ ಸರ್, ಇದು BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್. ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಅಂಗಗಳು ಮತ್ತು ಅಂಗವ್ಯೂಹಗಳು, ನಂತರ ಕಪ್ಪೆಯ ವಾಸ, ಬಾಹ್ಯ ರೂಪವಿಜ್ಞಾನ, ಜೀರ್ಣಾಂಗ ವ್ಯೂಹ, ಉಸಿರಾಟ ಮತ್ತು ರಕ್ತಪರಿಚಲನೆ, ವಿಸರ್ಜನಾ ವ್ಯೂಹ, ನಿಯಂತ್ರಣ ಮತ್ತು ಜ್ಞಾನೇಂದ್ರಿಯಗಳು ಹಾಗೂ ಸಂತಾನೋತ್ಪತ್ತಿ ವ್ಯೂಹ ಮತ್ತು ಬೆಳವಣಿಗೆಯನ್ನು ಕಲಿಯೋಣ. ಆರಂಭಿಸೋಣ.',
          close: 'ಇದರೊಂದಿಗೆ ಅಧ್ಯಾಯ ಏಳು ಮುಗಿಯಿತು. ನಾಲ್ಕು ಮೂಲ ಅಂಗಾಂಶಗಳು, ಬೇಸಿಗೆ ಮತ್ತು ಚಳಿಗಾಲದ ನಿದ್ರೆ, ಕಪ್ಪೆಯ ಬಾಹ್ಯ ಲಕ್ಷಣಗಳು, ಜೀರ್ಣಾಂಗ ವ್ಯೂಹದ ಚಿತ್ರ, ಚರ್ಮ ಮತ್ತು ಶ್ವಾಸಕೋಶದ ಉಸಿರಾಟ, ಮೂರು ಕೋಣೆಗಳ ಹೃದಯ, ಮೂತ್ರನಾಳಗಳ ಕಾರ್ಯ, ಮಿದುಳು ಮತ್ತು ಜ್ಞಾನೇಂದ್ರಿಯಗಳು ಹಾಗೂ ಗಂಡು ಮತ್ತು ಹೆಣ್ಣು ಸಂತಾನೋತ್ಪತ್ತಿ ವ್ಯೂಹಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ. ಶುಭವಾಗಲಿ!' },
    hi: { cover: 'प्यारे विद्यार्थियों, अध्याय सात, प्राणियों में संरचनात्मक संगठन में आपका स्वागत है। मैं नरेंद्र सर हूँ, और यह BAIO लर्निंग सिस्टम है। इस अध्याय में हम अंग और अंग तंत्र, फिर मेंढक का स्वभाव, बाह्य आकारिकी, पाचन तंत्र, श्वसन और परिसंचरण, उत्सर्जन तंत्र, नियंत्रण और संवेदी अंग, तथा जनन तंत्र और परिवर्धन पढ़ेंगे। चलिए शुरू करते हैं।',
          close: 'इसके साथ अध्याय सात पूरा हुआ। चार मूल ऊतक, ग्रीष्म और शीत निद्रा, मेंढक के बाह्य लक्षण, पाचन तंत्र का चित्र, त्वचीय और फुप्फुसीय श्वसन, तीन कक्षों वाला हृदय, मूत्रवाहिनियों का कार्य, मस्तिष्क और संवेदी अंग, तथा नर और मादा जनन तंत्र दोहराइए। शुभकामनाएँ!' }
  },
  os: {
    en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 7, Structural Organisation in Animals, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
          outro: 'That completes the one-shot revision of Structural Organisation in Animals. Quickly recall the big ideas. Complex animals have only four basic tissues, and the heart has all four. The Indian bullfrog, Rana tigrina, is a poikilotherm that aestivates in summer and hibernates in winter. It never drinks water; it absorbs it through the skin. The forelimb has four digits and the hind limb five webbed digits, and males have vocal sacs and copulatory pads. Bile is made by the liver and stored in the gall bladder. The frog breathes through skin in water and through lungs on land, and its heart has three chambers. In males the ureter is a urinogenital duct, and the frog is ureotelic. There are ten pairs of cranial nerves. Vasa efferentia, ten to twelve, open into Bidder\'s canal, and a female lays two thousand five hundred to three thousand eggs with external fertilisation. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
    kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಏಳು, ಪ್ರಾಣಿಗಳಲ್ಲಿ ರಚನಾತ್ಮಕ ಸಂಘಟನೆಯ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
          outro: 'ಇದರೊಂದಿಗೆ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ಸಂಕೀರ್ಣ ಪ್ರಾಣಿಗಳಲ್ಲಿ ನಾಲ್ಕೇ ಮೂಲ ಅಂಗಾಂಶಗಳಿವೆ. ರಾನಾ ಟೈಗ್ರಿನಾ ಶೀತರಕ್ತ ಪ್ರಾಣಿ; ಬೇಸಿಗೆಯಲ್ಲಿ ಏಸ್ಟಿವೇಷನ್, ಚಳಿಗಾಲದಲ್ಲಿ ಹೈಬರ್ನೇಷನ್. ಮುಂಗಾಲಿಗೆ ನಾಲ್ಕು, ಹಿಂಗಾಲಿಗೆ ಐದು ಬೆರಳುಗಳು. ಪಿತ್ತರಸ ಯಕೃತ್ತಿನಲ್ಲಿ ಉತ್ಪತ್ತಿಯಾಗಿ ಪಿತ್ತಕೋಶದಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ. ಹೃದಯಕ್ಕೆ ಮೂರು ಕೋಣೆಗಳು. ಗಂಡು ಕಪ್ಪೆಯಲ್ಲಿ ಮೂತ್ರನಾಳವು ಮೂತ್ರಜನನ ನಾಳ. ಹತ್ತು ಜೊತೆ ಕಪಾಲ ನರಗಳು. ಹೆಣ್ಣು ಕಪ್ಪೆ ಎರಡೂವರೆ ಸಾವಿರದಿಂದ ಮೂರು ಸಾವಿರ ಅಂಡಗಳನ್ನು ಇಡುತ್ತದೆ. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
    hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय सात, प्राणियों में संरचनात्मक संगठन, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
          outro: 'इसके साथ वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। जटिल प्राणियों में केवल चार मूल ऊतक होते हैं। राना टिग्रिना असमतापी है; गर्मी में ग्रीष्म निद्रा और सर्दी में शीत निद्रा लेता है। अग्रपाद में चार और पश्चपाद में पाँच अँगुलियाँ होती हैं। पित्त यकृत बनाता है और पित्ताशय में संचित होता है। हृदय में तीन कक्ष होते हैं। नर में मूत्रवाहिनी मूत्रजनन नलिका का कार्य करती है। कपाल तंत्रिकाएँ दस जोड़ी होती हैं। मादा एक बार में ढाई से तीन हज़ार अंडे देती है। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
  }
};
