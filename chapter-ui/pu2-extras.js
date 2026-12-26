/* II PUC Biology chapter pages: One-Shot Revision + Colour Notes (same experience as the I PUC chapters).
   The page sets window.PU2X_CFG before loading this file:
     { id:'pu2-ch1', base:'' (path to the site root, '../' for ch9/), key:'pu2ch1',
       cn:{ pages:N, unlockKey, contentKey, price, upi } }
   and calls PU2X.mountOneShot(el) / PU2X.mountColourNotes(el) when the tab opens, PU2X.stop() when it closes.
   Slides are drawn live on a 1920x1080 stage (EN / KN / HI) from pu2-extras/<id>.json; the device voice reads every
   point while a spotlight follows it. Built by scripts/pu2-extras/. */
(function(){
'use strict';
const CFG = window.PU2X_CFG || {}; const BASE = CFG.base || ''; const KEY = CFG.key || 'pu2x';
const LANGS = [{id:'en', label:'English', short:'EN'}, {id:'kn', label:'ಕನ್ನಡ', short:'ಕ'}, {id:'hi', label:'हिंदी', short:'हि'}];
const TTS = ('speechSynthesis' in window) ? window.speechSynthesis : null;
const TAG = {en:'en-IN', kn:'kn-IN', hi:'hi-IN'}, LNAME = {en:'English', kn:'Kannada', hi:'Hindi'};
const NUM = {en:['one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'], kn:['ಒಂದು','ಎರಡು','ಮೂರು','ನಾಲ್ಕು','ಐದು','ಆರು','ಏಳು','ಎಂಟು','ಒಂಬತ್ತು','ಹತ್ತು','ಹನ್ನೊಂದು','ಹನ್ನೆರಡು'], hi:['एक','दो','तीन','चार','पाँच','छह','सात','आठ','नौ','दस','ग्यारह','बारह']};
const UI = {
  en:{part:'Part', of:'of', contd:'contd.', title:'One-Shot Revision', sub:'The full chapter in one go · every point explained, with NCERT diagrams', play:'Play', pause:'Pause', resume:'Resume', start:'Start revision', again:'Start again', left:'min left', total:'min in total', speed:'Speed', caps:'Captions', fs:'Full Screen', prev:'Previous part', next:'Next part', voice:'Voice', done:'Revision complete! 🎉', noVoice:'No voice for this language on this device. Captions will play instead — add the voice in phone Settings › Text-to-speech.', noTts:'This browser cannot read aloud. Captions will play instead (Chrome works best).', loadErr:'Could not load the revision. Check the internet connection and try again.', kick:'II PUC BIOLOGY', chap:'Chapter', by:'Narendra Sir', ref:'NCERT Class XII Biology', fig:'NCERT · FIG.', roadmap:'In this revision', doneT:'Revision complete', practise:'Now practise the MCQ, NEET and KCET questions in the app.',
      intro:(n,t,k)=>`Hello students. I am Narendra Sir, and this is the one-shot revision of Chapter ${n}, ${t}, for II PUC Biology. We will revise the whole chapter in one go, in ${k} parts, point by point, with the NCERT diagrams. Keep your notes ready, and pause whenever you want to write something down. Let us begin.`,
      outro:(t,parts)=>`That completes the one-shot revision of ${t}. Quickly recall what we revised: ${parts}. Now practise the MCQ, NEET and KCET questions in the app. All the best!`},
  kn:{part:'ಭಾಗ', of:'/', contd:'ಮುಂದುವರಿದಿದೆ', title:'ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ', sub:'ಇಡೀ ಅಧ್ಯಾಯ ಒಂದೇ ಬಾರಿಗೆ · ಪ್ರತಿ ಅಂಶದ ವಿವರಣೆ, NCERT ಚಿತ್ರಗಳೊಂದಿಗೆ', play:'ಪ್ಲೇ', pause:'ವಿರಾಮ', resume:'ಮುಂದುವರಿಸಿ', start:'ಪುನರಾವರ್ತನೆ ಆರಂಭಿಸಿ', again:'ಮತ್ತೆ ಆರಂಭಿಸಿ', left:'ನಿಮಿಷ ಬಾಕಿ', total:'ನಿಮಿಷ ಒಟ್ಟು', speed:'ವೇಗ', caps:'ಶೀರ್ಷಿಕೆಗಳು', fs:'ಪೂರ್ಣ ಪರದೆ', prev:'ಹಿಂದಿನ ಭಾಗ', next:'ಮುಂದಿನ ಭಾಗ', voice:'ಧ್ವನಿ', done:'ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು! 🎉', noVoice:'ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ. ಶೀರ್ಷಿಕೆಗಳು ಮಾತ್ರ ಬರುತ್ತವೆ — ಫೋನ್ Settings › Text-to-speech ನಲ್ಲಿ ಧ್ವನಿ ಸೇರಿಸಿ.', noTts:'ಈ ಬ್ರೌಸರ್ ಓದಲಾರದು. ಶೀರ್ಷಿಕೆಗಳು ಮಾತ್ರ ಬರುತ್ತವೆ (Chrome ಉತ್ತಮ).', loadErr:'ಪುನರಾವರ್ತನೆ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', kick:'II PUC ಜೀವಶಾಸ್ತ್ರ', chap:'ಅಧ್ಯಾಯ', by:'ನರೇಂದ್ರ ಸರ್', ref:'NCERT XII ಜೀವಶಾಸ್ತ್ರ', fig:'NCERT · ಚಿತ್ರ', roadmap:'ಈ ಪುನರಾವರ್ತನೆಯಲ್ಲಿ', doneT:'ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು', practise:'ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
      intro:(n,t,k)=>`ನಮಸ್ಕಾರ ವಿದ್ಯಾರ್ಥಿಗಳೇ. ನಾನು ನರೇಂದ್ರ ಸರ್. ಇದು II PUC ಜೀವಶಾಸ್ತ್ರದ ಅಧ್ಯಾಯ ${n}, ${t}, ಇದರ ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ. ಇಡೀ ಅಧ್ಯಾಯವನ್ನು ${k} ಭಾಗಗಳಲ್ಲಿ, ಪ್ರತಿ ಅಂಶವನ್ನು NCERT ಚಿತ್ರಗಳೊಂದಿಗೆ ಒಂದೇ ಬಾರಿಗೆ ಪುನರಾವರ್ತಿಸೋಣ. ನಿಮ್ಮ ನೋಟ್ಸ್ ಸಿದ್ಧವಿರಲಿ, ಬರೆಯಬೇಕಾದಾಗ ನಿಲ್ಲಿಸಿ. ಆರಂಭಿಸೋಣ.`,
      outro:(t,parts)=>`ಇದರೊಂದಿಗೆ ${t} ಒನ್-ಶಾಟ್ ಪುನರಾವರ್ತನೆ ಮುಗಿಯಿತು. ನಾವು ಪುನರಾವರ್ತಿಸಿದ್ದನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ: ${parts}. ಈಗ ಆಪ್‌ನಲ್ಲಿ MCQ, NEET ಮತ್ತು KCET ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ. ಶುಭವಾಗಲಿ!`},
  hi:{part:'भाग', of:'/', contd:'जारी', title:'वन-शॉट रिवीज़न', sub:'पूरा अध्याय एक बार में · हर बिंदु की व्याख्या, NCERT चित्रों के साथ', play:'चलाएँ', pause:'रोकें', resume:'जारी रखें', start:'रिवीज़न शुरू करें', again:'फिर से शुरू करें', left:'मिनट बाकी', total:'मिनट कुल', speed:'गति', caps:'कैप्शन', fs:'फुल स्क्रीन', prev:'पिछला भाग', next:'अगला भाग', voice:'आवाज़', done:'रिवीज़न पूरा! 🎉', noVoice:'इस डिवाइस पर हिंदी आवाज़ नहीं है। केवल कैप्शन चलेंगे — फ़ोन Settings › Text-to-speech में आवाज़ जोड़ें।', noTts:'यह ब्राउज़र पढ़कर नहीं सुना सकता। केवल कैप्शन चलेंगे (Chrome सबसे अच्छा है)।', loadErr:'रिवीज़न लोड नहीं हुआ। इंटरनेट जाँचकर फिर कोशिश करें।', kick:'II PUC जीवविज्ञान', chap:'अध्याय', by:'नरेंद्र सर', ref:'NCERT कक्षा XII जीवविज्ञान', fig:'NCERT · चित्र', roadmap:'इस रिवीज़न में', doneT:'रिवीज़न पूरा', practise:'अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए।',
      intro:(n,t,k)=>`नमस्ते विद्यार्थियों। मैं नरेंद्र सर हूँ। यह II PUC जीवविज्ञान के अध्याय ${n}, ${t}, का वन-शॉट रिवीज़न है। हम पूरा अध्याय ${k} भागों में, हर बिंदु NCERT चित्रों के साथ, एक बार में दोहराएँगे। अपने नोट्स तैयार रखिए, और लिखना हो तो रोक लीजिए। चलिए शुरू करते हैं।`,
      outro:(t,parts)=>`इसके साथ ${t} का वन-शॉट रिवीज़न पूरा हुआ। जो दोहराया उसे याद कीजिए: ${parts}। अब ऐप में MCQ, NEET और KCET प्रश्नों का अभ्यास कीजिए। शुभकामनाएँ!`}
};
const ICONS = ['📌','🔬','💡','🧬','🌿','⚗️','🧪','📎','🔎','✨'];
const ls = {get(k, d){ try{ const v = localStorage.getItem(KEY + '_' + k); return v === null ? d : v; }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem(KEY + '_' + k, String(v)); }catch(e){} }};
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
let DATA = null, dataP = null;
function load(){
  if(DATA) return Promise.resolve(DATA);
  if(!dataP) dataP = fetch(BASE + 'pu2-extras/' + CFG.id + '.json?v=' + (CFG.v || 1)).then(r => { if(!r.ok) throw new Error('http ' + r.status); return r.json(); }).then(d => (DATA = d)).catch(e => { dataP = null; throw e; });
  return dataP;
}
/* ---------------- text helpers ---------------- */
const decoder = document.createElement('textarea');
function plain(h){ decoder.innerHTML = String(h || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ''); return decoder.value.replace(/\s+/g, ' ').trim(); }
function sayable(t, L){
  let s = ' ' + t + ' ';
  if(L === 'en') s = s.replace(/\be\.g\.,?/gi, 'for example,').replace(/\bi\.e\.,?/gi, 'that is,').replace(/\betc\./gi, 'etcetera').replace(/\bvs\.?\s/gi, 'versus ').replace(/\bapprox\./gi, 'approximately').replace(/\bNo\.\s?(\d)/g, 'number $1').replace(/\bFig\.\s?/g, 'Figure ');
  s = s.replace(/\bII\s?PUC\b/g, L === 'kn' ? 'ಪಿಯು ಎರಡನೇ ವರ್ಷ' : L === 'hi' ? 'पी यू द्वितीय वर्ष' : 'P U second year')
       .replace(/\s*[–—]\s*/g, ', ').replace(/→|⟶|->/g, L === 'en' ? ' to ' : ' → ').replace(/\s&\s/g, L === 'en' ? ' and ' : ' & ').replace(/[=]/g, L === 'en' ? ' equals ' : ' = ')
       .replace(/[★•▸►]/g, ' ').replace(/\s+/g, ' ');
  return s.trim();
}
function sayItem(h){ /* a point as speech: tables row by row, list items as separate sentences */
  if(!/<(table|li)\b/i.test(h)) return plain(h);
  const d = document.createElement('div'); d.innerHTML = h;
  d.querySelectorAll('tr').forEach(r => { if(r.querySelector('th')) r.remove(); else {
    const cells = [...r.cells].map(c => (c.textContent || '').trim()).filter(Boolean);
    r.textContent = cells.reduce((a, c, i) => !i ? c : a + (/\p{L}/u.test(c) && /\p{L}/u.test(cells[i - 1]) ? ': ' : ' ') + c, '') + '. '; } });
  d.querySelectorAll('li').forEach(li => li.append('. '));
  return (d.textContent || '').replace(/\s+/g, ' ').replace(/\s+([.:])/g, '$1').replace(/([.:])\s*\./g, '$1').trim();
}
function sentences(t){ /* split into sentences, but not after initials (Reginald C. Punnett) or abbreviations */
  const out = [];
  String(t || '').split(/(?<=[.!?।])\s+(?=\S)/).forEach(x => {
    if(out.length && /(?:^|[\s(])(?:[A-Z]|Dr|Mr|Mrs|Ms|St|Sr|Jr|viz|vs|sp|spp|var|ca|cf|Fig|No|approx|[a-z]\.[a-z])\.$/.test(out[out.length - 1])) out[out.length - 1] += ' ' + x;
    else out.push(x);
  });
  return out.map(x => x.trim()).filter(x => x.replace(/[^\p{L}\p{N}]/gu, '').length > 1);
}
/* ---------------- sequence (language independent, so a language switch keeps the place) ---------------- */
let SEQ = [];
function buildSeq(){
  const seq = [{k:'intro'}];
  DATA.topics.forEach((t, p) => {
    seq.push({k:'part', p});
    t.s.forEach((s, si) => {
      const en = s.p.en || [], budget = s.fig ? 520 : 700; let a = 0, n = 0, chars = 0;
      for(let i = 0; i <= en.length; i++){
        const len = i < en.length ? plain(en[i]).length : 0;
        if(i === en.length || (n > 0 && (chars + len > budget || n >= 4))){ seq.push({k:'slide', p, si, a, b:i, cont:a > 0}); a = i; n = 0; chars = 0; }
        n++; chars += len;
      }
      if(!en.length) seq.push({k:'slide', p, si, a:0, b:0, cont:false});
    });
  });
  seq.push({k:'outro', p:DATA.topics.length - 1});
  SEQ = seq;
}
function itemsFor(s, L, it){ /* the points of one slide in language L; a translation with a different count is split in proportion */
  const en = s.p.en || [], l = (s.p[L] && s.p[L].length) ? s.p[L] : en;
  if(l.length === en.length) return l.slice(it.a, it.b).map((x, i) => ({h:x, i:it.a + i}));
  const a = Math.round(it.a * l.length / en.length), b = it.b >= en.length ? l.length : Math.round(it.b * l.length / en.length);
  return l.slice(a, b).map((x, i) => ({h:x, i:a + i}));
}
const tl = (o, L) => (o && (o[L] || o.en)) || '';
function partTitle(p, L){ return plain(tl(DATA.topics[p].t, L)).replace(/^\d+\.\s*/, ''); }
/* narration of one step: [{t, cue}] - cue = element on the stage to spotlight ('t' = title, number = point) */
function narration(it, L){
  const U = UI[L], ch = DATA.ch, title = plain(tl(DATA.title, L));
  if(it.k === 'intro') return sentences(U.intro(ch, title, DATA.topics.length)).map(t => ({t}));
  if(it.k === 'outro') return sentences(U.outro(title, DATA.topics.map((t, i) => partTitle(i, L)).join(', '))).map(t => ({t}));
  if(it.k === 'part') return [{t: U.part + ' ' + (NUM[L] || NUM.en)[it.p] + '. ' + partTitle(it.p, L) + '.', cue:'t'}];
  const s = DATA.topics[it.p].s[it.si], out = [];
  if(!it.cont){ const h = plain(tl(s.h, L)); if(h) out.push({t: /[.!?।:]$/.test(h) ? h : h + '.', cue:'t'}); }
  itemsFor(s, L, it).forEach((x, k) => sentences(sayItem(x.h)).forEach(t => out.push({t, cue:k})));
  return out;
}
/* ---------------- slide drawing ---------------- */
function head(U, title, badge){
  return `<div class="x-kick">${esc(U.kick)} · ${esc(U.chap)} ${DATA.ch}</div><div class="x-ttl" data-cue="t">${badge ? `<span class="x-badge">${esc(badge)}</span>` : ''}${title}</div><div class="x-uline"></div>`;
}
function foot(U){ return `<div class="x-foot"><span>${esc(U.ref)} · ${esc(plain(tl(DATA.title, curLang)))}</span><span><b>BAIO Learning System</b> · ${esc(U.by)}</span></div>`; }
function slideHtml(it, L){
  const U = UI[L], T = DATA.topics;
  if(it.k === 'intro' || it.k === 'outro'){
    const list = T.map((t, i) => `<div class="x-road-i" data-cue="r${i}"><span class="x-n">${i + 1}</span><span>${esc(partTitle(i, L))}</span></div>`).join('');
    const done = it.k === 'outro';
    return `<div class="x-cover"><div class="x-cv-l"><div class="x-kick2">${esc(U.kick)} · ${esc(U.chap)} ${DATA.ch}</div>
      <div class="x-big">${esc(plain(tl(DATA.title, L)))}</div>
      <div class="x-pill">${done ? '✅ ' + esc(U.doneT) : '🎬 ' + esc(U.title)}</div>
      <div class="x-who">${esc(U.by)}<span>BAIO Learning System</span></div>
      ${done ? `<div class="x-prac">${esc(U.practise)}</div>` : ''}</div>
      <div class="x-cv-r"><div class="x-road-h">${esc(U.roadmap)}</div><div class="x-road">${list}</div></div></div>`;
  }
  if(it.k === 'part'){
    const t = T[it.p], chips = t.s.map(s => `<span class="x-chip">${esc(plain(tl(s.h, L)))}</span>`).join('');
    return `<div class="x-part"><div class="x-part-k">${esc(U.part)} ${it.p + 1} ${esc(U.of)} ${T.length}</div><div class="x-part-t" data-cue="t">${esc(partTitle(it.p, L))}</div><div class="x-chips">${chips}</div></div>`;
  }
  const s = T[it.p].s[it.si], pts = itemsFor(s, L, it);
  const h = plain(tl(s.h, L)) + (it.cont ? ` <small>(${esc(U.contd)})</small>` : '');
  const cards = pts.map((x, k) => `<div class="x-card c${(x.i) % 5}" data-cue="${k}"><span class="x-e">${ICONS[(x.i + it.si) % ICONS.length]}</span><span class="x-tx">${x.h}</span></div>`).join('');
  const fig = s.fig ? `<div class="x-panel"><div class="x-cap">${esc(U.fig)} ${esc(s.fig.n)}</div><div class="x-art"><img src="${BASE}pu2-extras/${esc(s.fig.src)}" alt="${esc(s.fig.cap)}"></div><div class="x-figcap">${esc(s.fig.cap.replace(/^Figure\s+\S+\s*/, ''))}</div></div>` : '';
  return head(U, h, U.part.charAt(0) + (it.p + 1)) + `<div class="x-body${fig ? ' has-fig' : ''}"><div class="x-col">${cards}</div>${fig}</div>` + foot(U);
}
function fit(stage){ /* shrink the text until it fits its fixed box */
  const body = stage.querySelector('.x-body'), road = stage.querySelector('.x-road'), chips = stage.querySelector('.x-chips');
  const over = () => body ? stage.querySelector('.x-col').scrollHeight > body.clientHeight - 6
    : road ? road.scrollHeight > road.parentElement.clientHeight - 70
    : chips ? chips.scrollHeight > chips.clientHeight + 2 : false;
  let f = 44; stage.style.setProperty('--f', f + 'px');
  for(let i = 0; i < 30 && over(); i++){ f *= .94; stage.style.setProperty('--f', f + 'px'); }
  const t = stage.querySelector('.x-ttl'); if(t){ let tf = 64; t.style.fontSize = tf + 'px'; for(let i = 0; i < 10 && t.scrollHeight > 170; i++){ tf *= .92; t.style.fontSize = tf + 'px'; } }
}
/* ---------------- player state ---------------- */
let curLang = (function(){ const s = ls.get('os_lang', ''); if(s) return s; try{ return (typeof currentLang !== 'undefined' && UI[currentLang]) ? currentLang : 'en'; }catch(e){ return 'en'; } })();
let pos = 0, sent = 0, run = 0, playing = false, shown = -1, wake = null, cps = 14, charsCache = null, mounted = null;
let rate = parseFloat(ls.get('os_rate', '1.1')) || 1.1, caps = ls.get('os_caps', '1') !== '0';
const U = () => UI[curLang] || UI.en;
function voicesFor(l){ if(!TTS) return []; const tag = TAG[l]; return TTS.getVoices().filter(v => (v.lang || '').replace('_', '-').toLowerCase().startsWith(l)).sort((a, b) => (b.lang === tag) - (a.lang === tag) || (b.localService === false) - (a.localService === false) || a.name.localeCompare(b.name)); }
function voice(l){ const list = voicesFor(l); if(!list.length) return null; const s = ls.get('voice_' + l, ''); return (s && list.find(v => v.voiceURI === s || v.name === s)) || list[0]; }
function fillVoices(){
  const sel = $('p2xVoice'); if(!sel) return; const list = voicesFor(curLang);
  if(!list.length){ sel.innerHTML = `<option value="">No ${LNAME[curLang]} voice</option>`; sel.disabled = true; return; }
  const cur = voice(curLang); sel.disabled = false;
  sel.innerHTML = list.map(v => `<option value="${esc(v.voiceURI)}"${cur && v.voiceURI === cur.voiceURI ? ' selected' : ''}>${esc((v.name || 'Voice').replace(/^Microsoft\s+/, '').replace(/\s+Online\s*\(Natural\)/i, ' (natural)'))} · ${esc(v.lang)}</option>`).join('');
}
if(TTS){ try{ TTS.addEventListener('voiceschanged', fillVoices); }catch(e){ TTS.onvoiceschanged = fillVoices; } }
function savedPos(){ const v = parseInt(ls.get('os_pos', '0'), 10); return v > 0 && v < SEQ.length - 1 ? v : 0; }
function savePos(){ ls.set('os_pos', pos); }
function calcChars(){ charsCache = SEQ.map(it => narration(it, curLang).reduce((a, s) => a + s.t.length, 0) + (it.k === 'part' ? 40 : 18)); }
function minutesLeft(){ if(!charsCache) return null; let c = 0; for(let i = pos; i < charsCache.length; i++) c += charsCache[i]; return Math.max(1, Math.round(c / (cps * rate) / 60 + (charsCache.length - pos) * 1.2 / 60)); }

function mountOneShot(el){
  mounted = el;
  el.innerHTML = `<div class="p2x-card"><div class="p2x-load">⏳ Loading…</div></div>`;
  load().then(() => { if(!SEQ.length) buildSeq(); render(); }).catch(() => { el.innerHTML = `<div class="p2x-card"><div class="p2x-warn">${esc(U().loadErr)}</div><button class="p2x-btn" type="button" onclick="PU2X.mountOneShot(this.closest('.p2x-card').parentElement)">↻ Retry</button></div>`; });
}
function render(){
  const T = U(), saved = pos || savedPos(), parts = DATA.topics;
  mounted.innerHTML = `<div class="p2x-card p2x-os">
    <h3 class="p2x-h">🎬 ${esc(T.title)}</h3><div class="p2x-sub">${esc(T.sub)}</div>
    <div class="p2x-langs" id="p2xLangs" role="group" aria-label="Language">${LANGS.map(l => `<button type="button" class="${curLang === l.id ? 'on' : ''}" onclick="PU2X.setLang('${l.id}')">${l.label}</button>`).join('')}</div>
    <div class="p2x-wrap" id="p2xWrap"><div class="p2x-stage" id="p2xStage"></div>
      <div class="p2x-spot" id="p2xSpot"></div>
      <button type="button" class="p2x-bigplay" id="p2xBig" onclick="PU2X.toggle()" aria-label="${esc(T.play)}">▶</button>
      <div class="p2x-fsc">
        <button class="p2x-fb p2x-fprev" onclick="PU2X.part(-1)" title="${esc(T.prev)}">&#10094;</button>
        <button class="p2x-fb p2x-fnext" onclick="PU2X.part(1)" title="${esc(T.next)}">&#10095;</button>
        <button class="p2x-fb p2x-fexit" onclick="PU2X.exitFs()" title="Exit">&#10005;</button>
        <button class="p2x-fb p2x-fcc${caps ? '' : ' off'}" id="p2xFcc" onclick="PU2X.caps()" title="${esc(T.caps)}">CC</button>
        <button class="p2x-fb p2x-fplay" id="p2xFplay" onclick="PU2X.toggle()" title="${esc(T.play)}">&#9654;</button>
        <button class="p2x-fb p2x-flang" id="p2xFlang" onclick="PU2X.cycleLang()" title="Language">${(LANGS.find(x => x.id === curLang) || LANGS[0]).short}</button>
        <div class="p2x-fcap" id="p2xFcap"></div><div class="p2x-fbar"><div id="p2xFfill"></div></div>
      </div></div>
    <div class="p2x-tl" id="p2xTl" role="group" aria-label="Parts">${parts.map((p, i) => `<button type="button" class="p2x-seg" data-part="${i}" onclick="PU2X.jump(${i})" title="${esc(T.part)} ${i + 1}: ${esc(partTitle(i, curLang))}"><span></span></button>`).join('')}</div>
    <div class="p2x-meta"><span id="p2xNow"></span><span id="p2xTime"></span></div>
    <div class="p2x-ctrl">
      <button type="button" class="p2x-btn" onclick="PU2X.part(-1)" title="${esc(T.prev)}">⏮</button>
      <button type="button" class="p2x-btn p2x-main" id="p2xMain" onclick="PU2X.toggle()">▶ ${esc(saved ? T.resume : T.start)}</button>
      <button type="button" class="p2x-btn" onclick="PU2X.part(1)" title="${esc(T.next)}">⏭</button>
      <button type="button" class="p2x-btn" onclick="PU2X.fs()">⛶ ${esc(T.fs)}</button>
    </div>
    <div class="p2x-opts">
      <label>${esc(T.speed)} <select onchange="PU2X.rate(this.value)">${['0.9','1','1.1','1.25','1.5'].map(v => `<option value="${v}" ${String(rate) === v ? 'selected' : ''}>${v}×</option>`).join('')}</select></label>
      <label>${esc(T.voice)} <select id="p2xVoice" onchange="PU2X.voice(this.value)"></select></label>
      <label><input type="checkbox" id="p2xCaps" ${caps ? 'checked' : ''} onchange="PU2X.caps(this.checked)"> ${esc(T.caps)}</label>
      ${saved ? `<button type="button" class="p2x-link" onclick="PU2X.restart()">↺ ${esc(T.again)}</button>` : ''}
    </div>
    <div class="p2x-caption empty" id="p2xCap" aria-live="polite"></div>
    <div class="p2x-warn" id="p2xWarn" hidden></div>
    <ol class="p2x-parts">${parts.map((p, i) => `<li><button type="button" onclick="PU2X.jump(${i})"><b>${i + 1}</b> ${esc(partTitle(i, curLang))}</button></li>`).join('')}</ol>
  </div>`;
  pos = saved; sent = 0; shown = -1;
  fillVoices(); show(true); calcChars(); ui(); scale();
}
/* stage scale: the 1920x1080 stage always fills the frame (rotated in a portrait pseudo full screen) */
function scale(){
  const w = $('p2xWrap'), st = $('p2xStage'); if(!w || !st) return;
  const fsOn = isFs(), rot = fsOn && w.classList.contains('p2x-rot');
  const W = rot ? w.clientHeight : w.clientWidth, H = rot ? w.clientWidth : w.clientHeight;
  const k = Math.min(W / 1920, H / 1080);
  st.style.transform = `translate(-50%,-50%) ${rot ? 'rotate(90deg) ' : ''}scale(${k})`;
  if(lastCue != null) spot(lastCue);
}
window.addEventListener('resize', () => { if($('p2xWrap')){ updRot(); setTimeout(scale, 60); } });
function show(force){
  const it = SEQ[pos]; if(!it) return; if(!force && shown === pos) return; shown = pos;
  const st = $('p2xStage'); if(!st) return;
  st.className = 'p2x-stage lang-' + curLang + ' k-' + it.k;
  st.innerHTML = slideHtml(it, curLang); fit(st); clearSpot();
  if(document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if(shown === pos) fit(st); });
  const im = st.querySelector('img'); if(im && !im.complete) im.addEventListener('load', () => { if(lastCue != null) spot(lastCue); }, {once:true});
}
let lastCue = null;
function spot(cue){
  lastCue = cue; const w = $('p2xWrap'), sp = $('p2xSpot'), st = $('p2xStage'); if(!w || !sp || !st) return;
  const el = cue === 'none' ? null : st.querySelector(`[data-cue="${cue}"]`);
  if(!el){ sp.classList.remove('on'); return; }
  const r = el.getBoundingClientRect(), wr = w.getBoundingClientRect(), pad = 6;
  Object.assign(sp.style, {left:(r.left - wr.left - pad) + 'px', top:(r.top - wr.top - pad) + 'px', width:(r.width + pad * 2) + 'px', height:(r.height + pad * 2) + 'px'});
  sp.classList.add('on');
  st.querySelectorAll('.x-card.now').forEach(x => x.classList.remove('now')); if(el.classList.contains('x-card')) el.classList.add('now');
}
function clearSpot(){ lastCue = null; const sp = $('p2xSpot'); if(sp) sp.classList.remove('on'); }
function caption(t){
  const c = $('p2xCap'), f = $('p2xFcap'), on = !!t && caps;
  if(c){ c.textContent = on ? t : ''; c.classList.toggle('empty', !on); }
  if(f){ f.textContent = on ? t : ''; f.style.display = on ? 'block' : 'none'; }
}
function ui(){
  const T = U(), it = SEQ[pos] || SEQ[0]; if(!it) return;
  const b = $('p2xMain'); if(b) b.textContent = playing ? '⏸ ' + T.pause : '▶ ' + (pos > 0 ? T.resume : T.start);
  const fb = $('p2xFplay'); if(fb){ fb.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;'; fb.classList.toggle('on', playing); }
  const big = $('p2xBig'); if(big) big.hidden = playing;
  const now = $('p2xNow'); if(now) now.textContent = it.k === 'intro' ? '★ ' + T.title : T.part + ' ' + ((it.p || 0) + 1) + ' ' + T.of + ' ' + DATA.topics.length + ' · ' + partTitle(it.p || 0, curLang);
  const cc = charsCache;
  document.querySelectorAll('#p2xTl .p2x-seg').forEach(seg => {
    const pi = +seg.dataset.part; let tot = 0, done = 0;
    SEQ.forEach((x, i) => { if(x.p === pi && x.k !== 'intro' && x.k !== 'outro'){ const c = cc ? cc[i] : 1; tot += c; if(i < pos) done += c; } });
    seg.style.flexGrow = String(Math.max(1, tot)); seg.firstChild.style.width = (tot ? Math.round(100 * done / tot) : 0) + '%';
    seg.classList.toggle('cur', it.p === pi && it.k !== 'intro');
  });
  const fill = $('p2xFfill'); if(fill) fill.style.width = (100 * pos / Math.max(1, SEQ.length - 1)) + '%';
  const tm = $('p2xTime'); if(tm){ const m = minutesLeft(); tm.textContent = m ? (pos === 0 && !playing ? '≈ ' + m + ' ' + T.total : '≈ ' + m + ' ' + T.left) : ''; }
}
function toggle(){ playing ? pause() : play(); }
function play(){
  if(!DATA) return;
  if(pos >= SEQ.length){ pos = 0; sent = 0; }
  playing = true; const id = ++run; ui();
  try{ if(navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(w => { wake = w; }).catch(() => {}); }catch(e){}
  const w = $('p2xWarn');
  if(w){ const miss = !TTS ? U().noTts : (TTS.getVoices().length && !voice(curLang) ? U().noVoice : ''); w.hidden = !miss; w.textContent = miss; }
  step(id);
}
function pause(){ playing = false; ++run; if(TTS) TTS.cancel(); if(wake){ try{ wake.release(); }catch(e){} wake = null; } ui(); savePos(); }
function stop(){ if(playing) pause(); caption(''); clearSpot(); if(isFs()) exitFs(); }
function step(id){
  if(id !== run || !playing) return;
  const st0 = $('p2xStage'); if(!st0 || !st0.offsetParent){ pause(); return; } /* tab closed, sample over or panel hidden */
  const it = SEQ[pos];
  if(!it){ playing = false; pos = 0; sent = 0; savePos(); ui(); caption(U().done); if(wake){ try{ wake.release(); }catch(e){} wake = null; } return; }
  show(false);
  const list = narration(it, curLang);
  if(sent >= list.length){ pos++; sent = 0; savePos(); ui(); setTimeout(() => step(id), it.k === 'part' ? 500 : 800); return; }
  const s = list[sent]; let shownS = false;
  const showS = () => { if(shownS || id !== run) return; shownS = true; caption(s.t); if(s.cue !== undefined) spot(s.cue); else clearSpot(); };
  const next = ms => setTimeout(() => { if(id !== run) return; sent++; step(id); }, ms);
  const v = TTS ? voice(curLang) : null;
  if(!TTS || !v){ showS(); next(Math.max(2200, s.t.length * 62 / rate)); return; }
  const u = new SpeechSynthesisUtterance(sayable(s.t, curLang)); u.lang = TAG[curLang]; try{ u.voice = v; }catch(e){} u.rate = rate;
  const t0 = Date.now(); u.onstart = showS; setTimeout(showS, 1200);
  u.onend = () => { if(id !== run) return; showS(); const ms = Date.now() - t0; if(ms > 800){ const c = s.t.length / (ms / 1000) / rate; cps = cps * .85 + Math.min(30, Math.max(6, c)) * .15; } next(it.k === 'part' ? 600 : 140); };
  u.onerror = () => { if(id !== run) return; showS(); next(Math.min(6000, s.t.length * 55)); };
  TTS.speak(u);
}
function restartAt(p){ const was = playing; if(was){ ++run; if(TTS) TTS.cancel(); } pos = p; sent = 0; show(true); caption(''); savePos(); ui(); if(was){ playing = false; play(); } }
function jump(pi){ const at = SEQ.findIndex(x => x.k === 'part' && x.p === pi); if(at >= 0) restartAt(at); }
function part(d){ const it = SEQ[pos] || {}; const cur = it.k === 'intro' ? -1 : (it.p || 0); jump(Math.max(0, Math.min(DATA.topics.length - 1, cur + d))); }
function setLang(l){
  if(!UI[l]) return; const was = playing; if(was){ ++run; if(TTS) TTS.cancel(); playing = false; }
  curLang = l; ls.set('os_lang', l); const keep = pos;
  if(isFs()){ const fl = $('p2xFlang'); if(fl) fl.textContent = (LANGS.find(x => x.id === l) || LANGS[0]).short; document.querySelectorAll('#p2xLangs button').forEach((b, i) => b.classList.toggle('on', LANGS[i].id === l)); fillVoices(); }
  else render();
  pos = keep; sent = 0; show(true); caption(''); calcChars(); ui();
  if(was) play();
}
function setCaps(on){ caps = typeof on === 'boolean' ? on : !caps; ls.set('os_caps', caps ? '1' : '0'); const c = $('p2xCaps'); if(c) c.checked = caps; const f = $('p2xFcc'); if(f) f.classList.toggle('off', !caps); if(!caps) caption(''); }
/* ---------------- full screen (native, with a fixed-position fallback for in-app browsers) ---------------- */
function isFs(){ const w = $('p2xWrap'); return !!(w && (w.classList.contains('p2x-jsfs') || document.fullscreenElement === w || document.webkitFullscreenElement === w)); }
function updRot(){ const w = $('p2xWrap'); if(!w) return; const native = document.fullscreenElement === w || document.webkitFullscreenElement === w; w.classList.toggle('p2x-rot', isFs() && !native && innerHeight > innerWidth); }
function fs(){
  const w = $('p2xWrap'); if(!w) return;
  const req = w.requestFullscreen || w.webkitRequestFullscreen;
  const fallback = () => { w.classList.add('p2x-jsfs'); document.documentElement.classList.add('p2x-noscroll'); updRot(); setTimeout(scale, 50); };
  if(req){ try{ const r = req.call(w); if(r && r.then) r.then(() => { try{ screen.orientation.lock('landscape').catch(() => {}); }catch(e){} setTimeout(scale, 120); }).catch(fallback); else setTimeout(scale, 120); }catch(e){ fallback(); } }
  else fallback();
}
function exitFs(){
  const w = $('p2xWrap'); try{ screen.orientation.unlock(); }catch(e){}
  if(document.fullscreenElement || document.webkitFullscreenElement){ (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
  if(w){ w.classList.remove('p2x-jsfs', 'p2x-rot'); } document.documentElement.classList.remove('p2x-noscroll'); setTimeout(scale, 120);
}
['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => { const w = $('p2xWrap'); if(w) w.classList.toggle('p2x-natfs', document.fullscreenElement === w || document.webkitFullscreenElement === w); updRot(); setTimeout(scale, 80); }));
document.addEventListener('keydown', e => { if(!$('p2xWrap') || !mounted || !mounted.offsetParent) return; if(e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if(e.key === ' ' && isFs()){ e.preventDefault(); toggle(); } else if(e.key === 'ArrowRight' && isFs()) part(1); else if(e.key === 'ArrowLeft' && isFs()) part(-1); else if(e.key === 'Escape' && isFs()) exitFs(); });
document.addEventListener('visibilitychange', () => { if(document.hidden && playing) pause(); });

/* ================= Colour Notes (free to read; PDF download ₹ by UPI + unlock code) ================= */
const CN = CFG.cn || {};
const CN_BRAND = 'BAIO Learning System · Narendra Sir', CN_CRED = 'M.Sc Biochemistry, B.Ed, KSET · Biology Educator · Founder/CEO';
function cnSrc(i){ return BASE + 'pu2-extras/' + CFG.id + '/cn/page-' + String(i).padStart(2, '0') + '.jpg?v=' + (CN.v || 1); }
function cnUnlock(){ try{ return JSON.parse(localStorage.getItem(CN.unlockKey) || 'null'); }catch(e){ return null; } }
function cnOk(){ const u = cnUnlock(); return !!(u && u.unlocked); }
function student(){ /* the shared BAIO profile, else the chapter's own (ch9 keeps it under STUDENT_KEY) */
  const rd = k => { try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } };
  return rd('baio_student') || (typeof STUDENT_KEY !== 'undefined' ? rd(STUDENT_KEY) : null) || {};
}
function cnTitle(){ return DATA ? plain(DATA.title.en) : ''; }
function cnWa(){
  const st = student();
  const msg = 'Hi Narendra Sir, I paid ₹' + CN.price + ' for the ' + cnTitle() + ' Colour Notes download (II PUC Chapter ' + (DATA ? DATA.ch : '') + ').\n\nName: ' + (st.name || '') + '\nSection: ' + (st.section || '') + '\nRoll No: ' + (st.roll || st.rollNo || '') + '\n\n(Attaching my payment screenshot below)';
  return 'https://wa.me/919008968389?text=' + encodeURIComponent(msg);
}
function cnBox(){
  if(cnOk()) return `<div class="p2x-buy ok"><div><b>🔓 Download unlocked</b><div class="p2x-small">Thank you! The PDF is yours to study offline.</div></div><button type="button" class="p2x-btn p2x-main" id="p2xCnDl" onclick="PU2X.cnDownload()">⬇ Download PDF</button></div><div class="p2x-relock"><a href="#" onclick="PU2X.cnRelock(); return false;">Re-lock download on this device</a></div>`;
  const st = student();
  return `<div class="p2x-buy"><div class="p2x-buy-h">🔒 Download PDF – ₹${CN.price}</div>
    <div class="p2x-small">Reading here is free. To keep the notes offline, pay ₹${CN.price}, then send Narendra Sir the payment screenshot on WhatsApp. He'll send your personal unlock code.</div>
    <div class="p2x-buy-btns"><a class="p2x-btn p2x-main" href="${esc(CN.upi)}" target="_blank" rel="noopener">Pay ₹${CN.price}</a><a class="p2x-btn" href="${esc(cnWa())}" target="_blank" rel="noopener">💬 Send payment on WhatsApp</a></div>
    <div class="p2x-form"><input id="p2xCnName" placeholder="Full name" value="${esc(st.name || '')}"><input id="p2xCnSec" placeholder="Section" value="${esc(st.section || '')}"><input id="p2xCnRoll" placeholder="Roll number" value="${esc(st.roll || st.rollNo || '')}"><input id="p2xCnCode" placeholder="Unlock code (e.g. ABCD-EFGH)" autocomplete="off"><button type="button" class="p2x-btn p2x-main" onclick="PU2X.cnSubmit()">Unlock</button><div class="p2x-msg" id="p2xCnMsg"></div></div></div>`;
}
let cnEl = null;
function mountColourNotes(el){
  cnEl = el; el.innerHTML = `<div class="p2x-card"><div class="p2x-load">⏳ Loading…</div></div>`;
  load().then(cnRender).catch(() => { el.innerHTML = `<div class="p2x-card"><div class="p2x-warn">${esc(UI.en.loadErr)}</div></div>`; });
}
function cnRender(){
  const N = CN.pages || 0, wm = esc(CN_BRAND + ' · ' + CN_CRED);
  const wmRows = Array.from({length:9}, () => `<span>${wm} &nbsp;&nbsp; ${wm}</span>`).join('');
  let pages = '', jumps = '';
  for(let i = 1; i <= N; i++){
    pages += `<figure class="p2x-cnp" id="p2xCnp${i}"><div class="p2x-cnimg"><img src="${cnSrc(i)}" alt="${esc(cnTitle())} colour notes, page ${i} of ${N}" loading="${i <= 2 ? 'eager' : 'lazy'}" decoding="async" draggable="false" width="1100" height="1448"><div class="p2x-wm" aria-hidden="true">${wmRows}</div></div><figcaption>Page ${i} / ${N}</figcaption></figure>`;
    jumps += `<button type="button" onclick="document.getElementById('p2xCnp${i}').scrollIntoView({behavior:'smooth',block:'start'})">${i}</button>`;
  }
  cnEl.innerHTML = `<div class="p2x-card p2x-cn"><h3 class="p2x-h">🎨 Colour Notes – ${esc(cnTitle())}</h3>
    <div class="p2x-sub">${N} colourful pages · every topic in short points with the NCERT diagrams · free to read here</div>
    ${cnBox()}
    <div class="p2x-share"><button type="button" class="p2x-btn" onclick="PU2X.cnShare()">📤 Share</button></div>
    <div class="p2x-jumps">${jumps}</div>
    <div class="p2x-cnpages" oncontextmenu="return false">${pages}</div></div>`;
}
function cnRelock(){ try{ localStorage.removeItem(CN.unlockKey); }catch(e){} cnRender(); }
function cnSave(o){ try{ localStorage.setItem(CN.unlockKey, JSON.stringify(Object.assign({unlocked:true, ts:Date.now()}, o))); }catch(e){} }
function cnSubmit(){
  const v = id => (($(id) || {}).value || '').trim();
  const name = v('p2xCnName'), section = v('p2xCnSec'), roll = v('p2xCnRoll'), code = v('p2xCnCode').toUpperCase(), m = $('p2xCnMsg');
  if(!code){ m.textContent = 'Please enter your unlock code.'; return; }
  if(typeof HW_MASTER_CODE !== 'undefined' && code === HW_MASTER_CODE){ cnSave({method:'master', name:name || 'Narendra Sir', roll}); cnRender(); return; }
  if(!name || !section || !roll){ m.textContent = 'Fill in name, section and roll number exactly as you gave them to Narendra Sir.'; return; }
  if(typeof computeStudentCode === 'function' && computeStudentCode(name, roll, section, CN.contentKey) === code){ cnSave({method:'code', name, roll, section}); cnRender(); return; }
  m.textContent = 'That code does not match this name, section and roll number. Check the spelling, or ask Narendra Sir.';
}
function cnImg(src){ return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; }); }
async function cnDownload(){
  if(!cnOk()) return;
  if(typeof window.jspdf === 'undefined'){ alert('The PDF tool did not load. Check your internet and try again.'); return; }
  const btn = $('p2xCnDl'), orig = btn ? btn.textContent : '', N = CN.pages;
  try{
    const { jsPDF } = window.jspdf; const pdf = new jsPDF({unit:'pt', format:'a4', compress:true});
    const W = pdf.internal.pageSize.getWidth(), H = pdf.internal.pageSize.getHeight();
    for(let i = 1; i <= N; i++){
      if(btn) btn.textContent = 'Preparing ' + i + '/' + N + '…';
      const im = await cnImg(cnSrc(i)); const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      x.save(); x.globalAlpha = .11; x.fillStyle = '#000'; x.textAlign = 'center'; x.translate(c.width / 2, c.height / 2); x.rotate(-Math.PI / 6);
      for(let k = -4; k <= 4; k++){ x.font = 'bold ' + Math.round(c.width / 26) + 'px sans-serif'; x.fillText(CN_BRAND, 0, k * c.height / 6); x.font = Math.round(c.width / 42) + 'px sans-serif'; x.fillText(CN_CRED, 0, k * c.height / 6 + c.width / 30); }
      x.restore(); x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, c.height - 34, c.width, 34); x.fillStyle = '#fff'; x.font = '15px sans-serif'; x.textAlign = 'center';
      x.fillText('© ' + CN_BRAND + ' · ' + CN_CRED + ' · Not for sharing', c.width / 2, c.height - 12);
      if(i > 1) pdf.addPage();
      const r = Math.min(W / c.width, H / c.height), w = c.width * r, h = c.height * r;
      pdf.addImage(c.toDataURL('image/jpeg', .85), 'JPEG', (W - w) / 2, (H - h) / 2, w, h);
    }
    pdf.save(cnTitle().replace(/[^A-Za-z0-9]+/g, '_') + '_Colour_Notes_Narendra_Sir.pdf');
    if(btn){ btn.textContent = 'Downloaded ✓'; setTimeout(() => { btn.textContent = orig; }, 2000); }
  }catch(e){ if(btn) btn.textContent = orig; alert('Download failed. Please check your internet and try again.'); }
}
async function cnShare(){
  const url = location.origin + location.pathname + '#colour-notes';
  const text = '🎨 ' + cnTitle() + ' – II PUC Colour Notes by Narendra Sir (BAIO Learning System). Read free in the app, or pay ₹' + CN.price + ' to download the PDF:';
  if(navigator.share){ try{ await navigator.share({title:document.title, text, url}); return; }catch(e){ if(e && e.name === 'AbortError') return; } }
  window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank', 'noopener');
}

/* ---------------- page hookup ----------------
   Pages with #panel-oneshot / #panel-colournotes: mount when the panel opens (and its premium lock lifts), stop the
   voice when it closes. page.html#colour-notes or #oneshot opens the tab straight away (store and share links). */
function autoWire(){
  [['panel-oneshot', 'pu2xOs', mountOneShot], ['panel-colournotes', 'pu2xCn', mountColourNotes]].forEach(([pid, mid, fn]) => {
    const p = $(pid), m = $(mid); if(!p || !m) return; let done = false;
    const check = () => { const on = p.classList.contains('active'), vis = m.style.display !== 'none'; if(on && vis && !done){ done = true; fn(m); } if((!on || !vis) && pid === 'panel-oneshot') stop(); };
    new MutationObserver(check).observe(p, {attributes:true, attributeFilter:['class']});
    new MutationObserver(check).observe(m, {attributes:true, attributeFilter:['style']}); check();
  });
  const t = {'colour-notes':'colournotes', 'colournotes':'colournotes', 'color-notes':'colournotes', 'oneshot':'oneshot', 'one-shot':'oneshot'}[(location.hash || '').slice(1).toLowerCase()];
  if(t) setTimeout(() => { try{ if(typeof window.switchTab === 'function') window.switchTab(t); else { const b = document.querySelector('.tab-btn[data-tab="' + t + '"]'); if(b) b.click(); } const el = $('panel-' + t) || $('content'); if(el && el.scrollIntoView) el.scrollIntoView({block:'start'}); }catch(e){} }, 400);
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoWire); else autoWire();

window.PU2X = { mountOneShot, mountColourNotes, stop, toggle, play, pause, part, jump, setLang, restart:() => restartAt(0),
  cycleLang:() => { const i = LANGS.findIndex(x => x.id === curLang); setLang(LANGS[(i + 1) % LANGS.length].id); },
  rate:r => { rate = parseFloat(r) || 1.1; ls.set('os_rate', rate); ui(); }, voice:uri => { ls.set('voice_' + curLang, uri); },
  caps:setCaps, fs, exitFs, cnDownload, cnSubmit, cnRelock, cnShare,
  /* for the build/test scripts */ _seq:() => SEQ, _narr:(i, l) => narration(SEQ[i], l || curLang), _goto:i => { pos = i; sent = 0; show(true); ui(); }, _spot:c => spot(c) };
})();
