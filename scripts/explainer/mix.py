#!/usr/bin/env python3
"""Soundtrack for a BAIO chapter explainer: soft music bed + whoosh at each section + the voice clips at their beats.
python3 mix.py <events.json> <out.wav>
events.json = {"dur": s, "sections": [t...], "beats": [t...], "voice": [path-or-null per beat]}"""
import json, subprocess, sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR = 44100
ev = json.load(open(sys.argv[1])); dur = ev['dur']; N = int(SR * (dur + 1))
mus = np.zeros(N); fx = np.zeros(N); vo = np.zeros(N); rng = np.random.default_rng(3)
def lp(x, f): b, a = butter(2, f / (SR / 2)); return lfilter(b, a, x)
def hp(x, f): b, a = butter(2, f / (SR / 2), 'high'); return lfilter(b, a, x)
def add(buf, t, sig, g=1.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if 0 <= i < N: buf[i:j] += g * sig[:j - i]
def note(m): return 440 * 2 ** ((m - 69) / 12)
def pad(freqs, d):
    n = int(d * SR); t = np.arange(n) / SR; e = np.minimum(1, t / .8) * np.minimum(1, (d - t) / .8)
    s = sum(np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t + .3) for f in freqs)
    return lp(s, 1800) * e / len(freqs)
def kick():
    n = int(.3 * SR); t = np.arange(n) / SR; f = 48 + 100 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .1)
def hat():
    n = int(.05 * SR); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 7000) * np.exp(-t / .012) * .35
def whoosh(d=.8):
    n = int(d * SR); x = np.linspace(0, 1, n); return lp(hp(rng.standard_normal(n), 600), 4000) * np.sin(np.pi * x) ** 2 * .5
def pop():
    n = int(.1 * SR); t = np.arange(n) / SR; f = 1100 * np.exp(-t * 20) + 400; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .03)
# 88 bpm lo-fi bed: Am7 - Fmaj7 - C - G, one chord per bar
BPM = 88; beat = 60 / BPM; bar = 4 * beat
chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]]
t = 0.0; k = 0
while t < dur:
    add(mus, t, pad([note(m) for m in chords[k % 4]], bar + .9), .22)
    add(mus, t, pad([note(chords[k % 4][0] - 12)], bar), .25)
    for b in range(4):
        tb = t + b * beat
        if b in (0, 2): add(mus, tb, kick(), .35)
        add(mus, tb + beat / 2, hat(), .5)
    t += bar; k += 1
for s in ev['sections'][1:]: add(fx, s - .45, whoosh(), .5)
for b in ev['beats']: add(fx, b, pop(), .08)
for t0, f in zip(ev['beats'], ev['voice']):
    if not f: continue
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
    add(vo, t0 + .12, np.frombuffer(raw, np.int16).astype(np.float64) / 32768, 1.0)
# duck the music under the voice
env = np.abs(vo); env = lp(env, 4) if env.any() else env
duck = 1 - np.clip(env * 6, 0, .7)
out = mus * duck * .55 + fx + vo * .95
fade = int(1.2 * SR); out[-fade:] *= np.linspace(1, 0, fade)
out = out / max(1e-9, np.abs(out).max()) * .92
wavfile.write(sys.argv[2], SR, (out * 32767).astype(np.int16))
print('mixed', sys.argv[2], round(dur, 1), 's', 'voice clips:', sum(1 for f in ev['voice'] if f))
