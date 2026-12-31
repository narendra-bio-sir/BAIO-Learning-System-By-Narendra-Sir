/* Shared text helpers for the PU-I chapter kit (from Ch19): plain text, speakable text, sentence split (same rule as the app). */
const ENT = { '&alpha;': 'α', '&asymp;': '≈', '&mdash;': ' — ', '&ndash;': '–', '&rarr;': '→', '&larr;': '←', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&lsquo;': '‘', '&rsquo;': '’', '&ldquo;': '“', '&rdquo;': '”', '&divide;': '÷', '&nbsp;': ' ', '&middot;': '·', '&#8596;': '↔', '&harr;': '↔', '&minus;': '−' };
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4' };
/* chemistry made speakable before tags are stripped */
const CHEM = [[/HCO<sub>3<\/sub><sup>(&minus;|-)<\/sup>/g, 'bicarbonate'], [/H<sub>2<\/sub>CO<sub>3<\/sub>/g, 'carbonic acid'], [/pCO<sub>2<\/sub>/g, 'p C O two'], [/pO<sub>2<\/sub>/g, 'p O two'], [/CO<sub>2<\/sub>/g, 'C O two'], [/O<sub>2<\/sub>/g, 'O two'], [/H<sub>2<\/sub>O/g, 'water'], [/(\d)&ndash;(\d)/g, '$1 to $2'], [/<sup>&minus;1<\/sup>/g, ''], [/&mu;l L/g, ' microlitres per litre'], [/&mu;l\/L/g, ' microlitres per litre'], [/&deg;C/g, ' degrees Celsius'], [/e<sup>&minus;<\/sup>/g, ' electrons'], [/H<sup>\+<\/sup>/g, ' hydrogen ions'], [/NADP<sup>\+<\/sup>/g, 'NADP'], [/<sup>14<\/sup>C/g, 'carbon fourteen'], [/<sup>18<\/sup>O/g, 'oxygen eighteen'], [/CF<sub>0<\/sub>/g, 'C F zero'], [/CF<sub>1<\/sub>/g, 'C F one'], [/F<sub>0<\/sub>/g, 'F zero'], [/F<sub>1<\/sub>/g, 'F one'], [/NAD<sup>\+<\/sup>/g, 'NAD'], [/FAD<sup>\+<\/sup>/g, 'FAD'], [/Mg<sup>2\+<\/sup>/g, 'magnesium ions'], [/bc<sub>1<\/sub>/g, 'b c one'], [/a<sub>3<\/sub>/g, 'a three'], [/&alpha;-/g, 'alpha '], [/<sup>2\+<\/sup>/g, '']];
function plain(h){
  return String(h).replace(/<sub>(.*?)<\/sub>/g, '$1').replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, m => ENT[m] != null ? ENT[m] : ' ').replace(/[₀-₄]/g, c => SUB[c]).replace(/\s+/g, ' ').trim();
}
const TO = { en: ' to ', kn: ' ನಂತರ ', hi: ' फिर ' };
const WORDS = {
  en: [[/\be\.g\.\s*/g, 'for example, '], [/\bi\.e\.\s*/g, 'that is, '], [/\betc\./g, 'and so on.'], [/~\s*/g, 'about '], [/>\s*95%/g, 'more than 95%'], [/>\s*1000/g, 'more than 1000'], [/\bvs\.?\b/g, 'versus'], [/\bDa\b/g, 'daltons'], [/\bmin\b/g, 'minutes'], [/\bmm Hg\b/g, 'millimetres of mercury'], [/(\d)\s*mL\b/g, '$1 millilitres'], [/(\d)\s*ml\b/g, '$1 millilitres'], [/(\d)\s*nm\b/g, '$1 nanometres'], [/\bPS II\b/g, 'P S two'], [/\bPS I\b/g, 'P S one'], [/(\p{L})\s*\/\s*(\p{L})/gu, '$1 or $2']],
  kn: [[/ಉದಾ\.\s*/g, 'ಉದಾಹರಣೆಗೆ, '], [/~\s*/g, 'ಸುಮಾರು '], [/>\s*95%/g, '95% ಕ್ಕಿಂತ ಹೆಚ್ಚು'], [/(\p{L}|\p{M})\s*\/\s*(\p{L})/gu, '$1 ಅಥವಾ $2']],
  hi: [[/जैसे\s*/g, 'जैसे '], [/~\s*/g, 'लगभग '], [/>\s*95%/g, '95% से अधिक'], [/(\p{L}|\p{M})\s*\/\s*(\p{L})/gu, '$1 या $2']]
};
/* speakable: no symbols the voice would stumble on, and no internal ". " that would split a sentence */
/* ions and charge signs (Ch18): Na+ / K+ and the bare + / − of polarity */
const ION = {
  en: [[/Ca<sup>(2\+|\+\+)<\/sup>/g, 'calcium ions'], [/&alpha;-?|α-?/g, 'alpha '], [/&beta;-?|β-?/g, 'beta '], [/Na<sup>\+<\/sup>\s*-\s*K<sup>\+<\/sup>/g, 'sodium potassium'], [/Na<sup>\+<\/sup>/g, 'sodium ions'], [/K<sup>\+<\/sup>/g, 'potassium ions']],
  kn: [[/Ca<sup>(2\+|\+\+)<\/sup>/g, 'ಕ್ಯಾಲ್ಸಿಯಂ ಅಯಾನು'], [/&alpha;-?|α-?/g, 'ಆಲ್ಫಾ '], [/&beta;-?|β-?/g, 'ಬೀಟಾ '], [/Na<sup>\+<\/sup>\s*-\s*K<sup>\+<\/sup>/g, 'ಸೋಡಿಯಂ ಪೊಟ್ಯಾಸಿಯಂ'], [/Na<sup>\+<\/sup>/g, 'ಸೋಡಿಯಂ ಅಯಾನು'], [/K<sup>\+<\/sup>/g, 'ಪೊಟ್ಯಾಸಿಯಂ ಅಯಾನು']],
  hi: [[/Ca<sup>(2\+|\+\+)<\/sup>/g, 'कैल्शियम आयन'], [/&alpha;-?|α-?/g, 'अल्फा '], [/&beta;-?|β-?/g, 'बीटा '], [/Na<sup>\+<\/sup>\s*-\s*K<sup>\+<\/sup>/g, 'सोडियम पोटैशियम'], [/Na<sup>\+<\/sup>/g, 'सोडियम आयन'], [/K<sup>\+<\/sup>/g, 'पोटैशियम आयन']]
};
function speak(h, L){
  let t = String(h); (ION[L] || ION.en).forEach(([a, b]) => { t = t.replace(a, b); }); t = t.replace(/<sup>&minus;1<\/sup>/g, '').replace(/(\d)&ndash;(\d)/g, L === 'en' || !L ? '$1 to $2' : '$1 - $2'); if (L === 'en' || !L) CHEM.forEach(([a, b]) => { t = t.replace(a, b); }); else t = t.replace(/<sup>\+<\/sup>/g, '').replace(/<sup>&minus;<\/sup>/g, '').replace(/&deg;C/g, L === 'kn' ? ' ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್' : ' डिग्री सेल्सियस'); t = plain(t);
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
  parts.forEach(p => { cur = cur ? cur + ' ' + p : p; if (!/(\?|\b[eE]\.g\.|\b[iI]\.e\.|ಉದಾ\.|उदा\.|[\u0900-\u097F]\.|(^|[\s>])(?:[\u0C80-\u0CFF]{1,8}\.){2,}|\bvs\.|\bNo\.|\bFigs?\.|\bet al\.|\bpl\.|(^|[\s>.])[A-Z]\.|(^|[\s>])\d{1,2}\.)(<\/b>)?$/.test(cur)) { out.push(cur); cur = ''; } });
  if (cur) out.push(cur);
  return out;
}
module.exports = { plain, speak, SPLIT, endP, sentences, displaySentences };
