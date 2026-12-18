/* Builds pu1-ch19.html (PU-I Ch19 Chemical Coordination and Integration) from the Ch18 page.
   For now the chapter has only the Class Presentation tab; all Ch18 content (quizzes, notes, study
   text, glossary...) is dropped and replaced with empty data, so nothing from Ch18 can show.
   Run after slides.js:  node scripts/pu1-ch19/build.js */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const S = require('./study.js');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'pu1-ch19-assets', 'manifest.json'), 'utf8'));
let h = fs.readFileSync(path.join(ROOT, 'pu1-ch18.html'), 'utf8');

function rep(a, b, all){
  if (!h.includes(a)) throw new Error('not found: ' + a.slice(0, 80));
  h = all ? h.split(a).join(b) : h.replace(a, () => b);
}
/* replace a whole `const NAME = ...;` line */
function setConst(name, value){
  const re = new RegExp('^(const|var|let) ' + name + ' = .*$', 'm');
  if (!re.test(h)) throw new Error('const not found: ' + name);
  h = h.replace(re, (m, kw) => `${kw} ${name} = ${value};`);
}

/* ---- data: Ch19 topics + English study text only (used for titles); every other list empty ---- */
setConst('DATA', JSON.stringify({ topics: S.topics, study: S.study, concepts: {}, flashcards: [], mcq: [], neet: [], pdfs: {} }));
setConst('TOPIC_WORKSHEET_FILES', '{}');
setConst('KCET_QUESTIONS', '[]');
setConst('STUDY_TRANSLATIONS_CH18', '{}');
setConst('CONCEPT_TRANSLATIONS_CH18', '{}');
setConst('CH18_DIAGRAMS', '[]');
setConst('STUDYTIPS_CH18_TRANSLATIONS', '{}');
setConst('BOARD_IMPORTANT_CH18', '{"intro":"","sections":[]}');
setConst('DESC_QUESTIONS', '[]');
setConst('TREE_DATA', '[]');
setConst('COMPARE_DATA', '[]');
setConst('GLOSSARY_DATA', '[]');
setConst('GLOSSARY_TRANSLATIONS_CH18', '{}');
setConst('OS_DROP', JSON.stringify(M.osDrop || {}));
setConst('OS_PARTS', JSON.stringify(M.osParts || []));
/* Ch19 is free for now (only the Class Presentation exists): nothing is behind the Premium lock */
setConst('PREMIUM_LOCKED_TABS', '[]');

/* ---- only the Class Presentation tab ---- */
h = h.replace(/const TABS = \[[\s\S]*?\n\];/, "const TABS = [\n  {id:'classppt', label:'Class Presentation'},\n];");
h = h.replace(/const TAB_CATEGORIES = \[[\s\S]*?\n\];/, "const TAB_CATEGORIES = [\n  {id:'explore', label:'Presentation', icon:'\\u{1F4FD}\\u{FE0F}', tabs:['classppt']}\n];");
rep("let currentTab = 'study';\nlet previousTab = 'study';", "let currentTab = 'classppt';\nlet previousTab = 'classppt';");
/* the lock screen's Back button goes Home: there is no other tab to return to yet */
rep("  const target = (PREMIUM_LOCKED_TABS.indexOf(previousTab) === -1 || unlocked) ? previousTab : 'study';\n  switchTab(target);",
    "  if(PREMIUM_LOCKED_TABS.indexOf(previousTab) === -1 || unlocked){ switchTab(previousTab); return; }\n  location.href = 'index.html';");
rep("if(currentTab !== 'study'){ currentTab = 'study'; renderTabbar(); renderContent(); }", "if(currentTab !== 'classppt'){ currentTab = 'classppt'; renderTabbar(); renderContent(); }");

/* ---- slides: Standard + Large Text decks (no Animated deck for this chapter) ---- */
const list = (dir, n) => JSON.stringify(Array.from({ length: n }, (_, i) => `pu1-ch18-assets/${dir}slide-${String(i + 1).padStart(2, '0')}.jpg`));
h = h.replace(/^const CLASS_SLIDES = \[.*\];$/m, () => 'const CLASS_SLIDES = ' + list('', M.std) + ';');
h = h.replace(/^const CLASS_SLIDES_LARGE = \[.*\];$/m, () => 'const CLASS_SLIDES_LARGE = ' + list('proj/', M.large) + ';');
rep("return (v==='large'||v==='anim') ? v : 'std';", "return v==='large' ? v : 'std';");
rep(`      <button type="button" class="\${pptDeck==='anim'?'active':''}" onclick="pptSetDeck('anim')">🎬 Animated <span>10 topics · step by step</span></button>\n`, '');
rep("fetch('pu1-ch18-assets/narration.json?v=2')", "fetch('pu1-ch18-assets/narration.json?v=1')");
rep("fetch('pu1-ch18-assets/spot-cues.json?v=12')", "fetch('pu1-ch18-assets/spot-cues.json?v=1')");

/* ---- chapter jump list: Ch18 becomes a link, Ch19 is "You're here" ---- */
/* the Ch18 page links to Ch19 right after its own entry: drop that link here */
rep(`\n      <a class="notif-modal-item chapter-jump-item" href="pu1-ch19.html">
        <span class="chapter-jump-icon">🧪</span>
        <span><b>Chapter 19</b><span class="chapter-jump-title">Chemical Coordination and Integration</span></span>
      </a>`, '');
rep(`      <div class="notif-modal-item chapter-jump-item chapter-jump-current">
        <span class="chapter-jump-icon">🧠</span>
        <span><b>Chapter 18</b><span class="chapter-jump-title">Neural Control and Coordination</span></span>
        <span class="chapter-jump-current-tag">You're here</span>
      </div>`, `      <a class="notif-modal-item chapter-jump-item" href="pu1-ch18.html">
        <span class="chapter-jump-icon">🧠</span>
        <span><b>Chapter 18</b><span class="chapter-jump-title">NEURAL_CTRL_KEEP</span></span>
      </a>
      <div class="notif-modal-item chapter-jump-item chapter-jump-current">
        <span class="chapter-jump-icon">🧪</span>
        <span><b>CHAPTER_19_KEEP</b><span class="chapter-jump-title">Chemical Coordination and Integration</span></span>
        <span class="chapter-jump-current-tag">You're here</span>
      </div>`);

/* ---- header ---- */
h = h.replace(/<div class="topic-sub" id="topicSubline">[^<]*<\/div>/, '<div class="topic-sub" id="topicSubline">Endocrine Glands · Hypothalamus & Pituitary · Pineal, Thyroid & Parathyroid · Thymus & Adrenal · Pancreas · Testis & Ovary · Heart, Kidney & GI Hormones · Mechanism of Hormone Action</div>');

/* ---- Ch18-only links: NCERT Diagram MCQs (no Ch19 set yet) and the NEET Tricks strip (no Ch19 tricks yet) ---- */
h = h.replace(/  <!-- diagram-mcq-link -->.*\n/, () => '');
rep('<script src="neet-tricks/nt-link.js?v=9" data-ch="pu1-ch18" defer></script>\n', '');
rep('<script src="chapter-ui/home-skin.js?v=13" data-icon="🧠" data-ch="pu1-ch18"></script>', '<script src="chapter-ui/home-skin.js?v=13" data-icon="🧪" data-ch="pu1-ch19"></script>');
rep("{id:'pu1-ch18', base:''", "{id:'pu1-ch19', base:''");
rep("s['pu1-ch18'] || s['pu1-all']", "s['pu1-ch19'] || s['pu1-all']");
rep('(Ch18 decks are built by scripts/pu1-ch18/slides.js)', '(Ch19 decks are built by scripts/pu1-ch19/slides.js)');

/* ---- names and storage keys ---- */
rep('pu1-ch18-assets', 'pu1-ch19-assets', true);
rep('pu1ch18', 'pu1ch19', true);
rep('Chapter 18', 'Chapter 19', true);
rep('Neural Control and Coordination', 'Chemical Coordination and Integration', true);
rep('CH18-PU1', 'CH19-PU1', true);
h = h.split('NEURAL_CTRL_KEEP').join('Neural Control and Coordination').split('<b>CHAPTER_19_KEEP</b>').join('<b>Chapter 19</b>');
/* the Ch18 link above must keep its own number */
h = h.replace('<span><b>Chapter 19</b><span class="chapter-jump-title">Neural Control and Coordination</span>', '<span><b>Chapter 18</b><span class="chapter-jump-title">Neural Control and Coordination</span>');

fs.writeFileSync(path.join(ROOT, 'pu1-ch19.html'), h);
console.log('pu1-ch19.html', h.length, 'bytes;', M.std, 'std +', M.large, 'large slides');
