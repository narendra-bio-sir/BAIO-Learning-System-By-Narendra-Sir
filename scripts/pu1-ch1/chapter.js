/* PU-I Ch1 config for the chapter kit (scripts/pu1-bio-kit): names, icons, figures, narration lines. */
module.exports = {
  ch: 1, word: { en: 'one', kn: 'ಒಂದು', hi: 'एक' },
  title: 'The Living World', titleKn: 'ಜೀವ ಜಗತ್ತು', titleHi: 'जीव जगत',
  big: ['The Living', 'World'], icon: '🌍', color: '#2E7D32', grad: ['#0f3d17', '#2E7D32', '#7cc47f'],
  slug: 'The_Living_World', short: 'Living World',
  names: {
    kn: ['ಜೀವ ಜಗತ್ತಿನ ವೈವಿಧ್ಯತೆ', 'ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ನಾಮಕರಣ', 'ದ್ವಿನಾಮ ನಾಮಕರಣ', 'ವರ್ಗೀಕರಣ ಮತ್ತು ಟ್ಯಾಕ್ಸಾ', 'ವರ್ಗೀಕರಣಶಾಸ್ತ್ರ ಮತ್ತು ಸಿಸ್ಟಮ್ಯಾಟಿಕ್ಸ್', 'ವರ್ಗೀಕರಣ ಶ್ರೇಣಿ', 'ಪ್ರಭೇದ, ಜಾತಿ ಮತ್ತು ಕುಟುಂಬ', 'ಗಣದಿಂದ ಸಾಮ್ರಾಜ್ಯದವರೆಗೆ'],
    hi: ['जीव जगत में विविधता', 'पहचान एवं नामपद्धति', 'द्विपद नामपद्धति', 'वर्गीकरण एवं टैक्सा', 'वर्गिकी एवं सिस्टेमैटिक्स', 'वर्गिकी पदानुक्रम', 'जाति, वंश एवं कुल', 'गण से जगत तक']
  },
  icons: { diversity: '🌿', naming: '🏷️', binomial: '✍️', classification: '🗂️', taxonomy: '📚', hierarchy: '🪜', lower: '🐯', higher: '👑' },
  /* NCERT figures: number -> caption (pu1-ch1-assets/ncert-fig-1-N.jpg) */
  figs: { '1': 'Taxonomic categories showing hierarchical arrangement in ascending order' },
  /* figures shown after each topic in the notes */
  topicFigs: { hierarchy: ['1'] },
  /* slide panel per Study section ('ncert:fig-1-N' or null) */
  vis: { diversity: [null, null, null, null], naming: [null, null, null, null], binomial: [null, null, null, null],
    classification: [null, null, null, null], taxonomy: [null, null, null, null],
    hierarchy: ['ncert:fig-1-1', null, 'ncert:fig-1-1', 'ncert:fig-1-1'], lower: [null, null, 'ncert:fig-1-1', 'ncert:fig-1-1'],
    higher: ['ncert:fig-1-1', 'ncert:fig-1-1', 'ncert:fig-1-1', null] },
  coverFig: '1', coverChips: ['🏷️ Nomenclature <span>·</span> Binomial <span>·</span> Taxa', '🪜 Taxonomic Hierarchy'],
  draw: {
    diversity: 'Make a mind map of "Diversity" with habitats, species, biodiversity (1.7-1.8 million) and Ernst Mayr\'s three prizes with years.',
    naming: 'Make a two-column table of identification vs nomenclature, and write the full forms of ICBN and ICZN with what each names.',
    binomial: 'Write Mangifera indica Linn. by hand with correct underlines, label genus, specific epithet and author, and list the five rules beside it.',
    classification: 'Draw three nested circles labelled animals, mammals and dogs to show taxa at different levels, and write one line on why we classify.',
    taxonomy: 'Make a table of taxonomy vs systematics: meaning, basic processes, relationships considered and word origin (systema, Systema Naturae).',
    hierarchy: 'Draw the taxonomic hierarchy (NCERT Fig. 1.1) from species to kingdom, with an arrow showing that common characters decrease upwards.',
    lower: 'Make a table of species, genus and family with two examples each: Panthera leo / Solanum tuberosum, Panthera / Solanum, Felidae / Solanaceae.',
    higher: 'Copy NCERT Table 1.1 (man, housefly, mango, wheat) with genus, family, order, class and phylum / division.' },
  tipExamples: { 0: 'binomial', 1: 'hierarchy', 2: 'taxonomy', 3: 'lower', 4: 'higher' },
  comparePick: 'Pick any two to generate',
  premium: 'upi://pay?pa=paytm.s4qa42a@pty&pn=Narendra%20Sir&am=1999&cu=INR&tn=PU-I%20Ch%201%20Premium',
  planner: { marks: 2, pattern: [2, 0, 0, 0] },
  qcard: { board: ['Rules of binomial nomenclature', 'Taxonomic hierarchy (Fig. 1.1)', 'Taxonomy vs systematics', 'ICBN · ICZN · identification', 'Species · genus · family with examples', 'Table 1.1: man, housefly, mango, wheat'],
    neet: ['1.7-1.8 million species described', '<i>Mangifera indica</i> Linn.: capital genus, small epithet', 'ICBN plants · ICZN animals', 'Species lowest · kingdom highest · Division in plants', 'Cat Felidae · dog Canidae · both Carnivora', 'Polymoniales: Convolvulaceae + Solanaceae'] },
  say: {
    en: { cover: 'Welcome, dear students, to Chapter 1, The Living World. I am Narendra Sir, and this is the BAIO Learning System. In this chapter we will study the diversity of the living world, identification and nomenclature, binomial nomenclature and its rules, classification and taxa, taxonomy and systematics, the taxonomic hierarchy, and the categories from species to kingdom with examples. Let us begin.',
          close: 'That brings us to the end of Chapter 1, The Living World. Revise the meaning of biodiversity, the codes ICBN and ICZN, the rules of binomial nomenclature with Mangifera indica, the difference between taxonomy and systematics, the seven taxonomic categories in order, and the examples in Table 1.1. All the best!' },
    kn: { cover: 'ಪ್ರೀತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳೇ, ಅಧ್ಯಾಯ ಒಂದು, ಜೀವ ಜಗತ್ತಿಗೆ ಸ್ವಾಗತ. ನಾನು ನರೇಂದ್ರ ಸರ್, ಇದು BAIO ಲರ್ನಿಂಗ್ ಸಿಸ್ಟಮ್. ಈ ಅಧ್ಯಾಯದಲ್ಲಿ ಜೀವ ಜಗತ್ತಿನ ವೈವಿಧ್ಯತೆ, ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ನಾಮಕರಣ, ದ್ವಿನಾಮ ನಾಮಕರಣ ಮತ್ತು ಅದರ ನಿಯಮಗಳು, ವರ್ಗೀಕರಣ ಮತ್ತು ಟ್ಯಾಕ್ಸಾ, ವರ್ಗೀಕರಣಶಾಸ್ತ್ರ ಮತ್ತು ಸಿಸ್ಟಮ್ಯಾಟಿಕ್ಸ್, ವರ್ಗೀಕರಣ ಶ್ರೇಣಿ ಹಾಗೂ ಪ್ರಭೇದದಿಂದ ಸಾಮ್ರಾಜ್ಯದವರೆಗಿನ ವರ್ಗಗಳನ್ನು ಉದಾಹರಣೆಗಳೊಂದಿಗೆ ಕಲಿಯೋಣ. ಆರಂಭಿಸೋಣ.',
          close: 'ಇದರೊಂದಿಗೆ ಅಧ್ಯಾಯ ಒಂದು, ಜೀವ ಜಗತ್ತು ಮುಗಿಯಿತು. ಜೀವವೈವಿಧ್ಯದ ಅರ್ಥ, ICBN ಮತ್ತು ICZN, ಮ್ಯಾಂಜಿಫೆರಾ ಇಂಡಿಕಾ ಉದಾಹರಣೆಯೊಂದಿಗೆ ದ್ವಿನಾಮ ನಾಮಕರಣದ ನಿಯಮಗಳು, ವರ್ಗೀಕರಣಶಾಸ್ತ್ರ ಮತ್ತು ಸಿಸ್ಟಮ್ಯಾಟಿಕ್ಸ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸ, ಏಳು ವರ್ಗಗಳ ಕ್ರಮ ಮತ್ತು ಕೋಷ್ಟಕ 1.1 ರ ಉದಾಹರಣೆಗಳನ್ನು ಪುನರಾವರ್ತಿಸಿ. ಶುಭವಾಗಲಿ!' },
    hi: { cover: 'प्यारे विद्यार्थियों, अध्याय एक, जीव जगत में आपका स्वागत है। मैं नरेंद्र सर हूँ, और यह BAIO लर्निंग सिस्टम है। इस अध्याय में हम जीव जगत की विविधता, पहचान और नामपद्धति, द्विपद नामपद्धति और उसके नियम, वर्गीकरण और टैक्सा, वर्गिकी और सिस्टेमैटिक्स, वर्गिकी पदानुक्रम, तथा जाति से जगत तक की श्रेणियाँ उदाहरणों सहित पढ़ेंगे। चलिए शुरू करते हैं।',
          close: 'इसके साथ अध्याय एक, जीव जगत पूरा हुआ। जैव विविधता का अर्थ, ICBN और ICZN, मैंजीफेरा इंडिका के उदाहरण के साथ द्विपद नामपद्धति के नियम, वर्गिकी और सिस्टेमैटिक्स का अंतर, सात श्रेणियों का क्रम और तालिका 1.1 के उदाहरण दोहराइए। शुभकामनाएँ!' }
  },
  os: {
    en: { intro: 'Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter 1, The Living World, for PU-I Biology. We will revise the whole chapter in one go, in eight parts. Keep your notes ready, and pause whenever you want to write something down. Let us begin.',
          outro: 'That completes the one-shot revision of The Living World. Quickly recall the big ideas. About one point seven to one point eight million species are known, and this is biodiversity. Identification comes first, then nomenclature; plants follow ICBN and animals follow ICZN. Linnaeus gave binomial nomenclature: genus with a capital letter, specific epithet with a small letter, in italics, as in Mangifera indica. Classification groups organisms into taxa; taxonomy has four basic processes, and systematics adds evolutionary relationships. The hierarchy goes species, genus, family, order, class, phylum or division, and kingdom, and common characters decrease as we go up. Remember cat in Felidae, dog in Canidae, and potato and brinjal in Solanum. Now practise the MCQ, NEET and KCET questions in the app. All the best!' },
    kn: { intro: 'ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು PU-I ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ಒಂದು, ಜೀವ ಜಗತ್ತಿನ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ಎಂಟು ಭಾಗಗಳಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.',
          outro: 'ಇದರೊಂದಿಗೆ ಜೀವ ಜಗತ್ತಿನ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ಮುಖ್ಯ ಅಂಶಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ. ಸುಮಾರು ಹದಿನೇಳರಿಂದ ಹದಿನೆಂಟು ಲಕ್ಷ ಪ್ರಭೇದಗಳು ತಿಳಿದಿವೆ. ಸಸ್ಯಗಳಿಗೆ ICBN, ಪ್ರಾಣಿಗಳಿಗೆ ICZN. ಲಿನೇಯಸ್ ದ್ವಿನಾಮ ನಾಮಕರಣ ನೀಡಿದರು: ಜಾತಿ ದೊಡ್ಡಕ್ಷರದಲ್ಲಿ, ಪ್ರಭೇದ ಸೂಚಕ ಸಣ್ಣಕ್ಷರದಲ್ಲಿ. ಶ್ರೇಣಿ: ಪ್ರಭೇದ, ಜಾತಿ, ಕುಟುಂಬ, ಗಣ, ವರ್ಗ, ವಂಶ ಅಥವಾ ವಿಭಾಗ, ಸಾಮ್ರಾಜ್ಯ; ಮೇಲೆ ಹೋದಂತೆ ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು ಕಡಿಮೆಯಾಗುತ್ತವೆ. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!' },
    hi: { intro: 'नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह PU-I जीवविज्ञान के अध्याय एक, जीव जगत, का वन-शॉट रिवीज़न है। हम पूरा अध्याय आठ भागों में एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।',
          outro: 'इसके साथ जीव जगत का वन-शॉट रिवीज़न पूरा हुआ। मुख्य बातें याद कीजिए। लगभग सत्रह से अठारह लाख जातियाँ ज्ञात हैं। पौधों के लिए ICBN और जंतुओं के लिए ICZN। लिनियस ने द्विपद नामपद्धति दी: वंश का पहला अक्षर बड़ा, जाति संकेतपद छोटे अक्षर से। पदानुक्रम: जाति, वंश, कुल, गण, वर्ग, संघ या प्रभाग, और जगत; ऊपर जाने पर समान लक्षण घटते हैं। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!' }
  }
};
