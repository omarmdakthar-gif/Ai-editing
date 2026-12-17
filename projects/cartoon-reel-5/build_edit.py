#!/usr/bin/env python3
"""Build SpeedReel props. Run: python projects/cartoon-reel-5/build_edit.py"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
R1 = ROOT / 'projects/cartoon-reel-1/work'
PUB = ROOT / 'tools/remotion/public/cartoon5'
PUB.mkdir(parents=True, exist_ok=True)
FPS = 30
VO = 'vo_t'
al = json.load(open(P / f'work/{VO}_align.json'))
text = ''.join(al['characters'])
st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
words = [(m.group(), st[m.start()], en[m.end() - 1]) for m in re.finditer(r'\S+', text) if not m.group().startswith('[')]


def at(n, occ=1, exact=False):
    k = 0
    for w, s, e in words:
        if (w == n) if exact else w.startswith(n):
            k += 1
            if k == occ:
                return round(s, 2)
    raise KeyError(n)


def after(n, t0):
    for w, s_, e in words:
        if w == n and s_ >= t0 - 0.01:
            return round(s_, 2)
    raise KeyError((n, t0))


dur = round(words[-1][2] + 1.4, 2)
T = {
    'removing': at('removing'), 'march': at('March'), 'but': at('But'), 'without': at('without'),
    'explain': at('Let'), 'currently': at('Currently,'), 'know': at('They'),
    'system': at('But', 2), 'enforce': at('Enforcement'), 'imagine': at('Imagine'),
    'camB': at('B,', exact=True), 'ten': at('ten', exact=True), 'limit': at('one', exact=True),
    'legal': at('If'), 'six': at('six'), 'fast': at('But', 3), 'calc': at('automatically'),
    'v120': at('twenty', 3, exact=True), 'even': at('Even'), 'fine': at('fine.', exact=True),
    'although': at('Although'), 'confirmed': at('confirmed,'), 'buffer2': at('remove', exact=True),
    'next': at('could', 3, exact=True), 'letme': at('Let', 2),
}
CAP = [
    (0.0, 'By now, you would have come across the news', ['news']),
    (after('that', 0), 'that Dubai is removing its 20 km/h speed buffer', ['20', 'km/h', 'speed', 'buffer']),
    (after('from', 0), 'from March 1st, 2027.', ['March', '1st,', '2027.']),
    (T['but'], 'But what if I told you', []),
    (after('that', T['but']), 'that Dubai Police has been testing a technology', ['testing']),
    (after('that', T['but'] + 1.5), 'that could catch you speeding', ['speeding']),
    (T['without'], 'without a single camera actually watching you speed?', ['without', 'camera']),
    (T['explain'], 'Let me explain.', ['explain.']),
    (T['currently'], 'Currently, some motorists slow down', ['slow', 'down']),
    (after('whenever', 0), 'whenever they approach a speed camera', ['speed', 'camera']),
    (after('and', T['currently']), 'and accelerate again once they cross it.', ['accelerate']),
    (T['know'], 'They know where the cameras are', ['cameras']),
    (after('and', T['know']), 'and manage to avoid getting fined.', ['avoid']),
    (T['system'], 'But Dubai Police has been testing a technology called', ['testing']),
    (after('the', T['system'] + 1.5), 'the Average Speed Enforcement System.', ['Average', 'Speed', 'Enforcement', 'System.']),
    (T['imagine'], 'Imagine there are two speed cameras, A and B,', ['A', 'B,']),
    (after('placed', 0), 'placed 10 km apart,', ['10', 'km']),
    (after('And', 0), 'and the speed limit on that road is 100 km/h.', ['100', 'km/h.']),
    (T['legal'], 'If you’re following the speed limit,', ['speed', 'limit,']),
    (after('it', T['legal']), 'it should take you at least 6 minutes', ['6', 'minutes']),
    (after('to', T['six']), 'to travel from Camera A to Camera B.', ['A', 'B.']),
    (T['fast'], 'But if you reach Camera B in just 5 minutes,', ['5', 'minutes,']),
    (after('the', T['fast'] + 1), 'the system automatically calculates', ['automatically']),
    (after('that', T['fast'] + 2), 'that your average speed was 120 km/h!', ['120', 'km/h!']),
    (T['even'], 'Even if you were driving within the speed limit', ['within']),
    (after('when', T['even']), 'when you crossed both cameras,', ['both', 'cameras,']),
    (after('the', T['even'] + 2), 'the system could still detect the violation', ['violation']),
    (after('and', T['even'] + 3), 'and issue a fine.', ['fine.']),
    (T['although'], 'Although its implementation hasn’t been officially confirmed,', ['officially', 'confirmed,']),
    (after('with', T['although']), 'with Dubai set to remove its speed buffer from March 2027,', ['March', '2027,']),
    (T['next'], 'could this be the next big change', ['next', 'big', 'change']),
    (after('in', T['next']), 'in Dubai’s traffic enforcement?', ['traffic', 'enforcement?']),
    (T['letme'], 'Let me know what you think.', ['think.']),
]
captions = []
for i, (s, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.3
    assert e > s, (t, s, e)
    captions.append({'start': round(s, 2), 'end': round(e, 2), 'text': t, 'hl': hl})

poses = [(0.0, 'point'), (T['removing'], 'fingerUp'), (T['but'], 'shrug'), (T['without'], 'handsUp'), (T['explain'], 'fingerUp'),
         (T['currently'], 'point'), (T['know'], 'shrug'), (T['system'], 'point'), (T['imagine'], 'armsOpen'), (T['camB'], 'point'),
         (T['legal'], 'thumbsUp'), (T['fast'], 'fingerUp'), (T['v120'], 'handsUp'), (T['even'], 'point'), (T['fine'], 'facepalm'),
         (T['although'], 'shrug'), (T['next'], 'fingerUp'), (T['letme'], 'wave')]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]
faces = [(0.0, 'happy'), (T['but'], 'thinking'), (T['without'], 'shocked'), (T['explain'], 'happy'), (T['system'], 'excited'),
         (T['imagine'], 'happy'), (T['v120'], 'shocked'), (T['even'], 'thinking'), (T['fine'], 'sad'), (T['although'], 'thinking'), (T['letme'], 'excited')]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]
pops = [[T['removing'], '❌'], [T['without'], '🤯'], [T['know'] + 0.3, '😏'], [T['system'], '📸'], [T['v120'], '🚨'], [T['fine'], '💸'], [T['next'], '🤔'], [T['letme'], '💬']]

sfx = [
    ('siren', 0.0, 0.35), ('impact', 0.05, 0.5), ('whoosh_soft', 0.4, 0.45), ('pop', T['removing'], 0.45), ('impact', T['removing'] + 0.05, 0.4),
    ('whoosh', T['but'] - 0.1, 0.5), ('riser', T['without'] - 1.0, 0.3), ('impact', T['without'], 0.55),
    ('whoosh', T['explain'] - 0.1, 0.5), ('shutter', T['currently'] + 2.3, 0.5), ('pop', T['know'], 0.45),
    ('whoosh', T['system'] - 0.1, 0.5), ('shimmer', T['enforce'], 0.4),
    ('whoosh', T['imagine'] - 0.1, 0.5), ('pop', T['camB'], 0.45), ('pop', T['ten'], 0.45), ('pop', T['limit'], 0.45),
    ('shutter', T['legal'] + 0.6, 0.5), ('tick', T['legal'] + 1.2, 0.4), ('tick', T['legal'] + 2.2, 0.4), ('shutter', T['legal'] + 3.6, 0.5),
    ('shutter', T['fast'] + 0.5, 0.5), ('tick', T['fast'] + 1.0, 0.4), ('tick', T['fast'] + 1.8, 0.4), ('shutter', T['fast'] + 2.5, 0.5),
    ('beep', T['calc'], 0.4), ('siren', T['v120'] - 0.1, 0.35), ('impact', T['v120'], 0.55),
    ('pop', T['even'] + 0.1, 0.45), ('pop', T['even'] + 0.45, 0.45), ('impact', T['fine'] - 0.45, 0.6),
    ('whoosh', T['although'] + 0.85, 0.5), ('pop', T['confirmed'], 0.45), ('pop', T['buffer2'], 0.45), ('riser', T['next'] - 1.0, 0.3), ('pop', T['next'], 0.45),
    ('tada', T['letme'], 0.5),
]
SFX_GAIN = 0.5
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * SFX_GAIN, 3)} for n, t, v in sfx]
punches = [0.05, T['without'], T['system'], T['v120'], T['fine'], T['letme']]

wav = P / 'work/vo_mono.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-ac', '1', '-ar', '16000', str(wav)], check=True)
x, sr = sf.read(wav)
hop = sr // FPS
amp = np.array([float(np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2))) if len(x[i * hop:(i + 1) * hop]) else 0.0 for i in range(int(dur * FPS))])
amp = np.convolve(np.clip(amp / (np.percentile(amp, 95) + 1e-9), 0, 1), np.ones(3) / 3, mode='same')
wav.unlink()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-b:a', '256k', str(PUB / 'vo.mp3')], check=True)
shutil.copy(R1 / 'head_thumbs.png', PUB / 'head_thumbs.png')
heads = {k: 'cartoon5/head_thumbs.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'happy']}
props = {
    'durationSeconds': dur, 'voice': 'cartoon5/vo.mp3', 'heads': heads, 'faces': faces, 'head': 'cartoon5/head_thumbs.png',
    'handle': '@omarakthar.in', 'title': 'Dubai Property Consultant',
    'T': T, 'captions': captions, 'poses': poses, 'sounds': sounds, 'punches': [round(p, 2) for p in punches], 'pops': pops,
    'amp': [round(float(a), 3) for a in amp],
}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, T)
