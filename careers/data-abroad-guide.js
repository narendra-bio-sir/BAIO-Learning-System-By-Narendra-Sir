/* Study abroad: step-by-step "How to apply" guide (careers.html, Study abroad → How to apply tab).
   For PU students in Karnataka: what to do and when (I PUC to the first day abroad), where to apply for each country,
   the MBBS-abroad route, documents, visas, mistakes to avoid and free official help.
   Written Jan 2027. Dates are the usual pattern each year: portals publish the exact dates, so students must confirm there.
   Rules checked against: UCAS (15 Oct deadline for Oxford, Cambridge, medicine, dentistry, veterinary; mid-January equal
   consideration deadline for most courses), Common App (opens 1 Aug; Early rounds 1/15 Nov; Regular 1–15 Jan; reply by 1 May),
   DAAD (Indian Class 12 alone does not give direct entry to a German bachelor's: Studienkolleg, one year of a bachelor's in
   India, or JEE Advanced for technical subjects; APS certificate needed), IRCC (letter of acceptance + provincial attestation
   letter for most study permits), Australia subclass 500 (CoE, Genuine Student requirement, OSHC), NMC FMGL Regulations 2021.
   Text fields are {en, kn, hi}. */
(function(){
function T(en, kn, hi){ return { en:en, kn:kn, hi:hi }; }
window.STUDY_ABROAD_GUIDE = {
  ui: {
    en: {
      tab: '🧭 How to apply',
      h: 'Study abroad after II PUC: the complete guide',
      sub: 'Follow these steps in order. Most students start one year before they fly: for a September start abroad, the work begins in June–July of II PUC.',
      pathH: '1️⃣ First, choose your path',
      paths: [
        { ic:'🩺', t:'MBBS abroad', d:'PCB students. NEET qualification is compulsory. You apply after the NEET result (June) and join in September–October.' },
        { ic:'🌍', t:'Other degrees abroad', d:'Engineering, computer science, pure sciences, business, design and more. You apply in II PUC (September–January) and join after the PU result.' }
      ],
      planH: '2️⃣ What to do and when (for a September start)',
      planNote: 'Australia (February and July), Germany (October and April) and Japan (April and October) have other start dates: move the same steps to match.',
      whereH: '3️⃣ Where to apply: country by country',
      wPortal: 'Apply on', wWhen: 'When', wVisa: 'Visa', wTip: 'Keep in mind',
      medH: '🩺 MBBS abroad: step by step',
      docsH: '4️⃣ Documents to keep ready',
      docsSub: 'Scan every document as a clear PDF and keep the originals in one file folder.',
      moneyH: '5️⃣ Money: plan it before you apply',
      money: [
        'Add up the full cost: tuition for all years + hostel and food + insurance + flights. Use the cost ranges in the other two tabs as a guide.',
        'Each English test costs about ₹15,000–20,000 and each US application about ₹6,000–8,000. Apply to 6–10 universities, not 30.',
        'Look for scholarships while you apply, not after: many university scholarships close with the application.',
        'Get a loan sanction letter early if you need one: the visa office wants proof of money for at least the first year.'
      ],
      mistakesH: '❌ Common mistakes to avoid',
      helpH: '🆓 Free official help',
      helpSub: 'These are official, free websites. Use them before you pay any agent.',
      open: 'Open',
      note: 'Deadlines and rules change every year. Always confirm the dates on the official portal of the university or country before you apply.'
    },
    kn: {
      tab: '🧭 ಅರ್ಜಿ ಹೇಗೆ',
      h: 'II PUC ನಂತರ ವಿದೇಶದಲ್ಲಿ ಓದು: ಸಂಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ',
      sub: 'ಈ ಹಂತಗಳನ್ನು ಕ್ರಮವಾಗಿ ಅನುಸರಿಸಿ. ಹೆಚ್ಚಿನವರು ಹೊರಡುವ ಒಂದು ವರ್ಷ ಮೊದಲೇ ಶುರು ಮಾಡುತ್ತಾರೆ: ಸೆಪ್ಟೆಂಬರ್‌ನಲ್ಲಿ ವಿದೇಶದಲ್ಲಿ ಸೇರಲು II PUC ಜೂನ್–ಜುಲೈನಲ್ಲೇ ಕೆಲಸ ಶುರು.',
      pathH: '1️⃣ ಮೊದಲು ನಿಮ್ಮ ದಾರಿ ಆರಿಸಿ',
      paths: [
        { ic:'🩺', t:'ವಿದೇಶದಲ್ಲಿ MBBS', d:'PCB ವಿದ್ಯಾರ್ಥಿಗಳು. NEET ಅರ್ಹತೆ ಕಡ್ಡಾಯ. NEET ಫಲಿತಾಂಶದ ನಂತರ (ಜೂನ್) ಅರ್ಜಿ, ಸೆಪ್ಟೆಂಬರ್–ಅಕ್ಟೋಬರ್‌ನಲ್ಲಿ ಸೇರ್ಪಡೆ.' },
        { ic:'🌍', t:'ವಿದೇಶದಲ್ಲಿ ಇತರ ಪದವಿಗಳು', d:'ಎಂಜಿನಿಯರಿಂಗ್, ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್, ವಿಜ್ಞಾನ, ಬಿಸಿನೆಸ್, ಡಿಸೈನ್ ಇತ್ಯಾದಿ. II PUCಯಲ್ಲೇ (ಸೆಪ್ಟೆಂಬರ್–ಜನವರಿ) ಅರ್ಜಿ, PU ಫಲಿತಾಂಶದ ನಂತರ ಸೇರ್ಪಡೆ.' }
      ],
      planH: '2️⃣ ಯಾವಾಗ ಏನು ಮಾಡಬೇಕು (ಸೆಪ್ಟೆಂಬರ್ ಆರಂಭಕ್ಕೆ)',
      planNote: 'ಆಸ್ಟ್ರೇಲಿಯಾ (ಫೆಬ್ರವರಿ, ಜುಲೈ), ಜರ್ಮನಿ (ಅಕ್ಟೋಬರ್, ಏಪ್ರಿಲ್), ಜಪಾನ್ (ಏಪ್ರಿಲ್, ಅಕ್ಟೋಬರ್) ಬೇರೆ ಸಮಯದಲ್ಲಿ ಶುರುವಾಗುತ್ತವೆ: ಅದೇ ಹಂತಗಳನ್ನು ಅದಕ್ಕೆ ತಕ್ಕಂತೆ ಬದಲಿಸಿ.',
      whereH: '3️⃣ ಎಲ್ಲಿ ಅರ್ಜಿ ಹಾಕಬೇಕು: ದೇಶವಾರು',
      wPortal: 'ಅರ್ಜಿ ಎಲ್ಲಿ', wWhen: 'ಯಾವಾಗ', wVisa: 'ವೀಸಾ', wTip: 'ನೆನಪಿಡಿ',
      medH: '🩺 ವಿದೇಶದಲ್ಲಿ MBBS: ಹಂತ ಹಂತವಾಗಿ',
      docsH: '4️⃣ ಸಿದ್ಧವಾಗಿಡಬೇಕಾದ ದಾಖಲೆಗಳು',
      docsSub: 'ಪ್ರತಿ ದಾಖಲೆಯನ್ನು ಸ್ಪಷ್ಟ PDF ಆಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಮೂಲಪ್ರತಿಗಳನ್ನು ಒಂದೇ ಫೈಲ್‌ನಲ್ಲಿ ಇಡಿ.',
      moneyH: '5️⃣ ಹಣ: ಅರ್ಜಿಗೂ ಮೊದಲೇ ಯೋಜಿಸಿ',
      money: [
        'ಪೂರ್ಣ ಖರ್ಚು ಲೆಕ್ಕ ಹಾಕಿ: ಎಲ್ಲ ವರ್ಷಗಳ ಶುಲ್ಕ + ಹಾಸ್ಟೆಲ್, ಊಟ + ವಿಮೆ + ವಿಮಾನ ಪ್ರಯಾಣ. ಇನ್ನೆರಡು ಟ್ಯಾಬ್‌ಗಳಲ್ಲಿರುವ ಖರ್ಚಿನ ಅಂದಾಜು ನೋಡಿ.',
        'ಪ್ರತಿ ಇಂಗ್ಲಿಷ್ ಪರೀಕ್ಷೆಗೆ ಸುಮಾರು ₹15,000–20,000, ಪ್ರತಿ US ಅರ್ಜಿಗೆ ಸುಮಾರು ₹6,000–8,000. 30 ಅಲ್ಲ, 6–10 ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಿಗೆ ಅರ್ಜಿ ಹಾಕಿ.',
        'ಅರ್ಜಿ ಹಾಕುವಾಗಲೇ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಿ: ಹಲವು ವಿಶ್ವವಿದ್ಯಾಲಯ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಅರ್ಜಿಯೊಂದಿಗೇ ಮುಗಿಯುತ್ತವೆ.',
        'ಸಾಲ ಬೇಕಿದ್ದರೆ ಬೇಗನೆ ಸಾಲ ಮಂಜೂರಾತಿ ಪತ್ರ ಪಡೆಯಿರಿ: ವೀಸಾ ಕಚೇರಿ ಕನಿಷ್ಠ ಮೊದಲ ವರ್ಷದ ಹಣದ ಪುರಾವೆ ಕೇಳುತ್ತದೆ.'
      ],
      mistakesH: '❌ ತಪ್ಪಿಸಬೇಕಾದ ಸಾಮಾನ್ಯ ತಪ್ಪುಗಳು',
      helpH: '🆓 ಉಚಿತ ಅಧಿಕೃತ ಸಹಾಯ',
      helpSub: 'ಇವು ಅಧಿಕೃತ, ಉಚಿತ ವೆಬ್‌ಸೈಟ್‌ಗಳು. ಯಾವುದೇ ಏಜೆಂಟ್‌ಗೆ ಹಣ ಕೊಡುವ ಮೊದಲು ಇವನ್ನು ನೋಡಿ.',
      open: 'ತೆರೆಯಿರಿ',
      note: 'ಕೊನೆಯ ದಿನಾಂಕಗಳು ಮತ್ತು ನಿಯಮಗಳು ಪ್ರತಿ ವರ್ಷ ಬದಲಾಗುತ್ತವೆ. ಅರ್ಜಿ ಹಾಕುವ ಮೊದಲು ವಿಶ್ವವಿದ್ಯಾಲಯ ಅಥವಾ ದೇಶದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದಿನಾಂಕ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'
    },
    hi: {
      tab: '🧭 आवेदन कैसे करें',
      h: 'II PUC के बाद विदेश में पढ़ाई: पूरी गाइड',
      sub: 'ये कदम क्रम से अपनाएँ। ज़्यादातर छात्र जाने से एक साल पहले शुरू करते हैं: सितंबर में विदेश में शुरुआत के लिए काम II PUC के जून–जुलाई में शुरू होता है।',
      pathH: '1️⃣ पहले अपना रास्ता चुनें',
      paths: [
        { ic:'🩺', t:'विदेश में MBBS', d:'PCB छात्र। NEET क्वालिफ़ाई करना ज़रूरी। NEET रिज़ल्ट (जून) के बाद आवेदन, सितंबर–अक्टूबर में दाख़िला।' },
        { ic:'🌍', t:'विदेश में दूसरी डिग्रियाँ', d:'इंजीनियरिंग, कंप्यूटर साइंस, विज्ञान, बिज़नेस, डिज़ाइन आदि। II PUC में ही (सितंबर–जनवरी) आवेदन, PU रिज़ल्ट के बाद दाख़िला।' }
      ],
      planH: '2️⃣ कब क्या करें (सितंबर शुरुआत के लिए)',
      planNote: 'ऑस्ट्रेलिया (फ़रवरी, जुलाई), जर्मनी (अक्टूबर, अप्रैल) और जापान (अप्रैल, अक्टूबर) में शुरुआत अलग समय पर होती है: यही कदम उसी हिसाब से खिसकाएँ।',
      whereH: '3️⃣ कहाँ आवेदन करें: देश के अनुसार',
      wPortal: 'आवेदन कहाँ', wWhen: 'कब', wVisa: 'वीज़ा', wTip: 'ध्यान रखें',
      medH: '🩺 विदेश में MBBS: कदम दर कदम',
      docsH: '4️⃣ ये दस्तावेज़ तैयार रखें',
      docsSub: 'हर दस्तावेज़ को साफ़ PDF में स्कैन करें और मूल प्रतियाँ एक ही फ़ाइल में रखें।',
      moneyH: '5️⃣ पैसा: आवेदन से पहले योजना बनाएँ',
      money: [
        'पूरा ख़र्च जोड़ें: सभी सालों की फ़ीस + हॉस्टल और खाना + बीमा + हवाई यात्रा। बाकी दो टैब में दिए ख़र्च के अनुमान देखें।',
        'हर अंग्रेज़ी टेस्ट लगभग ₹15,000–20,000 और हर US आवेदन लगभग ₹6,000–8,000 का। 30 नहीं, 6–10 यूनिवर्सिटी में आवेदन करें।',
        'आवेदन के साथ ही स्कॉलरशिप खोजें: कई यूनिवर्सिटी स्कॉलरशिप आवेदन के साथ ही बंद हो जाती हैं।',
        'लोन चाहिए तो लोन सैंक्शन लेटर जल्दी लें: वीज़ा ऑफ़िस कम से कम पहले साल के पैसे का सबूत माँगता है।'
      ],
      mistakesH: '❌ इन आम ग़लतियों से बचें',
      helpH: '🆓 मुफ़्त आधिकारिक मदद',
      helpSub: 'ये आधिकारिक, मुफ़्त वेबसाइटें हैं। किसी एजेंट को पैसे देने से पहले इन्हें देखें।',
      open: 'खोलें',
      note: 'अंतिम तिथियाँ और नियम हर साल बदलते हैं। आवेदन से पहले यूनिवर्सिटी या देश के आधिकारिक पोर्टल पर तारीख़ ज़रूर पक्की करें।'
    }
  },

  /* month-by-month plan for a September start (other degrees; MBBS has its own list below) */
  plan: [
    { when: T('I PUC', 'I PUC', 'I PUC'), items: [
      T('Talk with your parents about the course, the countries and the budget. Decide early if it is MBBS or another degree.',
        'ಕೋರ್ಸ್, ದೇಶಗಳು ಮತ್ತು ಬಜೆಟ್ ಬಗ್ಗೆ ಪೋಷಕರೊಂದಿಗೆ ಮಾತನಾಡಿ. MBBS ಅಥವಾ ಬೇರೆ ಪದವಿ ಎಂದು ಬೇಗ ನಿರ್ಧರಿಸಿ.',
        'कोर्स, देश और बजट पर माता-पिता से बात करें। MBBS या दूसरी डिग्री, यह जल्दी तय करें।'),
      T('Keep your marks high in I PUC and II PUC: universities abroad look at your PU marks first.',
        'I PUC ಮತ್ತು II PUCಯಲ್ಲಿ ಅಂಕಗಳನ್ನು ಉತ್ತಮವಾಗಿಡಿ: ವಿದೇಶಿ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು ಮೊದಲು PU ಅಂಕಗಳನ್ನೇ ನೋಡುತ್ತವೆ.',
        'I PUC और II PUC में अंक अच्छे रखें: विदेशी यूनिवर्सिटी सबसे पहले PU के अंक देखती हैं।'),
      T('Apply for your passport on Passport Seva now (students under 18 need both parents\u2019 consent). It can take weeks.',
        'ಈಗಲೇ Passport Seva ನಲ್ಲಿ ಪಾಸ್‌ಪೋರ್ಟ್‌ಗೆ ಅರ್ಜಿ ಹಾಕಿ (18 ವರ್ಷದೊಳಗಿನವರಿಗೆ ಇಬ್ಬರು ಪೋಷಕರ ಒಪ್ಪಿಗೆ ಬೇಕು). ಇದಕ್ಕೆ ವಾರಗಳು ಬೇಕಾಗಬಹುದು.',
        'अभी Passport Seva पर पासपोर्ट के लिए आवेदन करें (18 से कम उम्र के छात्रों को दोनों माता-पिता की सहमति चाहिए)। इसमें कई हफ़्ते लग सकते हैं।'),
      T('Improve your English every day (reading, speaking, writing). Join a club, sport or volunteer work: US universities ask about activities.',
        'ಪ್ರತಿದಿನ ಇಂಗ್ಲಿಷ್ ಸುಧಾರಿಸಿ (ಓದು, ಮಾತು, ಬರಹ). ಕ್ಲಬ್, ಕ್ರೀಡೆ ಅಥವಾ ಸೇವಾ ಕೆಲಸದಲ್ಲಿ ಸೇರಿ: US ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು ಚಟುವಟಿಕೆಗಳ ಬಗ್ಗೆ ಕೇಳುತ್ತವೆ.',
        'रोज़ अंग्रेज़ी सुधारें (पढ़ना, बोलना, लिखना)। क्लब, खेल या सेवा कार्य से जुड़ें: US यूनिवर्सिटी गतिविधियों के बारे में पूछती हैं।')
    ]},
    { when: T('II PUC · June–August', 'II PUC · ಜೂನ್–ಆಗಸ್ಟ್', 'II PUC · जून–अगस्त'), items: [
      T('Shortlist 6–10 universities in 2–3 countries: check the course, eligibility (PU marks, subjects), fees, rankings and scholarships.',
        '2–3 ದೇಶಗಳಲ್ಲಿ 6–10 ವಿಶ್ವವಿದ್ಯಾಲಯಗಳ ಪಟ್ಟಿ ಮಾಡಿ: ಕೋರ್ಸ್, ಅರ್ಹತೆ (PU ಅಂಕ, ವಿಷಯಗಳು), ಶುಲ್ಕ, ರ‍್ಯಾಂಕಿಂಗ್, ವಿದ್ಯಾರ್ಥಿವೇತನ ನೋಡಿ.',
        '2–3 देशों में 6–10 यूनिवर्सिटी चुनें: कोर्स, पात्रता (PU अंक, विषय), फ़ीस, रैंकिंग और स्कॉलरशिप देखें।'),
      T('Book and write the English test (IELTS, TOEFL, PTE or Duolingo, as the university accepts). For the USA, also write the SAT (August–December dates).',
        'ಇಂಗ್ಲಿಷ್ ಪರೀಕ್ಷೆ ಬುಕ್ ಮಾಡಿ ಬರೆಯಿರಿ (ವಿಶ್ವವಿದ್ಯಾಲಯ ಒಪ್ಪುವ IELTS, TOEFL, PTE ಅಥವಾ Duolingo). USAಗೆ SAT ಕೂಡ ಬರೆಯಿರಿ (ಆಗಸ್ಟ್–ಡಿಸೆಂಬರ್ ದಿನಾಂಕಗಳು).',
        'अंग्रेज़ी टेस्ट बुक करके दें (यूनिवर्सिटी जो माने: IELTS, TOEFL, PTE या Duolingo)। USA के लिए SAT भी दें (अगस्त–दिसंबर की तारीख़ें)।'),
      T('Make an account on the application portal (Common App opens on 1 August; UCAS opens in May–September).',
        'ಅರ್ಜಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಖಾತೆ ತೆರೆಯಿರಿ (Common App ಆಗಸ್ಟ್ 1ರಂದು ತೆರೆಯುತ್ತದೆ; UCAS ಮೇ–ಸೆಪ್ಟೆಂಬರ್‌ನಲ್ಲಿ).',
        'आवेदन पोर्टल पर खाता बनाएँ (Common App 1 अगस्त को खुलता है; UCAS मई–सितंबर में)।')
    ]},
    { when: T('II PUC · September–December', 'II PUC · ಸೆಪ್ಟೆಂಬರ್–ಡಿಸೆಂಬರ್', 'II PUC · सितंबर–दिसंबर'), items: [
      T('Write your statement of purpose (personal statement / essays) yourself: why this course, why this country, your goals. Ask a teacher to check it.',
        'ಉದ್ದೇಶದ ಹೇಳಿಕೆಯನ್ನು (personal statement / essays) ನೀವೇ ಬರೆಯಿರಿ: ಈ ಕೋರ್ಸ್ ಏಕೆ, ಈ ದೇಶ ಏಕೆ, ನಿಮ್ಮ ಗುರಿಗಳು. ಶಿಕ್ಷಕರಿಂದ ಪರಿಶೀಲಿಸಿ.',
        'अपना स्टेटमेंट ऑफ़ पर्पस (personal statement / essays) ख़ुद लिखें: यह कोर्स क्यों, यह देश क्यों, आपके लक्ष्य। किसी शिक्षक से जँचवाएँ।'),
      T('Ask 2 teachers for recommendation letters, and ask your college for a study certificate and your I PUC marks card copy.',
        '2 ಶಿಕ್ಷಕರಿಂದ ಶಿಫಾರಸು ಪತ್ರ ಕೇಳಿ, ಕಾಲೇಜಿನಿಂದ ಅಧ್ಯಯನ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು I PUC ಅಂಕಪಟ್ಟಿ ಪ್ರತಿ ಪಡೆಯಿರಿ.',
        '2 शिक्षकों से सिफ़ारिश पत्र माँगें, और कॉलेज से स्टडी सर्टिफ़िकेट व I PUC मार्क्स कार्ड की कॉपी लें।'),
      T('Submit applications: UK Oxford, Cambridge and medicine by 15 October; USA Early rounds 1–15 November; Canada from October.',
        'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ: UK ಆಕ್ಸ್‌ಫರ್ಡ್, ಕೇಂಬ್ರಿಡ್ಜ್, ವೈದ್ಯಕೀಯ ಅಕ್ಟೋಬರ್ 15ರೊಳಗೆ; USA Early ಸುತ್ತು ನವೆಂಬರ್ 1–15; ಕೆನಡಾ ಅಕ್ಟೋಬರ್‌ನಿಂದ.',
        'आवेदन जमा करें: UK ऑक्सफ़र्ड, कैम्ब्रिज और मेडिसिन 15 अक्टूबर तक; USA Early राउंड 1–15 नवंबर; कनाडा अक्टूबर से।')
    ]},
    { when: T('II PUC · January–March', 'II PUC · ಜನವರಿ–ಮಾರ್ಚ್', 'II PUC · जनवरी–मार्च'), items: [
      T('Finish the rest: USA Regular by 1–15 January; UK most courses by mid-January; Canada by January–March.',
        'ಉಳಿದವನ್ನು ಮುಗಿಸಿ: USA Regular ಜನವರಿ 1–15ರೊಳಗೆ; UK ಹೆಚ್ಚಿನ ಕೋರ್ಸ್‌ಗಳು ಜನವರಿ ಮಧ್ಯದೊಳಗೆ; ಕೆನಡಾ ಜನವರಿ–ಮಾರ್ಚ್.',
        'बाकी पूरे करें: USA Regular 1–15 जनवरी तक; UK के ज़्यादातर कोर्स मध्य जनवरी तक; कनाडा जनवरी–मार्च।'),
      T('Apply for scholarships and the financial aid forms the universities ask for.',
        'ವಿದ್ಯಾರ್ಥಿವೇತನಗಳಿಗೆ ಮತ್ತು ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು ಕೇಳುವ ಆರ್ಥಿಕ ನೆರವಿನ ಫಾರ್ಮ್‌ಗಳಿಗೆ ಅರ್ಜಿ ಹಾಕಿ.',
        'स्कॉलरशिप और यूनिवर्सिटी जो वित्तीय सहायता फ़ॉर्म माँगें, उनके लिए आवेदन करें।'),
      T('Focus on the II PUC board exams: most offers are "conditional" and need a minimum PU percentage.',
        'II PUC ಬೋರ್ಡ್ ಪರೀಕ್ಷೆಯ ಮೇಲೆ ಗಮನ ಕೊಡಿ: ಹೆಚ್ಚಿನ ಆಫರ್‌ಗಳು "ಷರತ್ತುಬದ್ಧ", ಕನಿಷ್ಠ PU ಶೇಕಡಾ ಬೇಕು.',
        'II PUC बोर्ड परीक्षा पर ध्यान दें: ज़्यादातर ऑफ़र "सशर्त" होते हैं और न्यूनतम PU प्रतिशत चाहिए।')
    ]},
    { when: T('April–May: offers and choice', 'ಏಪ್ರಿಲ್–ಮೇ: ಆಫರ್ ಮತ್ತು ಆಯ್ಕೆ', 'अप्रैल–मई: ऑफ़र और चुनाव'), items: [
      T('Compare the offers: total cost, scholarship, course, city and work options. Accept one (USA by 1 May) and pay the deposit to the university only.',
        'ಆಫರ್‌ಗಳನ್ನು ಹೋಲಿಸಿ: ಒಟ್ಟು ಖರ್ಚು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಕೋರ್ಸ್, ನಗರ, ಉದ್ಯೋಗ ಅವಕಾಶ. ಒಂದನ್ನು ಒಪ್ಪಿ (USA ಮೇ 1ರೊಳಗೆ), ಠೇವಣಿಯನ್ನು ವಿಶ್ವವಿದ್ಯಾಲಯಕ್ಕೇ ಕಟ್ಟಿ.',
        'ऑफ़र की तुलना करें: कुल ख़र्च, स्कॉलरशिप, कोर्स, शहर और काम के मौक़े। एक स्वीकार करें (USA 1 मई तक) और जमा राशि सिर्फ़ यूनिवर्सिटी को दें।'),
      T('Send your II PUC result when it comes, to turn a conditional offer into a final one.',
        'II PUC ಫಲಿತಾಂಶ ಬಂದ ತಕ್ಷಣ ಕಳುಹಿಸಿ, ಷರತ್ತುಬದ್ಧ ಆಫರ್ ಅಂತಿಮವಾಗುತ್ತದೆ.',
        'II PUC रिज़ल्ट आते ही भेजें, ताकि सशर्त ऑफ़र पक्का हो जाए।'),
      T('Get the admission document for the visa: I-20 (USA), CAS (UK), letter of acceptance (Canada), CoE (Australia).',
        'ವೀಸಾಗಾಗಿ ಪ್ರವೇಶ ದಾಖಲೆ ಪಡೆಯಿರಿ: I-20 (USA), CAS (UK), letter of acceptance (ಕೆನಡಾ), CoE (ಆಸ್ಟ್ರೇಲಿಯಾ).',
        'वीज़ा के लिए प्रवेश दस्तावेज़ लें: I-20 (USA), CAS (UK), letter of acceptance (कनाडा), CoE (ऑस्ट्रेलिया)।')
    ]},
    { when: T('June–August: visa and travel', 'ಜೂನ್–ಆಗಸ್ಟ್: ವೀಸಾ ಮತ್ತು ಪ್ರಯಾಣ', 'जून–अगस्त: वीज़ा और यात्रा'), items: [
      T('Arrange the money (loan disbursement, scholarship letter, bank statements) and apply for the student visa as early as allowed.',
        'ಹಣ ವ್ಯವಸ್ಥೆ ಮಾಡಿ (ಸಾಲ ಬಿಡುಗಡೆ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಪತ್ರ, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್) ಮತ್ತು ಅನುಮತಿಸಿದಷ್ಟು ಬೇಗ ವಿದ್ಯಾರ್ಥಿ ವೀಸಾಗೆ ಅರ್ಜಿ ಹಾಕಿ.',
        'पैसे की व्यवस्था करें (लोन की राशि, स्कॉलरशिप पत्र, बैंक स्टेटमेंट) और जितनी जल्दी हो सके स्टूडेंट वीज़ा के लिए आवेदन करें।'),
      T('Book the hostel, buy health insurance if needed, get forex / an international card, and book the flight after the visa comes.',
        'ಹಾಸ್ಟೆಲ್ ಬುಕ್ ಮಾಡಿ, ಬೇಕಿದ್ದರೆ ಆರೋಗ್ಯ ವಿಮೆ ಪಡೆಯಿರಿ, ಫಾರೆಕ್ಸ್ / ಅಂತರರಾಷ್ಟ್ರೀಯ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ, ವೀಸಾ ಬಂದ ನಂತರ ವಿಮಾನ ಬುಕ್ ಮಾಡಿ.',
        'हॉस्टल बुक करें, ज़रूरत हो तो स्वास्थ्य बीमा लें, फ़ॉरेक्स / इंटरनेशनल कार्ड लें, और वीज़ा मिलने के बाद फ़्लाइट बुक करें।'),
      T('After you reach, register with the Indian Embassy (MADAD portal) and keep copies of all documents online.',
        'ತಲುಪಿದ ನಂತರ ಭಾರತೀಯ ರಾಯಭಾರ ಕಚೇರಿಯಲ್ಲಿ (MADAD ಪೋರ್ಟಲ್) ನೋಂದಾಯಿಸಿ, ಎಲ್ಲ ದಾಖಲೆಗಳ ಪ್ರತಿಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಇಡಿ.',
        'पहुँचने के बाद भारतीय दूतावास (MADAD पोर्टल) में पंजीकरण करें और सभी दस्तावेज़ों की कॉपी ऑनलाइन रखें।')
    ]}
  ],

  /* where to apply, country by country */
  where: [
    { f:'🇺🇸', n:'USA', portal:'Common App (most colleges) or the college\u2019s own website', url:'https://www.commonapp.org/',
      when: T('Opens 1 Aug · Early 1–15 Nov · Regular 1–15 Jan · decide by 1 May',
              '1 ಆಗಸ್ಟ್ ತೆರೆಯುತ್ತದೆ · Early 1–15 ನವೆಂಬರ್ · Regular 1–15 ಜನವರಿ · 1 ಮೇ ಒಳಗೆ ನಿರ್ಧಾರ',
              '1 अगस्त को खुलता है · Early 1–15 नवंबर · Regular 1–15 जनवरी · 1 मई तक फ़ैसला'),
      visa: T('F-1: I-20 from the college → SEVIS fee → DS-160 form → interview at the US consulate (Chennai, Hyderabad, Mumbai, Delhi, Kolkata)',
              'F-1: ಕಾಲೇಜಿನಿಂದ I-20 → SEVIS ಶುಲ್ಕ → DS-160 ಫಾರ್ಮ್ → US ಕಾನ್ಸುಲೇಟ್‌ನಲ್ಲಿ ಸಂದರ್ಶನ (ಚೆನ್ನೈ, ಹೈದರಾಬಾದ್, ಮುಂಬೈ, ದೆಹಲಿ, ಕೋಲ್ಕತ್ತಾ)',
              'F-1: कॉलेज से I-20 → SEVIS फ़ीस → DS-160 फ़ॉर्म → US कॉन्सुलेट में इंटरव्यू (चेन्नई, हैदराबाद, मुंबई, दिल्ली, कोलकाता)'),
      tip: T('Essays, activities and recommendations matter as much as marks. Some top colleges give large need-based aid to international students.',
             'ಅಂಕಗಳಷ್ಟೇ ಪ್ರಬಂಧ, ಚಟುವಟಿಕೆ, ಶಿಫಾರಸುಗಳೂ ಮುಖ್ಯ. ಕೆಲವು ಉನ್ನತ ಕಾಲೇಜುಗಳು ವಿದೇಶಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೂ ದೊಡ್ಡ ನೆರವು ಕೊಡುತ್ತವೆ.',
             'अंकों जितना ही निबंध, गतिविधियाँ और सिफ़ारिशें ज़रूरी हैं। कुछ टॉप कॉलेज विदेशी छात्रों को भी बड़ी वित्तीय सहायता देते हैं।') },
    { f:'🇬🇧', n:'United Kingdom', portal:'UCAS (one form, up to 5 choices)', url:'https://www.ucas.com/',
      when: T('Oxford, Cambridge, medicine: 15 Oct · most courses: mid-January (check the exact UCAS date)',
              'ಆಕ್ಸ್‌ಫರ್ಡ್, ಕೇಂಬ್ರಿಡ್ಜ್, ವೈದ್ಯಕೀಯ: 15 ಅಕ್ಟೋಬರ್ · ಹೆಚ್ಚಿನ ಕೋರ್ಸ್‌ಗಳು: ಜನವರಿ ಮಧ್ಯ (UCAS ದಿನಾಂಕ ನೋಡಿ)',
              'ऑक्सफ़र्ड, कैम्ब्रिज, मेडिसिन: 15 अक्टूबर · ज़्यादातर कोर्स: मध्य जनवरी (UCAS की सही तारीख़ देखें)'),
      visa: T('Student visa: CAS number from the university → online application → pay the visa fee and health surcharge → show money for fees and living',
              'Student ವೀಸಾ: ವಿಶ್ವವಿದ್ಯಾಲಯದಿಂದ CAS ಸಂಖ್ಯೆ → ಆನ್‌ಲೈನ್ ಅರ್ಜಿ → ವೀಸಾ ಶುಲ್ಕ, ಆರೋಗ್ಯ ಸರ್‌ಚಾರ್ಜ್ → ಶುಲ್ಕ ಮತ್ತು ಜೀವನ ಖರ್ಚಿನ ಹಣದ ಪುರಾವೆ',
              'Student वीज़ा: यूनिवर्सिटी से CAS नंबर → ऑनलाइन आवेदन → वीज़ा फ़ीस और हेल्थ सरचार्ज → फ़ीस और रहने के पैसे का सबूत'),
      tip: T('Bachelor\u2019s degrees are 3 years (4 in Scotland). Many universities accept II PUC marks directly; some ask for a foundation year.',
             'ಪದವಿ 3 ವರ್ಷ (ಸ್ಕಾಟ್ಲೆಂಡ್‌ನಲ್ಲಿ 4). ಹಲವು ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು II PUC ಅಂಕ ನೇರವಾಗಿ ಒಪ್ಪುತ್ತವೆ; ಕೆಲವು foundation ವರ್ಷ ಕೇಳುತ್ತವೆ.',
             'बैचलर डिग्री 3 साल की (स्कॉटलैंड में 4)। कई यूनिवर्सिटी II PUC अंक सीधे मानती हैं; कुछ foundation साल माँगती हैं।') },
    { f:'🇨🇦', n:'Canada', portal:'OUAC for Ontario universities; the university\u2019s own website elsewhere', url:'https://www.ouac.on.ca/',
      when: T('Apply October–February for September (some close by January) · also a January intake',
              'ಸೆಪ್ಟೆಂಬರ್‌ಗೆ ಅಕ್ಟೋಬರ್–ಫೆಬ್ರವರಿ ಅರ್ಜಿ (ಕೆಲವು ಜನವರಿಗೇ ಮುಗಿಯುತ್ತವೆ) · ಜನವರಿ ಪ್ರವೇಶವೂ ಇದೆ',
              'सितंबर के लिए अक्टूबर–फ़रवरी में आवेदन (कुछ जनवरी तक बंद) · जनवरी इनटेक भी'),
      visa: T('Study permit: letter of acceptance + provincial attestation letter (PAL) → proof of money → biometrics',
              'Study permit: letter of acceptance + provincial attestation letter (PAL) → ಹಣದ ಪುರಾವೆ → ಬಯೋಮೆಟ್ರಿಕ್ಸ್',
              'Study permit: letter of acceptance + provincial attestation letter (PAL) → पैसे का सबूत → बायोमेट्रिक्स'),
      tip: T('Study permits are limited by a yearly cap: apply early and choose a university (DLI) that gives the attestation letter.',
             'Study permit ಗಳಿಗೆ ವಾರ್ಷಿಕ ಮಿತಿ ಇದೆ: ಬೇಗ ಅರ್ಜಿ ಹಾಕಿ, attestation letter ಕೊಡುವ ವಿಶ್ವವಿದ್ಯಾಲಯ (DLI) ಆರಿಸಿ.',
             'Study permit की सालाना सीमा है: जल्दी आवेदन करें और ऐसी यूनिवर्सिटी (DLI) चुनें जो attestation letter दे।') },
    { f:'🇩🇪', n:'Germany', portal:'uni-assist or the university directly (search courses on DAAD)', url:'https://www.daad.de/en/',
      when: T('Winter semester (October): usually by 15 July · summer semester (April): usually by 15 January',
              'ಚಳಿಗಾಲ ಸೆಮಿಸ್ಟರ್ (ಅಕ್ಟೋಬರ್): ಸಾಮಾನ್ಯವಾಗಿ 15 ಜುಲೈ ಒಳಗೆ · ಬೇಸಿಗೆ ಸೆಮಿಸ್ಟರ್ (ಏಪ್ರಿಲ್): ಸಾಮಾನ್ಯವಾಗಿ 15 ಜನವರಿ ಒಳಗೆ',
              'विंटर सेमेस्टर (अक्टूबर): आमतौर पर 15 जुलाई तक · समर सेमेस्टर (अप्रैल): आमतौर पर 15 जनवरी तक'),
      visa: T('National student visa: admission letter + APS certificate + blocked account (about €11,904 a year) + health insurance',
              'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿ ವೀಸಾ: ಪ್ರವೇಶ ಪತ್ರ + APS ಪ್ರಮಾಣಪತ್ರ + blocked account (ವರ್ಷಕ್ಕೆ ಸುಮಾರು €11,904) + ಆರೋಗ್ಯ ವಿಮೆ',
              'नेशनल स्टूडेंट वीज़ा: प्रवेश पत्र + APS सर्टिफ़िकेट + blocked account (साल का लगभग €11,904) + स्वास्थ्य बीमा'),
      tip: T('II PUC alone usually does not give direct entry to a bachelor\u2019s: do a 1-year Studienkolleg (foundation) in Germany, or first finish 1 year of a related degree in India (JEE Advanced helps for technical courses). Public universities charge little or no tuition.',
             'ಸಾಮಾನ್ಯವಾಗಿ II PUC ಮಾತ್ರದಿಂದ ಪದವಿಗೆ ನೇರ ಪ್ರವೇಶ ಇಲ್ಲ: ಜರ್ಮನಿಯಲ್ಲಿ 1 ವರ್ಷ Studienkolleg (foundation) ಮಾಡಿ, ಅಥವಾ ಭಾರತದಲ್ಲಿ ಸಂಬಂಧಿತ ಪದವಿಯ 1 ವರ್ಷ ಮುಗಿಸಿ (ತಾಂತ್ರಿಕ ಕೋರ್ಸ್‌ಗೆ JEE Advanced ಸಹಾಯ). ಸರ್ಕಾರಿ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳಲ್ಲಿ ಶುಲ್ಕ ಕಡಿಮೆ ಅಥವಾ ಇಲ್ಲ.',
             'आमतौर पर सिर्फ़ II PUC से बैचलर में सीधा प्रवेश नहीं मिलता: जर्मनी में 1 साल का Studienkolleg (foundation) करें, या भारत में संबंधित डिग्री का 1 साल पूरा करें (तकनीकी कोर्स के लिए JEE Advanced मदद करता है)। सरकारी यूनिवर्सिटी में फ़ीस बहुत कम या नहीं।') },
    { f:'🇦🇺', n:'Australia', portal:'The university\u2019s own website (or its listed education agent)', url:'https://www.studyaustralia.gov.au/',
      when: T('Intakes February and July · apply 4–6 months before',
              'ಫೆಬ್ರವರಿ ಮತ್ತು ಜುಲೈ ಪ್ರವೇಶ · 4–6 ತಿಂಗಳು ಮೊದಲು ಅರ್ಜಿ',
              'फ़रवरी और जुलाई इनटेक · 4–6 महीने पहले आवेदन'),
      visa: T('Student visa (subclass 500): CoE from the university + health cover (OSHC) + Genuine Student answers + money proof, all online',
              'ವಿದ್ಯಾರ್ಥಿ ವೀಸಾ (subclass 500): ವಿಶ್ವವಿದ್ಯಾಲಯದಿಂದ CoE + ಆರೋಗ್ಯ ವಿಮೆ (OSHC) + Genuine Student ಉತ್ತರಗಳು + ಹಣದ ಪುರಾವೆ, ಎಲ್ಲವೂ ಆನ್‌ಲೈನ್',
              'स्टूडेंट वीज़ा (subclass 500): यूनिवर्सिटी से CoE + स्वास्थ्य बीमा (OSHC) + Genuine Student जवाब + पैसे का सबूत, सब ऑनलाइन'),
      tip: T('Good PU marks give direct entry to many bachelor\u2019s courses; otherwise a foundation year.',
             'ಉತ್ತಮ PU ಅಂಕಗಳಿಂದ ಹಲವು ಪದವಿಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ; ಇಲ್ಲದಿದ್ದರೆ foundation ವರ್ಷ.',
             'अच्छे PU अंकों से कई बैचलर कोर्स में सीधा प्रवेश; नहीं तो foundation साल।') },
    { f:'🇮🇪', n:'Ireland', portal:'The university\u2019s international office (CAO is mainly for EU students)', url:'https://www.educationinireland.com/',
      when: T('Intake September · apply November–May (popular courses fill early)',
              'ಸೆಪ್ಟೆಂಬರ್ ಪ್ರವೇಶ · ನವೆಂಬರ್–ಮೇ ಅರ್ಜಿ (ಜನಪ್ರಿಯ ಕೋರ್ಸ್‌ಗಳು ಬೇಗ ತುಂಬುತ್ತವೆ)',
              'सितंबर इनटेक · नवंबर–मई में आवेदन (लोकप्रिय कोर्स जल्दी भरते हैं)'),
      visa: T('Irish study visa (long-stay D): online form + offer letter + fees paid + money proof',
              'ಐರಿಶ್ ಸ್ಟಡಿ ವೀಸಾ (long-stay D): ಆನ್‌ಲೈನ್ ಫಾರ್ಮ್ + ಆಫರ್ ಪತ್ರ + ಶುಲ್ಕ ಪಾವತಿ + ಹಣದ ಪುರಾವೆ',
              'आयरिश स्टडी वीज़ा (long-stay D): ऑनलाइन फ़ॉर्म + ऑफ़र पत्र + फ़ीस भुगतान + पैसे का सबूत'),
      tip: T('English-speaking and close to Europe; strong in computing, pharma and business.',
             'ಇಂಗ್ಲಿಷ್ ಮಾತನಾಡುವ ದೇಶ, ಯುರೋಪ್‌ಗೆ ಹತ್ತಿರ; ಕಂಪ್ಯೂಟಿಂಗ್, ಫಾರ್ಮಾ, ಬಿಸಿನೆಸ್‌ನಲ್ಲಿ ಬಲಿಷ್ಠ.',
             'अंग्रेज़ी बोलने वाला देश, यूरोप के पास; कंप्यूटिंग, फ़ार्मा और बिज़नेस में मज़बूत।') },
    { f:'🇯🇵', n:'Japan', portal:'The university directly, or the MEXT scholarship through the Embassy of Japan in India', url:'https://www.studyinjapan.go.jp/en/',
      when: T('Intakes April and October · MEXT scholarship forms usually open around April–May',
              'ಏಪ್ರಿಲ್ ಮತ್ತು ಅಕ್ಟೋಬರ್ ಪ್ರವೇಶ · MEXT ವಿದ್ಯಾರ್ಥಿವೇತನ ಫಾರ್ಮ್ ಸಾಮಾನ್ಯವಾಗಿ ಏಪ್ರಿಲ್–ಮೇಯಲ್ಲಿ',
              'अप्रैल और अक्टूबर इनटेक · MEXT स्कॉलरशिप फ़ॉर्म आमतौर पर अप्रैल–मई में'),
      visa: T('Student visa with the Certificate of Eligibility sent by the university',
              'ವಿಶ್ವವಿದ್ಯಾಲಯ ಕಳುಹಿಸುವ Certificate of Eligibility ಯೊಂದಿಗೆ ವಿದ್ಯಾರ್ಥಿ ವೀಸಾ',
              'यूनिवर्सिटी द्वारा भेजे Certificate of Eligibility के साथ स्टूडेंट वीज़ा'),
      tip: T('MEXT pays full fees plus a monthly stipend. Most bachelor\u2019s courses are in Japanese (a language year comes first).',
             'MEXT ಪೂರ್ಣ ಶುಲ್ಕ ಮತ್ತು ಮಾಸಿಕ ಭತ್ಯೆ ಕೊಡುತ್ತದೆ. ಹೆಚ್ಚಿನ ಪದವಿಗಳು ಜಪಾನೀಸ್‌ನಲ್ಲಿ (ಮೊದಲು ಭಾಷಾ ವರ್ಷ).',
             'MEXT पूरी फ़ीस और मासिक भत्ता देता है। ज़्यादातर बैचलर कोर्स जापानी में (पहले भाषा का साल)।') }
  ],

  /* MBBS abroad: the NEET route */
  med: [
    T('May: write NEET-UG. June: check the result. You must qualify NEET to use a foreign MBBS in India (the result is valid for 3 years).',
      'ಮೇ: NEET-UG ಬರೆಯಿರಿ. ಜೂನ್: ಫಲಿತಾಂಶ ನೋಡಿ. ವಿದೇಶಿ MBBS ಭಾರತದಲ್ಲಿ ಬಳಸಲು NEET ಅರ್ಹತೆ ಕಡ್ಡಾಯ (ಫಲಿತಾಂಶ 3 ವರ್ಷ ಮಾನ್ಯ).',
      'मई: NEET-UG दें। जून: रिज़ल्ट देखें। विदेशी MBBS भारत में मान्य होने के लिए NEET क्वालिफ़ाई ज़रूरी (रिज़ल्ट 3 साल मान्य)।'),
    T('Check you are eligible: 50% in Physics, Chemistry and Biology in II PUC (40% for SC/ST/OBC), English passed, and 17 years old by 31 December of the joining year.',
      'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ: II PUCಯಲ್ಲಿ ಭೌತ, ರಸಾಯನ, ಜೀವಶಾಸ್ತ್ರದಲ್ಲಿ 50% (SC/ST/OBCಗೆ 40%), ಇಂಗ್ಲಿಷ್ ಉತ್ತೀರ್ಣ, ಸೇರುವ ವರ್ಷದ 31 ಡಿಸೆಂಬರ್‌ಗೆ 17 ವರ್ಷ.',
      'पात्रता जाँचें: II PUC में भौतिकी, रसायन और जीव विज्ञान में 50% (SC/ST/OBC के लिए 40%), अंग्रेज़ी पास, और दाख़िले वाले साल की 31 दिसंबर तक 17 साल उम्र।'),
    T('Choose a university that follows the NMC rules: at least 54 months of study in English + 12 months of internship in the same university, and a licence to practise in that country. Check it on WDOMS and the NMC notices.',
      'NMC ನಿಯಮ ಪಾಲಿಸುವ ವಿಶ್ವವಿದ್ಯಾಲಯ ಆರಿಸಿ: ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ 54 ತಿಂಗಳು ಓದು + ಅದೇ ವಿಶ್ವವಿದ್ಯಾಲಯದಲ್ಲಿ 12 ತಿಂಗಳು ಇಂಟರ್ನ್‌ಶಿಪ್, ಆ ದೇಶದಲ್ಲಿ ವೈದ್ಯಕೀಯ ಪರವಾನಗಿ. WDOMS ಮತ್ತು NMC ಸೂಚನೆಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      'NMC नियम मानने वाली यूनिवर्सिटी चुनें: अंग्रेज़ी में कम से कम 54 महीने पढ़ाई + उसी यूनिवर्सिटी में 12 महीने इंटर्नशिप, और उस देश में प्रैक्टिस का लाइसेंस। WDOMS और NMC नोटिस में जाँचें।'),
    T('June–August: apply on the university\u2019s official international admissions page with your marks cards, NEET scorecard and passport. Compare fees, hostel, FMGE results and reviews by Indian students.',
      'ಜೂನ್–ಆಗಸ್ಟ್: ಅಂಕಪಟ್ಟಿ, NEET ಸ್ಕೋರ್‌ಕಾರ್ಡ್, ಪಾಸ್‌ಪೋರ್ಟ್‌ನೊಂದಿಗೆ ವಿಶ್ವವಿದ್ಯಾಲಯದ ಅಧಿಕೃತ ಅಂತರರಾಷ್ಟ್ರೀಯ ಪ್ರವೇಶ ಪುಟದಲ್ಲಿ ಅರ್ಜಿ ಹಾಕಿ. ಶುಲ್ಕ, ಹಾಸ್ಟೆಲ್, FMGE ಫಲಿತಾಂಶ, ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿಗಳ ಅಭಿಪ್ರಾಯ ಹೋಲಿಸಿ.',
      'जून–अगस्त: मार्क्स कार्ड, NEET स्कोरकार्ड और पासपोर्ट के साथ यूनिवर्सिटी के आधिकारिक इंटरनेशनल एडमिशन पेज पर आवेदन करें। फ़ीस, हॉस्टल, FMGE रिज़ल्ट और भारतीय छात्रों की राय की तुलना करें।'),
    T('Get the admission (invitation) letter. Pay the first-year fee only into the university\u2019s own bank account and keep the receipt.',
      'ಪ್ರವೇಶ (ಆಹ್ವಾನ) ಪತ್ರ ಪಡೆಯಿರಿ. ಮೊದಲ ವರ್ಷದ ಶುಲ್ಕವನ್ನು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಸ್ವಂತ ಬ್ಯಾಂಕ್ ಖಾತೆಗೇ ಕಟ್ಟಿ, ರಸೀದಿ ಇಟ್ಟುಕೊಳ್ಳಿ.',
      'प्रवेश (निमंत्रण) पत्र लें। पहले साल की फ़ीस सिर्फ़ यूनिवर्सिटी के अपने बैंक खाते में जमा करें और रसीद रखें।'),
    T('Apply for the student visa (medical tests are usually needed), then fly for the September–October start (Bangladesh starts around January).',
      'ವಿದ್ಯಾರ್ಥಿ ವೀಸಾಗೆ ಅರ್ಜಿ ಹಾಕಿ (ಸಾಮಾನ್ಯವಾಗಿ ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ ಬೇಕು), ನಂತರ ಸೆಪ್ಟೆಂಬರ್–ಅಕ್ಟೋಬರ್ ಆರಂಭಕ್ಕೆ ಹೊರಡಿ (ಬಾಂಗ್ಲಾದೇಶ ಸುಮಾರು ಜನವರಿಯಲ್ಲಿ).',
      'स्टूडेंट वीज़ा के लिए आवेदन करें (आमतौर पर मेडिकल टेस्ट चाहिए), फिर सितंबर–अक्टूबर की शुरुआत के लिए जाएँ (बांग्लादेश लगभग जनवरी में)।'),
    T('Abroad: register with the Indian Embassy, study hard from year 1 and keep every semester\u2019s records. Back in India: pass FMGE (or NExT when it starts) and do a 12-month internship.',
      'ವಿದೇಶದಲ್ಲಿ: ಭಾರತೀಯ ರಾಯಭಾರ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಾಯಿಸಿ, ಮೊದಲ ವರ್ಷದಿಂದಲೇ ಚೆನ್ನಾಗಿ ಓದಿ, ಪ್ರತಿ ಸೆಮಿಸ್ಟರ್ ದಾಖಲೆ ಇಡಿ. ಭಾರತಕ್ಕೆ ಬಂದ ನಂತರ: FMGE (ಅಥವಾ NExT ಶುರುವಾದಾಗ) ಉತ್ತೀರ್ಣರಾಗಿ, 12 ತಿಂಗಳು ಇಂಟರ್ನ್‌ಶಿಪ್ ಮಾಡಿ.',
      'विदेश में: भारतीय दूतावास में पंजीकरण करें, पहले साल से अच्छी पढ़ाई करें और हर सेमेस्टर के रिकॉर्ड रखें। भारत लौटकर: FMGE (या NExT शुरू होने पर) पास करें और 12 महीने की इंटर्नशिप करें।')
  ],

  docs: [
    T('Passport (valid for your whole course)', 'ಪಾಸ್‌ಪೋರ್ಟ್ (ಪೂರ್ಣ ಕೋರ್ಸ್‌ವರೆಗೆ ಮಾನ್ಯ)', 'पासपोर्ट (पूरे कोर्स तक वैध)'),
    T('SSLC, I PUC and II PUC marks cards, and the PU study / transfer certificate', 'SSLC, I PUC, II PUC ಅಂಕಪಟ್ಟಿಗಳು ಮತ್ತು PU ಅಧ್ಯಯನ / ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ', 'SSLC, I PUC और II PUC मार्क्स कार्ड, और PU स्टडी / ट्रांसफ़र सर्टिफ़िकेट'),
    T('English test score (IELTS / TOEFL / PTE / Duolingo); SAT for the USA; NEET scorecard for MBBS; APS certificate for Germany', 'ಇಂಗ್ಲಿಷ್ ಪರೀಕ್ಷೆ ಅಂಕ (IELTS / TOEFL / PTE / Duolingo); USAಗೆ SAT; MBBSಗೆ NEET ಸ್ಕೋರ್‌ಕಾರ್ಡ್; ಜರ್ಮನಿಗೆ APS ಪ್ರಮಾಣಪತ್ರ', 'अंग्रेज़ी टेस्ट स्कोर (IELTS / TOEFL / PTE / Duolingo); USA के लिए SAT; MBBS के लिए NEET स्कोरकार्ड; जर्मनी के लिए APS सर्टिफ़िकेट'),
    T('Statement of purpose / personal statement, and 2 recommendation letters from teachers', 'ಉದ್ದೇಶದ ಹೇಳಿಕೆ / personal statement, ಮತ್ತು ಶಿಕ್ಷಕರಿಂದ 2 ಶಿಫಾರಸು ಪತ್ರಗಳು', 'स्टेटमेंट ऑफ़ पर्पस / personal statement, और शिक्षकों के 2 सिफ़ारिश पत्र'),
    T('A short CV: activities, prizes, sports, volunteering, projects', 'ಸಣ್ಣ CV: ಚಟುವಟಿಕೆ, ಬಹುಮಾನ, ಕ್ರೀಡೆ, ಸೇವೆ, ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು', 'छोटा CV: गतिविधियाँ, पुरस्कार, खेल, सेवा कार्य, प्रोजेक्ट'),
    T('Money proof: parents\u2019 bank statements and income tax returns, loan sanction letter, scholarship letter', 'ಹಣದ ಪುರಾವೆ: ಪೋಷಕರ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್, ಸಾಲ ಮಂಜೂರಾತಿ ಪತ್ರ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಪತ್ರ', 'पैसे का सबूत: माता-पिता के बैंक स्टेटमेंट और इनकम टैक्स रिटर्न, लोन सैंक्शन लेटर, स्कॉलरशिप पत्र'),
    T('Birth certificate, passport-size photos, and medical / vaccination certificates if asked', 'ಜನನ ಪ್ರಮಾಣಪತ್ರ, ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಫೋಟೋಗಳು, ಕೇಳಿದರೆ ವೈದ್ಯಕೀಯ / ಲಸಿಕೆ ಪ್ರಮಾಣಪತ್ರ', 'जन्म प्रमाणपत्र, पासपोर्ट साइज़ फ़ोटो, और माँगे जाने पर मेडिकल / टीकाकरण प्रमाणपत्र'),
    T('Attested or apostilled copies when the university or embassy asks (apostille is done through the Ministry of External Affairs)', 'ವಿಶ್ವವಿದ್ಯಾಲಯ ಅಥವಾ ರಾಯಭಾರ ಕಚೇರಿ ಕೇಳಿದಾಗ ದೃಢೀಕೃತ / apostille ಪ್ರತಿಗಳು (apostille ವಿದೇಶಾಂಗ ಸಚಿವಾಲಯದ ಮೂಲಕ)', 'यूनिवर्सिटी या दूतावास माँगे तो सत्यापित / apostille कॉपी (apostille विदेश मंत्रालय के ज़रिए)')
  ],

  mistakes: [
    T('Starting after the II PUC exams: by then most deadlines (UK, USA, Canada) are over. Start in June–July of II PUC, or plan a gap year.',
      'II PUC ಪರೀಕ್ಷೆಯ ನಂತರ ಶುರು ಮಾಡುವುದು: ಆಗ ಹೆಚ್ಚಿನ ಕೊನೆಯ ದಿನಾಂಕಗಳು (UK, USA, ಕೆನಡಾ) ಮುಗಿದಿರುತ್ತವೆ. II PUC ಜೂನ್–ಜುಲೈನಲ್ಲೇ ಶುರು ಮಾಡಿ, ಅಥವಾ ಒಂದು ವರ್ಷದ ಅಂತರ ಯೋಜಿಸಿ.',
      'II PUC परीक्षा के बाद शुरू करना: तब तक ज़्यादातर अंतिम तिथियाँ (UK, USA, कनाडा) निकल जाती हैं। II PUC के जून–जुलाई में शुरू करें, या एक गैप ईयर की योजना बनाएँ।'),
    T('Paying an agent a big amount before you have the official offer letter, or paying fees into a personal account.',
      'ಅಧಿಕೃತ ಆಫರ್ ಪತ್ರ ಬರುವ ಮೊದಲೇ ಏಜೆಂಟ್‌ಗೆ ದೊಡ್ಡ ಮೊತ್ತ ಕೊಡುವುದು, ಅಥವಾ ವೈಯಕ್ತಿಕ ಖಾತೆಗೆ ಶುಲ್ಕ ಕಟ್ಟುವುದು.',
      'आधिकारिक ऑफ़र पत्र से पहले एजेंट को बड़ी रक़म देना, या किसी निजी खाते में फ़ीस जमा करना।'),
    T('Choosing only by low fees or an agent\u2019s word: check recognition, rankings, FMGE results (for MBBS) and Indian students\u2019 reviews.',
      'ಕಡಿಮೆ ಶುಲ್ಕ ಅಥವಾ ಏಜೆಂಟ್ ಮಾತು ನೋಡಿ ಮಾತ್ರ ಆರಿಸುವುದು: ಮಾನ್ಯತೆ, ರ‍್ಯಾಂಕಿಂಗ್, FMGE ಫಲಿತಾಂಶ (MBBSಗೆ), ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿಗಳ ಅಭಿಪ್ರಾಯ ನೋಡಿ.',
      'सिर्फ़ कम फ़ीस या एजेंट की बात पर चुनना: मान्यता, रैंकिंग, FMGE रिज़ल्ट (MBBS के लिए) और भारतीय छात्रों की राय देखें।'),
    T('Copying a statement of purpose from the internet: universities check, and a copied one can get you rejected.',
      'ಇಂಟರ್ನೆಟ್‌ನಿಂದ ಉದ್ದೇಶದ ಹೇಳಿಕೆ ನಕಲು ಮಾಡುವುದು: ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು ಪರಿಶೀಲಿಸುತ್ತವೆ, ನಕಲು ಮಾಡಿದರೆ ತಿರಸ್ಕಾರವಾಗಬಹುದು.',
      'इंटरनेट से स्टेटमेंट ऑफ़ पर्पस कॉपी करना: यूनिवर्सिटी जाँचती हैं, और कॉपी किया हुआ होने पर आवेदन रद्द हो सकता है।'),
    T('Counting on part-time work to pay the fees: work hours are limited; plan the full money before you go.',
      'ಶುಲ್ಕಕ್ಕಾಗಿ ಅರೆಕಾಲಿಕ ಕೆಲಸದ ಮೇಲೆ ನಂಬಿಕೆ: ಕೆಲಸದ ಗಂಟೆಗಳಿಗೆ ಮಿತಿ ಇದೆ; ಹೋಗುವ ಮೊದಲೇ ಪೂರ್ಣ ಹಣ ಯೋಜಿಸಿ.',
      'फ़ीस के लिए पार्ट-टाइम काम पर भरोसा करना: काम के घंटे सीमित हैं; जाने से पहले पूरे पैसे की योजना बनाएँ।'),
    T('Going for MBBS abroad without qualifying NEET, or to a university that does not meet the NMC rules: the degree will not be accepted in India.',
      'NEET ಅರ್ಹತೆ ಇಲ್ಲದೆ, ಅಥವಾ NMC ನಿಯಮ ಪಾಲಿಸದ ವಿಶ್ವವಿದ್ಯಾಲಯಕ್ಕೆ MBBS ಗಾಗಿ ಹೋಗುವುದು: ಆ ಪದವಿ ಭಾರತದಲ್ಲಿ ಮಾನ್ಯವಾಗುವುದಿಲ್ಲ.',
      'NEET क्वालिफ़ाई किए बिना, या NMC नियम न मानने वाली यूनिवर्सिटी में MBBS के लिए जाना: वह डिग्री भारत में मान्य नहीं होगी।')
  ],

  help: [
    { n:'EducationUSA', url:'https://educationusa.state.gov/', t: T('Free US government advising on US colleges, tests and aid (advising centres in Indian cities, and online).', 'US ಕಾಲೇಜು, ಪರೀಕ್ಷೆ, ನೆರವಿನ ಬಗ್ಗೆ US ಸರ್ಕಾರದ ಉಚಿತ ಸಲಹೆ (ಭಾರತದ ನಗರಗಳಲ್ಲಿ ಕೇಂದ್ರಗಳು, ಆನ್‌ಲೈನ್ ಕೂಡ).', 'US कॉलेज, टेस्ट और सहायता पर US सरकार की मुफ़्त सलाह (भारत के शहरों में केंद्र, और ऑनलाइन)।') },
    { n:'UCAS', url:'https://www.ucas.com/', t: T('Search UK courses, entry marks and deadlines, and apply.', 'UK ಕೋರ್ಸ್, ಪ್ರವೇಶ ಅಂಕ, ಕೊನೆಯ ದಿನಾಂಕ ಹುಡುಕಿ, ಅರ್ಜಿ ಹಾಕಿ.', 'UK कोर्स, प्रवेश अंक और अंतिम तिथियाँ खोजें, और आवेदन करें।') },
    { n:'DAAD', url:'https://www.daad.de/en/', t: T('Germany\u2019s official guide: courses in English, entry rules for Indian students, Studienkolleg and scholarships.', 'ಜರ್ಮನಿಯ ಅಧಿಕೃತ ಮಾರ್ಗದರ್ಶಿ: ಇಂಗ್ಲಿಷ್ ಕೋರ್ಸ್‌ಗಳು, ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿಗಳ ಪ್ರವೇಶ ನಿಯಮ, Studienkolleg, ವಿದ್ಯಾರ್ಥಿವೇತನ.', 'जर्मनी की आधिकारिक गाइड: अंग्रेज़ी कोर्स, भारतीय छात्रों के प्रवेश नियम, Studienkolleg और स्कॉलरशिप।') },
    { n:'Study Australia', url:'https://www.studyaustralia.gov.au/', t: T('Australian government site: courses, costs and the student visa.', 'ಆಸ್ಟ್ರೇಲಿಯಾ ಸರ್ಕಾರದ ಸೈಟ್: ಕೋರ್ಸ್, ಖರ್ಚು, ವಿದ್ಯಾರ್ಥಿ ವೀಸಾ.', 'ऑस्ट्रेलिया सरकार की साइट: कोर्स, ख़र्च और स्टूडेंट वीज़ा।') },
    { n:'Study in Japan', url:'https://www.studyinjapan.go.jp/en/', t: T('Japan\u2019s official guide: universities, the EJU exam and scholarships.', 'ಜಪಾನ್‌ನ ಅಧಿಕೃತ ಮಾರ್ಗದರ್ಶಿ: ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು, EJU ಪರೀಕ್ಷೆ, ವಿದ್ಯಾರ್ಥಿವೇತನ.', 'जापान की आधिकारिक गाइड: यूनिवर्सिटी, EJU परीक्षा और स्कॉलरशिप।') },
    { n:'NMC', url:'https://www.nmc.org.in/', t: T('National Medical Commission: rules and public notices for MBBS abroad (read before you choose).', 'ರಾಷ್ಟ್ರೀಯ ವೈದ್ಯಕೀಯ ಆಯೋಗ: ವಿದೇಶಿ MBBS ನಿಯಮ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸೂಚನೆಗಳು (ಆರಿಸುವ ಮೊದಲು ಓದಿ).', 'राष्ट्रीय चिकित्सा आयोग: विदेश में MBBS के नियम और सार्वजनिक नोटिस (चुनने से पहले पढ़ें)।') },
    { n:'WDOMS', url:'https://search.wdoms.org/', t: T('World Directory of Medical Schools: check that a foreign medical university is listed.', 'ವಿಶ್ವ ವೈದ್ಯಕೀಯ ಶಾಲೆಗಳ ಪಟ್ಟಿ: ವಿದೇಶಿ ವೈದ್ಯಕೀಯ ವಿಶ್ವವಿದ್ಯಾಲಯ ಪಟ್ಟಿಯಲ್ಲಿದೆಯೇ ನೋಡಿ.', 'विश्व मेडिकल स्कूल सूची: देखें कि विदेशी मेडिकल यूनिवर्सिटी सूची में है या नहीं।') },
    { n:'Passport Seva', url:'https://www.passportindia.gov.in/', t: T('Apply for or renew your passport.', 'ಪಾಸ್‌ಪೋರ್ಟ್‌ಗೆ ಅರ್ಜಿ ಅಥವಾ ನವೀಕರಣ.', 'पासपोर्ट के लिए आवेदन या नवीनीकरण।') },
    { n:'MADAD', url:'https://www.madad.gov.in/', t: T('Ministry of External Affairs portal: register as an Indian student abroad and get help in an emergency.', 'ವಿದೇಶಾಂಗ ಸಚಿವಾಲಯದ ಪೋರ್ಟಲ್: ವಿದೇಶದಲ್ಲಿರುವ ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿಯಾಗಿ ನೋಂದಾಯಿಸಿ, ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಸಹಾಯ ಪಡೆಯಿರಿ.', 'विदेश मंत्रालय का पोर्टल: विदेश में भारतीय छात्र के रूप में पंजीकरण करें और आपात स्थिति में मदद पाएँ।') }
  ]
};
})();
