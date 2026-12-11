#!/usr/bin/env python3
"""Build GoldenReel props from the tightened voiceover. Run: python projects/cartoon-reel-3/build_edit.py"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
R1 = ROOT / 'projects/cartoon-reel-1/work'
PUB = ROOT / 'tools/remotion/public/cartoon3'
PUB.mkdir(parents=True, exist_ok=True)
FPS = 30
VO = 'vo_tight'
al = json.load(open(P / f'work/{VO}_align.json'))
text = ''.join(al['characters'])
st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
words = [(m.group(), st[m.start()], en[m.end() - 1]) for m in re.finditer(r'\S+', text)]


def at(n, occ=1):
    k = 0
    for w, s, e in words:
        if w.startswith(n):
            k += 1
            if k == occ:
                return round(s, 2)
    raise KeyError(n)


dur = round(words[-1][2] + 1.3, 2)
T = {
    'maaran': at('Doctor'), 'vasool': at('என்'), 'v1': at('golden', 1), 'v2': at('golden', 2), 'v3': at('golden', 3),
    'aama': at('ஆமா'), 'kodi': at('அஞ்சு', 1), 'property1': at('property', 1), 'golden1': at('golden', 4),
    'but1': at('But', 1), 'seven': at('seven'), 'rupee': at('one', 1),
    'c1': at('Number', 1), 'c1q': at('UAE-ஓட'), 'c2': at('Number', 2), 'c2q': at('university'), 'c2r': at('UAE-ல', 1),
    'c3': at('Number', 3), 'c3q': at('work'), 'many': at('இந்த', 2), 'gamers': at('gamers'), 'film': at('film'),
    'creators': at('content'), 'athletes': at('athletes'), 'extra': at('extraordinary'),
    'routes': at('So'), 'castBack': round(at('But', 2) - 0.1, 2), 'talent': at('talent'), 'skill': at('skill,'), 'innovation': at('innovation'), 'toppro': at('உலகத்தோட'),
    'but3': at('But', 3), 'kodi2': at('அஞ்சு', 2), 'downpay': at('downpayment'), 'golden9': at('immediately'),
    'share': at('உங்க', 4), 'shareW': at('share'), 'cta': at('நீங்க', 6), 'number': at('number'), 'free': at('free'),
}

CAP = [
    (0.0, 'Scientist Vaseegaran has a Dubai Golden Visa.', ['Golden', 'Visa.']),
    (T['maaran'], 'Doctor Maaran has one too.', ['Maaran']),
    (T['vasool'], 'And my Vasool Raja has a Golden Visa as well!', ['Vasool', 'Raja']),
    (T['aama'], 'Yes… everyone thinks', []),
    (T['kodi'], 'you only get a Golden Visa by buying a ₹5 crore property.', ['₹5', 'crore']),
    (T['but1'], 'But if you fall into these 7 categories,', ['7', 'categories,']),
    (T['rupee'], 'without investing a single rupee,', ['single', 'rupee,']),
    (at('golden', 5), 'you get a Golden Visa.', ['Golden', 'Visa.']),
    (T['c1'], 'Number one:', ['one:']),
    (at('நீங்க', 2), 'If you’re a skilled doctor,', ['doctor,']),
    (at('surgeon'), 'surgeon or medical specialist', ['surgeon']),
    (T['c1q'], 'and meet the UAE’s qualifications,', ['qualifications,']),
    (at('you', 1), 'you can apply for a Golden Visa.', ['apply']),
    (T['c2'], 'Number two:', ['two:']),
    (at('நீங்க', 3), 'If you’re an outstanding student', ['outstanding']),
    (T['c2q'], 'and a university topper,', ['university', 'topper,']),
    (T['c2r'], 'to continue your career in the UAE', ['career']),
    (at('golden', 7), 'you get a Golden Visa.', ['Golden', 'Visa.']),
    (T['c3'], 'Number three:', ['three:']),
    (at('If'), 'If you’re a scientist or researcher', ['scientist', 'researcher']),
    (at('உங்க', 2), 'and the UAE government', []),
    (at('scientific'), 'or scientific councils recognise your work,', ['recognise']),
    (at('you', 3), 'you qualify for the Golden Visa.', ['qualify']),
    (T['many'], 'Likewise, gamers, filmmakers,', ['gamers,', 'filmmakers,']),
    (T['creators'], 'content creators, athletes —', ['creators,', 'athletes']),
    (at('எல்லாரும்', 2), 'anyone extraordinary in their field', ['extraordinary']),
    (at('golden', 9), 'can apply for a Golden Visa.', ['Golden', 'Visa.']),
    (T['routes'], 'So buying property is just one way', ['one', 'way']),
    (at('But', 2), 'The UAE values your', []),
    (T['talent'], 'talent, skill and innovation,', ['talent,', 'skill', 'innovation,']),
    (T['toppro'], 'and motivates the world’s top professionals', ['top', 'professionals']),
    (at('Dubai-க்கு'), 'to move to Dubai.', ['Dubai.']),
    (T['but3'], 'And without these categories,', []),
    (at('நீங்க', 4), 'just complete the down payment', ['down', 'payment']),
    (T['kodi2'], 'on a ₹5 crore property in Dubai', ['₹5', 'crore']),
    (at('நீங்க', 5), 'and get a Golden Visa right away.', ['Golden', 'Visa']),
    (T['share'], 'If anyone in your friends or family could qualify,', ['friends', 'family']),
    (at('இந்த', 4), 'share this video with them.', ['share']),
    (T['cta'], 'Looking for a Golden Visa property in Dubai?', ['Golden', 'Visa']),
    (at('இந்த', 5), 'Contact me on this number —', ['Contact']),
    (T['free'] - 0.25, 'I’ll give you a free consultation.', ['free']),
]
captions = []
for i, (s, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.3
    captions.append({'start': round(s, 2), 'end': round(e, 2), 'text': t, 'hl': hl})

poses = [
    (0.0, 'idle'), (T['aama'], 'shrug'), (T['kodi'], 'point'), (T['but1'], 'fingerUp'), (T['rupee'], 'thumbsUp'),
    (T['c1'], 'fingerUp'), (T['c1'] + 0.6, 'showWallet'), (T['c2'], 'fingerUp'), (T['c2'] + 0.6, 'showWallet'),
    (T['c3'], 'fingerUp'), (T['c3'] + 0.6, 'showWallet'),
    (T['routes'], 'armsOpen'),
    (T['but3'], 'fingerUp'), (T['kodi2'], 'point'), (T['golden9'], 'thumbsUp'),
    (T['share'], 'point'), (T['shareW'], 'pointDown'), (T['cta'], 'armsOpen'), (T['number'], 'point'), (T['free'], 'thumbsUp'),
]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]
faces = [(0.0, 'happy'), (T['aama'], 'thinking'), (T['but1'], 'excited'), (T['c1'], 'happy'), (T['many'], 'excited'),
         (T['routes'], 'happy'), (T['golden9'], 'excited'), (T['share'], 'happy'), (T['free'], 'excited')]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]

sfx = [
    ('whoosh', 0.05, 0.5), ('pop', 0.15, 0.5), ('tada', T['v1'], 0.45),
    ('whoosh', T['maaran'] - 0.15, 0.5), ('tada', T['v2'], 0.45),
    ('whoosh', T['vasool'] - 0.15, 0.5), ('tada', T['v3'], 0.45),
    ('whoosh', T['aama'] - 0.15, 0.5), ('pop', T['kodi'], 0.5), ('pop', T['property1'], 0.5), ('shimmer', T['golden1'], 0.4),
    ('whoosh', T['but1'] - 0.1, 0.5), ('impact', T['seven'], 0.55), ('impact', T['rupee'], 0.5), ('ching', T['rupee'] + 0.1, 0.45),
    ('whoosh', T['c1'] - 0.15, 0.5), ('pop', T['c1'] + 0.6, 0.5), ('tick', T['c1q'], 0.5),
    ('whoosh', T['c2'] - 0.15, 0.5), ('pop', T['c2'] + 0.6, 0.5), ('tick', T['c2q'], 0.5),
    ('whoosh', T['c3'] - 0.15, 0.5), ('pop', T['c3'] + 0.6, 0.5), ('tick', T['c3q'], 0.5),
    ('whoosh', T['many'] - 0.15, 0.5), ('pop', T['gamers'], 0.5), ('pop', T['film'], 0.5), ('pop', T['creators'], 0.5), ('pop', T['athletes'], 0.5), ('shimmer', T['extra'], 0.4),
    ('whoosh', T['routes'] - 0.15, 0.5), ('impact', T['routes'] + 1.6, 0.45), ('whoosh', T['castBack'], 0.5), ('pop', T['castBack'] + 0.2, 0.45), ('pop', T['talent'], 0.5), ('pop', T['skill'], 0.5), ('pop', T['innovation'], 0.5), ('tada', T['toppro'], 0.45),
    ('whoosh', T['but3'] - 0.15, 0.5), ('pop', T['kodi2'], 0.5), ('tick', T['downpay'], 0.5), ('tada', T['golden9'], 0.45),
    ('whoosh', T['share'] - 0.15, 0.5), ('whoosh_soft', T['shareW'] - 0.5, 0.45),
    ('riser', T['cta'] - 1.0, 0.3), ('impact', T['cta'], 0.5), ('pop', T['number'], 0.5), ('shimmer', T['free'], 0.45),
]
SFX_GAIN = 0.5   # Omar: keep SFX at half volume, no buzzer
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * SFX_GAIN, 3)} for n, t, v in sfx]
punches = [T['v1'], T['aama'], T['seven'], T['rupee'], T['golden9'], T['cta']]

wav = P / 'work/vo_mono.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-ac', '1', '-ar', '16000', str(wav)], check=True)
x, sr = sf.read(wav)
hop = sr // FPS
amp = np.array([float(np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2))) if len(x[i * hop:(i + 1) * hop]) else 0.0 for i in range(int(dur * FPS))])
amp = np.convolve(np.clip(amp / (np.percentile(amp, 95) + 1e-9), 0, 1), np.ones(3) / 3, mode='same')
wav.unlink()

subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-b:a', '256k', str(PUB / 'vo.mp3')], check=True)
shutil.copy(R1 / 'dp.png', PUB / 'dp.png')
shutil.copy(R1 / 'head_thumbs.png', PUB / 'head_thumbs.png')
cast = []
for k, name, role in [('vaseegaran', 'Scientist Vaseegaran', 'scientist'), ('maaran', 'Doctor Maaran', 'doctor'), ('vasoolraja', 'Vasool Raja', 'student')]:
    shutil.copy(P / f'work/head_{k}.png', PUB / f'head_{k}.png')
    w, h = Image.open(P / f'work/head_{k}.png').size
    cast.append({'img': f'cartoon3/head_{k}.png', 'aspect': round(w / h, 3), 'name': name, 'role': role})
heads = {k: 'cartoon3/head_thumbs.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'happy']}
props = {
    'durationSeconds': dur, 'voice': 'cartoon3/vo.mp3', 'heads': heads, 'faces': faces, 'head': 'cartoon3/head_thumbs.png',
    'handle': '@omarakthar.in', 'name': 'Omar Akthar', 'dp': 'cartoon3/dp.png', 'title': 'Dubai Property Consultant',
    'phone': '+971 56 837 6676', 'cast': cast,
    'T': T, 'captions': captions, 'poses': poses, 'sounds': sounds, 'punches': [round(p, 2) for p in punches],
    'amp': [round(float(a), 3) for a in amp],
}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, T)
