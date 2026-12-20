/* Render a BAIO screen-demo promo (stage.html + <id>.js) to MP4 (1080x1920, 30 fps) + cover.
   node scripts/promo/render.js pyq-analysis [outDir]      (needs: python3 -m http.server 8785 from the repo root)
   Voice: one clip per beat in scripts/promo/voice/<id>/b00.mp3 … (ElevenLabs; gitignored, backed up in BAIO-Media).
   Beat timing then follows the clips; without them the timing is estimated and the video has music only (preview).
   Soundtrack: scripts/explainer/mix.py (music bed + whoosh per page change + voice), music from scripts/explainer/music/. */
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), path = require('path');
const id = process.argv[2] || 'pyq-analysis', OUT = process.argv[3] || path.join(__dirname, 'out'); fs.mkdirSync(OUT, { recursive: true });
const VD = path.join(__dirname, 'voice', id), MUS = path.join(__dirname, '..', 'explainer', 'music'), TMP = fs.mkdtempSync('/tmp/promo-');
const GAP = 0.45, END_HOLD = 2.2;
function clip(i) { for (const e of ['mp3', 'wav', 'm4a']) { const f = path.join(VD, 'b' + String(i).padStart(2, '0') + '.' + e); if (fs.existsSync(f)) return f; } return null; }
function music() { for (const n of ['promo-' + id, 'default']) for (const e of ['mp3', 'wav', 'm4a']) { const f = path.join(MUS, n + '.' + e); if (fs.existsSync(f)) return f; } return null; }
function len(f) { return +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim(); }
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('page error:', e.message));
  const sm = /stage:\s*'(\w+)'/.exec(fs.readFileSync(path.join(__dirname, id + '.js'), 'utf8'));   // stage:'app' → app-stage.html, 'data' → data-stage.html
  const url = `http://127.0.0.1:8785/scripts/promo/${sm ? sm[1] + '-stage' : 'stage'}.html?c=${id}`;
  await p.goto(url); const n = await p.evaluate(() => BEATS.length);
  const clips = [...Array(n).keys()].map(clip), voiced = clips.every(Boolean);
  if (voiced) {
    const tl = clips.map(f => len(f) + GAP); tl[n - 1] += END_HOLD;   // let the end card breathe after the last line
    await p.addInitScript(tl => { window.TIMELINE = tl; }, tl); await p.goto(url);
  } else if (clips.some(Boolean)) console.log('some voice clips missing: rendering with estimated timing');
  await p.waitForFunction(() => READY, null, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
  const info = await p.evaluate(() => ({ dur: DUR, beats: BEATS.map(b => b.t), sections: SECTION_STARTS, out: PROMO.out, cover: PROMO.cover }));
  const name = info.out + (voiced ? '' : '-preview'), ev = path.join(TMP, 'ev.json'), wav = path.join(TMP, 'mix.wav');
  fs.writeFileSync(ev, JSON.stringify({ ...info, voice: voiced ? clips : clips.map(() => null), music: music() }));
  execFileSync('python3', [path.join(__dirname, '..', 'explainer', 'mix.py'), ev, wav], { stdio: 'inherit' });
  const FPS = 30, N = Math.ceil(info.dur * FPS);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', path.join(OUT, name + '.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const coverF = info.cover != null ? Math.round(info.cover * FPS) : -1;   // the app stage keeps state, so its cover is taken on the way
  for (let i = 0; i < N; i++) { await p.evaluate(t => frame(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 88 }); if (i === coverF) fs.writeFileSync(path.join(OUT, name + '-cover.jpg'), buf); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (i % 600 === 0) console.log(`${name} ${i}/${N}`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  if (coverF < 0) await p.evaluate(t => frame(t), info.beats[4] + 5.2), await p.screenshot({ path: path.join(OUT, name + '-cover.jpg'), type: 'jpeg', quality: 85 });
  console.log('done', name, info.dur.toFixed(1) + 's', voiced ? 'with voice' : 'no voice (preview)'); await b.close();
})();
