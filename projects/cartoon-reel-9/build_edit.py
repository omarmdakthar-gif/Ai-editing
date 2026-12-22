#!/usr/bin/env python3
"""Build ArabReel props. Run: python projects/cartoon-reel-9/build_edit.py"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
R1 = ROOT / 'projects/cartoon-reel-1/work'
PUB = ROOT / 'tools/remotion/public/cartoon9'
PUB.mkdir(parents=True, exist_ok=True)
FPS = 30
VO = 'vo_t'
al = json.load(open(P / f'work/{VO}_align.json'))
text = ''.join(al['characters'])
st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
words = [(m.group(), st[m.start()], en[m.end() - 1]) for m in re.finditer(r'\S+', text) if not m.group().startswith('[')]


def at(n, occ=1):
    k = 0
    for w, s, e in words:
        if w.startswith(n):
            k += 1
            if k == occ:
                return round(s, 2)
    raise KeyError(n)


def after(n, t0):
    for w, s, e in words:
        if w.startswith(n) and s >= t0 - 0.01:
            return round(s, 2)
    raise KeyError((n, t0))


dur = round(words[-1][2] + 1.2, 2)
T = {'fake': at('ஏமாத்துறாங்க'), 'fact': at('In'), 'five': at('Five-star'), 'how': at('அப்போ'), 'y1999': at('nineteen'),
     'journo': at('British'), 'surprise': at('உள்ள'), 'rooms': at('normal'), 'duplex': at('ஒவ்வொரு'), 'floor': at('floor'),
     'butler': at('ஒவ்வொரு', 2), 'rolls': at('Airport-ல'), 'gold': at('Hotel-ஓட'), 'sqft': at('nineteen', 2), 'carat': at('carat'),
     'imagine': at('Imagine'), 'courts': at('basketball'), 'island': at('இருக்குறதே'), 'heli': at('Hotel-ல'), 'saw': at('இதெல்லாத்தையும்'),
     'notEnough': at('பத்தாது-னு,'), 'seven': at('seven-star', 4), 'personal': at('அது'), 'official': at('Official'),
     'world': at('ஆனா'), 'extra': at('Burj', 2), 'end': at('Five', 2)}
T['twoStars'] = at('ரெண்டு', 2)
CAP = [
    (0.0, 'If someone tells you Burj Al Arab is a 7-star hotel,', ['Burj', 'Al', 'Arab', '7-star']),
    (at('அவங்க'), 'they’re fooling you.', ['fooling']),
    (T['fact'], 'In fact, there’s no official 7-star hotel category.', ['no', 'official']),
    (T['five'], '5-star is the maximum in the conventional hotel rating system.', ['5-star', 'maximum']),
    (T['how'], 'So how did it get the name “7-star hotel”?', ['7-star', 'hotel”?']),
    (T['y1999'], 'When the hotel opened in 1999,', ['1999,']),
    (T['journo'], 'a British journalist is said to have visited it.', ['British', 'journalist']),
    (T['surprise'], 'Inside, everything was a surprise to him.', ['surprise']),
    (T['rooms'], 'This hotel has no normal rooms.', ['no', 'normal', 'rooms.']),
    (T['duplex'], 'Every room is a two-floor luxury suite.', ['two-floor']),
    (T['butler'], 'Every suite gets a 24-hour personal butler.', ['24-hour', 'butler.']),
    (T['rolls'], 'They even send a Rolls-Royce to pick you up from the airport.', ['Rolls-Royce']),
    (T['gold'], 'In the interiors alone, they’ve used about', []),
    (T['sqft'], '19,000 sq ft of 24-carat gold leaf.', ['19,000', 'sq', 'ft', '24-carat']),
    (T['imagine'], 'Imagine 24-carat gold decoration', ['24-carat', 'gold']),
    (T['courts'], 'covering the area of four basketball courts!', ['four', 'basketball', 'courts!']),
    (T['island'], 'The hotel itself sits on an artificial island.', ['artificial', 'island.']),
    (T['heli'], 'And it has a helipad.', ['helipad.']),
    (T['saw'], 'Seeing all this, the journalist reportedly said', []),
    (at('describe'), '5 stars weren’t enough to describe a hotel like this,', ['5', 'stars']),
    (T['seven'], 'and described it as a 7-star hotel.', ['7-star']),
    (T['personal'], 'That was just his personal rating.', ['personal']),
    (T['official'], 'Not an official one.', ['Not', 'official']),
    (T['world'], 'But to this day, the whole world calls it a 7-star hotel.', ['whole', 'world', '7-star']),
    (T['extra'], 'Burj Al Arab didn’t get two extra stars.', ['two', 'extra', 'stars.']),
    (T['end'], 'It made the whole world say 5 stars aren’t enough!', ['5', 'stars', 'enough!']),
]
captions = []
for i, (s, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.2
    assert e > s, t
    captions.append({'start': round(s, 2), 'end': round(e, 2), 'text': t, 'hl': hl})
poses = [(0.0, 'point'), (T['fake'], 'fingerUp'), (T['fact'], 'shrug'), (T['five'], 'fingerUp'), (T['how'], 'facepalm'), (T['y1999'], 'point'),
         (T['surprise'], 'handsUp'), (T['rooms'], 'shrug'), (T['duplex'], 'point'), (T['butler'], 'armsOpen'), (T['rolls'], 'thumbsUp'),
         (T['gold'], 'handsUp'), (T['imagine'], 'armsOpen'), (T['island'], 'point'), (T['saw'], 'shrug'), (T['seven'], 'handsUp'),
         (T['personal'], 'fingerUp'), (T['world'], 'armsOpen'), (T['extra'], 'shrug'), (T['end'], 'thumbsUp')]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]
faces = [(0.0, 'thinking'), (T['fake'], 'shocked'), (T['fact'], 'thinking'), (T['how'], 'thinking'), (T['y1999'], 'happy'),
         (T['surprise'], 'shocked'), (T['rooms'], 'excited'), (T['gold'], 'shocked'), (T['island'], 'excited'), (T['saw'], 'thinking'),
         (T['seven'], 'excited'), (T['personal'], 'thinking'), (T['world'], 'happy'), (T['end'], 'excited')]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]
pops = [[T['fake'], '🤥'], [T['how'], '🤔'], [T['surprise'], '😲'], [T['butler'], '🤵'], [T['carat'], '✨'], [T['heli'], '🚁'],
        [T['official'], '❌'], [T['world'], '🌍'], [T['end'], '🌟']]
sfx = [('whoosh_soft', 0.0, 0.45), ('shimmer', 1.8, 0.4), ('impact', T['fake'], 0.55), ('trombone', T['fake'] + 0.3, 0.3),
       ('whoosh', T['fact'] - 0.1, 0.5), ('pop', T['fact'] + 0.4, 0.35), ('pop', T['fact'] + 0.7, 0.35), ('pop', T['fact'] + 1.0, 0.35),
       ('pop', T['fact'] + 1.3, 0.35), ('pop', T['fact'] + 1.6, 0.35), ('beep', at('கிடையாது.'), 0.4), ('ching', T['five'] + 0.3, 0.4),
       ('whoosh', T['how'] - 0.1, 0.5), ('tick', T['how'] + 0.5, 0.4), ('tick', T['how'] + 1.0, 0.4),
       ('whoosh', T['y1999'] - 0.1, 0.5), ('shutter', T['journo'] + 0.3, 0.45), ('impact', T['surprise'] + 0.8, 0.45),
       ('whoosh', T['rooms'] - 0.1, 0.5), ('beep', T['rooms'] + 0.6, 0.35), ('pop', T['floor'], 0.45), ('pop', T['floor'] + 0.3, 0.45),
       ('ching', T['butler'] + 0.4, 0.4), ('plane', T['rolls'] - 0.1, 0.35), ('honk', T['rolls'] + 1.2, 0.35),
       ('whoosh', T['gold'] - 0.1, 0.5), ('riser', T['gold'] + 0.4, 0.3), ('impact', T['sqft'] + 0.6, 0.5), ('shimmer', T['carat'], 0.5),
       ('whoosh', T['imagine'] - 0.1, 0.5), ('pop', T['courts'], 0.4), ('pop', T['courts'] + 0.3, 0.4), ('pop', T['courts'] + 0.6, 0.4),
       ('pop', T['courts'] + 0.9, 0.4), ('shimmer', at('decoration'), 0.4),
       ('whoosh', T['island'] - 0.1, 0.5), ('pop', T['heli'] + 0.5, 0.45),
       ('whoosh', T['saw'] - 0.1, 0.5), ('shutter', at('journalist,'), 0.4), ('impact', T['seven'], 0.55), ('tada', T['seven'] + 0.1, 0.4),
       ('whoosh', T['personal'] - 0.1, 0.5), ('impact', T['official'] + 0.2, 0.5),
       ('whoosh', T['world'] - 0.1, 0.5), ('shimmer', T['world'] + 1.2, 0.4),
       ('whoosh', T['extra'] - 0.1, 0.5), ('beep', T['twoStars'] + 0.3, 0.4), ('impact', T['end'], 0.55), ('tada', T['end'] + 0.2, 0.5)]
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * 0.5, 3)} for n, t, v in sfx]
punches = [T['fake'], T['sqft'] + 0.6, T['seven'], T['official'] + 0.2, T['end']]
wav = P / 'work/vo_mono.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-ac', '1', '-ar', '16000', str(wav)], check=True)
x, sr = sf.read(wav)
hop = sr // FPS
amp = np.array([float(np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2))) if len(x[i * hop:(i + 1) * hop]) else 0.0 for i in range(int(dur * FPS))])
amp = np.convolve(np.clip(amp / (np.percentile(amp, 95) + 1e-9), 0, 1), np.ones(3) / 3, mode='same')
wav.unlink()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-b:a', '256k', str(PUB / 'vo.mp3')], check=True)
shutil.copy(R1 / 'head_thumbs.png', PUB / 'head_thumbs.png')
heads = {k: 'cartoon9/head_thumbs.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'happy']}
props = {'durationSeconds': dur, 'voice': 'cartoon9/vo.mp3', 'heads': heads, 'faces': faces, 'head': 'cartoon9/head_thumbs.png',
         'handle': '@omarakthar.in', 'title': 'Dubai Property Consultant', 'T': T, 'captions': captions, 'poses': poses,
         'sounds': sounds, 'punches': [round(q, 2) for q in punches], 'pops': pops, 'amp': [round(float(a), 3) for a in amp]}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, T)
