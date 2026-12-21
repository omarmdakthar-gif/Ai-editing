#!/usr/bin/env python3
"""Expressive take. usage: gen_vo2.py <name> <text file> <seed>"""
import os, base64, json, sys, requests
from pathlib import Path
P = Path(__file__).resolve().parent
name, tf, seed = sys.argv[1], sys.argv[2], int(sys.argv[3])
v = json.load(open(P / 'voice.json'))
body = {'text': (P / tf).read_text().strip(), 'model_id': v['model_id'], 'language_code': os.environ.get("LANG_CODE", v["language_code"]),
        'voice_settings': {'stability': float(__import__('os').environ.get('STAB', 0.28)), 'similarity_boost': 0.85, 'style': float(__import__('os').environ.get('STYLE', 0.65)), 'use_speaker_boost': True, 'speed': 1.2}, 'seed': seed}
r = requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{v['voice_id']}/with-timestamps?output_format=mp3_44100_192",
                  headers={'xi-api-key': 'proxy-injected', 'Content-Type': 'application/json'}, json=body, timeout=300)
if r.status_code != 200: print(r.status_code, r.text[:500]); sys.exit(1)
d = r.json()
(P / f'work/{name}.mp3').write_bytes(base64.b64decode(d['audio_base64']))
json.dump(d['alignment'], open(P / f'work/{name}_align.json', 'w'), ensure_ascii=False)
print(name, 'ok', d['alignment']['character_end_times_seconds'][-1])
