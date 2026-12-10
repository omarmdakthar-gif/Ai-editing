#!/usr/bin/env python3
"""Extra synthesized SFX for the licence reel (no licences to check). usage: make_sfx2.py <out dir>"""
import sys
from pathlib import Path
import numpy as np, soundfile as sf
SR = 48000
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
t_ = lambda d: np.linspace(0, d, int(SR * d), endpoint=False)

def env(x, a=0.01, r=0.05):
    e = np.ones_like(x); A, R = int(SR * a), int(SR * r)
    e[:A] = np.linspace(0, 1, A); e[-R:] = np.linspace(1, 0, R); return x * e

def brass(f0, f1, d, vib=0.0):
    t = t_(d); f = np.linspace(f0, f1, len(t)) * (1 + vib * np.sin(2 * np.pi * 6 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    return env(sum(np.sin(k * ph) / k ** 0.9 for k in range(1, 8)), 0.02, 0.08)

def norm(x, p=0.8): return x / (np.abs(x).max() + 1e-9) * p

# sad trombone: wah wah wah wahhh
tb = np.concatenate([brass(311, 294, 0.32), brass(294, 277, 0.32), brass(277, 262, 0.32), brass(262, 247, 1.0, vib=0.03)])
sf.write(out / 'trombone.wav', norm(tb, 0.7), SR)
# ta-da fanfare
td = np.concatenate([brass(523, 523, 0.12), np.zeros(int(SR * 0.03)), brass(784, 784, 0.7, vib=0.01)])
td2 = np.concatenate([np.zeros(int(SR * 0.15)), brass(659, 659, 0.7, vib=0.01)])
td = td + np.pad(td2, (0, len(td) - len(td2))) * 0.7
sf.write(out / 'tada.wav', norm(td, 0.7), SR)
# car horn (two-tone)
t = t_(0.45)
h = sum(np.sign(np.sin(2 * np.pi * f * t)) for f in (400, 500)) * 0.5
sf.write(out / 'honk.wav', norm(env(h, 0.01, 0.05), 0.45), SR)
# plane fly-by rumble
t = t_(2.2); n = np.random.default_rng(3).standard_normal(len(t))
from scipy.signal import butter, sosfilt
r = sosfilt(butter(2, 500, fs=SR, output='sos'), n) * np.sin(np.pi * t / 2.2) ** 2
sf.write(out / 'plane.wav', norm(r, 0.6), SR)
# cha-ching / sparkle card
t = t_(0.8)
c = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 6) for f in (2093, 2637, 3136))
sf.write(out / 'ching.wav', norm(c, 0.6), SR)
print('ok')
