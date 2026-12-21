#!/usr/bin/env python3
"""Build TowerReel props. Run: python projects/cartoon-reel-7/build_edit.py"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np
import soundfile as sf
ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
R1 = ROOT / 'projects/cartoon-reel-1/work'
PUB = ROOT / 'tools/remotion/public/cartoon8'
PUB.mkdir(parents=True, exist_ok=True)
FPS = 30
VO = 'vo_t2'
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
T = {'f1': at('Floor', 1), 'nine': at('nine'), 'grey': at('இந்த'), 'f19': at('Floor', 2), 'f112': after('one', at('அதுக்கு', 2)),
     'f122': at('Floor', 3), 'f124': at('One', 1), 'again': at('அப்புறம்'), 'lounge': at('One', 2), 'm585': at('ஐநூத்தி'),
     'mech': at('அதுக்கு', 3), 'spire': at('அதுக்கும்'), 'total': at('Total'), 'cheap': at('நீங்கள்'), 'price': at('இதில்'), 'cta': at('நீங்கள்', 2), 'cmt': at('புர்ஜ்', 3), 'contact': at('நான்')}
X = dict(low=(455, 1000))
bands = [
    dict(t0=T['f1'], t1=T['nine'] - 0.05, y1=2090, y2=2230, x1=455, x2=1000, label='1–8', title='Armani Hotel', icon='🏨'),
    dict(t0=T['nine'], t1=T['grey'] - 0.05, y1=1955, y2=2090, x1=455, x2=1000, label='9–16', title='Armani Residences', icon='🛋️'),
    dict(t0=T['grey'], t1=T['f19'] - 0.05, y1=1922, y2=1958, x1=430, x2=1005, label='17–18', title='Mechanical floor', icon='⚙️'),
    dict(t0=T['f19'], t1=T['f112'] - 0.05, y1=790, y2=1922, x1=600, x2=1010, label='19–108', title='Apartments', icon='🏠', line=True),
    dict(t0=T['f112'], t1=T['f122'] - 0.05, y1=692, y2=757, x1=632, x2=800, label='112–121', title='Offices', icon='💼'),
    dict(t0=T['f122'], t1=T['f124'] - 0.05, y1=678, y2=690, x1=634, x2=798, label='122', title='At.mosphere restaurant', icon='🍽️', head='FLOOR 122'),
    dict(t0=T['f124'], t1=T['again'] - 0.05, y1=662, y2=674, x1=634, x2=797, label='124', title='At the Top deck', icon='🔭', head='FLOOR 124'),
    dict(t0=T['again'], t1=T['lounge'] - 0.05, y1=482, y2=566, x1=642, x2=770, label='139–151', title='More offices', icon='💼'),
    dict(t0=T['lounge'], t1=T['mech'] - 0.05, y1=458, y2=480, x1=671, x2=752, label='152–154', title='The Lounge · 585 m', icon='🍸'),
    dict(t0=T['mech'], t1=T['spire'] - 0.05, y1=395, y2=456, x1=673, x2=751, label='155–163', title='Mechanical & comms', icon='📡'),
    dict(t0=T['price'], t1=T['cta'] - 0.05, y1=790, y2=1922, x1=600, x2=1010, label='19–108', title='1 BHK from ₹7 crore*', icon='🔑', head='BURJ KHALIFA APARTMENTS', note='*≈ AED 2.9M · approx. asking price, Dec 2026', line=True),
    dict(t0=T['spire'], t1=T['total'] - 0.05, y1=68, y2=392, x1=690, x2=740, label='No floors', title='Just the spire', icon='📍', head='ABOVE FLOOR 163', line=True),
]
bands = [{k: (round(v, 2) if isinstance(v, float) else v) for k, v in b.items()} for b in bands]
cams = [(0, 1.0, 1300), (T['f1'], 1.25, 2060), (T['grey'], 1.25, 1960), (T['f19'], 1.0, 1350), (T['f112'], 2.4, 720),
        (T['f122'], 2.8, 690), (T['again'], 2.4, 560), (T['lounge'], 3.0, 470), (T['mech'], 2.6, 430), (T['spire'], 1.6, 280),
        (T['total'], 1.0, 1300), (T['price'], 1.0, 1350), (T['cta'], 1.0, 1300)]
cams = [{'t': round(t, 2), 'z': z, 'f': f} for t, z, f in cams]
CAP = [
    (0.0, 'What’s inside Burj Khalifa?', ['inside']),
    (at('வாங்க'), 'Let’s go floor by floor!', ['floor', 'by']),
    (T['f1'], 'Floors 1 to 8: Armani Hotel.', ['Armani', 'Hotel.']),
    (at('அதுக்கு'), 'Above that, 9 to 16:', ['9', '16:']),
    (at('Armani', 2), 'Armani Residences.', ['Residences.']),
    (T['grey'], 'See this grey stripe?', ['grey', 'stripe?']),
    (after('அது', T['grey'] + 0.1), 'That’s a mechanical floor.', ['mechanical']),
    (after('அங்க', T['grey']), 'Nobody lives there.', ['Nobody']),
    (T['f19'], 'From floor 19 to 108,', ['19', '108,']),
    (at('முழுக்க'), 'it’s all apartments.', ['apartments.']),
    (T['f112'] - 0.3, 'Above that, 112 to 121: offices.', ['offices.']),
    (T['f122'], 'Floor 122: At.mosphere restaurant.', ['At.mosphere']),
    (T['f124'], 'Floor 124: At the Top,', ['At', 'the', 'Top,']),
    (at('tourists'), 'the observation deck for tourists.', ['observation', 'deck']),
    (T['again'], 'Then offices again.', ['offices']),
    (T['lounge'], '152 to 154: The Lounge,', ['The', 'Lounge,']),
    (T['m585'], '585 metres up!', ['585', 'metres']),
    (T['mech'], 'Above that: mechanical & communication floors.', ['mechanical', 'communication']),
    (T['spire'], 'Above that, no floors at all.', ['no', 'floors']),
    (at('just'), 'Just the spire!', ['spire!']),
    (T['total'], 'Total height: 828 metres!', ['828', 'metres!']),
    (T['cheap'], 'Burj Khalifa apartments aren’t as expensive as you think.', ['expensive']),
    (T['price'], 'A 1-bedroom here starts at just ₹7 crore!', ['₹7', 'crore!']),
    (T['cta'], 'Want an apartment in Burj Khalifa?', ['apartment']),
    (T['cmt'], 'Comment “BURJ KHALIFA”', ['“BURJ', 'KHALIFA”']),
    (T['contact'], 'and I’ll contact you!', ['contact']),
]
captions = []
for i, (s_, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.3
    assert e > s_, t
    captions.append({'start': round(s_, 2), 'end': round(e, 2), 'text': t, 'hl': hl})
poses = [(0.0, 'shrug'), (T['f1'], 'point'), (T['grey'], 'fingerUp'), (T['f19'], 'point'), (T['f122'], 'thumbsUp'), (T['lounge'], 'armsOpen'),
         (T['spire'], 'fingerUp'), (T['total'], 'handsUp'), (T['cheap'], 'shrug'), (T['price'], 'thumbsUp'), (T['cta'], 'point'), (T['contact'], 'wave')]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]
faces = [(0.0, 'thinking'), (T['f1'], 'happy'), (T['grey'], 'ooh'), (T['f19'], 'happy'), (T['m585'], 'shocked'), (T['spire'], 'thinking'), (T['total'], 'shocked'), (T['cheap'], 'thinking'), (T['price'], 'happy'), (T['cta'], 'excited')]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]
pops = [[0.4, '🤔'], [T['m585'], '😱'], [T['total'] + 0.9, '🤯'], [T['price'] + 0.3, '💰'], [T['cmt'], '💬']]
sfx = [('whoosh_soft', 0.0, 0.45), ('pop', 0.15, 0.4)]
for b in bands:
    sfx += [('whoosh', b['t0'] - 0.25, 0.35), ('pop', b['t0'] + 0.1, 0.4)]
sfx += [('riser', T['total'] - 0.2, 0.3), ('impact', T['total'] + 1.0, 0.5), ('tada', T['total'] + 1.0, 0.4), ('ching', T['m585'] + 0.3, 0.4),
        ('whoosh', T['cheap'] - 0.2, 0.35), ('ching', at('seven') + 0.1, 0.45), ('pop', T['cta'], 0.45), ('shimmer', T['cmt'], 0.4), ('pop', T['contact'], 0.4)]
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': round(v * 0.5, 3)} for n, t, v in sfx]
punches = [T['m585'], T['total'] + 1.0, at('seven'), T['cmt']]
wav = P / 'work/vo_mono.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-ac', '1', '-ar', '16000', str(wav)], check=True)
x, sr = sf.read(wav)
hop = sr // FPS
amp = np.array([float(np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2))) if len(x[i * hop:(i + 1) * hop]) else 0.0 for i in range(int(dur * FPS))])
amp = np.convolve(np.clip(amp / (np.percentile(amp, 95) + 1e-9), 0, 1), np.ones(3) / 3, mode='same')
wav.unlink()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-b:a', '256k', str(PUB / 'vo.mp3')], check=True)
shutil.copy(R1 / 'head_thumbs.png', PUB / 'head_thumbs.png')
heads = {k: 'cartoon8/head_thumbs.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh', 'happy']}
props = {'photo': 'tower/burj_omar.jpg', 'bands': bands, 'cams': cams, 'ruler': {'t0': T['total'], 't1': T['cheap'] - 0.05}, 'durationSeconds': dur, 'voice': 'cartoon8/vo.mp3', 'heads': heads, 'faces': faces, 'head': 'cartoon8/head_thumbs.png',
         'handle': '@omarakthar.in', 'title': 'Dubai Property Consultant', 'T': T, 'captions': captions, 'poses': poses,
         'sounds': sounds, 'punches': [round(q, 2) for q in punches], 'pops': pops, 'amp': [round(float(a), 3) for a in amp]}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, T)
