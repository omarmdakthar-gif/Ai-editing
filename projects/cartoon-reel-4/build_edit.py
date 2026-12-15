#!/usr/bin/env python3
"""Build AirTaxiReel props. Run: python projects/cartoon-reel-4/build_edit.py"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
R1 = ROOT / 'projects/cartoon-reel-1/work'
PUB = ROOT / 'tools/remotion/public/cartoon4'
PUB.mkdir(parents=True, exist_ok=True)
FPS = 30
VO = 'vo_tight3'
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
    'hamdan': at('இதுல'), 'crown': at('க்ரவுன்'), 'sheikh': at('Sheikh'), 'heli': at('ஒரு', 1), 'follow': at('follow'),
    'iconic': at('Human'), 'kids': at('நம்ம'), 'flying': at('flying'), 'today': at('இன்னைக்கு'),
    'test': at('இந்த', 1), 'dxb': at('Dubai', 4), 'car': at('Generally'), 'ten': at('just', 1),
    'soon': at('கூடிய'), 'traffic': at('Traffic'), 'change': at('complete-'), 'next': at('Dubai', 7), 'nextLevel': at('next'),
    'begin': at('In'), 'loop': at('Dubai', 8), 'creek': at('Creek'), 'square': at('Square'), 'futur': at('futuristic'), 'habibi': at('So'),
}
CAP = [
    (0.0, 'Yesterday morning, I woke up to air taxis flying in Dubai’s sky!', ['air', 'taxis']),
    (T['hamdan'], 'And the big thing —', []),
    (T['crown'] - 0.42, 'Dubai’s Crown Prince, Sheikh Hamdan,', ['Sheikh', 'Hamdan,']),
    (T['heli'] - 0.3, 'was piloting a helicopter himself,', ['helicopter']),
    (T['follow'], 'following the air taxis.', ['air', 'taxis.']),
    (T['iconic'], 'What an iconic moment in human evolution!', ['iconic']),
    (T['kids'], 'As kids, we watched YouTube videos', ['YouTube']),
    (T['flying'], 'saying flying cars will come in the future.', ['flying', 'cars']),
    (T['today'], 'Today, it’s a reality in Dubai!', ['reality']),
    (T['test'], 'This test run flew', ['test', 'run']),
    (T['dxb'], 'from Dubai Airport to Dubai Marina.', ['Airport', 'Marina.']),
    (T['car'], 'By car, it usually takes 35–45 minutes.', ['35–45', 'minutes.']),
    (at('But'), 'But this air taxi covered it', []),
    (T['ten'], 'in just 8–10 minutes!', ['8–10', 'minutes!']),
    (T['soon'], 'Very soon, they’ll roll this out fully across Dubai.', ['across', 'Dubai.']),
    (T['traffic'], 'It’s going to completely change traffic and travel.', ['completely', 'change']),
    (T['next'], 'Dubai is really on the next level, guys!', ['next', 'level,']),
    (T['begin'], 'In fact, this is just the beginning.', ['beginning.']),
    (T['loop'], 'Dubai Loop, Creek Tower, Square Mall…', ['Loop,', 'Creek', 'Tower,', 'Square', 'Mall…']),
    (at('இன்னும்'), 'more futuristic projects are coming.', ['futuristic']),
    (T['habibi'], 'So habibi, come to Dubai!', ['habibi,', 'Dubai!']),
]
captions = []
for i, (s, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.3
    captions.append({'start': round(s, 2), 'end': round(e, 2), 'text': t, 'hl': hl})

poses = [(0.0, 'armsOpen'), (T['hamdan'], 'fingerUp'), (T['crown'], 'point'), (T['iconic'], 'handsUp'), (T['kids'], 'shrug'),
         (T['today'], 'thumbsUp'), (T['test'], 'point'), (T['ten'], 'thumbsUp'), (T['soon'], 'armsOpen'), (T['traffic'], 'point'),
         (T['next'], 'thumbsUp'), (T['begin'], 'fingerUp'), (T['loop'], 'point'), (T['habibi'], 'armsOpen')]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]
faces = [(0.0, 'excited'), (T['hamdan'], 'happy'), (T['heli'], 'shocked'), (T['iconic'], 'excited'), (T['kids'], 'thinking'),
         (T['today'], 'excited'), (T['test'], 'happy'), (T['ten'], 'excited'), (T['soon'], 'happy'), (T['next'], 'excited'), (T['habibi'], 'excited')]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]
pops = [[at('air'), '✈️'], [T['crown'], '👑'], [T['heli'], '🚁'], [T['iconic'], '🤯'], [T['flying'], '📺'], [T['today'], '😍'],
        [T['car'] + 0.9, '🚗'], [T['ten'], '⚡'], [T['traffic'], '🚦'], [T['nextLevel'], '🚀'], [T['begin'], '👀'], [T['habibi'], '🇦🇪']]

sfx = [
    ('whoosh_soft', 0.0, 0.5), ('pop', at('air'), 0.45),
    ('pop', T['crown'], 0.45), ('pop', T['heli'], 0.45),
    ('impact', T['iconic'] + 0.3, 0.5), ('shimmer', T['iconic'] + 0.3, 0.4),
    ('pop', T['flying'], 0.45), ('tada', T['today'], 0.45),
    ('whoosh', T['test'] - 0.1, 0.5), ('whoosh_soft', T['dxb'] + 0.3, 0.45), ('tick', T['car'], 0.5), ('impact', T['ten'], 0.55),
    ('whoosh', T['soon'] - 0.1, 0.5), ('pop', T['soon'] + 0.2, 0.45), ('pop', T['soon'] + 0.8, 0.45), ('pop', T['traffic'], 0.45),
    ('riser', T['next'] - 1.0, 0.3), ('tada', T['nextLevel'] - 0.2, 0.5),
    ('whoosh', T['begin'] - 0.1, 0.5), ('pop', T['loop'], 0.45), ('pop', T['creek'], 0.45), ('pop', T['square'], 0.45), ('pop', T['futur'], 0.45),
    ('plane', T['habibi'] - 0.3, 0.4), ('tada', T['habibi'], 0.5),
]
SFX_GAIN = 0.5
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * SFX_GAIN, 3)} for n, t, v in sfx]
punches = [T['iconic'] + 0.3, T['today'], T['ten'], T['nextLevel'] - 0.2, T['habibi']]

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
heads = {k: 'cartoon4/head_thumbs.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'happy']}
props = {
    'durationSeconds': dur, 'voice': 'cartoon4/vo.mp3', 'bg': 'cartoon4/airtaxi_hd.mp4', 'heads': heads, 'faces': faces, 'head': 'cartoon4/head_thumbs.png',
    'handle': '@omarakthar.in', 'name': 'Omar Akthar', 'dp': 'cartoon4/dp.png', 'title': 'Dubai Property Consultant',
    'T': T, 'captions': captions, 'poses': poses, 'sounds': sounds, 'punches': [round(p, 2) for p in punches], 'pops': pops,
    'amp': [round(float(a), 3) for a in amp],
}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, T)
