/* BAIO Theme animated GIF (600x750) + MP4 (960x1200) from gif-stage.html: the real home page switching themes.
   NODE_PATH=/opt/node22/lib/node_modules node scripts/theme-banner/gif.js <work dir>  → assets/social/baio-theme.gif + .mp4 */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'assets', 'social'), WORK = path.resolve(process.argv[2] || '/tmp/baio-theme-gif');
(async () => {
  fs.rmSync(WORK, { recursive: true, force: true }); fs.mkdirSync(WORK, { recursive: true });
  const srv = require('../pu1-ch12/serve.js')(); const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 600, height: 750 }, deviceScaleFactor: 1.6 });
  await p.route(/^https?:\/\/(?!localhost|127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
  await p.goto(srv.url + 'scripts/theme-banner/gif-stage.html'); await p.evaluate(() => window.ready()); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const t0 = Date.now(); await p.evaluate(() => window.play()); const stamps = [];
  while (Date.now() - t0 < 10600) { const t = Date.now() - t0, f = path.join(WORK, 'f' + String(stamps.length).padStart(4, '0') + '.jpg');
    await p.screenshot({ path: f, type: 'jpeg', quality: 92 }); stamps.push([f, t]); }
  await b.close(); srv.close();
  /* concat list with each frame's real duration */
  let list = ''; stamps.forEach(([f, t], i) => { const d = ((i + 1 < stamps.length ? stamps[i + 1][1] : t + 80) - t) / 1000; list += `file '${f}'\nduration ${d.toFixed(3)}\n`; });
  list += `file '${stamps[stamps.length - 1][0]}'\n`; fs.writeFileSync(path.join(WORK, 'list.txt'), list);
  console.log('frames', stamps.length, 'avg fps', (stamps.length / 10.6).toFixed(1));
  const ff = a => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a], { stdio: 'inherit' });
  ff(['-f', 'concat', '-safe', '0', '-i', path.join(WORK, 'list.txt'), '-vf', 'fps=20,scale=960:1200:flags=lanczos', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '22', '-movflags', '+faststart', path.join(OUT, 'baio-theme.mp4')]);
  ff(['-f', 'concat', '-safe', '0', '-i', path.join(WORK, 'list.txt'), '-vf', 'fps=12,scale=600:750:flags=lanczos,split[a][b];[a]palettegen=max_colors=200:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', '-loop', '0', path.join(OUT, 'baio-theme.gif')]);
  for (const f of ['baio-theme.gif', 'baio-theme.mp4']) console.log(f, (fs.statSync(path.join(OUT, f)).size / 1e6).toFixed(2) + ' MB');
})();
