#!/usr/bin/env python3
"""Shrink every silent stretch (including pauses hidden inside aligned words) and remap the alignment.
usage: squeeze_silence.py <in.wav> <in_align.json> <out.wav> <out_align.json> [max_sil=0.07]"""
import json, sys
import numpy as np, soundfile as sf
src, ain, dst, aout = sys.argv[1:5]
MAX = float(sys.argv[5]) if len(sys.argv) > 5 else 0.07
x, sr = sf.read(src)
mono = x if x.ndim == 1 else x.mean(1)
hop = int(0.01 * sr)
rms = np.array([np.sqrt(np.mean(mono[i:i + hop] ** 2)) for i in range(0, len(mono), hop)])
thr = 0.03 * np.max(np.abs(mono))
sil = rms < thr
runs, i = [], 0
while i < len(sil):
    if sil[i]:
        j = i
        while j < len(sil) and sil[j]: j += 1
        if (j - i) * 0.01 > MAX: runs.append((i * hop, min(j * hop, len(mono))))
        i = j
    else: i += 1
keep = int(MAX * sr); fade = int(0.004 * sr)
out, mapping, pos, tnew = [], [], 0, 0
for a, b in runs:
    seg = x[pos:a]; out.append(seg); mapping.append((pos / sr, a / sr, tnew, tnew + len(seg) / sr)); tnew += len(seg) / sr
    h1, h2 = x[a:a + keep // 2].copy(), x[b - (keep - keep // 2):b].copy()
    if len(h1) > fade: h1[-fade:] = (h1[-fade:].T * np.linspace(1, 0, fade)).T
    if len(h2) > fade: h2[:fade] = (h2[:fade].T * np.linspace(0, 1, fade)).T
    out += [h1, h2]; mapping.append((a / sr, b / sr, tnew, tnew + (len(h1) + len(h2)) / sr)); tnew += (len(h1) + len(h2)) / sr
    pos = b
out.append(x[pos:]); mapping.append((pos / sr, len(x) / sr, tnew, tnew + (len(x) - pos) / sr))
y = np.concatenate(out); sf.write(dst, y, sr)
def remap(t):
    for o0, o1, n0, n1 in mapping:
        if o0 <= t <= o1: return n0 + (0 if o1 == o0 else (t - o0) / (o1 - o0)) * (n1 - n0)
    return mapping[-1][3]
al = json.load(open(ain))
json.dump({'characters': al['characters'], 'character_start_times_seconds': [round(remap(t), 3) for t in al['character_start_times_seconds']],
           'character_end_times_seconds': [round(remap(t), 3) for t in al['character_end_times_seconds']]}, open(aout, 'w'), ensure_ascii=False)
print('squeezed', len(runs), 'pauses:', round(len(x) / sr, 2), '->', round(len(y) / sr, 2))
