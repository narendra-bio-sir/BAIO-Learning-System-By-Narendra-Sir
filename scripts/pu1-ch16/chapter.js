/* PU-I Ch16 config for the chapter kit (scripts/pu1-bio-kit): names, icons, figures, narration lines. */
module.exports = {
  ch: 16, word: { en: 'sixteen', kn: 'ಹದಿನಾರು', hi: 'सोलह' },
  title: 'Excretory Products and their Elimination', titleKn: 'ವಿಸರ್ಜನಾ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಅವುಗಳ ನಿರ್ಮೂಲನೆ', titleHi: 'उत्सर्जी उत्पाद एवं उनका निष्कासन',
  big: ['Excretory Products and', 'their Elimination'], icon: '💧', color: '#9a4a14', grad: ['#4a1f05', '#9a4a14', '#d2843f'],
  slug: 'Excretory_Products_and_their_Elimination', short: 'Excretion',
  names: {
    kn: ['ಸಾರಜನಕಯುಕ್ತ ತ್ಯಾಜ್ಯಗಳು ಮತ್ತು ವಿಸರ್ಜನಾ ಅಂಗಗಳು', 'ಮಾನವ ವಿಸರ್ಜನಾ ವ್ಯವಸ್ಥೆ', 'ನೆಫ್ರಾನ್', 'ಮೂತ್ರ ರಚನೆ', 'ನಳಿಕೆಗಳ ಕಾರ್ಯಗಳು', 'ಪ್ರತಿ ಪ್ರವಾಹ ಕಾರ್ಯವಿಧಾನ', 'ಮೂತ್ರಪಿಂಡದ ಕಾರ್ಯದ ನಿಯಂತ್ರಣ', 'ಮೂತ್ರ ವಿಸರ್ಜನೆ, ಇತರ ಅಂಗಗಳು ಮತ್ತು ಅಸ್ವಸ್ಥತೆಗಳು'],
    hi: ['नाइट्रोजनी अपशिष्ट और उत्सर्जी अंग', 'मानव उत्सर्जन तंत्र', 'वृक्काणु (नेफ्रॉन)', 'मूत्र निर्माण', 'नलिकाओं के कार्य', 'प्रतिधारा क्रियाविधि', 'वृक्क के कार्यों का नियमन', 'मूत्रण, अन्य अंग और विकार']
  },
  icons: { wastes: '🐟', system: '🩺', nephron: '🔬', formation: '🧪', tubules: '🔄', concentration: '🧂', regulation: '⚖️', micturition: '🚻' },
  /* NCERT figures: number -> caption (pu1-ch16-assets/ncert-fig-16-N.jpg) */
  figs: { '1': 'Human urinary system', '2': 'Longitudinal section (diagrammatic) of kidney',
    '3': 'A diagrammatic representation of a nephron showing blood vessels, duct and tubule', '4': 'Malpighian body (renal corpuscle)',
    '5': 'Reabsorption and secretion of major substances at different parts of the nephron', '6': 'Diagrammatic representation of a nephron and vasa recta showing counter current mechanisms' },
  /* figures shown after each topic in the notes */
  topicFigs: { system: ['1', '2'], nephron: ['3', '4'], tubules: ['5'], concentration: ['6'] },
  /* slide panel per Study section ('ncert:fig-16-N' or null) */
  vis: { wastes: [null, null, null, null], system: ['ncert:fig-16-1', 'ncert:fig-16-1', 'ncert:fig-16-2', null],
    nephron: ['ncert:fig-16-4', 'ncert:fig-16-3', 'ncert:fig-16-3', null], formation: ['ncert:fig-16-4', 'ncert:fig-16-4', null, 'ncert:fig-16-5'],
    tubules: ['ncert:fig-16-5', 'ncert:fig-16-5', 'ncert:fig-16-5', null], concentration: ['ncert:fig-16-6', 'ncert:fig-16-6', null, null],
    regulation: [null, null, null, null], micturition: ['ncert:fig-16-1', null, null, null] },
  coverFig: '3', coverChips: ['💧 Kidney <span>·</span> Nephron <span>·</span> Urine', '⚖️ Counter Current &amp; Regulation'],
  draw: {
    wastes: 'Make a table of ammonotelic, ureotelic and uricotelic animals with examples, and a second table of flame cells, nephridia, Malpighian tubules and green glands with the animals that have them.',
    system: 'Draw the human urinary system (NCERT Fig. 16.1) and the L.S. of the kidney (NCERT Fig. 16.2). Label the adrenal gland, renal artery and vein, ureter, bladder, urethra, cortex, medulla, medullary pyramid, renal column, calyx and renal pelvis.',
    nephron: 'Draw a neat labelled diagram of a nephron with blood vessels (NCERT Fig. 16.3). Label the afferent and efferent arterioles, glomerulus, Bowman\'s capsule, PCT, Henle\'s loop with both limbs, DCT, collecting duct and vasa recta.',
    formation: 'Make a flow chart of urine formation: glomerular filtration (GFR 125 ml/min), reabsorption (99%) and secretion (H+, K+, ammonia), with the role of the JGA.',
    tubules: 'Draw a nephron outline (NCERT Fig. 16.5) and mark with arrows what is reabsorbed and secreted in the PCT, Henle\'s loop, DCT and collecting duct.',
    concentration: 'Draw the counter current mechanism (NCERT Fig. 16.6). Show the loop of Henle and vasa recta with arrows for NaCl, urea and water, and write 300, 600, 900 and 1200 mOsmol per litre on the side.',
    regulation: 'Make a flow chart of the renin-angiotensin mechanism from a fall in GFR to aldosterone, and show ADH and ANF beside it with their effects on blood pressure.',
    micturition: 'Draw a simple flow chart of the micturition reflex and a labelled sketch of haemodialysis (artery, heparin, cellophane tube, dialysing fluid, anti-heparin, vein).' },
  tipExamples: { 0: 'nephron', 1: 'wastes', 2: 'tubules', 3: 'concentration', 4: 'regulation' },
  comparePick: 'Pick any two to generate',
  premium: 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=1999&cu=INR&tn=PU-I%20Ch%2016%20Premium',
  planner: { marks: 6, pattern: [1, 0, 0, 1] },
  qcard: { board: ['Nephron with blood vessels (labelled diagram)', 'L.S. of kidney (labelled diagram)', 'Ammonotelism · ureotelism · uricotelism', 'Urine formation: filtration, reabsorption, secretion', 'Counter current mechanism', 'ADH · renin-angiotensin · ANF'],
    neet: ['Ammonia most toxic · uric acid least toxic', 'Marine fishes ureotelic · land snails uricotelic', 'GFR 125 ml/min = 180 L/day · 99% reabsorbed', 'Descending limb: water · ascending limb: salts', 'Medulla 300 → 1200 mOsmol L<sup>&minus;1</sup> (NaCl, urea)', 'ADH neurohypophysis · aldosterone adrenal cortex · ANF atria'] },
  say: {
    en: { cover: 'Welcome, dear students, to Chapter 16, Excretory Products and their Elimination. I am Narendra Sir, and this is the BAIO Learning System. In this chapter we will study the nitrogenous wastes and excretory organs of animals, the human excretory system, the nephron, how urine is formed, the functions of the tubules, the counter current mechanism, the regulation of kidney function, micturition, other excretory organs and disorders. Let us begin.',
          close: 'That brings us to the end of Chapter 16, Excretory Products and their Elimination. Revise the three nitrogenous wastes with their animals, the structure of the kidney and nephron, the values of GFR and reabsorption, the role of each tubule segment, the counter current mechanism, ADH, renin-angiotensin and ANF, and the disorders with haemodialysis. All the best!' },
    kn: { cover: 'ಪ್ರೀತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳೇ, ಅಧ್ಯಾಯ ಹದಿನಾರು, ವಿಸರ್ಜನಾ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಅವುಗಳ ನಿರ್ಮೂಲನೆಗೆ ಸ್ವಾಗತ. ನಾನು ನರೇಂದ್ರ ಸರ್, ಇದು BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್. ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಪ್ರಾಣಿಗಳ ಸಾರಜನಕಯುಕ್ತ ತ್ಯಾಜ್ಯಗಳು ಮತ್ತು ವಿಸರ್ಜನಾ ಅಂಗಗಳು, ಮಾನವ ವಿಸರ್ಜನಾ ವ್ಯವಸ್ಥೆ, ನೆಫ್ರಾನ್, ಮೂತ್ರ ರಚನೆ, ನಳಿಕೆಗಳ ಕಾರ್ಯಗಳು, ಪ್ರತಿ ಪ್ರವಾಹ ಕಾರ್ಯವಿಧಾನ, ಮೂತ್ರಪಿಂಡದ ಕಾರ್ಯದ ನಿಯಂತ್ರಣ, ಮೂತ್ರ ವಿಸರ್ಜನೆ, ಇತರ ವಿಸರ್ಜನಾ ಅಂಗಗಳು ಮತ್ತು ಅಸ್ವಸ್ಥತೆಗಳನ್ನು ಕಲಿಯೋಣ. ಆರಂಭಿಸೋಣ.',
          close: 'ಇದರೊಂದಿಗೆ ಅಧ್ಯಾಯ ಹದಿನಾರು, ವಿಸರ್ಜನಾ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಅವುಗಳ ನಿರ್ಮೂಲನೆ ಮುಗಿಯಿತು. ಮೂರು ಸಾರಜನಕಯುಕ್ತ ತ್ಯಾಜ್ಯಗಳು ಮತ್ತು ಅವುಗಳ ಪ್ರಾಣಿಗಳು, ಮೂತ್ರಪಿಂಡ ಮತ್ತು ನೆಫ್ರಾನಿನ ರಚನೆ, GFR ಮತ್ತು ಪುನರ್ಹೀರಿಕೆಯ ಮೌಲ್ಯಗಳು, ಪ್ರತಿ ನಳಿಕೆ ಭಾಗದ ಕಾರ್ಯ, ಪ್ರತಿ ಪ್ರವಾಹ ಕಾರ್ಯವಿಧಾನ, ADH, ರೆನಿನ್-ಆಂಜಿಯೋಟೆನ್ಸಿನ್ ಮತ್ತು ANF, ಹಾಗೂ ಅಸ್ವಸ್ಥತೆಗಳು ಮತ್ತು ಹಿಮೋಡಯಾಲಿಸಿಸ್ ಅನ್ನು ಪುನರಾವರ್ತಿಸಿ. ಶುಭವಾಗಲಿ!' },
    hi: { cover: 'प्यारे विद्यार्थियों, अध्याय सोलह, उत्सर्जी उत्पाद एवं उनका निष्कासन में आपका स्वागत है। मैं नरेंद्र सर हूँ, और यह BAIO लर्निंग सिस्टम है। इस अध्याय में हम जंतुओं के नाइट्रोजनी अपशिष्ट और उत्सर्जी अंग, मानव उत्सर्जन तंत्र, नेफ्रॉन, मूत्र निर्माण, नलिकाओं के कार्य, प्रतिधारा क्रियाविधि, वृक्क के कार्यों का नियमन, मूत्रण, अन्य उत्सर्जी अंग और विकार पढ़ेंगे। चलिए शुरू करते हैं।',
          close: 'इसके साथ अध्याय सोलह, उत्सर्जी उत्पाद एवं उनका निष्कासन पूरा हुआ। तीनों नाइट्रोजनी अपशिष्ट और उनके जंतु, वृक्क और नेफ्रॉन की रचना, GFR और पुनरवशोषण के मान, हर नलिका भाग का कार्य, प्रतिधारा क्रियाविधि, ADH, रेनिन-एंजियोटेंसिन और ANF, तथा विकार और हीमोडायलिसिस दोहराइए। शुभकामनाएँ!' }
  },
  os: {
    en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 16, Excretory Products and their Elimination, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
          outro: 'That completes the one-shot revision of Excretory Products and their Elimination. Quickly recall the big ideas. Ammonia is the most toxic waste and uric acid the least; bony fishes are ammonotelic, mammals ureotelic and birds uricotelic. Each kidney has about one million nephrons. The glomerulus filters about one hundred and twenty five millilitres a minute, that is one hundred and eighty litres a day, and nearly ninety nine percent is reabsorbed. The descending limb of Henle\'s loop lets out water and the ascending limb lets out salts. The counter current mechanism builds a gradient from three hundred to twelve hundred milliosmoles per litre. ADH saves water, renin and angiotensin raise blood pressure, and ANF lowers it. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
    kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಹದಿನಾರು, ವಿಸರ್ಜನಾ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಅವುಗಳ ನಿರ್ಮೂಲನೆಯ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
          outro: 'ಇದರೊಂದಿಗೆ ವಿಸರ್ಜನಾ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಅವುಗಳ ನಿರ್ಮೂಲನೆಯ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ಅಮೋನಿಯಾ ಅತಿ ವಿಷಕಾರಿ, ಯೂರಿಕ್ ಆಮ್ಲ ಅತಿ ಕಡಿಮೆ ವಿಷಕಾರಿ. ಪ್ರತಿ ಮೂತ್ರಪಿಂಡದಲ್ಲಿ ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ನೆಫ್ರಾನುಗಳಿವೆ. GFR ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು ನೂರ ಇಪ್ಪತ್ತೈದು ಮಿಲಿಲೀಟರ್, ಅಂದರೆ ದಿನಕ್ಕೆ ನೂರ ಎಂಬತ್ತು ಲೀಟರ್; ಸುಮಾರು ತೊಂಬತ್ತೊಂಬತ್ತು ಶೇಕಡಾ ಪುನರ್ಹೀರಿಕೆ ಆಗುತ್ತದೆ. ಹೆನ್ಲೆಯ ಕುಣಿಕೆಯ ಇಳಿಯುವ ಭಾಗ ನೀರನ್ನು, ಏರುವ ಭಾಗ ಲವಣಗಳನ್ನು ಹೊರಬಿಡುತ್ತದೆ. ADH ನೀರನ್ನು ಉಳಿಸುತ್ತದೆ, ರೆನಿನ್ ಮತ್ತು ಆಂಜಿಯೋಟೆನ್ಸಿನ್ ರಕ್ತದೊತ್ತಡ ಹೆಚ್ಚಿಸುತ್ತವೆ, ANF ಅದನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
    hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय सोलह, उत्सर्जी उत्पाद एवं उनका निष्कासन, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
          outro: 'इसके साथ उत्सर्जी उत्पाद एवं उनका निष्कासन का वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। अमोनिया सबसे अधिक विषैला और यूरिक अम्ल सबसे कम विषैला है। हर वृक्क में लगभग दस लाख नेफ्रॉन होते हैं। GFR लगभग एक सौ पच्चीस मिलीलीटर प्रति मिनट, यानी एक सौ अस्सी लीटर प्रति दिन है, और लगभग निन्यानवे प्रतिशत पुनरवशोषित हो जाता है। हेनले लूप की अवरोही भुजा पानी और आरोही भुजा लवण बाहर निकालती है। ADH पानी बचाता है, रेनिन और एंजियोटेंसिन रक्तदाब बढ़ाते हैं, और ANF उसे घटाता है। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
  }
};
