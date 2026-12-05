/* Shared text helpers for PU-I Ch13 assets: plain text, speakable text, sentence split (same rule as the app). */
const ENT = { '&alpha;': 'α', '&asymp;': '≈', '&mdash;': ' — ', '&ndash;': '–', '&rarr;': '→', '&larr;': '←', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&lsquo;': '‘', '&rsquo;': '’', '&ldquo;': '“', '&rdquo;': '”', '&divide;': '÷', '&nbsp;': ' ', '&middot;': '·', '&#8596;': '↔' };
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4' };
/* chemistry made speakable before tags are stripped */
const CHEM = [[/(\d)&ndash;(\d)/g, '$1 to $2'], [/<sup>&minus;1<\/sup>/g, ''], [/&mu;l L/g, ' microlitres per litre'], [/&mu;l\/L/g, ' microlitres per litre'], [/&deg;C/g, ' degrees Celsius'], [/e<sup>&minus;<\/sup>/g, ' electrons'], [/H<sup>\+<\/sup>/g, ' protons'], [/NADP<sup>\+<\/sup>/g, 'NADP'], [/<sup>14<\/sup>C/g, 'carbon fourteen'], [/<sup>18<\/sup>O/g, 'oxygen eighteen'], [/CF<sub>0<\/sub>/g, 'C F zero'], [/CF<sub>1<\/sub>/g, 'C F one'], [/F<sub>0<\/sub>/g, 'F zero'], [/F<sub>1<\/sub>/g, 'F one'], [/NAD<sup>\+<\/sup>/g, 'NAD'], [/FAD<sup>\+<\/sup>/g, 'FAD'], [/Mg<sup>2\+<\/sup>/g, 'magnesium ions'], [/bc<sub>1<\/sub>/g, 'b c one'], [/a<sub>3<\/sub>/g, 'a three'], [/&alpha;-/g, 'alpha '], [/<sup>2\+<\/sup>/g, '']];
function plain(h){
  return String(h).replace(/<sub>(.*?)<\/sub>/g, '$1').replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, m => ENT[m] != null ? ENT[m] : ' ').replace(/[₀-₄]/g, c => SUB[c]).replace(/\s+/g, ' ').trim();
}
const TO = { en: ' to ', kn: ' ನಂತರ ', hi: ' फिर ' };
const WORDS = {
  en: [[/\be\.g\.\s*/g, 'for example, '], [/\bi\.e\.\s*/g, 'that is, '], [/\betc\./g, 'and so on.'], [/~\s*/g, 'about '], [/>\s*95%/g, 'more than 95%'], [/>\s*1000/g, 'more than 1000'], [/\bvs\.?\b/g, 'versus'], [/\bDa\b/g, 'daltons'], [/\bmin\b/g, 'minutes'], [/(\d)\s*nm\b/g, '$1 nanometres'], [/\bPS II\b/g, 'P S two'], [/\bPS I\b/g, 'P S one']],
  kn: [[/ಉದಾ\.\s*/g, 'ಉದಾಹರಣೆಗೆ, '], [/~\s*/g, 'ಸುಮಾರು '], [/>\s*95%/g, '95% ಕ್ಕಿಂತ ಹೆಚ್ಚು']],
  hi: [[/जैसे\s*/g, 'जैसे '], [/~\s*/g, 'लगभग '], [/>\s*95%/g, '95% से अधिक']]
};
/* speakable: no symbols the voice would stumble on, and no internal ". " that would split a sentence */
function speak(h, L){
  let t = String(h).replace(/<sup>&minus;1<\/sup>/g, '').replace(/(\d)&ndash;(\d)/g, L === 'en' || !L ? '$1 to $2' : '$1 - $2'); if (L === 'en' || !L) CHEM.forEach(([a, b]) => { t = t.replace(a, b); }); else t = t.replace(/<sup>\+<\/sup>/g, '').replace(/<sup>&minus;<\/sup>/g, '').replace(/&deg;C/g, L === 'kn' ? ' ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್' : ' डिग्री सेल्सियस'); t = plain(t);
  t = t.replace(/\bFigs?\.\s*/g, 'Figure ')   /* "Fig. 13.1", "F.W. Went", "et al." must not end a sentence */
       .replace(/\b([A-Z])\.\s*(?=[A-Z]|[^\x00-\x7F])/g, '$1 ').replace(/\bet al\./g, 'et al');
  (WORDS[L] || WORDS.en).forEach(([a, b]) => { t = t.replace(a, b); });
  t = t.replace(/\((i{1,3}|iv|v|vi)\)\s*/g, '').replace(/\s*[→⇌↔]\s*/g, TO[L] || TO.en).replace(/\s*[—–]\s*/g, ', ').replace(/[“”"‘’]/g, '').replace(/\s*·\s*/g, ', ').replace(/\s*:\s*/g, ': ').replace(/\s*;\s*/g, '; ')
       .replace(/\s*\+\s*/g, L === 'kn' ? ' ಮತ್ತು ' : L === 'hi' ? ' और ' : ' plus ').replace(/\s*=\s*/g, L === 'kn' ? ' ಎಂದರೆ ' : L === 'hi' ? ' यानी ' : ' means ')
       .replace(/\s*\(\s*/g, ', ').replace(/\s*\)/g, ',').replace(/,\s*([,.!?।])/g, '$1').replace(/,\s*,/g, ',').replace(/\s+/g, ' ').trim().replace(/,$/, '');
  return t;
}
const SPLIT = t => (t || '').split(/(?<=[.!?।])\s+/).map(x => x.trim()).filter(Boolean); /* must match pptSentences() in the app */
function endP(t, L){ return /[.!?।]$/.test(t) ? t : t + (L === 'hi' ? '।' : '.'); }
/* sentences of a block of html, each guaranteed to end in punctuation */
function sentences(h, L){ return SPLIT(speak(h, L)).map(x => endP(x, L)); }
/* split display html into sentences (keeps markup; never splits after e.g./i.e./ಉದಾ. or an initial like J.) */
function displaySentences(h){
  const out = []; let cur = '';
  const parts = String(h).split(/(?<=[.!?।](?:<\/b>)?)\s+/);
  parts.forEach(p => { cur = cur ? cur + ' ' + p : p; if (!/(\be\.g\.|\bi\.e\.|ಉದಾ\.|\bvs\.|\bNo\.|\bFigs?\.|\bet al\.|(^|[\s>.])[A-Z]\.)(<\/b>)?$/.test(cur)) { out.push(cur); cur = ''; } });
  if (cur) out.push(cur);
  return out;
}
module.exports = { plain, speak, SPLIT, endP, sentences, displaySentences };
