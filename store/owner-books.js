/* Owner-only e-book downloads on the Store page.
   The card only appears on a phone where a chapter was unlocked with the master code
   (a *_premium_unlock entry with method 'master'). That only hides it from students' screens;
   the real protection is Google Drive. The PDFs live in Narendra Sir's private Drive folder
   (not on the public site), so these links open only for his own Google account. Anyone
   else gets Drive's "Request access" page.
   To add a book: upload the PDF into the folder, then add {g, t, s, id} below (id = the part of
   the Drive link between /d/ and /view). Files not listed here can still be found through
   "Open my E-Books folder". */
(function(){
  var FOLDER = '1KFnCkpCcoL7asps0p-8n2-b1wDLfJl8-';
  /* g = group heading. The Exam Scorer PDFs (13 Dec 2026 rebrand of the Unit Test Prep Book, same
     content) sit in a subfolder of FOLDER; the rest are directly in FOLDER. */
  var FILES = [
    { g: 'Board Exam Scorer', t: 'II PUC · Board Exam Scorer', s: 'Colour · 145 pages', id: '1fgRgLmE3SHnNO-2RPDpzfIIYzT9G5KzC' },
    { g: 'Board Exam Scorer', t: 'II PUC · Board Exam Scorer', s: 'Print (black & white) · 145 pages', id: '1pRFrwyhldxzMGwxCSp02zKFPTM8DAlKT' },
    { g: 'Board Exam Scorer', t: 'I PUC · Board Exam Scorer', s: 'Colour · 178 pages', id: '1ATV_OX51a1m0qZuaX07_KqHMzuKVCAjx' },
    { g: 'Board Exam Scorer', t: 'I PUC · Board Exam Scorer', s: 'Print (black & white) · 178 pages', id: '1j8rvIikgYqYdjCYQCh3AUm4E3UIa_cQ9' },
    { g: 'Model Papers · Worked Solutions', t: 'II PUC · KSEAB Model Papers 1–5', s: 'Colour · 81 pages', id: '19Swq_v1X-fRzeJUgapbG7mzqhN5XNCUS' },
    { g: 'Model Papers · Worked Solutions', t: 'II PUC · KSEAB Model Papers 1–5', s: 'Print (black & white) · 81 pages', id: '1x0pIctocyyAL2iNuKBxsalxGpkuruB8m' },
    { g: 'Model Papers · Worked Solutions', t: 'I PUC · Model Papers', s: 'Colour · 48 pages', id: '1ZV7SaJoijvNWzSctopJAYLX5PahVdhst' },
    { g: 'Model Papers · Worked Solutions', t: 'I PUC · Model Papers', s: 'Print (black & white) · 48 pages', id: '1BnKSVhjKu60l6NEZfnnvF-imSv1P65d2' },
    { g: 'NEET & KCET PYQ Analysis', t: 'II PUC · PYQ Analysis (NCERT topic-wise)', s: 'Colour · 166 pages', id: '1L6i8L_oLlKWoBHA3xaY2X41qvgmNtkY_' }
  ];
  function isMaster(){
    try{
      for(var i = 0; i < localStorage.length; i++){
        var k = localStorage.key(i);
        if(!/_premium_unlock$/.test(k)) continue;
        var u = JSON.parse(localStorage.getItem(k) || 'null');
        if(u && u.unlocked && u.method === 'master') return true;
      }
    }catch(e){}
    return false;
  }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function mount(){
    var box = document.getElementById('ownerBooks'); if(!box || !isMaster()) return;
    var last = '';
    var rows = FILES.map(function(f){
      var head = f.g && f.g !== last ? '<div class="ob-g">' + esc(f.g) + '</div>' : ''; last = f.g || last;
      return head + '<div class="ob-row"><span class="ob-ic">📕</span><span class="ob-t"><b>' + esc(f.t) + '</b><small>' + esc(f.s) + '</small></span>' +
        '<a class="ob-b" href="https://drive.google.com/file/d/' + f.id + '/view" target="_blank" rel="noopener">Open</a>' +
        '<a class="ob-b ob-dl" href="https://drive.google.com/uc?export=download&amp;id=' + f.id + '" target="_blank" rel="noopener">⬇ PDF</a></div>';
    }).join('');
    box.innerHTML = '<div class="ob"><div class="ob-h"><b>🔐 My E-Books · owner only</b><small>Shown because this phone is unlocked with the master code. The files are in your private Google Drive, so the links work only when you are signed in to your own Google account.</small></div>' +
      '<a class="ob-folder" href="https://drive.google.com/drive/folders/' + FOLDER + '" target="_blank" rel="noopener">📂 Open my E-Books folder</a>' + rows + '</div>';
  }
  var st = document.createElement('style');
  st.textContent = '.ob{margin:18px 0 4px;padding:14px;border-radius:16px;border:1.5px dashed #6C4CE0;background:rgba(108,76,224,.08)}' +
    '.ob-h b{display:block;font-size:15px}.ob-h small{display:block;font-size:12px;line-height:1.45;opacity:.8;margin-top:4px}' +
    '.ob-folder{display:block;text-align:center;margin:12px 0 4px;padding:11px;border-radius:12px;background:#6C4CE0;color:#fff!important;font-weight:700;text-decoration:none}' +
    '.ob-row{display:flex;align-items:center;gap:10px;margin-top:8px;padding:10px 12px;border-radius:12px;background:var(--panel,#fff);border:1px solid var(--line,rgba(0,0,0,.08))}' +
    '.ob-g{margin:14px 2px 0;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#6C4CE0}' +
    '.ob-ic{font-size:22px}.ob-t{flex:1;min-width:0}.ob-t b{display:block;font-size:13.5px}.ob-t small{display:block;font-size:11.5px;opacity:.75}' +
    '.ob-b{flex:none;padding:7px 11px;border-radius:999px;border:1px solid #6C4CE0;color:#6C4CE0!important;font-size:12px;font-weight:700;text-decoration:none}' +
    '.ob-dl{background:#6C4CE0;color:#fff!important}';
  document.head.appendChild(st);
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
