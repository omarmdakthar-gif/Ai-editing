#!/usr/bin/env python3
"""Concatenate segment takes (mp3 + alignment) with gaps. usage: splice.py out seg:gap ..."""
import json, subprocess, sys
import numpy as np, soundfile as sf
from pathlib import Path
W = Path(__file__).resolve().parent / 'work'
out = sys.argv[1]
audio, chars, st, en, t = [], [], [], [], 0.0
for spec in sys.argv[2:]:
    name, gap = spec.split(':')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(W / f'{name}.mp3'), '-ac', '1', '-ar', '48000', str(W / f'{name}.wav')], check=True)
    x, sr = sf.read(W / f'{name}.wav')
    a = json.load(open(W / f'{name}_align.json'))
    if chars: chars.append(' '); st.append(t); en.append(t)
    chars += a['characters']; st += [s + t for s in a['character_start_times_seconds']]; en += [e + t for e in a['character_end_times_seconds']]
    audio.append(x); t += len(x) / sr
    g = np.zeros(int(float(gap) * sr)); audio.append(g); t += len(g) / sr
sf.write(W / f'{out}.wav', np.concatenate(audio), 48000)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(W / f'{out}.wav'), '-b:a', '256k', str(W / f'{out}.mp3')], check=True)
json.dump({'characters': chars, 'character_start_times_seconds': st, 'character_end_times_seconds': en}, open(W / f'{out}_align.json', 'w'), ensure_ascii=False)
print(out, round(t, 2))
