/* Phone-width audit of chapter pages: opens every tab and reports JS errors, page-wide horizontal overflow and
   inputs/buttons that stick out of their box.  Usage: [ALANG=kn|hi] [ATHEME=dark|light] [NOPREM=1] node scripts/chapter-audit/audit.js pu2-ch1.html ... */
const { chromium } = require('playwright'); const fs = require('fs');
const ROOT = require('path').resolve(__dirname, '../..') + '/';
const pages = process.argv.slice(2); const LANG = process.env.ALANG || ''; const th = process.env.ATHEME || ''; const np = !!process.env.NOPREM;
(async () => { const srv = await require(ROOT + 'scripts/pu1-ch19/serve.js')(); const b = await chromium.launch();
  for (const pg of pages) {
    const src = fs.readFileSync(ROOT + pg, 'utf8'); const keys = [...new Set([...src.matchAll(/['"]([a-z0-9_]+_premium_unlock)['"]/g)].map(m => m[1]))];
    const sk = [...new Set([...src.matchAll(/STUDENT_KEY\s*=\s*['"]([^'"]+)['"]/g)].map(m => m[1]))];
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push('PAGEERR ' + e.message.slice(0, 160)));
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_|net::|cdnjs|cloudflare|github\.io|blocked/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 160)); });
    p.on('dialog', d => d.dismiss().catch(() => {}));
    await p.addInitScript(([keys, sk, th, np]) => { const s = JSON.stringify({ name: 'Test Student', section: 'A', roll: '12', year: 'II PUC' }); localStorage.setItem('baio_student', s); sk.forEach(k => localStorage.setItem(k, s));
      if (!np) keys.forEach(k => localStorage.setItem(k, JSON.stringify({ unlocked: true, method: 'code', ts: Date.now(), name: 'Test Student' }))); localStorage.setItem('baio_tour_done', '1'); if (th) localStorage.setItem('baio_theme', th); }, [keys, sk, th, np]);
    try { await p.goto(srv.url + pg, { waitUntil: 'load', timeout: 30000 }); } catch (e) { console.log(JSON.stringify({ pg, LANG, th, fatal: e.message.slice(0, 100) })); await ctx.close(); continue; }
    await p.waitForTimeout(1500);
    await p.evaluate(() => { document.querySelectorAll('.student-modal-overlay, .notif-modal-overlay').forEach(e => e.style.display = 'none'); });
    const tabs = await p.evaluate(() => { let t = []; try { if (typeof TABS !== 'undefined') t = TABS.map(x => x.id || x.key).filter(Boolean); } catch (e) {} if (!t.length) t = [...document.querySelectorAll('.tab-btn[data-tab]')].map(b => b.dataset.tab); return [...new Set(t)]; });
    if (LANG) await p.evaluate(l => { try { if (typeof setLang === 'function') setLang(l); } catch (e) { window.__tabErr = ['setLang: ' + e.message]; } }, LANG); await p.waitForTimeout(500);
    const issues = {};
    for (const t of tabs) {
      await p.evaluate(t => { const btn = document.querySelector('.tab-btn[data-tab="' + t + '"]'); try { if (btn) btn.click(); else if (typeof switchTab === 'function') switchTab(t); } catch (e) { window.__tabErr = (window.__tabErr || []).concat(t + ': ' + e.message); } }, t);
      await p.waitForTimeout(450);
      const r = await p.evaluate(() => { const W = innerWidth, out = []; const clipped = el => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (/(auto|scroll|hidden|clip)/.test(cs.overflowX) ) return true; if (cs.position === 'fixed') return false; } return false; };
        const over = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.right > W + 2 || r.left < -2); };
        for (const el of document.body.querySelectorAll('input,button,select,textarea,a.btn,.btn')) { if (!el.offsetParent) continue; const cs = getComputedStyle(el); if (cs.position === 'absolute' || cs.position === 'fixed') continue; const par = el.parentElement; const pc = getComputedStyle(par); if (/(auto|scroll)/.test(pc.overflowX)) continue; const pr = par.getBoundingClientRect(), er = el.getBoundingClientRect(); if (er.width && pr.width && er.right > pr.right - parseFloat(pc.paddingRight) + 3 && er.right > pr.right - 1) out.push('CHILD-OVER ' + el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' right ' + Math.round(er.right) + ' > parent ' + Math.round(pr.right) + ' "' + (el.textContent || el.placeholder || '').trim().slice(0, 30) + '"'); }
        for (const el of document.body.querySelectorAll('*')) { if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue; if (!over(el) || clipped(el)) continue; const par = el.parentElement; if (par && par !== document.body && over(par) && !clipped(par)) continue;
          const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue; const rr = el.getBoundingClientRect();
          out.push(el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' [' + Math.round(rr.left) + '..' + Math.round(rr.right) + '] "' + (el.textContent || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 40) + '"'); }
        return { sw: document.documentElement.scrollWidth, out: out.slice(0, 6), te: window.__tabErr || [] }; });
      if (r.out.length || r.sw > 392 || r.te.length) issues[t] = r;
      await p.evaluate(() => { window.__tabErr = []; });
    }
    console.log(JSON.stringify({ pg, LANG, th, tabs: tabs.length, issues, errs: [...new Set(errs)].slice(0, 8) }));
    await ctx.close();
  }
  await b.close(); srv.close(); })();
