/* Renders the KCET 2027 dates banner (dark + light, 1080x1350) into the folder given as argv[2] (default: this folder).
   NODE_PATH=/opt/node22/lib/node_modules node scripts/kcet-2027-banner/render.js [outDir] */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), OUT = process.argv[2] || __dirname;
(async () => {
  const srv = await require(path.join(ROOT, 'scripts', 'pu1-ch12', 'serve.js'))();
  const b = await chromium.launch();
  for (const t of ['dark', 'light']) {
    const pg = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
    await pg.goto(srv.url + '/scripts/kcet-2027-banner/banner.html?t=' + t, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
    const info = await pg.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); return { prepBottom: Math.round(r('.prep').bottom), ctaTop: Math.round(r('.cta').top), footBottom: Math.round(r('.foot').bottom), daysRight: Math.round(r('.days').right), sirLeft: Math.round(r('.sirbox').left), tag: [Math.round(r('.tag').left), Math.round(r('.tag').top), Math.round(r('.tag').bottom)] }; });
    console.log(t, JSON.stringify(info));
    await pg.screenshot({ path: path.join(OUT, 'baio-kcet-2027-dates' + (t === 'light' ? '-light' : '') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close(); srv.close();
})();
