/* Colleges for each course on the Careers page, Kalaburagi first.
   Each list: [name, place, 1 = government / 0 = private or aided].
   Tiers: k = Kalaburagi and Kalyana-Karnataka (371(J) seats), ka = rest of Karnataka,
   st = other states, in = top in India. A course shows only the tiers it has.
   Kalaburagi names were checked against college sites and Careers360 / Collegedunia
   listings (Dec 2026). Seat lists change every year: the card asks students to confirm
   on KEA / MCC / the college site before applying. */
(function(){
  var KLB_ENG = [['HKE Society\'s PDA College of Engineering','Kalaburagi',0],['Appa Institute of Engineering & Technology','Kalaburagi',0],
    ['Godutai Engineering College for Women','Kalaburagi',0],['KCT Engineering College','Kalaburagi',0],['Sharnbasva University','Kalaburagi',0],
    ['Khaja Bandanawaz University','Kalaburagi',0],['IIIT Raichur','Raichur',1]];
  var KA_ENG = [['University Visvesvaraya College of Engineering (UVCE)','Bengaluru',1],['NIT Karnataka','Surathkal',1],['IIIT Dharwad','Dharwad',1],
    ['RV College of Engineering','Bengaluru',0],['BMS College of Engineering','Bengaluru',0],['MS Ramaiah Institute of Technology','Bengaluru',0],['JSS Science & Technology University (SJCE)','Mysuru',0]];
  var ST_ENG = [['IIIT Hyderabad','Hyderabad',0],['College of Engineering Guindy (Anna University)','Chennai',1],['COEP Technological University','Pune',1],['VJTI','Mumbai',1],['Osmania University College of Engineering','Hyderabad',1]];
  var IN_ENG = [['IIT Bombay · Delhi · Madras · Kanpur','JEE Advanced',1],['NIT Tiruchirappalli · Warangal','JEE Main',1],['BITS Pilani (Pilani · Goa · Hyderabad)','BITSAT',0],['VIT','Vellore',0]];
  var KLB_BSC = [['Central University of Karnataka (CUK)','Kalaburagi',1],['Gulbarga University','Kalaburagi',1],['Government College (Autonomous)','Kalaburagi',1],['Sharanabasaveshwar College of Science','Kalaburagi',0]];
  var KA_BSC = [['Maharani\'s Science College for Women','Mysuru',1],['Karnatak Science College','Dharwad',1],['St Joseph\'s University','Bengaluru',0],['Christ University','Bengaluru',0]];
  var IN_BSC = [['Delhi University (Hindu · St Stephen\'s · Miranda House)','CUET',1],['Banaras Hindu University','CUET',1],['Loyola College','Chennai',0]];
  var AHS_KA = [['Manipal College of Health Professions','Manipal',0],['St John\'s Medical College','Bengaluru',0],['Father Muller Medical College','Mangaluru',0]];
  var AHS_IN = [['AIIMS New Delhi (B.Sc paramedical)','New Delhi',1],['PGIMER','Chandigarh',1],['JIPMER','Puducherry',1],['CMC','Vellore',0]];

  var C = {
    mbbs:{ k:[['Gulbarga Institute of Medical Sciences (GIMS)','Kalaburagi',1],['ESIC Medical College','Kalaburagi',1],['Mahadevappa Rampure Medical College (MRMC)','Kalaburagi',0],
             ['KBN Institute of Medical Sciences','Kalaburagi',0],['Bidar Institute of Medical Sciences (BRIMS)','Bidar',1],['Raichur Institute of Medical Sciences (RIMS)','Raichur',1]],
           ka:[['Bangalore Medical College & Research Institute','Bengaluru',1],['Mysore Medical College','Mysuru',1],['KIMS Hubballi','Hubballi',1],['Kasturba Medical College','Manipal',0],['St John\'s Medical College','Bengaluru',0]],
           st:[['Dr V. M. Government Medical College','Solapur',1],['Osmania Medical College','Hyderabad',1],['Gandhi Medical College','Hyderabad',1],['BJ Government Medical College','Pune',1],['Madras Medical College','Chennai',1]],
           'in':[['AIIMS New Delhi','New Delhi',1],['JIPMER','Puducherry',1],['Maulana Azad Medical College','New Delhi',1],['AFMC','Pune',1],['CMC','Vellore',0]] },
    bds:{ k:[['HKE\'s S. Nijalingappa Institute of Dental Sciences & Research','Kalaburagi',0],['Al-Badar Rural Dental College & Hospital','Kalaburagi',0],['ESIC Dental College & Hospital','Kalaburagi',1]],
          ka:[['Government Dental College','Bengaluru',1],['Manipal College of Dental Sciences','Manipal · Mangaluru',0],['SDM College of Dental Sciences','Dharwad',0],['JSS Dental College','Mysuru',0]],
          'in':[['Maulana Azad Institute of Dental Sciences','New Delhi',1],['Government Dental College & Hospital','Mumbai',1],['Nair Hospital Dental College','Mumbai',1],['Saveetha Dental College','Chennai',0]] },
    ayush:{ k:[['Shri Basaveshwara Ayurvedic Medical College (BAMS)','Kalaburagi',0],['Samata Ayurvedic Medical College (BAMS)','Kalaburagi',0],['HKES Homoeopathic Medical College (BHMS)','Kalaburagi',0],
               ['Tipu Sultan Unani Medical College (BUMS)','Kalaburagi',0],['Taranath Government Ayurvedic Medical College (BAMS)','Ballari',1]],
            ka:[['Government Ayurveda Medical College','Bengaluru',1],['Government Ayurveda Medical College','Mysuru',1],['Government Unani Medical College','Bengaluru',1],['Government Homoeopathic Medical College','Bengaluru',1]],
            'in':[['All India Institute of Ayurveda','New Delhi',1],['National Institute of Ayurveda','Jaipur',1],['BHU Faculty of Ayurveda','Varanasi',1],['National Institute of Homoeopathy','Kolkata',1]] },
    bvsc:{ k:[['Veterinary College (KVAFSU)','Bidar',1]],
           ka:[['Veterinary College, Hebbal','Bengaluru',1],['Veterinary College','Shivamogga',1],['Veterinary College','Hassan',1],['Veterinary College','Gadag',1]],
           st:[['College of Veterinary Science (PVNRTVU)','Hyderabad',1],['Madras Veterinary College','Chennai',1],['Bombay Veterinary College','Mumbai',1]],
           'in':[['IVRI','Izatnagar, Bareilly',1],['GADVASU','Ludhiana',1],['LUVAS','Hisar',1]] },
    nursing:{ k:[['Government College of Nursing','Kalaburagi',1],['HKES College of Nursing','Kalaburagi',0],['Khaja Bandanawaz School & College of Nursing','Kalaburagi',0],['Al Kareem College of Nursing','Kalaburagi',0]],
              ka:[['Government College of Nursing','Bengaluru',1],['Manipal College of Nursing','Manipal',0],['St John\'s College of Nursing','Bengaluru',0],['Father Muller College of Nursing','Mangaluru',0]],
              'in':[['AIIMS New Delhi College of Nursing','New Delhi',1],['Rajkumari Amrit Kaur College of Nursing','New Delhi',1],['PGIMER College of Nursing','Chandigarh',1],['CMC College of Nursing','Vellore',0]] },
    bpharm:{ k:[['HKES\'s Matoshree Taradevi Rampure Institute of Pharmaceutical Sciences','Kalaburagi',0],['Luqman College of Pharmacy','Kalaburagi',0],['KCT College of Pharmacy','Kalaburagi',0],
                ['RMES\'s College of Pharmacy','Kalaburagi',0],['MAM College of Pharmacy','Kalaburagi',0]],
             ka:[['Government College of Pharmacy','Bengaluru',1],['Manipal College of Pharmaceutical Sciences','Manipal',0],['JSS College of Pharmacy','Mysuru',0],['KLE College of Pharmacy','Belagavi',0],['Al-Ameen College of Pharmacy','Bengaluru',0]],
             'in':[['Institute of Chemical Technology (ICT)','Mumbai',1],['Jamia Hamdard','New Delhi',0],['BITS Pilani (Pharmacy)','Pilani',0],['UIPS, Panjab University','Chandigarh',1]] },
    pharmd:{ ka:[['JSS College of Pharmacy','Mysuru',0],['Manipal College of Pharmaceutical Sciences','Manipal',0],['KLE College of Pharmacy','Belagavi',0],['Al-Ameen College of Pharmacy','Bengaluru',0]],
             'in':[['Jamia Hamdard','New Delhi',0],['JSS College of Pharmacy','Ooty',0]] },
    agri:{ k:[['College of Agriculture (UAS Raichur)','Kalaburagi',1],['College of Agriculture (UAS Raichur)','Raichur',1],['College of Agriculture (UAS Raichur)','Bheemarayanagudi',1]],
           ka:[['UAS Bangalore (GKVK)','Bengaluru',1],['UAS Dharwad','Dharwad',1],['College of Agriculture, V.C. Farm','Mandya',1],['KSNUAHS','Shivamogga',1]],
           'in':[['Punjab Agricultural University','Ludhiana',1],['Tamil Nadu Agricultural University','Coimbatore',1],['GB Pant University of Agriculture & Technology','Pantnagar',1],['BHU Institute of Agricultural Sciences','Varanasi',1]] },
    bnys:{ ka:[['Government Nature Cure & Yoga Medical College','Mysuru',1],['SDM College of Naturopathy & Yogic Sciences','Ujire',0]],
           st:[['Government Yoga & Naturopathy Medical College','Chennai',1]] },
    bpt:{ k:[['H.K.E. Society\'s College of Physiotherapy','Kalaburagi',0],['Inamdar College of Physiotherapy','Kalaburagi',0],['ABMAM College of Physiotherapy','Kalaburagi',0],['SASSB College of Physiotherapy','Kalaburagi',0]],
          ka:[['Manipal College of Health Professions','Manipal',0],['KLE Institute of Physiotherapy','Belagavi',0],['Father Muller College of Physiotherapy','Mangaluru',0]],
          'in':[['CMC','Vellore',0],['Pt. Deendayal Upadhyaya National Institute for Persons with Physical Disabilities','New Delhi',1],['Jamia Hamdard','New Delhi',0]] },
    ahs:{ k:[['Gulbarga Institute of Medical Sciences (paramedical & allied)','Kalaburagi',1],['HKE Society\'s Institute of Allied Health Sciences','Kalaburagi',0],['Sanatana College of Allied Health Sciences','Kalaburagi',0],
             ['United College of Allied Health Sciences (United Hospital)','Kalaburagi',0]],
          ka:AHS_KA, 'in':AHS_IN },
    optom:{ ka:[['Manipal College of Health Professions (B.Optom)','Manipal',0]],
            'in':[['Elite School of Optometry (Sankara Nethralaya)','Chennai',0],['L V Prasad Eye Institute','Hyderabad',0],['AIIMS New Delhi (Ophthalmic Techniques)','New Delhi',1]] },
    baslp:{ ka:[['All India Institute of Speech & Hearing (AIISH)','Mysuru',1],['JSS Institute of Speech & Hearing','Mysuru',0],['Manipal College of Health Professions','Manipal',0]],
            'in':[['AYJNISHD (Ali Yavar Jung National Institute)','Mumbai',1],['AIISH','Mysuru',1]] },
    btbio:{ ka:[['RV College of Engineering','Bengaluru',0],['MS Ramaiah Institute of Technology','Bengaluru',0],['BMS College of Engineering','Bengaluru',0],['Siddaganga Institute of Technology','Tumakuru',0]],
            'in':[['IIT Madras (Biotechnology)','Chennai',1],['IIT Kharagpur (Biotechnology)','Kharagpur',1],['NIT Warangal (Biotechnology)','Warangal',1],['VIT','Vellore',0]] },
    bme:{ ka:[['Manipal Institute of Technology','Manipal',0],['MS Ramaiah Institute of Technology (Medical Electronics)','Bengaluru',0],['Dayananda Sagar College of Engineering (Medical Electronics)','Bengaluru',0]],
          'in':[['IIT (BHU)','Varanasi',1],['VIT','Vellore',0]] },
    iiser:{ k:[['Central University of Karnataka (integrated M.Sc)','Kalaburagi',1]],
            ka:[['IISc Bengaluru (BS Research)','Bengaluru',1]],
            'in':[['IISER Pune · Kolkata · Mohali · Bhopal · Thiruvananthapuram · Tirupati · Berhampur','IAT',1],['NISER','Bhubaneswar',1]] },
    bsc:{ k:KLB_BSC, ka:KA_BSC, 'in':IN_BSC },
    bscpcm:{ k:KLB_BSC.concat([['Sharnbasva University (BCA)','Kalaburagi',0]]), ka:KA_BSC, 'in':IN_BSC },
    bscele:{ k:KLB_BSC, ka:KA_BSC, 'in':IN_BSC },
    para:{ k:[['Gulbarga Institute of Medical Sciences (Diploma in Paramedical Technology)','Kalaburagi',1]] },
    dpharm:{ k:[['MAM College of Pharmacy','Kalaburagi',0],['RMES\'s College of Pharmacy','Kalaburagi',0]] },
    psy:{ k:[['Gulbarga University (Psychology, MA / M.Sc)','Kalaburagi',1]],
          ka:[['Christ University','Bengaluru',0],['NIMHANS (clinical psychology, PG)','Bengaluru',1]],
          'in':[['Lady Shri Ram College (DU)','New Delhi',1],['Fergusson College','Pune',0]] },
    nutri:{ ka:[['Mount Carmel College','Bengaluru',0],['Manipal College of Health Professions (Clinical Nutrition)','Manipal',0]],
            'in':[['Lady Irwin College (DU)','New Delhi',1],['Institute of Home Economics (DU)','New Delhi',1],['Avinashilingam Institute','Coimbatore',0]] },
    llb:{ k:[['HKE Society\'s Seth Shankarlal Lahoti Law College','Kalaburagi',0],['Vijnaneshwara Government Law College','Kalaburagi',1]],
          ka:[['National Law School of India University (NLSIU)','Bengaluru',1],['KSLU Law School','Hubballi',1],['University Law College','Bengaluru',1],['JSS Law College','Mysuru',0]],
          'in':[['NALSAR','Hyderabad',1],['National Law University','New Delhi',1],['WBNUJS','Kolkata',1],['NLU','Jodhpur',1]] },
    bba:{ k:[['Sharnbasva University (BBA)','Kalaburagi',0],['Muktambika BCA & BBA College for Women','Kalaburagi',0]],
          ka:[['Christ University','Bengaluru',0],['St Joseph\'s University','Bengaluru',0],['Mount Carmel College','Bengaluru',0]],
          'in':[['IIM Indore · IIM Rohtak (IPM)','IPMAT',1],['Shaheed Sukhdev College of Business Studies (DU)','New Delhi',1],['NMIMS','Mumbai',0],['Symbiosis','Pune',0]] },
    eco:{ k:[['Gulbarga University','Kalaburagi',1],['Central University of Karnataka','Kalaburagi',1],['Government College (Autonomous)','Kalaburagi',1]],
          ka:[['Christ University','Bengaluru',0],['St Joseph\'s University','Bengaluru',0]],
          'in':[['Shri Ram College of Commerce (DU)','New Delhi',1],['Lady Shri Ram College (DU)','New Delhi',1],['St Xavier\'s College','Mumbai',0],['Loyola College','Chennai',0]] },
    jmc:{ k:[['Central University of Karnataka (Mass Communication)','Kalaburagi',1],['Gulbarga University (Journalism & Mass Communication)','Kalaburagi',1]],
          ka:[['Christ University','Bengaluru',0],['Manipal Institute of Communication','Manipal',0]],
          'in':[['IIMC (PG diploma)','New Delhi',1],['Asian College of Journalism (PG)','Chennai',0],['Symbiosis Institute of Mass Communication','Pune',0]] },
    anim:{ ka:[['Srishti Manipal Institute','Bengaluru',0]], 'in':[['NID','Ahmedabad',1],['IDC School of Design, IIT Bombay','Mumbai',1]] },
    hotel:{ ka:[['Institute of Hotel Management (IHM)','Bengaluru',1],['Welcomgroup Graduate School of Hotel Administration','Manipal',0]],
            'in':[['IHM Pusa','New Delhi',1],['IHM Mumbai','Mumbai',1],['IHM Hyderabad','Hyderabad',1]] },
    sports:{ k:[['Gulbarga University (B.P.Ed / M.P.Ed)','Kalaburagi',1]], 'in':[['LNIPE','Gwalior',1],['Netaji Subhas National Institute of Sports','Patiala',1]] },
    cse:{ k:KLB_ENG, ka:KA_ENG, st:ST_ENG, 'in':IN_ENG },
    ece:{ k:KLB_ENG, ka:KA_ENG, st:ST_ENG, 'in':IN_ENG },
    mech:{ k:KLB_ENG.filter(function(x){ return x[0].indexOf('IIIT') < 0; }), ka:KA_ENG, st:ST_ENG, 'in':IN_ENG },
    iit:{ ka:[['IIT Dharwad','Dharwad',1]], st:[['IIT Hyderabad','Hyderabad',1],['IIT Bombay','Mumbai',1],['IIT Madras','Chennai',1]], 'in':[['IIT Delhi · Kanpur · Kharagpur · Roorkee','JEE Advanced',1]] },
    nit:{ k:[['IIIT Raichur','Raichur',1]], ka:[['NIT Karnataka','Surathkal',1],['IIIT Dharwad','Dharwad',1]], 'in':[['NIT Tiruchirappalli','Tiruchirappalli',1],['NIT Warangal','Warangal',1],['IIIT Allahabad','Prayagraj',1]] },
    bits:{ ka:[['IISc Bengaluru (BS Research)','Bengaluru',1]], 'in':[['BITS Pilani · Goa · Hyderabad','BITSAT',0]] },
    arch:{ k:[['PDA College of Engineering (School of Architecture)','Kalaburagi',0],['Sharnbasva University (B.Arch)','Kalaburagi',0]],
           ka:[['RV College of Architecture','Bengaluru',0],['BMS School of Architecture','Bengaluru',0],['Manipal School of Architecture & Planning','Manipal',0]],
           'in':[['School of Planning & Architecture (SPA)','New Delhi',1],['CEPT University','Ahmedabad',0],['IIT Kharagpur · IIT Roorkee (B.Arch)','JEE Advanced',1],['Sir JJ College of Architecture','Mumbai',1]] },
    bdes:{ ka:[['NID Bengaluru','Bengaluru',1],['NIFT Bengaluru','Bengaluru',1],['Srishti Manipal Institute','Bengaluru',0]],
           'in':[['NID','Ahmedabad',1],['IDC School of Design, IIT Bombay','Mumbai',1],['NIFT New Delhi','New Delhi',1]] },
    nda:{ 'in':[['National Defence Academy (UPSC NDA)','Khadakwasla, Pune',1]] },
    navy:{ 'in':[['Indian Maritime University','Chennai',1],['TS Chanakya (IMU)','Navi Mumbai',1]] },
    pilot:{ ka:[['Government Flying Training School','Jakkur, Bengaluru',1]], 'in':[['Indira Gandhi Rashtriya Uran Akademi (IGRUA)','Raebareli',1]] }
  };
  C.vlsi = C.ece; C.embed = C.ece; C.robot = C.mech;

  var UI = {
    en:{ t:'Colleges for this course', k:'📍 Kalaburagi & Kalyana-Karnataka', ka:'Rest of Karnataka', st:'Other states', 'in':'Top in India', gov:'Govt',
         note:'Kalaburagi-region students get 371(J) seats. Seat lists change every year; confirm on KEA / MCC / the college website before applying.' },
    kn:{ t:'ಈ ಕೋರ್ಸ್‌ನ ಕಾಲೇಜುಗಳು', k:'📍 ಕಲಬುರಗಿ ಮತ್ತು ಕಲ್ಯಾಣ-ಕರ್ನಾಟಕ', ka:'ಉಳಿದ ಕರ್ನಾಟಕ', st:'ಇತರ ರಾಜ್ಯಗಳು', 'in':'ಭಾರತದ ಅತ್ಯುತ್ತಮ', gov:'ಸರ್ಕಾರಿ',
         note:'ಕಲಬುರಗಿ ಪ್ರದೇಶದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ 371(J) ಸೀಟುಗಳು. ಸೀಟು ಪಟ್ಟಿ ಪ್ರತಿ ವರ್ಷ ಬದಲಾಗುತ್ತದೆ; ಅರ್ಜಿ ಮೊದಲು KEA / MCC / ಕಾಲೇಜು ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.' },
    hi:{ t:'इस कोर्स के कॉलेज', k:'📍 कलबुर्गी व कल्याण-कर्नाटक', ka:'बाकी कर्नाटक', st:'अन्य राज्य', 'in':'भारत के टॉप', gov:'सरकारी',
         note:'कलबुर्गी क्षेत्र के छात्रों को 371(J) सीटें मिलती हैं। सीट सूची हर साल बदलती है; आवेदन से पहले KEA / MCC / कॉलेज वेबसाइट पर जाँचें।' }
  };
  window.COURSE_COLS = { c:C, ui:UI, tiers:['k','ka','st','in'] };
})();
