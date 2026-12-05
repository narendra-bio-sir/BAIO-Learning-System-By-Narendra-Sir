/* Important Diagrams PDF → pu1-ch13-assets/pdf-diagrams.pdf: one A4 page per diagram in more.js (NCERT figure,
   priority, marks and the labels to practise). Run from the repo root (needs Playwright; PY = python with Pillow). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const M = require('./more.js');
(async () => { const srv = require('./serve.js')(); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1240, height: 1754 } });
  await p.route(/^https?:\/\/(?!localhost|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ch13-dg-')), files = [];
  const SEC = Object.fromEntries(M.diagramSections.map(s => [s.key, s.title]));
  for (const [i, d] of M.diagrams.entries()) {
    const html = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800;900&display=swap" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{width:1240px;height:1754px;font-family:Inter,sans-serif;background:#fffdf6;color:#14213d;position:relative}
.top{background:linear-gradient(120deg,#0b3d2e,#1b7a4f);color:#fff;padding:40px 60px 34px}.k{font:800 22px Inter;letter-spacing:3px;color:#f2d24b}
h1{font:900 54px/1.12 Inter;margin-top:12px}.b{margin-top:16px;display:flex;gap:14px}.b span{background:#fff;color:#0b3d2e;font:800 22px Inter;padding:6px 16px;border-radius:30px}
.fig{margin:36px 60px 0;height:1020px;background:#fff;border:3px solid #e3d9c2;border-radius:24px;display:flex;align-items:center;justify-content:center;padding:24px}
.fig img{max-width:100%;max-height:100%}.lab{margin:28px 60px 0;font:500 27px/1.5 Inter}.lab b{color:#0d7f70}
.ft{position:absolute;left:0;right:0;bottom:0;background:#0d1a33;color:#fff;padding:20px 60px;display:flex;justify-content:space-between;font:700 20px Inter}</style></head><body>
<div class="top"><div class="k">PU-I BIOLOGY · CHAPTER 13 · IMPORTANT DIAGRAMS · ${SEC[d.key] || ''}</div><h1>${i + 1}. ${d.fig}</h1><div class="b"><span>${d.marks}</span><span>${d.prLabel}</span><span>📗 NCERT Class XI ${d.ncert}</span></div></div>
<div class="fig"><img src="${srv.url}pu1-ch13-assets/${d.src}"></div>
<div class="lab"><b>Labels to mark:</b> ${d.labels}</div>
<div class="ft"><span>Narendra Sir · Lecturer in Biology · BAIO Learning System</span><span>${i + 1} / ${M.diagrams.length}</span></div></body></html>`;
    await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForFunction(() => [...document.images].every(im => im.complete)); await p.waitForTimeout(100);
    const f = path.join(tmp, 'd' + String(i + 1).padStart(2, '0') + '.jpg'); await p.screenshot({ path: f, type: 'jpeg', quality: 84 }); files.push(f);
  }
  await b.close(); srv.close();
  execFileSync(process.env.PY || 'python3', ['-c', `import sys;from PIL import Image;ims=[Image.open(f).convert('RGB') for f in sys.argv[2:]];ims[0].save(sys.argv[1],save_all=True,append_images=ims[1:],resolution=150)`, path.join(__dirname, '..', '..', 'pu1-ch13-assets', 'pdf-diagrams.pdf'), ...files]);
  console.log(files.length, 'diagram pages');
})();
