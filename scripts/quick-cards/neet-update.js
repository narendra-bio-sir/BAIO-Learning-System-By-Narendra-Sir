/* Redraws the NEET HIGH-YIELD box on the Chapter Quick Cards (important-cards/<id>.jpg) from
   scripts/quick-cards/neet-facts.json. The rest of each card (title, Board Important box, footer) is kept:
   the card image is the page background and the new box is drawn over the old one, at the old box's place
   (found from the box's blue header and its light background), then the page is saved over the card.
   Usage: node scripts/quick-cards/neet-update.js [chapter-id ...]   (all 25 cards when none given) */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FACTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'neet-facts.json'), 'utf8'));
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(FACTS).filter(k => k !== '_about');
const DOT = ['#ef3e6e', '#f0832f', '#f1b81f', '#2fae6b', '#1f9bd6', '#7a4be0'];
const TAG = 'most asked · NEET 2013–26';

const page = (id, rows) => `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,'Noto Color Emoji',sans-serif;color:#1d2433}
#bg{position:absolute;left:0;top:0;width:1080px;height:1350px}
.box{position:absolute;left:34px;width:1012px;border-radius:30px;overflow:hidden;background:#f6f8ff;display:flex;flex-direction:column;visibility:hidden}
.h{flex:0 0 62px;display:flex;align-items:center;justify-content:space-between;padding:0 28px;color:#fff;font:800 26px Inter;letter-spacing:2.5px;background:linear-gradient(90deg,#1f9bd6,#7a4be0)}
.h span{font:700 18px Inter;letter-spacing:0;background:rgba(255,255,255,.25);padding:5px 14px;border-radius:20px}
.rs{flex:1;display:flex;flex-direction:column}
.r{flex:1;display:flex;align-items:center;gap:20px;padding:0 28px;border-bottom:2px dashed #e3e6f2;font:600 27.5px/1.25 Inter;white-space:nowrap}
.r:last-child{border:0}
.r .t{overflow:hidden;min-width:0}
.n{flex:0 0 38px;height:38px;border-radius:50%;color:#fff;font:800 20px Inter;display:flex;align-items:center;justify-content:center}
sub,sup{font-size:.62em;line-height:0}
</style></head><body><img id="bg" src="/important-cards/${id}.jpg?t=${Date.now()}">
<div class="box" id="box"><div class="h">🎯 NEET HIGH-YIELD<span>${TAG}</span></div><div class="rs">
${rows.map((t, i) => `<div class="r"><span class="n" style="background:${DOT[i]}">${i + 1}</span><span class="t">${t}</span></div>`).join('\n')}
</div></div></body></html>`;

(async () => {
  const srv = require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const tmp = path.join(ROOT, 'important-cards', '_neet_tmp.html');
  let bad = 0;
  for (const id of ids) {
    const rows = FACTS[id]; if (!rows || rows.length !== 6) { console.log('SKIP', id, 'needs 6 facts'); continue; }
    fs.writeFileSync(tmp, page(id, rows));
    await p.goto(srv.url + 'important-cards/_neet_tmp.html'); await p.waitForFunction(() => document.getElementById('bg').complete);
    await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(() => {
      const im = document.getElementById('bg'), c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, 1080, 1350).data;
      const px = (X, Y) => { const i = (Y * 1080 + X) * 4; return [d[i], d[i + 1], d[i + 2]]; };
      let top = 0, bot = 0;
      for (let y = 500; y < 1250; y++) { const [R, G, B] = px(300, y); if (B > 190 && R < 110 && G > 110 && G < 175) { top = y; break; } }
      for (let y = 1256; y > top; y--) { const [R, G, B] = px(540, y); if (B >= 250 && G >= 245) { bot = y; break; } }
      if (!top || bot - top < 380) return null;
      const box = document.getElementById('box'); box.style.top = top + 'px'; box.style.height = (bot - top + 1) + 'px'; box.style.visibility = 'visible';
      /* a fact longer than the row: shrink that row's text until it fits on one line */
      const tight = [];
      box.querySelectorAll('.r .t').forEach((t, i) => { let f = 27.5; while (t.scrollWidth > t.clientWidth + 1 && f > 21) { f -= 0.5; t.style.fontSize = f + 'px'; } if (t.scrollWidth > t.clientWidth + 1) tight.push(i + 1); else if (f < 27.5) tight.push((i + 1) + '@' + f); });
      return { top, bot, tight };
    });
    if (!r) { console.log('FAIL', id, 'NEET box not found'); bad++; continue; }
    await p.screenshot({ path: path.join(ROOT, 'important-cards', id + '.jpg'), type: 'jpeg', quality: 88 });
    console.log(id, 'box', r.top + '-' + r.bot, r.tight.length ? 'shrunk rows: ' + r.tight.join(', ') : '');
  }
  fs.rmSync(tmp, { force: true });
  await b.close(); srv.close();
  if (bad) process.exitCode = 1;
})();
