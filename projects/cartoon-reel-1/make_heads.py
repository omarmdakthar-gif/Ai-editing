#!/usr/bin/env python3
"""Cut the expression heads out of the selfies (only today's set, same hairstyle).
- Outline (hair, ears, cheeks): BiRefNet portrait matte, work/matte/<photo>.png (rembg birefnet-portrait).
- Beard/kurta boundary: hand-traced jaw curve per photo; in a band just above it only dark beard
  pixels are kept, so the beard bottom stays natural instead of a hard line.
Output: work/head_<face>.png (900x1364 RGBA)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi

P = 'projects/cartoon-reel-1/'
# face key -> (photo, jaw curve left->right in full-res px)
F = {
    'sad': ('frown', [(490, 1900), (600, 2060), (700, 2140), (800, 2180), (900, 2190), (1000, 2180), (1100, 2140), (1200, 2060), (1262, 1955), (1272, 1880)]),
    'thinking': ('thinking', [(500, 1880), (600, 1960), (700, 2010), (800, 2050), (900, 2060), (1000, 2040), (1100, 1960), (1160, 1880), (1190, 1830)]),
    'excited': ('excited', [(530, 1750), (600, 1860), (700, 1960), (800, 2010), (900, 2040), (1000, 1990), (1100, 1940), (1200, 1880), (1280, 1780), (1300, 1730)]),
    'ooh': ('ooh', [(600, 1790), (660, 1900), (740, 1980), (840, 2040), (940, 2070), (1040, 2050), (1140, 1980), (1240, 1880), (1290, 1800), (1300, 1780)]),
    'thumbs': ('../omar_thumbs_up', [(650, 890), (660, 910), (690, 935), (725, 955), (760, 965), (795, 960), (830, 945), (860, 925), (880, 900), (885, 885)]),
    'shocked': ('shocked', [(620, 1650), (680, 1760), (760, 1860), (860, 1930), (940, 1950), (1040, 1900), (1140, 1830), (1220, 1730), (1300, 1640), (1320, 1620)]),
}
BAND = 80
ONLY = __import__('sys').argv[1:]  # px above the jaw curve where only beard (dark) pixels survive

for key, (f, jaw) in F.items():
    if ONLY and key not in ONLY:
        continue
    band_px = 40 if key == 'thumbs' else BAND
    img = Image.open(P + f'src/faces/{f}.jpg').convert('RGB')
    rgb = np.array(img).astype(float)
    A = np.array(Image.open(P + f'work/matte/{f.replace("../omar_thumbs_up", "thumbs")}.png').convert('L')).astype(float) / 255
    H, W = A.shape
    poly = [(0, 0), (W, 0), (W, jaw[-1][1] - 10)] + jaw[::-1] + [(0, jaw[0][1] - 10)]
    # smooth the polyline a bit by drawing at 4x and blurring
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).polygon(poly, fill=255)
    keep = np.array(m.filter(ImageFilter.GaussianBlur(6))) > 127
    inner = ndi.binary_erosion(keep, iterations=band_px)
    band = keep & ~inner
    lum = rgb @ np.array([0.299, 0.587, 0.114])
    beardish = np.clip((95 - lum) / 30, 0, 1)  # 1 = dark hair, 0 = brown kurta
    beardish = ndi.gaussian_filter(beardish, 1.0)
    alpha = A * keep
    alpha = np.where(band, alpha * beardish, alpha)
    # drop stray specks, keep the head component
    lab, n = ndi.label(alpha > 0.4)
    if n > 1:
        sizes = ndi.sum(np.ones_like(alpha), lab, range(1, n + 1))
        big = 1 + int(np.argmax(sizes))
        alpha = alpha * ndi.binary_dilation(lab == big, iterations=2)
    out = np.dstack([rgb, np.clip(alpha, 0, 1) * 255]).astype(np.uint8)
    im = Image.fromarray(out, 'RGBA'); im = im.crop(im.getbbox())
    r, g, b, a = im.split()
    sharp = Image.merge('RGB', (r, g, b)).filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
    im = Image.merge('RGBA', (*sharp.split(), a))
    s = 1300 / im.height
    im = im.resize((int(im.width * s), 1300), Image.LANCZOS)
    if im.width > 890:
        im = im.resize((890, int(im.height * 890 / im.width)), Image.LANCZOS)
    can = Image.new('RGBA', (900, 1364), (0, 0, 0, 0))
    can.alpha_composite(im, ((900 - im.width) // 2, 1364 - im.height - 24))
    can.save(P + f'work/head_{key}.png'); print(key, im.size)
