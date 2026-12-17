/* II PUC Biology Board Exam Planner 2027 (pu2-board-planner.html).
   Blueprint: Karnataka School Examination and Assessment Board, II PUC Biology (36) Blue Print 2026-27
   (https://narendra-bio-sir.github.io/BAIO-Media/exam-corner/pu-board-2026-27/biology-ii-puc-blueprint.pdf). Exam 1: Mon 15 Mar 2027, 10:00 AM – 1:00 PM, 70 marks
   (KSEAB II PUC Exam 1 timetable 2027). Chapter "what to prepare" lists are in English, like the question bank. */
window.PU2_PLAN = {
  exam: '2027-03-15', examTime: '10:00 AM – 1:00 PM',
  /* [chapter, icon, title, teaching hours, marks, [1M, 2M, 3M, 5M] questions, unit, chapter app] */
  ch: [
    [1,'🌸','Sexual Reproduction in Flowering Plants',12,11,[1,1,1,1],1,'pu2-ch1.html'],
    [2,'👶','Human Reproduction',11,10,[2,0,1,1],1,'pu2-ch2.html'],
    [3,'🩺','Reproductive Health',7,6,[1,1,1,0],1,'pu2-ch3.html'],
    [4,'🧬','Principles of Inheritance and Variation',15,13,[1,1,0,2],2,'pu2-ch4.html'],
    [5,'🧪','Molecular Basis of Inheritance',15,13,[1,1,0,2],2,'pu2-ch5.html'],
    [6,'🦕','Evolution',8,7,[2,1,1,0],2,'pu2-ch6.html'],
    [7,'🦠','Human Health and Disease',13,11,[3,0,1,1],3,'pu2-ch7.html'],
    [8,'🍞','Microbes in Human Welfare',8,7,[2,1,1,0],3,'pu2-ch8.html'],
    [9,'✂️','Biotechnology: Principles and Processes',8,7,[2,0,0,1],4,''],
    [10,'💉','Biotechnology and its Applications',7,6,[1,0,0,1],4,'pu2-ch10.html'],
    [11,'🦌','Organisms and Populations',6,6,[1,0,0,1],5,'pu2-ch11.html'],
    [12,'🌳','Ecosystem',5,4,[1,0,1,0],5,'pu2-ch12.html'],
    [13,'🐅','Biodiversity and Conservation',5,4,[2,1,0,0],5,'pu2-ch13.html']
  ],
  units: {
    1:{ en:'Reproduction', kn:'ಸಂತಾನೋತ್ಪತ್ತಿ', hi:'जनन' },
    2:{ en:'Genetics and Evolution', kn:'ತಳಿಶಾಸ್ತ್ರ ಮತ್ತು ವಿಕಾಸ', hi:'आनुवंशिकी एवं विकास' },
    3:{ en:'Biology and Human Welfare', kn:'ಜೀವಶಾಸ್ತ್ರ ಮತ್ತು ಮಾನವ ಕಲ್ಯಾಣ', hi:'जीवविज्ञान एवं मानव कल्याण' },
    4:{ en:'Biotechnology', kn:'ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ', hi:'जैव प्रौद्योगिकी' },
    5:{ en:'Ecology', kn:'ಪರಿಸರ ವಿಜ್ಞಾನ', hi:'पारिस्थितिकी' }
  },
  /* what to prepare, by the kind of question the blueprint sets from the chapter (o = 1 mark, t = 2, h = 3, f = 5) and must-draw diagrams (d) */
  prep: {
    1:{ o:['Parts of a stamen and a pistil; microsporangium wall layers (tapetum nourishes)','Polyembryony, apomixis, parthenocarpy, perisperm, scutellum','Chasmogamous vs cleistogamous flowers; geitonogamy, xenogamy'],
        t:['Outbreeding devices; pollen–pistil interaction','Artificial hybridisation: emasculation and bagging'],
        h:['Microsporogenesis and the structure of a pollen grain','Agents of pollination: wind, water, insects (adaptations)','Endosperm types; dicot vs monocot embryo'],
        f:['Structure of an anatropous ovule (labelled diagram)','Megasporogenesis and the 7-celled, 8-nucleate embryo sac','Double fertilisation and post-fertilisation events','T.S. of an anther and development of the male gametophyte'],
        d:['T.S. of a mature anther','Anatropous ovule','Embryo sac','Dicot embryo / monocot embryo'] },
    2:{ o:['Parts of the sperm and their functions; acrosome, capacitation','Hormones: LH, FSH, hCG, hPL, relaxin, oxytocin; colostrum','Corpus luteum, Graafian follicle, implantation, morula, blastocyst'],
        h:['Menstrual cycle: phases and hormones','Fertilisation and implantation; placenta and its hormones','Parturition and lactation'],
        f:['Male reproductive system (labelled diagram) with accessory glands','Female reproductive system (labelled diagram)','Spermatogenesis and oogenesis (schematic diagrams)','Structure of the seminiferous tubule / ovary'],
        d:['Male reproductive system','Female reproductive system','Sectional view of the seminiferous tubule','Structure of a sperm','Section of the ovary'] },
    3:{ o:['Amniocentesis; MMR and IMR; RCH programmes','IUDs: non-medicated, copper-releasing, hormone-releasing; Saheli'],
        t:['Sexually transmitted infections and prevention','Natural methods of contraception; lactational amenorrhoea'],
        h:['Contraceptive methods with examples (barrier, IUD, oral pills, surgical)','Infertility and ART: IVF, ZIFT, GIFT, ICSI, AI, IUI','MTP: when it is allowed and the problems of misuse'],
        d:['Copper T (IUD)'] },
    4:{ o:['Mendel’s laws; dominance, codominance (ABO), incomplete dominance (snapdragon)','Pleiotropy, polygenic inheritance; aneuploidy, polyploidy','XO, XY, ZW sex determination'],
        t:['Test cross; back cross','Mutations: point mutation, frameshift; sickle-cell anaemia'],
        f:['Monohybrid and dihybrid cross with Punnett squares and ratios','Chromosomal theory of inheritance; linkage and recombination (Morgan’s Drosophila)','Sex determination in humans, birds and honey bees','Pedigree analysis; Mendelian disorders (haemophilia, colour blindness, thalassaemia, phenylketonuria)','Chromosomal disorders: Down’s, Klinefelter’s, Turner’s syndromes'],
        d:['Monohybrid cross (Punnett square)','Dihybrid cross','Pedigree symbols'] },
    5:{ o:['Nucleosome; euchromatin vs heterochromatin; Chargaff’s rule','Codon, anticodon, start and stop codons; Okazaki fragments; RNA world'],
        t:['Griffith’s transforming principle; Hershey–Chase experiment','Genetic code: salient features'],
        f:['Structure of DNA (Watson–Crick double helix) with a diagram','Semi-conservative replication: Meselson and Stahl; replication fork','Transcription in bacteria; processing of hnRNA (capping, tailing, splicing)','Translation: charging of tRNA, initiation, elongation, termination','Lac operon (induction); Human Genome Project and DNA fingerprinting'],
        d:['DNA double helix','Replication fork','Transcription unit','tRNA (clover leaf)','Lac operon'] },
    6:{ o:['Homologous vs analogous organs; convergent and divergent evolution','Miller’s experiment; Hardy–Weinberg principle (p² + 2pq + q² = 1)','Industrial melanism; adaptive radiation (Darwin’s finches, Australian marsupials)'],
        t:['Natural selection: stabilising, directional, disruptive','Evidences of evolution (paleontology, comparative anatomy)'],
        h:['Darwinism; mutation theory (de Vries)','Origin and evolution of man (Dryopithecus to Homo sapiens)','Factors affecting Hardy–Weinberg equilibrium'],
        d:['Types of natural selection (graphs)','Darwin’s finches'] },
    7:{ o:['Pathogens and vectors: malaria (Plasmodium, female Anopheles), typhoid (Widal test), filariasis, ringworm','Innate vs acquired immunity; active vs passive; colostrum (IgA)','Cancer: carcinogens, oncogenes; drugs: morphine, cannabinoids, cocaine'],
        h:['Antibody structure; humoral vs cell-mediated immunity','AIDS: HIV replication and its effect','Drug and alcohol abuse: effects and prevention'],
        f:['Life cycle of Plasmodium (diagram)','Common human diseases: typhoid, pneumonia, common cold, malaria, amoebiasis, ascariasis, filariasis, ringworm','Immunity, vaccination, allergy, autoimmunity; lymphoid organs','Cancer: types, detection and treatment'],
        d:['Life cycle of Plasmodium','Structure of an antibody molecule','Replication of HIV'] },
    8:{ o:['LAB in curd; Saccharomyces in bread; Propionibacterium in Swiss cheese','Antibiotic discovery (Fleming, penicillin); statins, cyclosporin A, streptokinase','Biofertilisers: Rhizobium, Azotobacter, Anabaena, mycorrhiza; Bt as biocontrol'],
        t:['Sewage treatment: primary and secondary; BOD','Biogas: methanogens and the biogas plant'],
        h:['Microbes in industrial products: beverages, antibiotics, enzymes, bioactive molecules','Microbes as biocontrol agents and biofertilisers'],
        d:['Biogas plant'] },
    9:{ o:['Restriction enzymes (EcoRI naming), palindromes, sticky ends; ligase','Gel electrophoresis, elution; ori, selectable markers, Ti plasmid','Bioreactor; downstream processing'],
        f:['Steps of recombinant DNA technology','Cloning vector pBR322: ori, ampR, tetR, insertional inactivation (blue-white selection)','Methods of transferring DNA: transformation, microinjection, biolistics, disarmed pathogens','PCR: denaturation, annealing, extension; Taq polymerase'],
        d:['pBR322 vector','Restriction enzyme cutting (EcoRI)','PCR','Stirred-tank bioreactor'] },
    10:{ o:['Bt toxin (cry genes), RNA interference (Meloidogyne), Golden rice','Genetically engineered insulin (Eli Lilly, A and B chains); ADA gene therapy','Transgenic animals; biopiracy (Basmati), GEAC'],
         f:['Applications in agriculture: Bt cotton and pest-resistant tobacco (RNAi)','Applications in medicine: insulin, gene therapy, molecular diagnosis (PCR, ELISA)','Transgenic animals and ethical issues'],
         d:['Maturation of pro-insulin into insulin','RNAi in tobacco'] },
    11:{ o:['Population attributes: birth rate, death rate, sex ratio','Logistic growth (dN/dt = rN(K – N)/K); exponential growth','Mutualism, commensalism, parasitism, amensalism, competition, predation'],
         f:['Population growth curves: exponential and logistic (diagrams)','Age pyramids: expanding, stable, declining','Population interactions with examples (+/+, +/–, –/–, +/0, –/0)','Adaptations of plants and animals (desert, high altitude)'],
         d:['Age pyramids','Exponential and logistic growth curves'] },
    12:{ o:['Productivity: GPP, NPP; standing crop','Food chain and food web; detritus food chain','Pyramids of number, biomass and energy; 10 per cent law'],
         h:['Decomposition: fragmentation, leaching, catabolism, humification, mineralisation','Ecological succession (hydrarch and xerarch)','Energy flow; ecological pyramids'],
         d:['Pyramid of energy','Inverted pyramid of biomass'] },
    13:{ o:['Species–area relationship (log S = log C + Z log A)','Hot spots, sacred groves, Rivet popper hypothesis; extinct animals','In situ vs ex situ conservation; cryopreservation'],
         t:['Causes of biodiversity loss: “The Evil Quartet”','Why conserve biodiversity: narrowly utilitarian, broadly utilitarian, ethical'],
         d:['Species–area relationship graph'] }
  },
  /* week plan: [Monday, chapters revised that week, mock id or '' , focus key] */
  weeks: [
    ['2026-12-14', [1,2,3], 'm1', ''],
    ['2026-12-21', [4,5,6], 'm2', ''],
    ['2026-12-28', [7,8,9], 'm3', ''],
    ['2027-01-04', [10,11], 'm4', ''],
    ['2027-01-11', [12,13], 'm5', ''],
    ['2027-01-18', [1,2,3,4,5,6], 'f1', 'rev1'],
    ['2027-01-25', [7,8,9,10,11,12,13], 'f2', 'rev2'],
    ['2027-02-01', [], 'f3', 'pyq'],
    ['2027-02-08', [], 'f4', 'mqp'],
    ['2027-02-15', [], '', 'final'],
    ['2027-02-22', [], '', 'lang'],
    ['2027-03-01', [], '', 'ex1'],
    ['2027-03-08', [], 'f5', 'ex2'],
    ['2027-03-15', [], '', 'exam']
  ],
  /* mocks: id, date, chapters ('all' = full board paper) */
  mocks: [
    ['m1','2026-12-20',[1,2,3]], ['m2','2026-12-27',[4,5,6]], ['m3','2027-01-03',[7,8,9]], ['m4','2027-01-10',[10,11]], ['m5','2027-01-17',[12,13]],
    ['f1','2027-01-24','all'], ['f2','2027-01-31','all'], ['f3','2027-02-07','all'], ['f4','2027-02-14','all'], ['f5','2027-03-13','all']
  ],
  /* other II PUC Exam 1 papers */
  papers: [['2027-02-27','Kannada'],['2027-03-01','English'],['2027-03-04','Physics'],['2027-03-08','Chemistry'],['2027-03-12','Mathematics'],['2027-03-15','Biology'],['2027-03-17','Hindi']]
};
