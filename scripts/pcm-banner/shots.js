/* Phone screenshots for the PCM update banner (PCM hub + translated chapters).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/pcm-banner/shots.js  → scripts/pcm-banner/shot-<name>.png */
const { chromium } = require('playwright'); const path = require('path');
const SHOTS = [
  ['hub-pu1', 'pcm.html#pu1', 'en'],
  ['phy-kn', 'pu1-phy-ch2.html', 'kn'],
  ['mat-hi', 'pu1-mat-ch3.html', 'hi'],
];
(async () => { const srv = require('../pu1-ch12/serve.js')(); const b = await chromium.launch();
  for (const [name, page, lang] of SHOTS) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2 });
    await ctx.addInitScript(l => { try { localStorage.setItem('baio_lang', l); localStorage.setItem('baio_theme', 'light'); } catch (e) {} }, lang);
    await ctx.route(/^https?:\/\/(?!localhost|127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
    const p = await ctx.newPage();
    await p.goto(srv.url + page); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
    await p.addStyleTag({ content: '.faq-chat-btn{display:none!important}' });
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, 'shot-' + name + '.png') });
    await ctx.close(); console.log('shot', name);
  }
  await b.close(); srv.close(); })();
