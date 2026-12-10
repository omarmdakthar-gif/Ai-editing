#!/usr/bin/env python3
"""Build LicenceReel props from the tightened voiceover + alignment.
Run: python projects/cartoon-reel-2/build_edit.py  -> edit.json, media in tools/remotion/public/cartoon2/
"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
R1 = ROOT / 'projects/cartoon-reel-1/work'
PUB = ROOT / 'tools/remotion/public/cartoon2'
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
    'walletOut': at('purse'), 'card': at('card'), 'hundred': at('hundred'),
    'uae': at('UAE'), 'kashtam': at('ரொம்ப'), 'aana': at('ஆனா'), 'neraya': at('நிறைய'),
    'ny': at('New'), 'london': at('London'), 'eu': at('European'), 'asia': at('Asian'), 'recog': at('recognise'),
    'tourist': at('நீங்க', 2), 'airport': at('airport'), 'land': at('land'), 'rent': at('rent'), 'notension': at('tension'),
    'but': at('But'), 'permanent': at('permanent'), 'apply': at('apply'),
    'cta': at('"UAE"'), 'list': at('list'), 'dubai': at('நீங்க', 5), 'contact': at('contact'), 'follow': at('follow'),
}
T['walletOpen'] = round(T['walletOut'] + 0.45, 2)
T['cardFly'] = round(T['card'] + 0.45, 2)
T['drive1'] = round(T['neraya'] - 0.35, 2)
T['drive2'] = round(T['rent'] + 0.25, 2)

CAP = [
    (0.0, 'This card in my wallet…', ['card']),
    (T['hundred'], 'helps you drive in 100+ countries.', ['100+', 'countries.']),
    (T['uae'], 'Getting a UAE driving licence is…', ['UAE', 'driving', 'licence']),
    (T['kashtam'], 'really, really hard.', ['really', 'hard.']),
    (T['aana'], 'But once you get it,', ['once']),
    (T['neraya'], 'you can drive easily in lots of countries.', ['easily']),
    (at('நீங்க'), 'Whether you go to New York or London,', ['New', 'York', 'London,']),
    (at('most'), 'even most European and Asian countries', ['European', 'Asian']),
    (at('UAE', 2), 'recognise the UAE driving licence.', ['recognise']),
    (T['tourist'], 'Going somewhere as a tourist?', ['tourist?']),
    (T['airport'], 'Land at the airport, rent a car,', ['rent', 'a', 'car,']),
    (at('எந்த'), 'and drive — no complications, no tension.', ['no', 'tension.']),
    (T['but'], 'But if you settle there permanently,', ['permanently,']),
    (at('அந்த'), 'you have to apply for that country’s licence.', ['apply']),
    (T['cta'], 'Comment “UAE”', ['“UAE”']),
    (at('எந்த', 2), 'and I’ll share the list of countries where your UAE licence works.', ['list']),
    (T['dubai'], 'Looking at property investment in Dubai?', ['Dubai?']),
    (at('என்ன'), 'Contact me,', ['Contact']),
    (at('and', 2), 'and follow me for more videos like this.', ['follow']),
]
captions = []
for i, (s, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.3
    captions.append({'start': round(s, 2), 'end': round(e, 2), 'text': t, 'hl': hl})

poses = [
    (0.0, 'pocket'), (T['walletOut'] + 0.1, 'showWallet'), (T['hundred'], 'point'), (T['hundred'] + 1.2, 'thumbsUp'),
    (T['uae'], 'fingerUp'), (T['kashtam'] - 0.05, 'facepalm'), (T['aana'], 'handsUp'),
    (T['drive1'], 'idle'),
    (T['tourist'], 'point'), (T['airport'], 'armsOpen'), (T['rent'], 'point'), (T['notension'], 'thumbsUp'),
    (T['but'], 'fingerUp'), (T['apply'] - 0.3, 'point'),
    (T['cta'], 'pointDown'), (T['dubai'], 'armsOpen'), (T['contact'], 'point'), (at('and', 2), 'wave'), (T['follow'], 'thumbsUp'),
]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]
faces = [
    (0.0, 'excited'), (T['hundred'], 'happy'),
    (T['uae'], 'thinking'), (T['kashtam'] - 0.05, 'sad'), (T['aana'], 'excited'),
    (T['neraya'], 'happy'),
    (T['tourist'], 'excited'), (T['notension'], 'happy'),
    (T['but'], 'thinking'), (T['apply'] - 0.3, 'ooh'),
    (T['cta'], 'excited'), (T['dubai'], 'happy'), (at('and', 2), 'excited'), (T['follow'], 'happy'),
]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]
sfx = [
    ('whoosh_soft', T['walletOut'], 0.45), ('pop', T['walletOpen'], 0.6), ('ching', T['card'], 0.5), ('whoosh', T['cardFly'], 0.5),
    ('impact', T['hundred'], 0.55), ('tick', T['hundred'] + 0.7, 0.5),
    ('whoosh', T['uae'] - 0.15, 0.5), ('pop', T['uae'] + 0.3, 0.45), ('honk', T['uae'] + 0.8, 0.45), ('honk', T['uae'] + 1.3, 0.45), ('honk', T['uae'] + 1.8, 0.45),
    ('trombone', T['kashtam'], 0.55), ('tada', T['aana'], 0.55), ('shimmer', T['aana'] + 0.3, 0.4),
    ('whoosh', T['drive1'] - 0.1, 0.5), ('whoosh_soft', T['ny'] - 0.2, 0.45), ('pop', T['ny'], 0.5), ('whoosh_soft', T['london'] - 0.2, 0.45), ('pop', T['london'], 0.5), ('whoosh_soft', T['eu'] - 0.2, 0.45), ('pop', T['eu'], 0.5), ('whoosh_soft', T['asia'] - 0.2, 0.45), ('pop', T['asia'], 0.5), ('ching', T['recog'], 0.4),
    ('whoosh', T['tourist'] - 0.15, 0.5), ('plane', T['tourist'], 0.4), ('pop', T['airport'], 0.45), ('whoosh', T['rent'] - 0.15, 0.45), ('ching', T['rent'] + 0.1, 0.35), ('whoosh', T['drive2'], 0.45),
    ('whoosh', T['but'] - 0.15, 0.5), ('impact', T['apply'], 0.5),
    ('riser', T['cta'] - 1.0, 0.3), ('impact', T['cta'], 0.6), ('pop', T['list'], 0.45),
    ('whoosh', T['dubai'] - 0.15, 0.5), ('pop', T['contact'], 0.45), ('shimmer', T['follow'], 0.45),
]
# Omar: buzzer (honk) only on the 4 driving-test points; all SFX at half volume
SFX_GAIN = 0.5
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * SFX_GAIN, 3)} for n, t, v in sfx]
punches = [T['hundred'], T['kashtam'], T['aana'], T['cta']]

wav = P / 'work/vo_mono.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-ac', '1', '-ar', '16000', str(wav)], check=True)
x, sr = sf.read(wav)
hop = sr // FPS
amp = np.array([float(np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2))) if len(x[i * hop:(i + 1) * hop]) else 0.0 for i in range(int(dur * FPS))])
amp = np.convolve(np.clip(amp / (np.percentile(amp, 95) + 1e-9), 0, 1), np.ones(3) / 3, mode='same')

subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-b:a', '256k', str(PUB / 'vo.mp3')], check=True)
shutil.copy(R1 / 'dp.png', PUB / 'dp.png')
for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'thumbs']:
    shutil.copy(R1 / f'head_{k}.png', PUB / f'head_{k}.png')
# Omar: use the smiling thumbs-up photo for every shot in this reel (face keys still drive the cartoon FX)
heads = {k: 'cartoon2/head_thumbs.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'happy']}
props = {
    'durationSeconds': dur, 'voice': 'cartoon2/vo.mp3', 'heads': heads, 'faces': faces, 'head': 'cartoon2/head_thumbs.png',
    'handle': '@omarakthar.in', 'name': 'Omar Akthar', 'dp': 'cartoon2/dp.png', 'title': 'Dubai Property Consultant',
    'T': T, 'captions': captions, 'poses': poses, 'sounds': sounds, 'punches': [round(p, 2) for p in punches],
    'amp': [round(float(a), 3) for a in amp],
}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, T)
