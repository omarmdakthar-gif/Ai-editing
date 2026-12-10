#!/usr/bin/env python3
"""Cut the expression heads out of the selfies into 660x1000 transparent PNGs (work/head_<face>.png)."""
from rembg import remove, new_session
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, sys
P = 'projects/cartoon-reel-1/'
sess = new_session('u2net_human_seg')
K = 1932 / 1500  # ellipse numbers were measured on a 1500-wide preview
# face: (file, centre x, centre y, radius x, radius y, tilt deg)
F = {'sad': ('frown', 703, 1072, 390, 630, 0), 'thinking': ('thinking', 625, 1045, 385, 560, -12),
     'excited': ('excited', 718, 970, 385, 630, 0), 'ooh': ('ooh', 757, 1030, 370, 610, 0),
     'shocked': ('shocked', 767, 945, 365, 590, 0)}
for key, (f, cx, cy, rx, ry, rot) in F.items():
    im = Image.open(P + f'src/faces/{f}.jpg').convert('RGB')
    cx, cy, rx, ry = [v * K for v in (cx, cy, rx, ry)]
    box = (int(cx - rx * 1.3), int(cy - ry * 1.1), int(cx + rx * 1.3), int(cy + ry * 1.06))
    cut = remove(im.crop(box), session=sess); W, H = cut.size
    ecx, ecy = cx - box[0], cy - box[1]
    top = Image.new('L', (W, H), 0); ImageDraw.Draw(top).ellipse((ecx - rx * 1.2, ecy - ry * 1.05, ecx + rx * 1.2, ecy + ry * 0.9), fill=255)
    lim = Image.new('L', (W, H), 0); ImageDraw.Draw(lim).rectangle((0, 0, W, ecy + ry * 0.25), fill=255)
    top = ImageChops.multiply(top, lim)
    low = Image.new('L', (W, H), 0); ImageDraw.Draw(low).ellipse((ecx - rx * 0.9, ecy - ry, ecx + rx * 0.9, ecy + ry), fill=255)
    inner = Image.new('L', (W, H), 0); ImageDraw.Draw(inner).ellipse((ecx - rx * 0.62, ecy - ry, ecx + rx * 0.62, ecy + ry * 0.88), fill=255)
    m = ImageChops.lighter(top, low)
    if rot:
        m = m.rotate(-rot, center=(ecx, ecy), resample=Image.BICUBIC); inner = inner.rotate(-rot, center=(ecx, ecy))
    m = np.array(m.filter(ImageFilter.GaussianBlur(2))).astype(float) / 255
    inner = np.array(inner) > 0
    a = np.array(cut).astype(float)
    rgb = a[..., :3]; lum = rgb.mean(-1); rb = rgb[..., 0] - rgb[..., 2]
    yy = np.arange(H)[:, None] * np.ones((1, W))
    kurta = (yy > ecy + ry * 0.55) & (~inner) & (lum > 70) & (lum < 140) & (rb < 45)
    kurta = np.array(Image.fromarray((kurta * 255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2))).astype(float) / 255
    a[..., 3] = a[..., 3] * m * (1 - kurta)
    out = Image.fromarray(a.astype('uint8')); out = out.crop(out.getbbox())
    s = 960 / out.height; out = out.resize((int(out.width * s), 960), Image.LANCZOS)
    if out.width > 650: out = out.resize((650, int(out.height * 650 / out.width)), Image.LANCZOS)
    can = Image.new('RGBA', (660, 1000), (0, 0, 0, 0)); can.alpha_composite(out, ((660 - out.width) // 2, 1000 - out.height - 20))
    can.save(P + f'work/head_{key}.png'); print(key)
