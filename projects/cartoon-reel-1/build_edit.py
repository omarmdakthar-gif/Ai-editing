#!/usr/bin/env python3
"""Build props for the CartoonReel composition from the ElevenLabs voiceover + alignment.

Run from the project root:  python projects/cartoon-reel-1/build_edit.py
Writes projects/cartoon-reel-1/edit.json and copies media into tools/remotion/public/cartoon1/.
"""
import json, re, shutil, subprocess
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
P = Path(__file__).resolve().parent
PUB = ROOT / 'tools/remotion/public/cartoon1'
PUB.mkdir(parents=True, exist_ok=True)
FPS = 30

VO = 'vo2_tight'
al = json.load(open(P / f'work/{VO}_align.json'))
text = ''.join(al['characters'])
st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
words = [(m.group(), st[m.start()], en[m.end() - 1]) for m in re.finditer(r'\S+', text)]


def at(n, occurrence=1):
    """Start time of the n-th occurrence of a word starting with `n`."""
    k = 0
    for w, s, e in words:
        if w.startswith(n):
            k += 1
            if k == occurrence:
                return round(s, 2)
    raise KeyError(n)


def end_of(n, occurrence=1):
    k = 0
    for w, s, e in words:
        if w.startswith(n):
            k += 1
            if k == occurrence:
                return round(e, 2)
    raise KeyError(n)


dur = round(words[-1][2] + 1.4, 2)

T = {
    'loss': at('ஐம்பது'),           # "50 lakh" in hook
    'gone': at('காணாம'),
    'y2010': at('Two'),
    'now': at('இப்போ'),
    'ten': at('ten', 2) if False else at('ten'),
    'crore2': at('இதே'),
    'half': at('ஐம்பது', 2),
    'secret': at('இப்போ', 2),
    'peg': at('Nineteen'),
    'locked': at('So'),
    'world': at('No'),
    'dubai': at('So', 2),
    'protect': at('நீங்க', 4),
    'depr': at('depreciating'),
    'perks': at('இது'),
    'b1': at('global'),
    'b2': at('seven'),
    'b3': at('zero'),
    'b4': at('golden'),
    'cta': at('"Rupee"'),
    'free': at('Free-ஆ'),
    'personal': at('நான்'),
    'thanks': at('Thank'),
}
# fix: 'ten' should be the 2nd "ten" token ("ten dollars"), first is "ten-ல"
T['ten'] = [s for w, s, e in words if w == 'ten'][0]

# English captions (meaning, not word-for-word). (start word key, text, highlight words)
CAP = [
    (('நீங்க', 1), 'If you had ₹1 crore…', ['₹1', 'crore…']),
    (('உங்களுக்கே', 1), '₹50 lakh of it has vanished — without you even knowing.', ['₹50', 'lakh', 'vanished']),
    (('Two', 1), 'In 2010, ₹1,000 was worth $22.', ['$22.']),
    (('இப்போ', 1), 'Today, the same ₹1,000 gets you only about $10.', ['$10.']),
    (('இதே', 1), 'So if you held ₹1 crore,', ['₹1', 'crore,']),
    (('dollar', 1), 'in dollar terms, it’s worth just ₹50 lakh.', ['₹50', 'lakh.']),
    (('இப்போ', 2), 'Here’s something most people don’t know…', ['don’t', 'know…']),
    (('Nineteen', 1), 'Since 1997, the UAE dirham', ['1997,']),
    (('US', 1), 'has been pegged to the US dollar.', ['pegged']),
    (('So', 1), 'The rate has been locked since 1997.', ['locked']),
    (('No', 1), 'No matter what happens around the world,', []),
    (('this', 1), 'it doesn’t change.', ['doesn’t', 'change.']),
    (('So', 2), 'So when you buy property in Dubai,', ['Dubai,']),
    (('அது', 1), 'it’s not just a real estate deal.', ['not']),
    (('நீங்க', 4), 'You’re protecting your hard-earned money', ['protecting']),
    (('ஒரு', 6), 'from a depreciating currency.', ['depreciating']),
    (('இது', 1), 'Plus: global exposure,', ['global']),
    (('seven', 1), 'up to 7% rental yield,', ['7%']),
    (('zero', 1), 'zero tax,', ['zero']),
    (('அப்புறம்', 1), 'and a Golden Visa.', ['Golden', 'Visa.']),
    (('"Rupee"', 1), 'Comment “RUPEE”', ['“RUPEE”']),
    (('Free-ஆ', 1), 'for a FREE consultation on buying in Dubai.', ['FREE']),
    (('நான்', 1), 'I’ll talk to you personally, one-on-one.', ['one-on-one.']),
    (('Thank', 1), 'Thank you!', []),
]
CAP = [((0.0 if i == 0 else at(*k)), t, h) for i, (k, t, h) in enumerate(CAP)]
captions = []
for i, (s, t, hl) in enumerate(CAP):
    e = CAP[i + 1][0] - 0.04 if i + 1 < len(CAP) else dur - 0.3
    captions.append({'start': s, 'end': round(e, 2), 'text': t, 'hl': hl})

# Character poses over time
poses = [
    (0.0, 'point'), (T['loss'] - 0.1, 'handsUp'),
    (T['y2010'], 'point'), (T['ten'] - 0.3, 'shrug'),
    (T['crore2'], 'point'), (T['half'] - 0.1, 'facepalm'),
    (T['secret'], 'fingerUp'),
    (T['peg'], 'point'), (T['world'], 'armsOpen'), (at('this') - 0.1, 'point'),
    (T['dubai'], 'armsOpen'), (T['protect'], 'point'),
    (T['perks'], 'thumbsUp'),
    (T['cta'], 'pointDown'), (T['personal'], 'wave'), (T['thanks'], 'thumbsUp'),
]
poses = [{'t': round(t, 2), 'pose': p} for t, p in poses]

faces = [
    (0.0, 'excited'), (T['loss'] - 0.05, 'shocked'),
    (T['y2010'], 'thinking'), (T['ten'] - 0.1, 'sad'),
    (T['crore2'], 'sad'), (T['half'] - 0.05, 'shocked'), (T['half'] + 1.1, 'sad'),
    (T['secret'], 'ooh'),
    (T['peg'], 'happy'), (T['world'], 'happy'),
    (T['dubai'], 'happy'), (T['protect'], 'excited'),
    (T['perks'], 'excited'), (T['b4'], 'ooh'),
    (T['cta'], 'happy'), (T['personal'], 'excited'), (T['thanks'], 'happy'),
]
faces = [{'t': round(t, 2), 'face': f} for t, f in faces]

sfx = [
    ('whoosh_soft', 0.05, 0.5), ('pop', 0.35, 0.6), ('impact', T['loss'], 0.75), ('whoosh', T['gone'], 0.45),
    ('whoosh', T['y2010'] - 0.1, 0.5), ('pop', T['y2010'] + 0.2, 0.55), ('pop', T['now'] + 0.1, 0.55),
    ('impact', T['ten'], 0.6),
    ('whoosh', T['crore2'] - 0.1, 0.5), ('impact', T['half'], 0.7),
    ('riser', T['secret'] - 1.2, 0.35), ('shimmer', T['secret'], 0.45),
    ('whoosh', T['peg'] - 0.1, 0.5), ('pop', T['peg'] + 0.15, 0.55), ('tick', T['locked'] + 0.9, 0.7),
    ('whoosh_soft', T['world'], 0.5), ('impact', at('change.') , 0.55),
    ('whoosh', T['dubai'] - 0.1, 0.5), ('shimmer', T['protect'], 0.4),
    ('whoosh', T['perks'] - 0.1, 0.5),
    ('pop', T['b1'], 0.55), ('pop', T['b2'], 0.55), ('pop', T['b3'], 0.55), ('pop', T['b4'], 0.55),
    ('riser', T['cta'] - 1.0, 0.3), ('impact', T['cta'], 0.6), ('tick', T['free'], 0.5), ('shimmer', T['thanks'], 0.45),
]
sounds = [{'file': f'sfx/{n}.wav', 'at': round(max(0, t), 2), 'volume': v} for n, t, v in sfx]

punches = [T['loss'], T['ten'], T['half'], T['peg'], T['cta']]

# Per-frame speech amplitude (drives head bob)
wav = P / 'work/vo_mono.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-ac', '1', '-ar', '16000', str(wav)], check=True)
import soundfile as sf
x, sr = sf.read(wav)
hop = sr // FPS
n = int(dur * FPS)
amp = []
for i in range(n):
    seg = x[i * hop:(i + 1) * hop]
    amp.append(float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 0.0)
amp = np.array(amp)
amp = np.clip(amp / (np.percentile(amp, 95) + 1e-9), 0, 1)
amp = np.convolve(amp, np.ones(3) / 3, mode='same')

subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / f'work/{VO}.wav'), '-b:a', '256k', str(PUB / 'vo2.mp3')], check=True)
shutil.copy(P / 'work/dp.png', PUB / 'dp.png')
for f in (P / 'work').glob('head_*.png'):
    shutil.copy(f, PUB / f.name)

props = {
    'durationSeconds': dur,
    'voice': 'cartoon1/vo2.mp3',
    # only today's photo set (same hairstyle); "happy" uses the smiling/excited shot
    'heads': {**{k: f'cartoon1/head_{k}.png' for k in ['sad', 'shocked', 'thinking', 'excited', 'ooh']}, 'happy': 'cartoon1/head_excited.png'},
    'faces': faces,
    'head': 'cartoon1/head_excited.png',
    'handle': '@omarakthar.in',
    'name': 'Omar Akthar',
    'dp': 'cartoon1/dp.png',
    'title': 'Dubai Property Consultant',
    'T': T,
    'captions': captions,
    'poses': poses,
    'sounds': sounds,
    'punches': [round(p, 2) for p in punches],
    'amp': [round(float(a), 3) for a in amp],
}
json.dump(props, open(P / 'edit.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, 'T', T)
