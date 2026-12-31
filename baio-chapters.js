/* BAIO chapter catalogue + progress helpers, shared by the home page,
   my-progress.html and badges.html. Progress lives in localStorage under each
   chapter's progressKey as an array of {date, pct, type, topicScope}. */
window.BAIO_CHAPTERS = [
  { num: 'Chapter 1', title: 'The Living World', href: 'pu1-ch1.html', icon: '🌍', desc: 'What is life, taxonomy, systematics & the hierarchy of classification.', progressKey: 'pu1ch1_neural_progress_v1', hwKey: 'pu1ch1_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 2', title: 'Biological Classification', href: 'ch2/', icon: '🌳', desc: 'Five Kingdom system, taxonomy, viruses, viroids & lichens.', progressKey: 'ch2_bioclass_progress_v1', hwKey: 'ch2_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 3', title: 'Plant Kingdom', href: 'ch3/', icon: '🌿', desc: 'Algae, Bryophytes, Pteridophytes, Gymnosperms & Angiosperms.', progressKey: 'ch3_plantkingdom_progress_v1', hwKey: 'ch3_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 4', title: 'Animal Kingdom', href: 'pu1-ch4.html', icon: '🐾', desc: 'Animal classification, phyla & the criteria used to organise them.', progressKey: 'pu1ch4_animalkingdom_progress_v1', hwKey: 'pu1ch4_hw_unlock', topicCount: 22, puc: 'PUC-1', live: true },
  { num: 'Chapter 5', title: 'Morphology of Flowering Plants', href: 'pu1-ch5.html', icon: '🌸', desc: 'Root, stem, leaf, inflorescence, flower, fruit & seed morphology.', progressKey: 'pu1ch5_morphology_progress_v1', hwKey: 'pu1ch5_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 6', title: 'Anatomy of Flowering Plants', href: 'pu1-ch6.html', icon: '🔬', desc: 'Internal tissue systems & anatomy of roots, stems & leaves.', progressKey: 'pu1ch6_anatomy_progress_v1', hwKey: 'pu1ch6_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 7', title: 'Structural Organisation in Animals', href: 'pu1-ch7.html', icon: '🐸', desc: 'Animal tissues & organ-level organisation, using the frog as a model.', progressKey: 'pu1ch7_neural_progress_v1', hwKey: 'pu1ch7_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 8', title: 'Cell: The Unit of Life', href: 'pu1-ch8.html', icon: '🧫', desc: 'Cell theory, prokaryotic vs eukaryotic cells & cell organelles.', progressKey: 'pu1ch8_cell_progress_v1', hwKey: 'pu1ch8_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 9', title: 'Biomolecules', href: 'pu1-ch9.html', icon: '🧪', desc: 'Carbohydrates, proteins, lipids, nucleic acids & enzymes.', progressKey: 'pu1ch9_biomolecules_progress_v1', hwKey: 'pu1ch9_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 10', title: 'Cell Cycle and Cell Division', href: 'pu1-ch10.html', icon: '🔄', desc: 'Cell cycle phases, mitosis & meiosis.', progressKey: 'pu1ch10_cellcycle_progress_v1', hwKey: 'pu1ch10_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 11', title: 'Photosynthesis in Higher Plants', href: 'pu1-ch11.html', icon: '☀️', desc: 'Light & dark reactions, C3/C4 pathways & photorespiration.', progressKey: 'pu1ch11_photosynthesis_progress_v1', hwKey: 'pu1ch11_hw_unlock', topicCount: 9, puc: 'PUC-1', live: true },
  { num: 'Chapter 12', title: 'Respiration in Plants', href: 'pu1-ch12.html', icon: '🍃', desc: 'Glycolysis, fermentation, Krebs cycle & electron transport.', progressKey: 'pu1ch12_respiration_progress_v1', hwKey: 'pu1ch12_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 13', title: 'Plant Growth and Development', href: 'pu1-ch13.html', icon: '🌱', desc: 'Growth, phases & growth rates, differentiation and the five plant hormones.', progressKey: 'pu1ch13_growth_progress_v1', hwKey: 'pu1ch13_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 14', title: 'Breathing and Exchange of Gases', href: 'pu1-ch14.html', icon: '🫁', desc: 'Respiratory organs, mechanism of breathing & gas transport.', progressKey: 'pu1ch14_neural_progress_v1', hwKey: 'pu1ch14_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 15', title: 'Body Fluids and Circulation', href: 'pu1-ch15.html', icon: '❤️', desc: 'Blood, lymph, the heart & the cardiac cycle.', progressKey: 'pu1ch15_neural_progress_v1', hwKey: 'pu1ch15_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 16', title: 'Excretory Products and their Elimination', href: 'pu1-ch16.html', icon: '💧', desc: 'Kidney structure, urine formation & osmoregulation.', progressKey: 'pu1ch16_neural_progress_v1', hwKey: 'pu1ch16_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 17', title: 'Locomotion and Movement', href: 'pu1-ch17.html', icon: '🦴', desc: 'Muscles, the skeletal system & types of movement.', progressKey: 'pu1ch17_neural_progress_v1', hwKey: 'pu1ch17_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 18', title: 'Neural Control and Coordination', href: 'pu1-ch18.html', icon: '🧠', desc: 'Neurons, nerve impulse, synapse and the human brain.', progressKey: 'pu1ch18_neural_progress_v1', hwKey: 'pu1ch18_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 19', title: 'Chemical Coordination and Integration', href: 'pu1-ch19.html', icon: '⚗️', desc: 'Endocrine glands, hormones & their mechanism of action.', progressKey: 'pu1ch19_neural_progress_v1', hwKey: 'pu1ch19_hw_unlock', topicCount: 8, puc: 'PUC-1', live: true },
  { num: 'Chapter 1', title: 'Sexual Reproduction in Flowering Plants', href: 'pu2-ch1.html', icon: '🌸', desc: 'Flower structure, pollination, fertilisation & seed formation.', progressKey: 'pu2ch1_plantrepro_progress_v1', hwKey: 'pu2ch1_hw_unlock', topicCount: 8, puc: 'PUC-2', live: true },
  { num: 'Chapter 2', title: 'Human Reproduction', href: 'pu2-ch2.html', icon: '👶', desc: 'Male & female reproductive systems, gametogenesis & the menstrual cycle.', progressKey: 'pu2ch2_humanrepro_progress_v1', hwKey: 'pu2ch2_hw_unlock', topicCount: 6, puc: 'PUC-2', live: true },
  { num: 'Chapter 3', title: 'Reproductive Health', href: 'pu2-ch3.html', icon: '🏥', desc: 'Reproductive health, birth control, STIs & infertility.', progressKey: 'pu2ch3_reprohealth_progress_v1', hwKey: 'pu2ch3_hw_unlock', topicCount: 8, puc: 'PUC-2', live: true },
  { num: 'Chapter 4', title: 'Principles of Inheritance and Variation', href: 'pu2-ch4.html', icon: '🧬', desc: 'Mendelian inheritance, chromosomal theory & genetic disorders.', progressKey: 'pu2ch4_inheritance_progress_v1', hwKey: 'pu2ch4_hw_unlock', topicCount: 8, puc: 'PUC-2', live: true },
  { num: 'Chapter 5', title: 'Molecular Basis of Inheritance', href: 'pu2-ch5.html', icon: '🔬', desc: 'DNA structure, replication, transcription & translation.', progressKey: 'pu2ch5_molecinherit_progress_v1', hwKey: 'pu2ch5_hw_unlock', topicCount: 8, puc: 'PUC-2', live: true },
  { num: 'Chapter 6', title: 'Evolution', href: 'pu2-ch6.html', icon: '🐒', desc: 'Origin of life, evidence for evolution & mechanisms of natural selection.', progressKey: 'pu2ch6_evolution_progress_v1', hwKey: 'pu2ch6_hw_unlock', topicCount: 8, puc: 'PUC-2', live: true },
  { num: 'Chapter 7', title: 'Human Health and Disease', href: 'pu2-ch7.html', icon: '🦠', desc: 'Common diseases, immunity, AIDS, cancer & substance abuse.', progressKey: 'pu2ch7_healthdisease_progress_v1', hwKey: 'pu2ch7_hw_unlock', topicCount: 8, puc: 'PUC-2', live: true },
  { num: 'Chapter 8', title: 'Microbes in Human Welfare', href: 'pu2-ch8.html', icon: '🧫', desc: 'Fermented foods, antibiotics, sewage treatment & biogas.', progressKey: 'pu2ch8_microbeswelfare_progress_v1', hwKey: 'pu2ch8_hw_unlock', topicCount: 6, puc: 'PUC-2', live: true },
  { num: 'Chapter 9', title: 'Biotechnology: Principles and Processes', href: 'ch9/', icon: '🧬', desc: 'Recombinant DNA technology, PCR, vectors, bioreactors.', progressKey: 'ch9_biotech_progress_v1', hwKey: 'ch9_hw_unlock', topicCount: 8, puc: 'PUC-2', live: true },
  { num: 'Chapter 10', title: 'Biotechnology and its Applications', href: 'pu2-ch10.html', icon: '💉', desc: 'GM crops, Bt cotton, gene therapy & transgenic animals.', progressKey: 'pu2ch10_biotechapps_progress_v1', hwKey: 'pu2ch10_hw_unlock', topicCount: 6, puc: 'PUC-2', live: true },
  { num: 'Chapter 11', title: 'Organisms and Populations', href: 'pu2-ch11.html', icon: '🦁', desc: 'Populations, species interactions & adaptations to habitats.', progressKey: 'pu2ch11_organisms_progress_v1', hwKey: 'pu2ch11_hw_unlock', topicCount: 6, puc: 'PUC-2', live: true },
  { num: 'Chapter 12', title: 'Ecosystem', href: 'pu2-ch12.html', icon: '🌳', desc: 'Energy flow, food chains, nutrient cycling & ecological pyramids.', progressKey: 'pu2ch12_ecosystem_progress_v1', hwKey: 'pu2ch12_hw_unlock', topicCount: 5, puc: 'PUC-2', live: true },
  { num: 'Chapter 13', title: 'Biodiversity and Conservation', href: 'pu2-ch13.html', icon: '🦋', desc: 'Biodiversity patterns, loss & conservation strategies.', progressKey: 'pu2ch13_biodiversity_progress_v1', hwKey: 'pu2ch13_hw_unlock', topicCount: 6, puc: 'PUC-2', live: true }
];
window.BAIO_PROG = (function(){
  function log(key){
    if(!key) return [];
    try{ var l = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(l) ? l : []; }catch(e){ return []; }
  }
  function dayKey(d){ d = new Date(d); return isNaN(d.getTime()) ? null : d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function streak(lg){
    var set = {}; lg.forEach(function(l){ var k = dayKey(l && l.date); if(k) set[k] = 1; });
    var n = 0, c = new Date();
    while(set[dayKey(c)]){ n++; c.setDate(c.getDate() - 1); }
    return n;
  }
  function mastery(lg){
    var m = {};
    lg.forEach(function(l){ if(l && l.type === 'MCQ Quiz' && l.topicScope && (!(l.topicScope in m) || l.pct > m[l.topicScope])) m[l.topicScope] = l.pct; });
    return m;
  }
  function badges(ch){
    var lg = log(ch.progressKey), st = streak(lg), m = mastery(lg), mv = Object.keys(m).map(function(k){ return m[k]; });
    var a90 = mv.filter(function(p){ return p >= 90; }).length, ms = mv.filter(function(p){ return p > 85; }).length, tc = ch.topicCount || 8, hw = false;
    try{ var h = ch.hwKey ? JSON.parse(localStorage.getItem(ch.hwKey) || 'null') : null; hw = !!(h && h.unlocked); }catch(e){}
    return {
      active: lg.length > 0,
      streak: { n: Math.min(st, 7), of: 7, earned: st >= 7 },
      crusher: { n: Math.min(a90, 3), of: 3, earned: a90 >= 3 },
      mastermind: { n: Math.min(ms, tc), of: tc, earned: tc > 0 && ms >= tc },
      notes: { n: hw ? 1 : 0, of: 1, earned: hw }
    };
  }
  return { log: log, dayKey: dayKey, streak: streak, mastery: mastery, badges: badges };
})();
