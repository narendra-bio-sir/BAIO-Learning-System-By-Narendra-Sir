/* Loads one PU-I chapter's content for the kit builders:  const K = require('./load.js')(14)
   scripts/pu1-chNN/ must hold chapter.js (config), study.js, concepts.js, questions.js, neet.js, more.js and,
   optionally, tr-kn.js / tr-hi.js (study) and tr-kn-more.js / tr-hi-more.js (concepts, tips, glossary).
   A missing translation falls back to English, topic by topic. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
module.exports = function load(n){
  n = String(n || process.argv[2] || '').replace(/\D/g, '');
  if (!n) throw new Error('chapter number missing: node scripts/pu1-bio-kit/<script>.js 14');
  const dir = path.join(__dirname, '..', 'pu1-ch' + n);
  const opt = f => fs.existsSync(path.join(dir, f)) ? require(path.join(dir, f)) : {};
  const C = require(path.join(dir, 'chapter.js'));
  const S = require(path.join(dir, 'study.js')); S.concepts = require(path.join(dir, 'concepts.js'));
  const Q = require(path.join(dir, 'questions.js')), M = require(path.join(dir, 'more.js'));
  const tr = (a, b) => { const T = Object.assign({ study: {}, concepts: {}, glossary: {}, tips: null }, a, b);
    /* per-topic fallback to English so every language always has every topic */
    S.topics.forEach(t => { if (!T.study[t.id]) T.study[t.id] = S.study[t.id]; if (!T.concepts[t.id]) T.concepts[t.id] = S.concepts[t.id]; });
    if (!T.tips) T.tips = M.tips; return T; };
  const KN = tr(opt('tr-kn.js'), opt('tr-kn-more.js')), HI = tr(opt('tr-hi.js'), opt('tr-hi-more.js'));
  const A = 'pu1-ch' + n + '-assets';
  const NAMES = { en: S.topics.map(t => t.name), kn: C.names && C.names.kn || S.topics.map(t => t.name), hi: C.names && C.names.hi || S.topics.map(t => t.name) };
  return { n: +n, id: 'pu1-ch' + n, dir, ROOT, A, AP: path.join(ROOT, A), C, S, Q, M, KN, HI, NAMES,
    hasTr: { kn: fs.existsSync(path.join(dir, 'tr-kn.js')), hi: fs.existsSync(path.join(dir, 'tr-hi.js')) } };
};
