#!/usr/bin/env python3
"""Extra global tempo on the spliced tight VO (pitch kept), alignment rescaled. usage: speedup.py <factor>"""
import json, subprocess, sys
from pathlib import Path
P = Path(__file__).resolve().parent / 'work'
f = float(sys.argv[1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / 'vo_tight_120.wav'), '-af', f'rubberband=tempo={f}', '-ar', '48000', str(P / 'vo_tight.wav')], check=True)
a = json.load(open(P / 'vo_tight_align_120.json'))
for k in ('character_start_times_seconds', 'character_end_times_seconds'):
    a[k] = [round(t / f, 3) for t in a[k]]
json.dump(a, open(P / 'vo_tight_align.json', 'w'), ensure_ascii=False)
print('ok')
