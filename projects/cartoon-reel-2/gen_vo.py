#!/usr/bin/env python3
"""Generate the voiceover with the cloned voice. usage: gen_vo.py <name> <seed>"""
import base64, json, sys, requests
from pathlib import Path
P = Path(__file__).resolve().parent
name, seed = sys.argv[1], int(sys.argv[2])
v = json.load(open(P / 'voice.json'))
body = {'text': (P / 'work/vo_text.txt').read_text().strip(), 'model_id': v['model_id'], 'language_code': v['language_code'],
        'voice_settings': {'stability': 0.35, 'similarity_boost': 0.85, 'style': 0.45, 'use_speaker_boost': True, 'speed': 1.12}, 'seed': seed}
r = requests.post(f"https://api.elevenlabs.io/v1/text-to-speech/{v['voice_id']}/with-timestamps?output_format=mp3_44100_192",
                  headers={'xi-api-key': 'proxy-injected', 'Content-Type': 'application/json'}, json=body, timeout=300)
r.raise_for_status()
d = r.json()
(P / f'work/{name}.mp3').write_bytes(base64.b64decode(d['audio_base64']))
json.dump(d['alignment'], open(P / f'work/{name}_align.json', 'w'), ensure_ascii=False)
print('ok', d['alignment']['character_end_times_seconds'][-1])
