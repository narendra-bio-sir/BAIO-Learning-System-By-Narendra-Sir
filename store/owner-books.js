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
  /* c = class (pu1 / pu2): the Store's class chips (Both classes, I PUC, II PUC) filter these too.
     id '' = not uploaded yet: the row says so and links to the folder. The 27 Dec 2026 PYQ Analysis
     editions (NEET 2017-2020 and the AIPMT 2015 re-exam added; I PUC 15 MB, II PUC 13 MB) are too big for
     the Drive connector: upload them by hand, paste each id here and drop the old-edition row.
     g = group heading. The Exam Scorer PDFs (13 Dec 2026 rebrand of the Unit Test Prep Book, same
     content) sit in a subfolder of FOLDER; the rest are directly in FOLDER. */
  var FILES = [
    { c: 'pu2', g: 'Board Exam Scorer', t: 'II PUC', s: 'Colour · 145 pages', id: '1fgRgLmE3SHnNO-2RPDpzfIIYzT9G5KzC' },
    { c: 'pu2', g: 'Board Exam Scorer', t: 'II PUC', s: 'Print (black & white) · 145 pages', id: '1pRFrwyhldxzMGwxCSp02zKFPTM8DAlKT' },
    { c: 'pu1', g: 'Board Exam Scorer', t: 'I PUC', s: 'Colour · 182 pages', id: '1iSUHaOto8DvhyVA-1QUrrC2HcnKNyBXp' },
    { c: 'pu1', g: 'Board Exam Scorer', t: 'I PUC', s: 'Print (black & white) · 182 pages', id: '1-ouDW-hCLrx-Q-Wk2v9Yy6tLf5zfOg-9' },
    { c: 'pu2', g: 'Model Papers · Worked Solutions', t: 'II PUC · KSEAB Model Papers 1–5', s: 'Colour · 81 pages', id: '19Swq_v1X-fRzeJUgapbG7mzqhN5XNCUS' },
    { c: 'pu2', g: 'Model Papers · Worked Solutions', t: 'II PUC · KSEAB Model Papers 1–5', s: 'Print (black & white) · 81 pages', id: '1x0pIctocyyAL2iNuKBxsalxGpkuruB8m' },
    { c: 'pu1', g: 'Model Papers · Worked Solutions', t: 'I PUC · Model Papers', s: 'Colour · 59 pages', id: '1NWH7qq6tNCctIflKz03pTuh3tU72f0aS' },
    { c: 'pu1', g: 'Model Papers · Worked Solutions', t: 'I PUC · Model Papers', s: 'Print (black & white) · 59 pages', id: '1C8K_AiD8mHfTBcxihumAXQcf9aXXnIeM' },
    { c: 'pu1', g: 'NEET & KCET PYQ Analysis', t: 'I PUC · PYQ Analysis', s: 'NCERT topic-wise · Colour · 150 pages', id: '' },
    { c: 'pu2', g: 'NEET & KCET PYQ Analysis', t: 'II PUC · PYQ Analysis', s: 'NCERT topic-wise · Colour · 158 pages', id: '' },
    { c: 'pu2', g: 'NEET & KCET PYQ Analysis', t: 'II PUC · PYQ Analysis · old edition', s: '941 questions, before NEET 2017–2020 were added · 166 pages', id: '1L6i8L_oLlKWoBHA3xaY2X41qvgmNtkY_' },
    { c: 'pu2', g: 'Board PYQ Solutions · ₹50 each', t: 'II PUC · March 2026 board paper', s: 'Solutions · 7 pages', id: '1lYsn87bHQzUcw_9unYFrAmx8TBWDnoXd' },
    { c: 'pu2', g: 'Board PYQ Solutions · ₹50 each', t: 'II PUC · March 2025 board paper', s: 'Solutions · 7 pages', id: '1pPotxKNFQtAxp7Lo2dhx0JG-ZPu9JBwB' },
    { c: 'pu2', g: 'Board PYQ Solutions · ₹50 each', t: 'II PUC · March 2024 board paper', s: 'Solutions · 6 pages', id: '19AR6HMzCGiJt-y-fLAAscEimzUMWpXj_' }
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
    /* Each group is a folder that opens like a drop-down. All start closed; the phone remembers which are open. */
    var KEY = 'baio_owner_books_open', open = {};
    try{ open = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; }catch(e){}
    var only = window.BAIO_STORE_CLASS || '', groups = [], by = {};
    FILES.filter(function(f){ return !only || !f.c || f.c === only; }).forEach(function(f){ var g = f.g || 'Other'; if(!by[g]){ by[g] = []; groups.push(g); } by[g].push(f); });
    var html = groups.map(function(g){
      var rows = by[g].map(function(f){
        if(!f.id) return '<div class="ob-row ob-miss"><span class="ob-ic">📕</span><span class="ob-t"><b>' + esc(f.t) + '</b><small>' + esc(f.s) + ' · not in Drive yet</small></span>' +
          '<a class="ob-b" href="https://drive.google.com/drive/folders/' + FOLDER + '" target="_blank" rel="noopener">Upload</a></div>';
        return '<div class="ob-row"><span class="ob-ic">📕</span><span class="ob-t"><b>' + esc(f.t) + '</b><small>' + esc(f.s) + '</small></span>' +
          '<a class="ob-b" href="https://drive.google.com/file/d/' + f.id + '/view" target="_blank" rel="noopener">Open</a>' +
          '<a class="ob-b ob-dl" href="https://drive.google.com/uc?export=download&amp;id=' + f.id + '" target="_blank" rel="noopener">⬇ PDF</a></div>';
      }).join('');
      var n = by[g].filter(function(f){ return f.id; }).length, m = by[g].length - n;
      return '<details class="ob-f" data-g="' + esc(g) + '"' + (open[g] ? ' open' : '') + '><summary>' +
        '<span class="ob-fi" aria-hidden="true"></span><span class="ob-fn"><b>' + esc(g) + '</b><small>' + [n ? n + (n === 1 ? ' book' : ' books') : '', m ? m + ' to upload' : ''].filter(Boolean).join(' · ') + '</small></span>' +
        '<span class="ob-ch" aria-hidden="true"></span></summary><div class="ob-fb">' + rows + '</div></details>';
    }).join('');
    box.innerHTML = '<div class="ob"><div class="ob-h"><b>🔐 My E-Books · owner only</b><small>Shown because this phone is unlocked with the master code. The files are in your private Google Drive, so the links work only when you are signed in to your own Google account.</small></div>' +
      '<a class="ob-folder" href="https://drive.google.com/drive/folders/' + FOLDER + '" target="_blank" rel="noopener">📂 Open my E-Books folder</a>' + html + '</div>';
    Array.prototype.forEach.call(box.querySelectorAll('.ob-f'), function(d){
      d.addEventListener('toggle', function(){
        var g = d.getAttribute('data-g');
        if(d.open) open[g] = 1; else delete open[g];
        try{ localStorage.setItem(KEY, JSON.stringify(open)); }catch(e){}
      });
    });
  }
  var st = document.createElement('style');
  st.textContent = '.ob{margin:18px 0 4px;padding:14px;border-radius:16px;border:1.5px dashed #6C4CE0;background:rgba(108,76,224,.08);color:var(--ink,#1E1B4B)}' +
    '.ob-h b{display:block;font-size:15px}.ob-h small{display:block;font-size:12px;line-height:1.45;opacity:.8;margin-top:4px}' +
    '.ob-folder{display:block;text-align:center;margin:12px 0 4px;padding:11px;border-radius:12px;background:#6C4CE0;color:#fff!important;font-weight:700;text-decoration:none}' +
    '.ob-row{display:flex;align-items:center;gap:10px;margin-top:8px;padding:10px 12px;border-radius:12px;background:var(--card2,#F1EDFF);color:var(--ink,#1E1B4B);border:1px solid var(--line,rgba(0,0,0,.06))}' +
    '.ob-f{margin-top:10px;border-radius:14px;background:var(--card,#fff);color:var(--ink,#1E1B4B);border:1px solid var(--line,rgba(0,0,0,.08));overflow:hidden}' +
    '.ob-f>summary{list-style:none;display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.ob-f>summary::-webkit-details-marker{display:none}' +
    '.ob-fi{flex:none;width:26px;height:20px;position:relative;margin-top:3px;border-radius:3px 5px 5px 5px;background:#6C4CE0}' +
    '.ob-fi:before{content:"";position:absolute;left:0;top:-4px;width:11px;height:6px;border-radius:3px 3px 0 0;background:#6C4CE0}' +
    '.ob-f[open] .ob-fi{background:#8C72EA}' +
    '.ob-fn{flex:1;min-width:0}.ob-fn b{display:block;font-size:14px;color:var(--ink,#1E1B4B)}.ob-fn small{display:block;font-size:11.5px;color:var(--muted,#6B6890);margin-top:1px}' +
    '.ob-ch{flex:none;width:8px;height:8px;margin:0 4px 4px;border-right:2.5px solid #6C4CE0;border-bottom:2.5px solid #6C4CE0;transform:rotate(45deg);transition:transform .2s}' +
    '.ob-f[open] .ob-ch{transform:rotate(-135deg);margin:4px 4px 0}' +
    '.ob-fb{padding:0 10px 10px;border-top:1px solid var(--line,rgba(0,0,0,.08))}' +
    '.ob-ic{font-size:22px}.ob-t{flex:1;min-width:0}.ob-t b{display:block;font-size:13.5px;color:var(--ink,#1E1B4B)}.ob-t small{display:block;font-size:11.5px;color:var(--muted,#6B6890)}' +
    '.ob-b{flex:none;padding:7px 11px;border-radius:999px;border:1px solid #6C4CE0;color:#6C4CE0!important;font-size:12px;font-weight:700;text-decoration:none}' +
    '.ob-dl{background:#6C4CE0;color:#fff!important}' +
    '.ob-miss{border-style:dashed;opacity:.85}.ob-miss small{color:#D97706!important}' +
    /* dark themes: lighter purple so the chevron, Open button and folder edge stand out */
    ':root:not([data-theme="light"]) .ob-b:not(.ob-dl){border-color:var(--p3,#B39BFF);color:var(--p3,#B39BFF)!important}' +
    ':root:not([data-theme="light"]) .ob-ch{border-color:var(--p3,#B39BFF)}' +
    ':root:not([data-theme="light"]) .ob-f{border-color:rgba(179,155,255,.28)}';
  document.head.appendChild(st);
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  /* store.html sends this when the class chip changes */
  document.addEventListener('baio:store-class', mount);
})();
