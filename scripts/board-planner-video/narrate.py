#!/usr/bin/env python3
"""Narration for the Board Exam Planner video: one Kokoro line per scene (offline, sherpa-onnx), then
timeline.json (start / duration of every scene) + voice.wav. Usage: TTS_DIR=/tmp/tts python3 narrate.py <out-dir>"""
import json, os, re, subprocess, sys, wave, struct, concurrent.futures as cf
HERE = os.path.dirname(os.path.abspath(__file__))
TTS = os.environ.get('TTS_DIR', '/tmp/tts')
BIN = f'{TTS}/sherpa-onnx-v1.12.15-linux-x64-shared/bin/sherpa-onnx-offline-tts'
K = f'{TTS}/kokoro-multi-lang-v1_0'
ENV = dict(os.environ, LD_LIBRARY_PATH=f'{TTS}/sherpa-onnx-v1.12.15-linux-x64-shared/lib')
SID = 26            # bm_george, the "Narendra Sir" voice of the BAIO podcasts
LEAD, GAP, TAIL = 0.7, 0.75, 1.8
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)

scenes = json.loads(subprocess.check_output(['node', '-e', "global.window={};require(%r);console.log(JSON.stringify(window.SCENES))" % os.path.join(HERE, 'scenes.js')], text=True))

def speakable(t):
    t = t.replace('’', "'")
    for a, b in [('II PUC', 'Second P U C'), ('I PUC', 'First P U C'), ('MCQs', 'M C Qs'), ('NCERT', 'N C E R T'), ('BAIO', 'Bio'), (' PU ', ' P U '), ('HOTS', 'hots'), ('PDF', 'P D F'), ('2026 27', '2026 to 27')]:
        t = t.replace(a, b)
    return t

def synth(i):
    out = os.path.join(OUT, 'l%02d.wav' % i)
    if not (os.path.exists(out) and os.path.getsize(out) > 1000):
        subprocess.run([BIN, f'--kokoro-model={K}/model.onnx', f'--kokoro-voices={K}/voices.bin', f'--kokoro-tokens={K}/tokens.txt',
                        f'--kokoro-data-dir={K}/espeak-ng-data', f'--kokoro-lexicon={K}/lexicon-us-en.txt', '--kokoro-lang=en',
                        '--num-threads=1', f'--sid={SID}', '--kokoro-length-scale=1.04', f'--output-filename={out}', speakable(scenes[i]['say'])],
                       env=ENV, check=True, capture_output=True)
    return out

with cf.ThreadPoolExecutor(4) as ex: files = list(ex.map(synth, range(len(scenes))))
rate = None; pcm = bytearray(); t = 0.0; tl = []
def silence(sec): return b'\x00\x00' * int(rate * sec)
for i, f in enumerate(files):
    with wave.open(f) as w:
        rate = rate or w.getframerate(); assert w.getframerate() == rate and w.getsampwidth() == 2 and w.getnchannels() == 1
        data = w.readframes(w.getnframes()); dur = w.getnframes() / rate
    if i == 0: pcm += silence(LEAD); t = LEAD
    start = t; pcm += data; t += dur
    pad = TAIL if i == len(files) - 1 else GAP
    pcm += silence(pad); t += pad
    tl.append({'id': scenes[i]['id'], 'start': round(start - (LEAD if i == 0 else 0), 3), 'speech': round(dur, 3), 'end': round(t, 3)})
with wave.open(os.path.join(OUT, 'voice.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(bytes(pcm))
json.dump({'dur': round(t, 3), 'scenes': tl}, open(os.path.join(OUT, 'timeline.json'), 'w'), indent=1)
print('total %.1fs' % t); [print(s['id'], s['start'], s['end']) for s in tl]
