/* Top colleges, part 2 (careers.html, loaded after data-col.js).
   Adds a Kalaburagi tab (every course: medical, dental, engineering, agriculture, pharmacy, law, degree, universities),
   a Universities tab (NIRF 2025 University ranking, top to bottom, then Karnataka and other states), and to the Medical
   and Engineering tabs a Kalaburagi group first and an "other states" group. Order in every tab:
   Kalaburagi → Karnataka → other states → all India.
   Seats: '—' where not checked (sources differ); confirm in the KEA / MCC / JoSAA seat matrix before counselling.
   c: city; k: 1 = in Karnataka; kl: 1 = in or near Kalaburagi. NIRF 2025 University ranks from the list released
   on 4 Sept 2025 (ranks 1–18). Text that needs translation is {en, kn, hi}; college names stay in English. */
(function(){
  var T = window.TOP_COLLEGES; if(!T) return;
  var J = '371(J)';
  var N371 = {en:'Kalyana-Karnataka college: 70% of the state-quota seats go to local (' + J + ') students.',
              kn:'ಕಲ್ಯಾಣ-ಕರ್ನಾಟಕ ಕಾಲೇಜು: ರಾಜ್ಯ ಕೋಟಾದ 70% ಸೀಟುಗಳು ಸ್ಥಳೀಯ (' + J + ') ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ.',
              hi:'कल्याण-कर्नाटक कॉलेज: राज्य कोटे की 70% सीटें स्थानीय (' + J + ') छात्रों के लिए।'};
  var G = function(id, en, kn, hi, list){ return { id:id, t:{en:en, kn:kn, hi:hi}, list:list }; };

  /* ---------- Kalaburagi: every course ---------- */
  var KMED = [
    { n:'Gulbarga Institute of Medical Sciences (GIMS)', c:'Kalaburagi', t:'sg', s:'150', k:1, kl:1, x:'NEET · KEA + MCC', note:N371 },
    { n:'ESIC Medical College', c:'Kalaburagi', t:'cg', s:'≈ 150', k:1, kl:1, x:'NEET · MCC + KEA',
      note:{en:'Central government (ESIC) college; some seats are kept for children of insured workers (IP quota).', kn:'ಕೇಂದ್ರ ಸರ್ಕಾರದ (ESIC) ಕಾಲೇಜು; ಕೆಲವು ಸೀಟುಗಳು ವಿಮಾದಾರ ಕಾರ್ಮಿಕರ ಮಕ್ಕಳಿಗೆ (IP ಕೋಟಾ).', hi:'केंद्र सरकार (ESIC) का कॉलेज; कुछ सीटें बीमित कामगारों के बच्चों के लिए (IP कोटा)।'} },
    { n:'Mahadevappa Rampure Medical College (MRMC)', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'NEET · KEA (govt + private quota)',
      note:{en:'HKE Society college with the Basaveshwar Teaching & General Hospital. Govt-quota fees through KEA are far lower than management fees.', kn:'HKE ಸಂಸ್ಥೆಯ ಕಾಲೇಜು, ಬಸವೇಶ್ವರ ಬೋಧನಾ ಮತ್ತು ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆಯೊಂದಿಗೆ. KEA ಸರ್ಕಾರಿ ಕೋಟಾ ಶುಲ್ಕ ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಶುಲ್ಕಕ್ಕಿಂತ ತುಂಬಾ ಕಡಿಮೆ.', hi:'HKE सोसाइटी का कॉलेज, बसवेश्वर टीचिंग व जनरल अस्पताल के साथ। KEA सरकारी कोटे की फ़ीस मैनेजमेंट फ़ीस से बहुत कम।'} },
    { n:'KBN Institute of Medical Sciences (KBNIMS), Khaja Bandanawaz University', c:'Kalaburagi', t:'dm', s:'—', k:1, kl:1, x:'NEET · KEA / MCC',
      note:{en:'Part of Khaja Bandanawaz University (private university).', kn:'ಖಾಜಾ ಬಂದಾನವಾಜ್ ವಿಶ್ವವಿದ್ಯಾಲಯದ ಭಾಗ (ಖಾಸಗಿ ವಿವಿ).', hi:'ख़्वाजा बंदानवाज़ विश्वविद्यालय (निजी विवि) का हिस्सा।'} },
  ];
  var KDEN = [
    { n:'HKE\'s S. Nijalingappa Institute of Dental Sciences & Research', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'NEET · KEA (BDS)' },
    { n:'Al-Badar Rural Dental College & Hospital', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'NEET · KEA (BDS)' },
    { n:'ESIC Dental College & Hospital', c:'Kalaburagi', t:'cg', s:'—', k:1, kl:1, x:'NEET · MCC + KEA (BDS)' },
  ];
  var KENG = [
    { n:'HKE Society\'s PDA College of Engineering (Poojya Doddappa Appa)', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'KCET · COMEDK',
      note:{en:'The oldest and best-known engineering college of the region (est. 1958); govt-quota seats through KCET.', kn:'ಪ್ರದೇಶದ ಅತ್ಯಂತ ಹಳೆಯ ಮತ್ತು ಪ್ರಸಿದ್ಧ ಎಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜು (1958); ಸರ್ಕಾರಿ ಕೋಟಾ KCET ಮೂಲಕ.', hi:'क्षेत्र का सबसे पुराना और जाना-माना इंजीनियरिंग कॉलेज (1958); सरकारी कोटा KCET से।'} },
    { n:'Appa Institute of Engineering & Technology (AIET)', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'KCET · COMEDK' },
    { n:'Godutai Engineering College for Women', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'KCET' },
    { n:'KCT Engineering College', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'KCET' },
    { n:'Sharnbasva University (Faculty of Engineering)', c:'Kalaburagi', t:'dm', s:'—', k:1, kl:1, x:'KCET · university admission' },
    { n:'Khaja Bandanawaz University (Faculty of Engineering & Technology)', c:'Kalaburagi', t:'dm', s:'—', k:1, kl:1, x:'KCET · university admission' },
    { n:'VTU Centre for PG Studies, Kalaburagi', c:'Kalaburagi', t:'sg', s:'—', k:1, kl:1, x:'PGCET / GATE (M.Tech, MBA, MCA)' },
  ];
  var KUNI = [
    { n:'Central University of Karnataka (CUK)', c:'Kadaganchi, Aland (Kalaburagi)', t:'cg', s:'', k:1, kl:1, x:'CUET-UG / CUET-PG',
      note:{en:'Central university: integrated B.Sc / M.Sc, BA, B.Tech and PG courses. Low fees; the same CUET used for DU, BHU and JNU.', kn:'ಕೇಂದ್ರೀಯ ವಿಶ್ವವಿದ್ಯಾಲಯ: ಸಮಗ್ರ B.Sc / M.Sc, BA, B.Tech ಮತ್ತು PG ಕೋರ್ಸ್‌ಗಳು. ಕಡಿಮೆ ಶುಲ್ಕ; DU, BHU, JNU ಗೂ ಇದೇ CUET.', hi:'केंद्रीय विश्वविद्यालय: इंटीग्रेटेड B.Sc / M.Sc, BA, B.Tech और PG कोर्स। कम फ़ीस; DU, BHU, JNU वाला ही CUET।'} },
    { n:'Gulbarga University', c:'Kalaburagi', t:'sg', s:'', k:1, kl:1, x:'University PG entrance · PGCET (MBA / MCA)',
      note:{en:'State university for the Kalaburagi, Bidar and Yadgir degree colleges; M.Sc, MA, M.Com and research.', kn:'ಕಲಬುರಗಿ, ಬೀದರ್, ಯಾದಗಿರಿ ಪದವಿ ಕಾಲೇಜುಗಳ ರಾಜ್ಯ ವಿಶ್ವವಿದ್ಯಾಲಯ; M.Sc, MA, M.Com ಮತ್ತು ಸಂಶೋಧನೆ.', hi:'कलबुर्गी, बीदर, यादगिर के डिग्री कॉलेजों का राज्य विश्वविद्यालय; M.Sc, MA, M.Com और शोध।'} },
    { n:'Sharnbasva University', c:'Kalaburagi', t:'dm', s:'', k:1, kl:1, x:'University admission · KCET for B.E.' },
    { n:'Khaja Bandanawaz University', c:'Kalaburagi', t:'dm', s:'', k:1, kl:1, x:'University admission · NEET / KCET by course' },
  ];
  var KMORE = [
    { n:'College of Agriculture, Kalaburagi (UAS Raichur)', c:'Kalaburagi', t:'sg', s:'—', k:1, kl:1, x:'KCET (B.Sc Agriculture, farm practical quota)' },
    { n:'HKE Society\'s College of Pharmacy', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'KCET (B.Pharm) · PCB or PCM' },
    { n:'HKE Society\'s Seth Shankarlal Lahoti Law College', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'5-year BA LLB · college admission' },
    { n:'Government College (Autonomous), Kalaburagi', c:'Kalaburagi', t:'sg', s:'—', k:1, kl:1, x:'Merit (II PUC marks) · B.Sc, BA, B.Com' },
    { n:'Sharanabasaveshwar College of Science', c:'Kalaburagi', t:'pv', s:'—', k:1, kl:1, x:'Merit (II PUC marks) · B.Sc' },
  ];
  var KNEAR = [
    { n:'IIIT Raichur', c:'Raichur (≈ 150 km)', t:'ini', s:'—', k:1, kl:1, x:'JEE Main · JoSAA' },
    { n:'Bidar Institute of Medical Sciences (BRIMS)', c:'Bidar (≈ 110 km)', t:'sg', s:'≈ 150', k:1, kl:1, x:'NEET · KEA + MCC', note:N371 },
    { n:'Raichur Institute of Medical Sciences (RIMS)', c:'Raichur (≈ 150 km)', t:'sg', s:'≈ 150', k:1, kl:1, x:'NEET · KEA + MCC', note:N371 },
    { n:'Veterinary College, Bidar (KVAFSU)', c:'Bidar (≈ 110 km)', t:'sg', s:'—', k:1, kl:1, x:'KCET (B.V.Sc & AH, PCB)' },
    { n:'Dr. V. M. Government Medical College', c:'Solapur, Maharashtra (≈ 110 km)', t:'sg', s:'—', kl:1, x:'NEET · MCC 15% All India quota' },
  ];
  T.klb = {
    stats: [
      { n:'4', l:{en:'MBBS colleges in Kalaburagi', kn:'ಕಲಬುರಗಿಯ MBBS ಕಾಲೇಜುಗಳು', hi:'कलबुर्गी के MBBS कॉलेज'},
        s:{en:'GIMS · ESIC · MRMC · KBNIMS', kn:'GIMS · ESIC · MRMC · KBNIMS', hi:'GIMS · ESIC · MRMC · KBNIMS'} },
      { n:'70%', l:{en:J + ' seats for local students', kn:J + ' ಸ್ಥಳೀಯ ವಿದ್ಯಾರ್ಥಿಗಳ ಸೀಟುಗಳು', hi:J + ' स्थानीय छात्रों की सीटें'},
        s:{en:'In Kalyana-Karnataka colleges · 8% in colleges elsewhere in Karnataka', kn:'ಕಲ್ಯಾಣ-ಕರ್ನಾಟಕದ ಕಾಲೇಜುಗಳಲ್ಲಿ · ಉಳಿದ ಕರ್ನಾಟಕದಲ್ಲಿ 8%', hi:'कल्याण-कर्नाटक के कॉलेजों में · बाकी कर्नाटक में 8%'} },
      { n:'2 + 2', l:{en:'Universities in Kalaburagi', kn:'ಕಲಬುರಗಿಯ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು', hi:'कलबुर्गी के विश्वविद्यालय'},
        s:{en:'Central University of Karnataka, Gulbarga University + 2 private', kn:'ಕರ್ನಾಟಕ ಕೇಂದ್ರೀಯ ವಿವಿ, ಗುಲಬರ್ಗಾ ವಿವಿ + 2 ಖಾಸಗಿ', hi:'कर्नाटक केंद्रीय विवि, गुलबर्गा विवि + 2 निजी'} },
      { n:'7+', l:{en:'Engineering colleges & faculties', kn:'ಎಂಜಿನಿಯರಿಂಗ್ ಕಾಲೇಜುಗಳು', hi:'इंजीनियरिंग कॉलेज'},
        s:{en:'PDA · AIET · Godutai · KCT · 2 universities · VTU PG centre', kn:'PDA · AIET · ಗೋದುತಾಯಿ · KCT · 2 ವಿವಿ · VTU PG ಕೇಂದ್ರ', hi:'PDA · AIET · गोदुताई · KCT · 2 विवि · VTU PG केंद्र'} },
    ],
    groups: [
      G('kmed', '🩺 Medical (MBBS) in Kalaburagi', '🩺 ಕಲಬುರಗಿಯಲ್ಲಿ ವೈದ್ಯಕೀಯ (MBBS)', '🩺 कलबुर्गी में मेडिकल (MBBS)', KMED),
      G('kden', '🦷 Dental (BDS) in Kalaburagi', '🦷 ಕಲಬುರಗಿಯಲ್ಲಿ ದಂತ ವೈದ್ಯಕೀಯ (BDS)', '🦷 कलबुर्गी में डेंटल (BDS)', KDEN),
      G('keng', '⚙️ Engineering in Kalaburagi', '⚙️ ಕಲಬುರಗಿಯಲ್ಲಿ ಎಂಜಿನಿಯರಿಂಗ್', '⚙️ कलबुर्गी में इंजीनियरिंग', KENG),
      G('kuni', '🎓 Universities in Kalaburagi', '🎓 ಕಲಬುರಗಿಯ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು', '🎓 कलबुर्गी के विश्वविद्यालय', KUNI),
      G('kmore', '🌾 Agriculture, pharmacy, law & degree', '🌾 ಕೃಷಿ, ಫಾರ್ಮಸಿ, ಕಾನೂನು ಮತ್ತು ಪದವಿ', '🌾 कृषि, फ़ार्मेसी, क़ानून और डिग्री', KMORE),
      G('knear', '🧭 Near Kalaburagi (within ≈ 150 km)', '🧭 ಕಲಬುರಗಿಯ ಹತ್ತಿರ (≈ 150 ಕಿಮೀ ಒಳಗೆ)', '🧭 कलबुर्गी के पास (≈ 150 किमी के भीतर)', KNEAR),
    ]
  };

  /* ---------- other states ---------- */
  var MST = [
    { n:'Osmania Medical College', c:'Hyderabad, Telangana', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'Gandhi Medical College', c:'Secunderabad, Telangana', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'Seth GS Medical College & KEM Hospital', c:'Mumbai, Maharashtra', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'BJ Government Medical College', c:'Pune, Maharashtra', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'Madras Medical College', c:'Chennai, Tamil Nadu', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'Andhra Medical College', c:'Visakhapatnam, Andhra Pradesh', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'Government Medical College, Thiruvananthapuram', c:'Kerala', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'Goa Medical College', c:'Bambolim, Goa', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
    { n:'Medical College Kolkata', c:'Kolkata, West Bengal', t:'sg', s:'—', x:'NEET · MCC 15% All India quota' },
  ];
  var EST = [
    { n:'IIIT Hyderabad', c:'Hyderabad, Telangana', t:'dm', s:'—', x:'JEE Main (UGEE / own process)' },
    { n:'University College of Engineering, Osmania University', c:'Hyderabad, Telangana', t:'sg', s:'—', x:'TS EAPCET (home state)' },
    { n:'COEP Technological University', c:'Pune, Maharashtra', t:'sg', s:'—', x:'MHT CET · JEE Main (All India seats)' },
    { n:'Veermata Jijabai Technological Institute (VJTI)', c:'Mumbai, Maharashtra', t:'sg', s:'—', x:'MHT CET · JEE Main (All India seats)' },
    { n:'Institute of Chemical Technology (ICT)', c:'Mumbai, Maharashtra', t:'sg', s:'—', x:'MHT CET · JEE Main' },
    { n:'College of Engineering Guindy (Anna University)', c:'Chennai, Tamil Nadu', t:'sg', s:'—', x:'TNEA (home state)' },
    { n:'PSG College of Technology', c:'Coimbatore, Tamil Nadu', t:'pv', s:'—', x:'TNEA' },
    { n:'Vellore Institute of Technology (VIT)', c:'Vellore, Tamil Nadu', t:'dm', s:'—', x:'VITEEE' },
    { n:'Delhi Technological University (DTU)', c:'Delhi', t:'sg', s:'—', x:'JEE Main · JAC Delhi' },
    { n:'Jadavpur University (Engineering)', c:'Kolkata, West Bengal', t:'sg', s:'—', x:'WBJEE' },
    { n:'College of Engineering Trivandrum (CET)', c:'Kerala', t:'sg', s:'—', x:'KEAM (home state)' },
  ];
  var STT = ['🗺️ Top in other states (neighbours first)', '🗺️ ಇತರ ರಾಜ್ಯಗಳ ಉನ್ನತ ಕಾಲೇಜುಗಳು (ನೆರೆ ರಾಜ್ಯಗಳು ಮೊದಲು)', '🗺️ दूसरे राज्यों के शीर्ष (पड़ोसी राज्य पहले)'];
  var KT = ['📍 Kalaburagi first', '📍 ಮೊದಲು ಕಲಬುರಗಿ', '📍 पहले कलबुर्गी'];
  function regroup(tab, klist, st){
    var gs = T[tab].groups, by = {}; gs.forEach(function(g){ by[g.id] = g; });
    var ka = gs.filter(function(g){ return /^ka/.test(g.id); }), rest = gs.filter(function(g){ return !/^ka/.test(g.id); });
    T[tab].groups = [G('klb', KT[0], KT[1], KT[2], klist)].concat(ka, [G('st', STT[0], STT[1], STT[2], st)], rest);
    /* India-wide groups come last: say so in their headings */
    rest.forEach(function(g){ if(!/India/.test(g.t.en)) g.t = { en:g.t.en + ' · all India', kn:g.t.kn + ' · ಅಖಿಲ ಭಾರತ', hi:g.t.hi + ' · पूरे भारत में' }; });
    /* GIMS, ESIC, BRIMS, RIMS … now sit in the Kalaburagi group: drop the copies lower down */
    var seen = {}; klist.forEach(function(x){ seen[x.n] = 1; });
    ka.forEach(function(g){ g.list = g.list.filter(function(x){ return !seen[x.n]; }); });
  }
  regroup('med', KMED.concat(KDEN, [KNEAR[1], KNEAR[2]]), MST);
  regroup('eng', KENG.concat([KNEAR[0]]), EST);

  /* ---------- universities ---------- */
  var U = function(r, n, c, t, x, k){ return { n:n, c:c, t:t, s:'', r:r, x:x, k:k ? 1 : undefined }; };
  T.uni = {
    stats: [
      { n:'#1', l:{en:'IISc Bengaluru: best university in India', kn:'IISc ಬೆಂಗಳೂರು: ಭಾರತದ ಅತ್ಯುತ್ತಮ ವಿವಿ', hi:'IISc बेंगलुरु: भारत का सर्वश्रेष्ठ विवि'},
        s:{en:'NIRF 2025 University ranking', kn:'NIRF 2025 ವಿಶ್ವವಿದ್ಯಾಲಯ ರ‍್ಯಾಂಕಿಂಗ್', hi:'NIRF 2025 विश्वविद्यालय रैंकिंग'} },
      { n:'2 of top 3', l:{en:'are in Karnataka', kn:'ಕರ್ನಾಟಕದಲ್ಲಿವೆ', hi:'कर्नाटक में हैं'},
        s:{en:'IISc Bengaluru #1 · MAHE Manipal #3', kn:'IISc ಬೆಂಗಳೂರು #1 · MAHE ಮಣಿಪಾಲ #3', hi:'IISc बेंगलुरु #1 · MAHE मणिपाल #3'} },
      { n:'CUET-UG', l:{en:'One exam for central universities', kn:'ಕೇಂದ್ರೀಯ ವಿವಿಗಳಿಗೆ ಒಂದೇ ಪರೀಕ್ಷೆ', hi:'केंद्रीय विश्वविद्यालयों के लिए एक परीक्षा'},
        s:{en:'DU, JNU, BHU, Jamia, Hyderabad, Central Univ. of Karnataka', kn:'DU, JNU, BHU, ಜಾಮಿಯಾ, ಹೈದರಾಬಾದ್, ಕರ್ನಾಟಕ ಕೇಂದ್ರೀಯ ವಿವಿ', hi:'DU, JNU, BHU, जामिया, हैदराबाद, कर्नाटक केंद्रीय विवि'} },
    ],
    groups: [
      G('top', '🏆 Best universities in India · NIRF 2025, top to bottom', '🏆 ಭಾರತದ ಅತ್ಯುತ್ತಮ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು · NIRF 2025, ಮೇಲಿನಿಂದ ಕೆಳಗೆ', '🏆 भारत के सर्वश्रेष्ठ विश्वविद्यालय · NIRF 2025, ऊपर से नीचे', [
        U(1, 'Indian Institute of Science (IISc)', 'Bengaluru, Karnataka', 'cg', 'B.Sc (Research): JEE Main / JEE Adv / NEET / IISER IAT', 1),
        U(2, 'Jawaharlal Nehru University (JNU)', 'New Delhi', 'cg', 'CUET-UG / CUET-PG'),
        U(3, 'Manipal Academy of Higher Education (MAHE)', 'Manipal, Karnataka', 'dm', 'MET · NEET (MBBS, BDS)', 1),
        U(4, 'Jamia Millia Islamia', 'New Delhi', 'cg', 'CUET-UG · Jamia entrance'),
        U(5, 'University of Delhi (DU)', 'Delhi', 'cg', 'CUET-UG · NEET (MBBS)'),
        U(6, 'Banaras Hindu University (BHU)', 'Varanasi, Uttar Pradesh', 'cg', 'CUET-UG · NEET (MBBS)'),
        U(7, 'BITS Pilani', 'Pilani, Rajasthan', 'dm', 'BITSAT'),
        U(8, 'Amrita Vishwa Vidyapeetham', 'Coimbatore, Tamil Nadu', 'dm', 'AEEE · JEE Main · NEET'),
        U(9, 'Jadavpur University', 'Kolkata, West Bengal', 'sg', 'WBJEE · university admission'),
        U(10, 'Aligarh Muslim University (AMU)', 'Aligarh, Uttar Pradesh', 'cg', 'AMU entrance · NEET (MBBS)'),
        U(11, 'SRM Institute of Science and Technology', 'Chennai, Tamil Nadu', 'dm', 'SRMJEEE · NEET'),
        U(12, 'Homi Bhabha National Institute', 'Mumbai, Maharashtra', 'cg', 'NEST (NISER) · research and PG'),
        U(13, 'Saveetha Institute of Medical and Technical Sciences', 'Chennai, Tamil Nadu', 'dm', 'NEET · university admission'),
        U(14, 'Vellore Institute of Technology (VIT)', 'Vellore, Tamil Nadu', 'dm', 'VITEEE'),
        U(15, 'Siksha \'O\' Anusandhan', 'Bhubaneswar, Odisha', 'dm', 'SAAT · NEET'),
        U(16, 'Indian Agricultural Research Institute (IARI)', 'New Delhi', 'cg', 'ICAR AIEEA PG (PG and PhD)'),
        U(17, 'Kalinga Institute of Industrial Technology (KIIT)', 'Bhubaneswar, Odisha', 'dm', 'KIITEE'),
        U(18, 'University of Hyderabad', 'Hyderabad, Telangana', 'cg', 'CUET-UG / CUET-PG'),
      ]),
      G('kuni', '📍 Kalaburagi and Karnataka universities', '📍 ಕಲಬುರಗಿ ಮತ್ತು ಕರ್ನಾಟಕದ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು', '📍 कलबुर्गी और कर्नाटक के विश्वविद्यालय', KUNI.concat([
        { n:'Indian Institute of Science (IISc)', c:'Bengaluru', t:'cg', s:'', r:1, k:1, x:'JEE / NEET / IISER IAT' },
        { n:'Manipal Academy of Higher Education (MAHE)', c:'Manipal', t:'dm', s:'', r:3, k:1, x:'MET · NEET' },
        { n:'Rajiv Gandhi University of Health Sciences (RGUHS)', c:'Bengaluru', t:'sg', s:'', k:1, x:'Affiliates MBBS, BDS, AYUSH, nursing, pharmacy, allied health · admission via KEA',
          note:{en:'GIMS, MRMC and the Kalaburagi dental and nursing colleges are affiliated to RGUHS.', kn:'GIMS, MRMC ಮತ್ತು ಕಲಬುರಗಿಯ ದಂತ, ನರ್ಸಿಂಗ್ ಕಾಲೇಜುಗಳು RGUHS ಗೆ ಸಂಯೋಜಿತ.', hi:'GIMS, MRMC और कलबुर्गी के डेंटल, नर्सिंग कॉलेज RGUHS से संबद्ध हैं।'} },
        { n:'Visvesvaraya Technological University (VTU)', c:'Belagavi', t:'sg', s:'', k:1, x:'Affiliates engineering colleges · admission via KCET / COMEDK' },
        { n:'University of Agricultural Sciences, Raichur', c:'Raichur', t:'sg', s:'', k:1, x:'KCET (agriculture quota)',
          note:{en:'The agriculture university for Kalyana-Karnataka, including the College of Agriculture, Kalaburagi.', kn:'ಕಲಬುರಗಿ ಕೃಷಿ ಮಹಾವಿದ್ಯಾಲಯ ಸೇರಿ ಕಲ್ಯಾಣ-ಕರ್ನಾಟಕದ ಕೃಷಿ ವಿಶ್ವವಿದ್ಯಾಲಯ.', hi:'कलबुर्गी कृषि महाविद्यालय सहित कल्याण-कर्नाटक का कृषि विश्वविद्यालय।'} },
        { n:'Karnataka Veterinary, Animal & Fisheries Sciences University (KVAFSU)', c:'Bidar', t:'sg', s:'', k:1, x:'KCET (B.V.Sc & AH)' },
        { n:'University of Mysore', c:'Mysuru', t:'sg', s:'', k:1, x:'University PG entrance' },
        { n:'Bangalore University', c:'Bengaluru', t:'sg', s:'', k:1, x:'University PG entrance' },
        { n:'Karnatak University', c:'Dharwad', t:'sg', s:'', k:1, x:'University PG entrance' },
        { n:'JSS Academy of Higher Education & Research', c:'Mysuru', t:'dm', s:'', k:1, x:'NEET · university admission' },
      ])),
      G('st', '🗺️ Big universities in other states', '🗺️ ಇತರ ರಾಜ್ಯಗಳ ಪ್ರಮುಖ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು', '🗺️ दूसरे राज्यों के बड़े विश्वविद्यालय', [
        { n:'Osmania University', c:'Hyderabad, Telangana', t:'sg', s:'', x:'TS CPGET · EAPCET' },
        { n:'Anna University', c:'Chennai, Tamil Nadu', t:'sg', s:'', x:'TNEA · TANCET' },
        { n:'Savitribai Phule Pune University', c:'Pune, Maharashtra', t:'sg', s:'', x:'University PG entrance' },
        { n:'University of Mumbai', c:'Mumbai, Maharashtra', t:'sg', s:'', x:'University admission' },
        { n:'Panjab University', c:'Chandigarh', t:'sg', s:'', x:'PU-CET' },
        { n:'University of Calcutta', c:'Kolkata, West Bengal', t:'sg', s:'', x:'University admission' },
      ]),
    ]
  };

  /* ---------- labels ---------- */
  var UI = {
    en:{ klb:'📍 Kalaburagi', uni:'🎓 Universities', klbF:'Kalaburagi',
         btnS:'Kalaburagi first, then Karnataka, other states and all India: medical, dental, engineering, agriculture and the best universities (NIRF 2025)',
         t371:'Kalaburagi students: apply with your ' + J + ' (Kalyana-Karnataka) certificate. It gives you 70% of the state-quota seats in Kalaburagi, Bidar, Raichur, Koppal, Yadgir, Ballari and Vijayanagara colleges, and 8% of the seats in colleges in the rest of Karnataka.',
         tst:'Government colleges in other states fill most seats with their own students. A Karnataka student gets them mainly through the 15% All India Quota (MCC, NEET) or the All India seats of JEE Main colleges.',
         tuni:'Universities are ranked by NIRF 2025 (University category), from #1 down. A university rank is for the whole university; for a course, also check the subject ranking (medical, engineering, pharmacy, law).' },
    kn:{ klb:'📍 ಕಲಬುರಗಿ', uni:'🎓 ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು', klbF:'ಕಲಬುರಗಿ',
         btnS:'ಮೊದಲು ಕಲಬುರಗಿ, ನಂತರ ಕರ್ನಾಟಕ, ಇತರ ರಾಜ್ಯಗಳು ಮತ್ತು ಅಖಿಲ ಭಾರತ: ವೈದ್ಯಕೀಯ, ದಂತ, ಎಂಜಿನಿಯರಿಂಗ್, ಕೃಷಿ ಮತ್ತು ಅತ್ಯುತ್ತಮ ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು (NIRF 2025)',
         t371:'ಕಲಬುರಗಿ ವಿದ್ಯಾರ್ಥಿಗಳು: ' + J + ' (ಕಲ್ಯಾಣ-ಕರ್ನಾಟಕ) ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಅರ್ಜಿ ಹಾಕಿ. ಕಲಬುರಗಿ, ಬೀದರ್, ರಾಯಚೂರು, ಕೊಪ್ಪಳ, ಯಾದಗಿರಿ, ಬಳ್ಳಾರಿ, ವಿಜಯನಗರ ಕಾಲೇಜುಗಳ ರಾಜ್ಯ ಕೋಟಾದ 70% ಸೀಟುಗಳು ಮತ್ತು ಉಳಿದ ಕರ್ನಾಟಕದ ಕಾಲೇಜುಗಳಲ್ಲಿ 8% ಸೀಟುಗಳು ನಿಮಗೆ ಸಿಗುತ್ತವೆ.',
         tst:'ಇತರ ರಾಜ್ಯಗಳ ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳು ಹೆಚ್ಚಿನ ಸೀಟುಗಳನ್ನು ತಮ್ಮ ರಾಜ್ಯದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ನೀಡುತ್ತವೆ. ಕರ್ನಾಟಕದ ವಿದ್ಯಾರ್ಥಿಗೆ ಮುಖ್ಯವಾಗಿ 15% ಅಖಿಲ ಭಾರತ ಕೋಟಾ (MCC, NEET) ಅಥವಾ JEE Main ಕಾಲೇಜುಗಳ ಅಖಿಲ ಭಾರತ ಸೀಟುಗಳ ಮೂಲಕ ಸಿಗುತ್ತವೆ.',
         tuni:'ವಿಶ್ವವಿದ್ಯಾಲಯಗಳನ್ನು NIRF 2025 (ವಿಶ್ವವಿದ್ಯಾಲಯ ವಿಭಾಗ) ಪ್ರಕಾರ #1 ರಿಂದ ಕೆಳಗೆ ನೀಡಲಾಗಿದೆ. ಕೋರ್ಸ್‌ಗಾಗಿ ವಿಷಯವಾರು ರ‍್ಯಾಂಕಿಂಗ್ (ವೈದ್ಯಕೀಯ, ಎಂಜಿನಿಯರಿಂಗ್, ಫಾರ್ಮಸಿ, ಕಾನೂನು) ಸಹ ನೋಡಿ.' },
    hi:{ klb:'📍 कलबुर्गी', uni:'🎓 विश्वविद्यालय', klbF:'कलबुर्गी',
         btnS:'पहले कलबुर्गी, फिर कर्नाटक, दूसरे राज्य और पूरा भारत: मेडिकल, डेंटल, इंजीनियरिंग, कृषि और सर्वश्रेष्ठ विश्वविद्यालय (NIRF 2025)',
         t371:'कलबुर्गी के छात्र: ' + J + ' (कल्याण-कर्नाटक) प्रमाणपत्र के साथ आवेदन करें। इससे कलबुर्गी, बीदर, रायचूर, कोप्पल, यादगिर, बल्लारी और विजयनगर के कॉलेजों में राज्य कोटे की 70% सीटें और बाकी कर्नाटक के कॉलेजों में 8% सीटें मिलती हैं।',
         tst:'दूसरे राज्यों के सरकारी कॉलेज ज़्यादातर सीटें अपने राज्य के छात्रों को देते हैं। कर्नाटक के छात्र को ये मुख्यतः 15% ऑल इंडिया कोटा (MCC, NEET) या JEE Main कॉलेजों की ऑल इंडिया सीटों से मिलती हैं।',
         tuni:'विश्वविद्यालय NIRF 2025 (विश्वविद्यालय श्रेणी) के अनुसार #1 से नीचे दिए गए हैं। किसी कोर्स के लिए विषय-वार रैंकिंग (मेडिकल, इंजीनियरिंग, फ़ार्मेसी, क़ानून) भी देखें।' },
  };
  Object.keys(UI).forEach(function(l){
    var u = T.ui[l]; if(!u) return; var a = UI[l];
    u.klb = a.klb; u.uni = a.uni; u.klbF = a.klbF; u.btnS = a.btnS;
    u.tips = [a.t371].concat(u.tips || [], [a.tst, a.tuni]);
  });
})();
