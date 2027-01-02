/* Entrance Exam Calendar 2027 · careers after each exam, and a "What do you want to become?" guide (careers.html#calendar).
   car = what a student can become after finishing the courses this exam leads to (jobs, posts, designations).
   goals = the reverse view: pick a goal, see the stream, course, exams to write and the posts it leads to.
   Exam names in goals[].ex match EXAM_CAL.list names, so the page can open that exam's card; other steps are plain text.
   Posts and recruitment routes are the usual ones in India (2025–26); students should confirm each year. */
(function(){
  var C = window.EXAM_CAL; if(!C || !C.details) return;
  var CAR = {
    'KCET 2027': 'Engineer (software, civil, mechanical, electrical, electronics) in companies, or Assistant Engineer in Karnataka government departments · Pharmacist, drug inspector, pharma R&D · Agricultural officer, horticulture officer, agri scientist · Veterinary doctor / veterinary officer · Staff nurse · Naturopathy (BNYS) doctor · Lab, radiology and other allied health technologists.',
    'COMEDK UGET 2027': 'Software engineer, data analyst, design / site / production engineer in private companies · later M.Tech or MBA · GATE for PSU jobs (NTPC, ONGC, BHEL) and UPSC ESE for Indian Engineering Services.',
    'MET 2027': 'Engineer in software, electronics, mechanical, civil, biotech and other industries · researcher after M.Tech / MS · campus placements in IT and core companies.',
    'AEEE 2027': 'Software engineer, electronics / core engineer, AI and data roles · M.Tech / MS and research · GATE for PSU jobs.',
    'PESU / PESSAT': 'Software engineer, data scientist, electronics / core engineer in Bengaluru companies · higher studies (M.Tech / MS / MBA).',
    'JEE Main 2027': 'Engineer from NITs and IIITs: software developer, AI / data scientist, core engineer · PSU engineer via GATE · Indian Engineering Services officer via UPSC ESE · ISRO / DRDO scientist-engineer · Architect or town planner (B.Arch / B.Planning, Paper 2).',
    'JEE Advanced 2027': 'IIT engineer: software / AI engineer, core engineer, product manager, founder of a start-up · scientist at ISRO, DRDO, BARC · researcher and professor after MS / PhD · IISc / IISER BS graduates become research scientists.',
    'NEET UG 2027': 'MBBS doctor → Medical Officer in government hospitals → MD / MS specialist (physician, surgeon, paediatrician, gynaecologist, orthopaedic, radiologist) through NEET PG → super-specialist (cardiologist, neurologist) · Dentist (BDS) and orthodontist (MDS) · Ayurveda / Homoeopathy / Unani / Siddha doctor and AYUSH medical officer · Veterinary doctor (BVSc) · Army doctor (AFMC) · Military Nursing Service officer.',
    'CUET UG & ICAR Agri 2027': 'B.Sc graduates: researcher, lab scientist, biotechnologist, teacher / lecturer (after M.Sc + B.Ed or NET) · civil services after any degree · ICAR agriculture route: agricultural officer, agri bank field officer, food safety officer, ICAR scientist (ARS) after M.Sc / PhD.',
    'BITSAT 2027': 'Engineer in software and core industries, pharmacist / pharma R&D (B.Pharm), scientist or analyst (integrated M.Sc) · strong placements and higher studies abroad.',
    'VITEEE 2027': 'Software engineer, electronics / core engineer, biotech engineer · M.Tech / MS or MBA.',
    'SRMJEEE 2027': 'Software engineer, core engineer, biotech / biomedical engineer · M.Tech / MS or MBA.',
    'UGEE 2027': 'Research-minded software engineer or AI / computer vision / robotics researcher · PhD and research labs · product companies.',
    'KIITEE 2027': 'Software engineer, core engineer, biotech professional · M.Tech / MBA.',
    'UPESEAT / UPESMET': 'UPESEAT (B.Tech): petroleum, aerospace, computer and other engineers in energy and tech companies · UPESMET (BBA): business analyst, manager after MBA.',
    'AIIMS Nursing / Paramedical': 'Nursing Officer in AIIMS and central government hospitals (NORCET), staff nurse, nurse educator after M.Sc Nursing · Paramedical: radiographer, OT technician, lab technologist, optometrist.',
    'IISER IAT 2027': 'Research scientist (after PhD) in India or abroad · professor at IISERs, IITs and universities · R&D scientist in pharma, biotech and chemicals · data scientist, science writer · scientist in CSIR, ICMR, ISRO labs.',
    'NEST 2027': 'Scientist at BARC and other Department of Atomic Energy units (NISER graduates can join through the OCES/DGFS route) · researcher and professor after PhD · data and finance roles for maths graduates.',
    'ISI Admission Test': 'Statistician (Indian Statistical Service via UPSC), data scientist, actuary, quantitative analyst in banks, RBI / government statistics officer · researcher in statistics and mathematics.',
    'NATA 2027 (B.Arch)': 'Architect (registered with the Council of Architecture), urban / town planner, interior designer, landscape architect · government architect in PWD / CPWD · own practice.',
    'UCEED 2027 (B.Des)': 'Product designer, UX / UI designer, interaction designer, industrial designer, animation and game designer · design jobs in tech companies and studios.',
    'UPSC NDA & NA (I) 2027': 'Commissioned officer: Lieutenant (Army), Sub-Lieutenant (Navy), Flying Officer (Air Force) → Captain, Major, Lt Colonel, Colonel and higher ranks · free degree from JNU during training.',
    'Army / Navy 10+2 TES': 'Lieutenant in the Army’s technical arms (Engineers, Signals, EME) or officer in the Navy’s executive / engineering branch, with a free B.Tech · promotions to Captain, Major and higher.',
    'MHT-CET 2027': 'Engineer, pharmacist / drug inspector, agricultural officer · Maharashtra government engineering posts via MPSC.',
    'WBJEE 2027': 'Engineer, pharmacist, architect · West Bengal government engineering posts via WBPSC.',
    'AP & TS EAPCET / KEAM': 'Engineer, pharmacist, agricultural officer in Andhra Pradesh, Telangana and Kerala · state government posts via APPSC / TSPSC / Kerala PSC.'
  };
  Object.keys(CAR).forEach(function(k){ if(C.details[k]) C.details[k].car = CAR[k]; });

  /* st: which PU stream it needs (PCB, PCM, PCMB or Any) */
  C.goals = [
    { ic:'🩺', t:'Doctor (MBBS) / Specialist', st:'PCB', c:'MBBS · 5½ years (with 1-year internship)', ex:['NEET UG 2027'],
      then:'Medical Officer in government hospitals (state PSC / UPSC CMS) → NEET PG → MD / MS specialist (surgeon, physician, paediatrician, gynaecologist) → DM / MCh super-specialist (cardiologist, neurosurgeon). Army doctor through AFMC.' },
    { ic:'🦷', t:'Dentist', st:'PCB', c:'BDS · 5 years', ex:['NEET UG 2027'], then:'Dental surgeon, own clinic, government dental officer · MDS specialist (orthodontist, oral surgeon).' },
    { ic:'🌿', t:'Ayurveda / Homoeopathy doctor', st:'PCB', c:'BAMS / BHMS / BUMS / BSMS · 5½ years', ex:['NEET UG 2027'], then:'AYUSH doctor, own clinic, AYUSH Medical Officer in government hospitals · MD (Ayurveda / Homoeopathy).' },
    { ic:'🐄', t:'Veterinary doctor', st:'PCB', c:'BVSc & AH · 5½ years', ex:['KCET 2027', 'NEET UG 2027'], then:'Veterinary Officer in the Animal Husbandry Department, vet surgeon, dairy / poultry / pharma industry, Army Remount Veterinary Corps.' },
    { ic:'👩‍⚕️', t:'Nurse / Nursing Officer', st:'PCB', c:'B.Sc Nursing · 4 years', ex:['KCET 2027', 'AIIMS Nursing / Paramedical', 'NEET UG 2027'], then:'Staff nurse, Nursing Officer in AIIMS and central hospitals (NORCET), Military Nursing Service officer (through NEET), nurse educator after M.Sc Nursing.' },
    { ic:'💊', t:'Pharmacist / Drug Inspector', st:'PCB or PCM', c:'B.Pharm · 4 years, or Pharm D · 6 years', ex:['KCET 2027', 'BITSAT 2027', 'MHT-CET 2027'], then:'Pharmacist, Drug Inspector (state PSC), pharma R&D, quality control, clinical research, medical writing.' },
    { ic:'🏃', t:'Physiotherapist / Allied health', st:'PCB', c:'BPT · 4½ years; B.Sc MLT, Radiology, Optometry · 3–4 years', ex:['KCET 2027', 'AIIMS Nursing / Paramedical'], then:'Physiotherapist, lab technologist, radiographer, optometrist, OT / dialysis technologist in hospitals.' },
    { ic:'🌾', t:'Agricultural Officer / Agri scientist', st:'PCB or PCMB', c:'B.Sc (Hons) Agriculture, Horticulture, Forestry, Sericulture · 4 years', ex:['KCET 2027', 'CUET UG & ICAR Agri 2027'], then:'Agricultural Officer / Assistant Director of Agriculture (state), agri field officer in banks (IBPS AFO), food safety officer, ICAR scientist (ARS) after M.Sc / PhD, Indian Forest Service (UPSC).' },
    { ic:'🔬', t:'Scientist / Researcher', st:'PCB or PCM', c:'BS-MS · 5 years, or B.Sc → M.Sc → PhD', ex:['IISER IAT 2027', 'NEST 2027', 'JEE Advanced 2027', 'CUET UG & ICAR Agri 2027'], then:'Scientist at ISRO, DRDO, BARC, CSIR, ICMR labs · professor · R&D scientist in pharma and biotech companies.' },
    { ic:'🧬', t:'Biotechnologist', st:'PCB or PCMB', c:'B.Tech / B.E. Biotechnology · 4 years, or B.Sc Biotech · 3 years', ex:['KCET 2027', 'COMEDK UGET 2027', 'CUET UG & ICAR Agri 2027'], then:'Biotech industry scientist, quality control, bioinformatics analyst, vaccine / diagnostics R&D (after M.Sc / M.Tech / PhD).' },
    { ic:'💻', t:'Software Engineer / AI', st:'PCM', c:'B.E. / B.Tech CSE, IT, AI & DS · 4 years', ex:['KCET 2027', 'COMEDK UGET 2027', 'JEE Main 2027', 'JEE Advanced 2027', 'BITSAT 2027', 'PESU / PESSAT', 'UGEE 2027'], then:'Software developer, AI / ML engineer, data scientist, cyber-security analyst → tech lead, product manager, start-up founder.' },
    { ic:'⚙️', t:'Engineer / Government Engineer', st:'PCM', c:'B.E. / B.Tech Civil, Mechanical, Electrical, Electronics · 4 years', ex:['KCET 2027', 'COMEDK UGET 2027', 'JEE Main 2027', 'JEE Advanced 2027'], then:'Site / design engineer · Assistant Engineer in state departments (PWD, KPTCL) · PSU engineer through GATE (NTPC, ONGC, BHEL) · Indian Engineering Services (UPSC ESE) · ISRO / DRDO scientist-engineer.' },
    { ic:'🏛️', t:'Architect', st:'PCM', c:'B.Arch · 5 years', ex:['NATA 2027 (B.Arch)', 'JEE Main 2027'], then:'Architect (Council of Architecture registration), town planner, interior / landscape designer, government architect (PWD / CPWD).' },
    { ic:'🎨', t:'Designer', st:'Any', c:'B.Des · 4 years', ex:['UCEED 2027 (B.Des)'], then:'Product designer, UX / UI designer, industrial designer, animation and game designer.' },
    { ic:'📊', t:'Statistician / Data Scientist', st:'PCM', c:'B.Stat / B.Math (Hons) · 3–4 years, or B.Sc Statistics', ex:['ISI Admission Test', 'CUET UG & ICAR Agri 2027'], then:'Indian Statistical Service officer (UPSC), data scientist, actuary, quant analyst, RBI / government statistics officer.' },
    { ic:'🎖️', t:'Army / Navy / Air Force Officer', st:'Any for Army; PCM for Navy, Air Force and TES', c:'NDA training · 3 years + academy, or 10+2 TES with a free B.Tech', ex:['UPSC NDA & NA (I) 2027', 'Army / Navy 10+2 TES'], then:'Lieutenant / Sub-Lieutenant / Flying Officer → Captain, Major, Colonel and higher. Biology students: Army doctor (AFMC via NEET) or Military Nursing Service.' },
    { ic:'🏢', t:'IAS / IPS / Civil Services', st:'Any', c:'Any degree first (B.Sc, B.A., B.E., MBBS …)', ex:['CUET UG & ICAR Agri 2027', 'UPSC Civil Services after the degree (age 21+)'], then:'IAS, IPS, IFS, IRS officer through UPSC; KAS and other state services through KPSC. Pick a degree you enjoy and start reading the newspaper daily.' },
    { ic:'👨‍🏫', t:'Teacher / Lecturer / Professor', st:'Any', c:'B.Sc → M.Sc → B.Ed (teacher) or NET / KSET / PhD (college)', ex:['CUET UG & ICAR Agri 2027', 'KCET 2027'], then:'School teacher (B.Ed + TET), PU lecturer (M.Sc + B.Ed, state recruitment), college professor (M.Sc + UGC NET / KSET or PhD).' }
  ];

  var U = {
    en:{ car:'You can become', gh:'🎯 What do you want to become?', gs:'Tap a goal to see which stream, course and exams to choose, and the posts it leads to.', gst:'Stream in PU', gc:'Study', gex:'Write these exams', gth:'Then you can become', gtap:'Tap an exam to see its dates and details.', gconf:'Posts and routes change over the years; confirm with the official notices.' },
    kn:{ car:'ನೀವು ಏನಾಗಬಹುದು', gh:'🎯 ನೀವು ಏನಾಗಲು ಬಯಸುತ್ತೀರಿ?', gs:'ಒಂದು ಗುರಿಯನ್ನು ಒತ್ತಿ: ಯಾವ ಸ್ಟ್ರೀಮ್, ಕೋರ್ಸ್, ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಅದರಿಂದ ಸಿಗುವ ಹುದ್ದೆಗಳನ್ನು ನೋಡಿ.', gst:'ಪಿಯುನಲ್ಲಿ ಸ್ಟ್ರೀಮ್', gc:'ಓದಬೇಕಾದ ಕೋರ್ಸ್', gex:'ಬರೆಯಬೇಕಾದ ಪರೀಕ್ಷೆಗಳು', gth:'ನಂತರ ನೀವು ಆಗಬಹುದು', gtap:'ದಿನಾಂಕ ಮತ್ತು ವಿವರಗಳಿಗೆ ಪರೀಕ್ಷೆಯನ್ನು ಒತ್ತಿ.', gconf:'ಹುದ್ದೆಗಳು ಮತ್ತು ಮಾರ್ಗಗಳು ಬದಲಾಗಬಹುದು; ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.' },
    hi:{ car:'आप क्या बन सकते हैं', gh:'🎯 आप क्या बनना चाहते हैं?', gs:'कोई लक्ष्य चुनें: कौन सी स्ट्रीम, कोर्स, परीक्षाएँ और उनसे मिलने वाले पद देखें।', gst:'पीयू में स्ट्रीम', gc:'पढ़ाई', gex:'ये परीक्षाएँ दें', gth:'फिर आप बन सकते हैं', gtap:'तारीख़ और विवरण के लिए परीक्षा पर टैप करें।', gconf:'पद और रास्ते बदल सकते हैं; आधिकारिक सूचना से पुष्टि करें।' }
  };
  Object.keys(U).forEach(function(l){ var u = C.ui[l]; if(!u) return; u.d = u.d || {}; u.d.car = U[l].car; u.g = U[l]; });
})();
