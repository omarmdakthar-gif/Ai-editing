#!/usr/bin/env python3
"""Replace the opening (everything before 'ஆமா!') with the calmer one-sentence hook, then the caller re-runs speedup.py."""
import json
import numpy as np, soundfile as sf
from pathlib import Path
P = Path(__file__).resolve().parent / 'work'
x, sr = sf.read(P / 'vo_tight_120_prehook2.wav'); a = json.load(open(P / 'vo_tight_align_120_prehook2.json'))
y, _ = sf.read(P / 'hook2_tight.wav'); b = json.load(open(P / 'hook2_tight_align.json'))
ca, sa, ea = a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']
ci = ''.join(ca).index('ஆமா!')
t1 = sa[ci] - 0.04
h1 = min(len(y) / sr, b['character_end_times_seconds'][-1] + 0.05)
hook = y[:int(h1 * sr)].copy(); f = int(0.006 * sr); hook[-f:] *= np.linspace(1, 0, f)
gap = np.zeros(int(0.16 * sr))
out = np.concatenate([hook, gap, x[int(t1 * sr):]])
shift = h1 + 0.16 - t1
chars = b['characters'] + [' '] + ca[ci:]
st = b['character_start_times_seconds'] + [h1] + [round(t + shift, 3) for t in sa[ci:]]
en = b['character_end_times_seconds'] + [h1] + [round(t + shift, 3) for t in ea[ci:]]
sf.write(P / 'vo_tight_120.wav', out, sr)
json.dump({'characters': chars, 'character_start_times_seconds': st, 'character_end_times_seconds': en}, open(P / 'vo_tight_align_120.json', 'w'), ensure_ascii=False)
print('shift', round(shift, 2), 'len', round(len(out) / sr, 2))
