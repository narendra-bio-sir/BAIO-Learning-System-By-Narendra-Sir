/* Render the "How to install the BAIO app" video guide (720x1280) from stage.html + the narration made by narrate.py.
   node scripts/install-video/shots.js                        (home-page screenshots for the mock screens)
   TTS_DIR=/tmp/tts python3 scripts/install-video/narrate.py <work>
   node scripts/install-video/render.js <work> [--preview]     → reels/guide-install-app.mp4 + -cover.jpg
   --preview: 2 frames per second, saves a still every 5 s into <work>/prev-*.jpg, no video. */
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs'), path = require('path');
const WORK = path.resolve(process.argv[2]), PREVIEW = process.argv.includes('--preview');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'reels', 'guide-install-app');
(async () => {
  const TL = JSON.parse(fs.readFileSync(path.join(WORK, 'timeline.json'), 'utf8'));
  const srv = require('../pu1-ch12/serve.js')();
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('console', m => { if (m.type() === 'error') console.log('  stage:', m.text()); });
  p.on('pageerror', e => console.log('  pageerror:', e.message));
  await p.route(/^https?:\/\/(?!localhost|127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
  await p.goto(srv.url + 'scripts/install-video/stage.html');
  await p.evaluate(() => window.ready()); await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600);
  await p.evaluate(tl => window.setTimeline(tl), TL);
  const FPS = PREVIEW ? 2 : 25, n = Math.ceil(TL.dur * FPS);
  let ff = null;
  if (!PREVIEW) ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', path.join(WORK, 'voice.wav'),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-shortest', '-movflags', '+faststart', OUT + '.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    const t = i / FPS;
    await p.evaluate(t => window.frame(t), t);
    if (PREVIEW) { if (i % (5 * FPS) === 0) await p.screenshot({ path: path.join(WORK, 'prev-' + String(Math.round(t)).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 70 }); continue; }
    const buf = await p.screenshot({ type: 'jpeg', quality: 88 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 500 === 0) console.log(`frame ${i}/${n}`);
  }
  if (ff) { ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
  await b.close();
  if (!PREVIEW) {
    /* cover: the title card */
    const b2 = await chromium.launch(), p2 = await b2.newPage({ viewport: { width: 720, height: 1280 } });
    await p2.route(/^https?:\/\/(?!localhost|127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)/, r => r.abort());
    await p2.goto(srv.url + 'scripts/install-video/stage.html'); await p2.evaluate(() => window.ready()); await p2.evaluate(() => document.fonts.ready); await p2.waitForTimeout(500);
    await p2.evaluate(tl => { window.setTimeline(tl); window.frame(0); }, TL);
    await p2.screenshot({ path: OUT + '-cover.jpg', type: 'jpeg', quality: 82 }); await b2.close();
  }
  srv.close(); console.log('done', TL.dur.toFixed(1) + 's');
})();
