#!/usr/bin/env python3
"""Replace the "என்... Vasool Raja-வும் தான் golden visa வெச்சிருக்காரு!" line in the tight VO with a separately generated line."""
import json, re
import numpy as np, soundfile as sf
from pathlib import Path
P = Path(__file__).resolve().parent / 'work'
x, sr = sf.read(P / 'vo_tight_pre_even.wav'); a = json.load(open(P / 'vo_tight_align_pre_even.json'))
y, sr2 = sf.read(P / 'line_tight.wav'); b = json.load(open(P / 'line_tight_align.json'))
assert sr == sr2
ca, sa, ea = a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']
ta = ''.join(ca)
ci0 = ta.index('[excited] என்...')
k = ta.index('Vasool'); ci1 = ta.index('வெச்சிருக்காரு!', k) + len('வெச்சிருக்காரு!')
t0 = ea[ci0 - 2] + 0.06            # just after the previous line
t1 = ea[ci1 - 1] + 0.02
cb, sb, eb = b['characters'], b['character_start_times_seconds'], b['character_end_times_seconds']
tb = ''.join(cb)
bi0 = tb.index('EVEN')
l0 = max(0.0, sb[bi0] - 0.04); l1 = min(len(y) / sr, eb[-1] + 0.05)
seg = y[int(l0 * sr):int(l1 * sr)]
f = int(0.006 * sr); seg = seg.copy(); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
out = np.concatenate([x[:int(t0 * sr)], seg, x[int(t1 * sr):]])
delta = (len(seg) / sr) - (t1 - t0)
off = t0 - l0
chars = ca[:ci0] + cb[bi0:] + [' '] + ca[ci1 + 1:] if ca[ci1:ci1 + 1] == [' '] else ca[:ci0] + cb[bi0:] + ca[ci1:]
nst = sa[:ci0] + [round(s + off, 3) for s in sb[bi0:]]
nen = ea[:ci0] + [round(e + off, 3) for e in eb[bi0:]]
rest_s = sa[ci1:] if len(chars) == ci0 + len(cb) - bi0 + len(ca) - ci1 else sa[ci1:]
tail = ca[ci1:]
chars = ca[:ci0] + cb[bi0:] + tail
nst += [round(s + delta, 3) for s in sa[ci1:]]
nen += [round(e + delta, 3) for e in ea[ci1:]]
sf.write(P / 'vo_tight.wav', out, sr)
json.dump({'characters': chars, 'character_start_times_seconds': nst, 'character_end_times_seconds': nen}, open(P / 'vo_tight_align.json', 'w'), ensure_ascii=False)
print('delta', round(delta, 2), 'new len', round(len(out) / sr, 2))
