#!/usr/bin/env python3
"""Build BurjReel props. Run: python projects/cartoon-reel-7/build_edit.py"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
R1 = ROOT / 'projects/cartoon-reel-1/work'
PUB = ROOT / 'tools/remotion/public/cartoon7'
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


dur = round(words[-1][2] + 1.4, 2)
T = {'noMoney': at('காசு'), 'half': at('பாதியிலேயே'), 'name': at('அத'), 'notName': at('கிடையாது'), 'crash': at('Yes'),
     'especially': at('especially'), 'noMoney2': at('காசு', 2), 'debt': at('And'), 'situation': at('இந்த'),
     'sheikh': at('Sheikh'), 'money': at('twenty-five'), 'lifeline': at('இந்த', 2), 'complete': at('complete', 2),
     'opening': at('And', 2), 'thats': at('And', 3), 'follow': at('இந்த', 3)}
T['burjDubai'] = after('Burj', T['opening'])
T['honour'] = at('மரியாதை')
T['khalifa'] = after('Burj', T['honour'])
CAP = [
    (0.0, 'They left Burj Khalifa halfway,', ['halfway,']),
    (T['noMoney'], 'because there was no money!', ['no', 'money!']),
    (T['name'], 'Forget that.', []),
    (at('Burj', 2), 'Burj Khalifa’s name was never Burj Khalifa!', ['never']),
    (T['crash'], 'Yes, in the 2008 market crash,', ['2008', 'market', 'crash,']),
    (at('Dubai-ல'), 'Dubai had no money to complete its ongoing projects,', ['no', 'money']),
    (T['especially'], 'especially Burj Dubai.', ['Burj', 'Dubai.']),
    (T['debt'], 'And they couldn’t repay $26 billion of debt.', ['$26', 'billion']),
    (T['situation'], 'In this situation,', []),
    (at('அப்போ', 2), 'the then Abu Dhabi ruler and UAE President,', ['Abu', 'Dhabi']),
    (T['sheikh'], 'Sheikh Khalifa bin Zayed Al Nahyan,', ['Sheikh', 'Khalifa']),
    (T['money'], 'gave $25 billion to help his neighbour, Dubai.', ['$25', 'billion']),
    (T['lifeline'], 'That help became Dubai’s lifeline,', ['lifeline,']),
    (after('Burj', T['lifeline']), 'and the Burj Dubai project could be completed.', ['completed.']),
    (T['opening'], 'At its opening ceremony, Dubai’s ruler', ['opening', 'ceremony,']),
    (T['burjDubai'], 'announced that Burj Dubai,', ['Burj', 'Dubai,']),
    (at('அவருக்கு'), 'in honour of Sheikh Khalifa who helped,', ['honour']),
    (T['khalifa'], 'would be named Burj Khalifa!', ['Burj', 'Khalifa!']),
    (T['thats'], 'And that’s how Burj Khalifa got its name.', ['name.']),
    (T['follow'], 'For more interesting info on Dubai, follow me!', ['follow', 'me!']),
]
captions = []
for i, (s, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.3
    assert e > s, t
    captions.append({'start': round(s, 2), 'end': round(e, 2), 'text': t, 'hl': hl})
poses = [(0.0, 'shrug'), (T['name'], 'fingerUp'), (T['notName'], 'handsUp'), (T['crash'], 'point'), (T['debt'], 'facepalm'),
         (T['situation'], 'point'), (T['money'], 'armsOpen'), (T['lifeline'], 'thumbsUp'), (T['opening'], 'point'),
         (T['khalifa'], 'handsUp'), (T['thats'], 'armsOpen'), (T['follow'], 'wave')]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]
faces = [(0.0, 'shocked'), (T['name'], 'thinking'), (T['notName'], 'shocked'), (T['crash'], 'sad'), (T['situation'], 'thinking'),
         (T['money'], 'happy'), (T['opening'], 'excited'), (T['thats'], 'happy'), (T['follow'], 'excited')]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]
pops = [[T['noMoney'], '💸'], [T['notName'], '🤯'], [T['crash'] + 0.9, '📉'], [T['debt'] + 0.3, '😰'], [T['money'], '💵'],
        [at('lifeline'), '❤️'], [T['khalifa'], '👑'], [T['follow'], '👉']]
sfx = [('whoosh_soft', 0.0, 0.45), ('tick', 0.4, 0.4), ('tick', 0.8, 0.4), ('impact', T['noMoney'], 0.5), ('trombone', T['half'] + 0.2, 0.35),
       ('whoosh', T['name'] - 0.1, 0.5), ('impact', T['notName'], 0.55), ('riser', T['notName'] - 0.9, 0.3),
       ('whoosh', T['crash'] - 0.1, 0.5), ('impact', T['crash'] + 1.0, 0.45), ('pop', T['especially'], 0.45), ('pop', T['noMoney2'], 0.45),
       ('whoosh', T['debt'] - 0.1, 0.5), ('tick', T['debt'] + 0.3, 0.4), ('tick', T['debt'] + 0.6, 0.4), ('impact', T['debt'] + 1.15, 0.5),
       ('whoosh', T['situation'] - 0.1, 0.5), ('pop', T['sheikh'], 0.45), ('ching', T['money'] + 0.2, 0.45), ('ching', T['money'] + 1.0, 0.45),
       ('whoosh', T['lifeline'] - 0.1, 0.5), ('riser', T['lifeline'] + 0.3, 0.3), ('tada', T['complete'], 0.45),
       ('whoosh', T['opening'] - 0.1, 0.5), ('pop', T['opening'] + 0.4, 0.35), ('pop', T['opening'] + 0.9, 0.35), ('pop', T['opening'] + 1.6, 0.35),
       ('pop', T['burjDubai'], 0.45), ('shimmer', T['honour'], 0.4), ('impact', T['khalifa'], 0.55), ('tada', T['khalifa'] + 0.1, 0.5),
       ('whoosh', T['thats'] - 0.1, 0.5), ('pop', T['follow'], 0.45), ('shimmer', T['follow'] + 0.2, 0.4)]
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * 0.5, 3)} for n, t, v in sfx]
punches = [T['noMoney'], T['notName'], T['debt'] + 1.15, T['khalifa'], T['follow']]
wav = P / 'work/vo_mono.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-ac', '1', '-ar', '16000', str(wav)], check=True)
x, sr = sf.read(wav)
hop = sr // FPS
amp = np.array([float(np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2))) if len(x[i * hop:(i + 1) * hop]) else 0.0 for i in range(int(dur * FPS))])
amp = np.convolve(np.clip(amp / (np.percentile(amp, 95) + 1e-9), 0, 1), np.ones(3) / 3, mode='same')
wav.unlink()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-b:a', '256k', str(PUB / 'vo.mp3')], check=True)
shutil.copy(R1 / 'head_thumbs.png', PUB / 'head_thumbs.png')
heads = {k: 'cartoon7/head_thumbs.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'happy']}
props = {'durationSeconds': dur, 'voice': 'cartoon7/vo.mp3', 'heads': heads, 'faces': faces, 'head': 'cartoon7/head_thumbs.png',
         'handle': '@omarakthar.in', 'title': 'Dubai Property Consultant', 'T': T, 'captions': captions, 'poses': poses,
         'sounds': sounds, 'punches': [round(q, 2) for q in punches], 'pops': pops, 'amp': [round(float(a), 3) for a in amp]}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, T)
