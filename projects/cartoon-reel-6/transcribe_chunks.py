import sys
import soundfile as sf
from faster_whisper import WhisperModel
wav, out = sys.argv[1], sys.argv[2]
import re, subprocess
def silences(path, noise="-35dB", dur=0.35):
    o = subprocess.run(["ffmpeg", "-i", path, "-af", f"silencedetect=n={noise}:d={dur}", "-f", "null", "-"], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r"silence_start: ([\d.]+)", o)], [float(x) for x in re.findall(r"silence_end: ([\d.]+)", o)]))
audio, sr = sf.read(wav, dtype='float32')
total = len(audio) / sr
mids = [(s + e) / 2 for s, e in silences(wav)]
pts, last = [0.0], 0.0
for i, m in enumerate(mids):
    nxt = mids[i + 1] if i + 1 < len(mids) else total
    if nxt - last > 8 and m - last > 1.0:
        pts.append(m); last = m
pts.append(total)
m = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8')
PROMPT = 'Dubai number plate, Nissan Sunny, lakhs, AED, million, P7, auction, RTA, investment, digits, letters. Tamil and English mixed.'
res = []
for a, b in zip(pts, pts[1:]):
    segs, _ = m.transcribe(audio[int(a * sr):int(b * sr)], language='ta', word_timestamps=True, condition_on_previous_text=False, beam_size=5, temperature=0.0, initial_prompt=PROMPT)
    for s in segs:
        res.append({'start': a + s.start, 'end': a + s.end, 'text': s.text, 'words': [{'w': w.word, 's': a + w.start, 'e': a + w.end} for w in s.words]})
        print(f'{a + s.start:6.2f}-{a + s.end:6.2f} {s.text}', flush=True)
json.dump(res, open(out, 'w'), ensure_ascii=False, indent=1)
