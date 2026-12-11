#!/usr/bin/env python3
"""Tighten an ElevenLabs take: shorten pauses, speed up slow words, then a gentle global speed-up.
Rewrites the character alignment so captions/animation stay in sync.

usage: vo_tighten.py <in.mp3> <in_align.json> <out.wav> <out_align.json>
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf

src, align_in, out_wav, align_out = sys.argv[1:5]
MAX_GAP = 0.10        # longest pause kept between words (s)
MAX_GAP_SENT = 0.16   # after a full stop
GLOBAL = 1.07         # overall tempo
SLOW_WORDS = {'UAE-ஓட': 1.3, 'UAE-ல': 1.3, 'UAE': 1.3, 'UAE,': 1.3}
PAUSE_AFTER = {'ஆமா...': 0.3, 'வெச்சிருக்காரு.': 0.22}

tmp = Path(tempfile.mkdtemp())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', '48000', str(tmp / 'in.wav')], check=True)
x, sr = sf.read(tmp / 'in.wav')
a = json.load(open(align_in))
chars, st, en = a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']
text = ''.join(chars)
SIL = 0.02 * np.max(np.abs(x))
words = [(m.group(), m.start(), m.end() - 1) for m in re.finditer(r'\S+', text)]

# pieces: (t0, t1, tempo). Words keep tempo 1 (or SLOW_WORDS), gaps get trimmed.
pieces = []
cursor = 0.0
for i, (w, c0, c1) in enumerate(words):
    ws, we = st[c0], en[c1]
    if i == 0:
        pieces.append((0.0, ws, None, min(ws, 0.05)))  # lead-in silence -> 50 ms
    nxt = st[words[i + 1][1]] if i + 1 < len(words) else len(x) / sr
    pieces.append((ws, we, SLOW_WORDS.get(w, 1.0), None))
    gap = nxt - we
    limit = PAUSE_AFTER.get(w, MAX_GAP_SENT if w.endswith(('.', '!', '?')) else MAX_GAP)
    if i + 1 < len(words):
        pieces.append((we, nxt, None, min(gap, limit)))
    else:
        pieces.append((we, min(nxt, we + 0.5), None, min(gap, 0.5)))

out = []
mapping = []  # (old_t0, old_t1, new_t0, new_t1)
t_new = 0.0
fade = int(0.004 * sr)
for t0, t1, tempo, keep in pieces:
    if t1 <= t0:
        continue
    seg = x[int(t0 * sr):int(t1 * sr)]
    if keep is not None:  # gap: keep the middle `keep` seconds worth (start + end halves)
        n = int(keep * sr)
        if len(seg) > n:
            mid = seg[n // 2:len(seg) - (n - n // 2)]
            # only drop the middle if it is really silent (alignment can be off by a few frames)
            if len(mid) and np.sqrt(np.mean(mid ** 2)) < SIL and np.max(np.abs(mid)) < SIL * 6:
                p1, p2 = seg[:n // 2].copy(), seg[len(seg) - (n - n // 2):].copy()
                f = min(fade, len(p1), len(p2))
                if f:
                    p1[-f:] *= np.linspace(1, 0, f); p2[:f] *= np.linspace(0, 1, f)
                seg = np.concatenate([p1, p2])
    elif tempo and tempo != 1.0 and len(seg) > sr * 0.05:
        sf.write(tmp / 'w.wav', seg, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp / 'w.wav'), '-af', f'rubberband=tempo={tempo}', str(tmp / 'w2.wav')], check=True)
        seg, _ = sf.read(tmp / 'w2.wav')
        seg = seg.copy()
        if len(seg) > 2 * fade:
            seg[:fade] *= np.linspace(0, 1, fade)
            seg[-fade:] *= np.linspace(1, 0, fade)
    dur = len(seg) / sr
    mapping.append((t0, t1, t_new, t_new + dur))
    t_new += dur
    out.append(seg)

y = np.concatenate(out)
sf.write(tmp / 'tight.wav', y, sr)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp / 'tight.wav'), '-af', f'rubberband=tempo={GLOBAL}', '-ar', '48000', out_wav], check=True)


def remap(t):
    for o0, o1, n0, n1 in mapping:
        if o0 <= t <= o1:
            k = 0 if o1 == o0 else (t - o0) / (o1 - o0)
            return (n0 + k * (n1 - n0)) / GLOBAL
    return mapping[-1][3] / GLOBAL if t > mapping[-1][1] else 0.0


a2 = {'characters': chars,
      'character_start_times_seconds': [round(remap(t), 3) for t in st],
      'character_end_times_seconds': [round(remap(t), 3) for t in en]}
json.dump(a2, open(align_out, 'w'), ensure_ascii=False)
print('old', round(len(x) / sr, 2), 'new', round(len(y) / sr / GLOBAL, 2))
