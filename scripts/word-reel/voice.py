#!/usr/bin/env python3
"""Make the voice-over clips for a word reel with Kokoro (open-source TTS, runs offline on CPU).
python3 scripts/word-reel/voice.py <id> [voice] [speed]       e.g. pu1-ch4-animal-kingdom hm_omega 1.08
The .vo.js file may set lang (default 'hi'; 'en-us' for English) and voice (default hm_omega).
Needs: pip install kokoro-onnx soundfile, and the model files kokoro-v1.0.onnx + voices-v1.0.bin
(github.com/thewh1teagle/kokoro-onnx releases, tag model-files-v1.0) in $KOKORO_DIR (default ~/.cache/kokoro).
Reads data/<id>.vo.js and writes voice/<id>/sSS-NN.wav plus voice/<id>/manifest.json:
[[{"f": file, "dur": seconds}, ...] per section]. Sections: hook, each group (word, rows..., chip?), drill (intro, q1, a1, ...), cheat, outro."""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
HERE = os.path.dirname(os.path.abspath(__file__))
rid = sys.argv[1]
kd = os.environ.get('KOKORO_DIR', os.path.expanduser('~/.cache/kokoro'))
vo = json.loads(subprocess.check_output(['node', '-e', f"process.stdout.write(JSON.stringify(require({json.dumps(os.path.join(HERE, 'data', rid + '.vo.js'))})))"]))
lang = vo.get('lang', 'hi'); voice = sys.argv[2] if len(sys.argv) > 2 else vo.get('voice', 'hm_omega'); speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
secs = [[vo['hook']]] + [[g['w']] + g['r'] + ([g['c']] if g.get('c') else []) for g in vo['groups']]
secs.append([vo['drill']['i']] + [x for qa in vo['drill']['q'] for x in qa]); secs += [[vo['cheat']], [vo['outro']]]
k = Kokoro(os.path.join(kd, 'kokoro-v1.0.onnx'), os.path.join(kd, 'voices-v1.0.bin'))
out = os.path.join(HERE, 'voice', rid); os.makedirs(out, exist_ok=True); man = []
for si, lines in enumerate(secs):
    row = []
    for li, txt in enumerate(lines):
        ph = re.sub(r'\((en|hi)\)', '', k.tokenizer.phonemize(txt, lang))  # espeak marks language switches; Kokoro must not read them
        s, sr = k.create(ph, voice=voice, speed=speed, lang=lang, is_phonemes=True)
        f = os.path.join(out, f's{si:02d}-{li:02d}.wav'); sf.write(f, s, sr); row.append({'f': os.path.relpath(f, HERE), 'dur': round(len(s) / sr, 3)})
    man.append(row); print(si, len(lines), round(sum(r['dur'] for r in row), 1), 's')
json.dump(man, open(os.path.join(out, 'manifest.json'), 'w'), indent=1)
print('total', round(sum(r['dur'] for row in man for r in row), 1), 's,', voice)
