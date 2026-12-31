/* Render a BAIO word reel to MP4 (1080x1920, 30 fps) + cover JPG.
   node scripts/word-reel/render.js <id> [outDir] [--frames t1,t2,...]
   Serves the repo itself; no separate server needed. Default outDir: ../BAIO-Media/word-reels.
   Voice (optional): voice/<id>/manifest.json + clips from voice.py (one clip per line). Rows, questions and answers then
   appear as their line is spoken. Without it the reel has music + sound effects only.
   Soundtrack: scripts/explainer/mix.py (music bed from scripts/explainer/music/default.mp3 if present, whoosh per section, pop per row).
   --frames: only write still frames at the given seconds (for checking layout). */
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), path = require('path');
const serve = require('../pu1-ch12/serve.js');
const args = process.argv.slice(2), fi = args.indexOf('--frames'), FR = fi >= 0 ? args[fi + 1].split(',').map(Number) : null;
const pos = args.filter((a, i) => !a.startsWith('--') && (fi < 0 || i !== fi + 1));
const id = pos[0] || 'pu1-ch4-animal-kingdom', OUT = pos[1] || path.join(__dirname, '..', '..', '..', 'BAIO-Media', 'word-reels'); fs.mkdirSync(OUT, { recursive: true });
const VD = path.join(__dirname, 'voice', id), TMP = fs.mkdtempSync('/tmp/word-reel-');
const music = () => { const f = path.join(__dirname, '..', 'explainer', 'music', 'default.mp3'); return fs.existsSync(f) ? f : null; };
(async () => {
  const srv = await serve(); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const url = srv.url + '/scripts/word-reel/stage.html?c=' + id;
  const mf = path.join(VD, 'manifest.json'), man = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf)) : null;
  if (man) await p.addInitScript(vt => { window.VT = vt; }, man.map(r => r.map(c => c.dur)));
  await p.goto(url);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
  const info = await p.evaluate(() => ({ dur: DUR, beats: BEATS, sections: SECTION_STARTS, out: REEL.out }));
  if (FR) { for (const t of FR) { await p.evaluate(t => frame(t), t); await p.screenshot({ path: path.join(OUT, `frame-${t}.jpg`), type: 'jpeg', quality: 80 }); } console.log('frames', FR.join(','), 'of', info.dur.toFixed(1) + 's'); await b.close(); srv.close(); return; }
  const ev = path.join(TMP, 'ev.json'), wav = path.join(TMP, 'mix.wav'), vo = await p.evaluate(() => VOICE);
  /* mix.py puts a pop at every beat and a voice clip at beats that have one */
  const beats = man ? vo.map(v => v.t) : info.beats, voice = man ? vo.map(v => path.join(__dirname, man[v.s][v.j].f)) : [];
  fs.writeFileSync(ev, JSON.stringify({ dur: info.dur, sections: info.sections, beats, voice, music: music() }));
  execFileSync('python3', [path.join(__dirname, '..', 'explainer', 'mix.py'), ev, wav], { stdio: 'inherit' });
  const FPS = 30, N = Math.ceil(info.dur * FPS), mp4 = path.join(OUT, info.out + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) { await p.evaluate(t => frame(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 88 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); if (i % 900 === 0) console.log(`${info.out} ${i}/${N}`); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await p.evaluate(t => frame(t), 5.5); await p.screenshot({ path: path.join(OUT, info.out + '-cover.jpg'), type: 'jpeg', quality: 85 });
  console.log('done', mp4, info.dur.toFixed(1) + 's', man ? 'with voice' : 'music only'); await b.close(); srv.close();
})();
