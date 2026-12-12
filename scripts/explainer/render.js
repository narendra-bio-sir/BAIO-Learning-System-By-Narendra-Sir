/* Render a BAIO chapter explainer to MP4 (1080x1920, 30 fps) + cover.
   node scripts/explainer/render.js pu1-ch11 [outDir]      (needs: python3 -m http.server 8785 from the repo root)
   Voice: put one clip per beat in scripts/explainer/voice/<id>/b00.mp3, b01.mp3 … (ElevenLabs). Beat timing then follows
   the clips; without them the timing is estimated and the video has music only (a silent preview).
   Music: scripts/explainer/music/<id>.mp3 if present, else music/default.mp3, else a synthesised lo-fi bed.
   --remix: keep the frames of an existing <out>.mp4 and only rebuild its soundtrack (fast; use after changing music). */
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), path = require('path');
const args = process.argv.slice(2), REMIX = args.includes('--remix'), pos = args.filter(a => a !== '--remix');
const id = pos[0] || 'pu1-ch11', OUT = pos[1] || path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const VD = path.join(__dirname, 'voice', id), TMP = fs.mkdtempSync('/tmp/explainer-');
function clip(i) { for (const e of ['mp3', 'wav', 'm4a']) { const f = path.join(VD, 'b' + String(i).padStart(2, '0') + '.' + e); if (fs.existsSync(f)) return f; } return null; }
function music() { for (const n of [id, 'default']) for (const e of ['mp3', 'wav', 'm4a']) { const f = path.join(__dirname, 'music', n + '.' + e); if (fs.existsSync(f)) return f; } return null; }
function len(f) { return +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim(); }
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const url = `http://127.0.0.1:8785/scripts/explainer/stage.html?c=${id}`;
  await p.goto(url); const n = await p.evaluate(() => BEATS.length);
  const clips = [...Array(n).keys()].map(clip), voiced = clips.every(Boolean);
  if (voiced) { const tl = clips.map(f => len(f) + 0.55); await p.addInitScript(tl => { window.TIMELINE = tl; }, tl); await p.goto(url); }
  else if (clips.some(Boolean)) console.log('some voice clips missing: rendering with estimated timing');
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
  const info = await p.evaluate(() => ({ dur: DUR, beats: BEATS.map(b => b.t), sections: SECTION_STARTS, out: EXPLAINER.out }));
  const name = info.out + (voiced ? '' : '-preview'), ev = path.join(TMP, 'ev.json'), wav = path.join(TMP, 'mix.wav');
  fs.writeFileSync(ev, JSON.stringify({ ...info, voice: voiced ? clips : clips.map(() => null), music: music() }));
  execFileSync('python3', [path.join(__dirname, 'mix.py'), ev, wav], { stdio: 'inherit' });
  if (REMIX) {
    const mp4 = path.join(OUT, name + '.mp4'), tmp = path.join(TMP, 'remix.mp4');
    if (!fs.existsSync(mp4)) throw new Error('--remix needs an existing ' + mp4);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', mp4, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', tmp]);
    fs.copyFileSync(tmp, mp4); console.log('remixed', name, info.dur.toFixed(1) + 's'); await b.close(); return;
  }
  const FPS = 30, N = Math.ceil(info.dur * FPS);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', path.join(OUT, name + '.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await p.evaluate(t => frame(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 88 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (i % 600 === 0) console.log(`${name} ${i}/${N}`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await p.evaluate(t => frame(t), info.beats[0] + 2.2); await p.screenshot({ path: path.join(OUT, name + '-cover.jpg'), type: 'jpeg', quality: 85 });
  console.log('done', name, info.dur.toFixed(1) + 's', voiced ? 'with voice' : 'no voice (preview)'); await b.close();
})();
