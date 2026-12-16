"""Colour-grade Omar's original cover (keeps the design): S-curve contrast, teal/orange split-tone,
vibrance, subject pop + rim light, vignette. Output: src/cover_graded.png (1080x1350)."""
import numpy as np
from PIL import Image, ImageFilter
src = Image.open('src/chatgpt_cover.png').convert('RGB').resize((1080, 1350), Image.LANCZOS)
cut = Image.open('src/omar_cut.png').resize((1080, 1350), Image.LANCZOS)
x = np.asarray(src).astype(np.float32) / 255
m = np.asarray(cut)[..., 3].astype(np.float32) / 255
m[1060:] = 0  # keep the original WHO AM I text untouched by the subject mask
m = np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(2))).astype(np.float32) / 255

def scurve(v, k=0.18):
    return v + k * (v - v * v) * (2 * v - 1) * -1 + k * 0 if False else np.clip(0.5 + (v - 0.5) * (1 + k) - k * 0.5 * (v - 0.5) ** 3 * 4, 0, 1)
y = scurve(x)
lum = (0.299 * y[..., 0] + 0.587 * y[..., 1] + 0.114 * y[..., 2])[..., None]
# split tone: teal shadows, warm highlights
sh = np.clip(1 - lum * 2, 0, 1); hi = np.clip(lum * 2 - 1, 0, 1)
y = y + sh * np.array([-0.035, 0.01, 0.045]) + hi * np.array([0.04, 0.015, -0.03])
# vibrance (boost low-saturation pixels more)
mx, mn = y.max(-1, keepdims=True), y.min(-1, keepdims=True)
sat = mx - mn
y = lum + (y - lum) * (1 + 0.35 * (1 - sat))
# subject pop: a touch brighter, more local contrast on Omar
blur = np.asarray(Image.fromarray((np.clip(y, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(6))).astype(np.float32) / 255
clar = np.clip(y + 0.35 * (y - blur), 0, 1)
pop = np.clip(clar * 1.04 + 0.01, 0, 1)
y = y * (1 - m[..., None]) + pop * m[..., None]
# background slightly darker/softer so he separates
y = y * (1 - 0.08 * (1 - m[..., None]))
# rim light: warm glow hugging the silhouette edge (outside only)
edge = np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(14))).astype(np.float32) / 255
rim = np.clip(edge - m, 0, 1)[..., None]
rim[1000:] *= 0
y = y + rim * np.array([1.0, 0.78, 0.45]) * 0.35
# vignette
H, W = m.shape
yy, xx = np.mgrid[0:H, 0:W]
d = np.sqrt(((xx - W / 2) / (W * 0.62)) ** 2 + ((yy - H * 0.45) / (H * 0.62)) ** 2)
y = y * (1 - 0.32 * np.clip(d - 0.55, 0, 1)[..., None] ** 1.3)
# keep the original WHO AM I? block crisp white: blend back the ungraded bottom with a soft seam
orig = np.asarray(src).astype(np.float32) / 255
w = np.clip((np.arange(H) - 1040) / 50, 0, 1)[:, None, None]
y = y * (1 - w) + np.clip(scurve(orig) * 1.03, 0, 1) * w
out = Image.fromarray((np.clip(y, 0, 1) * 255).astype('uint8'))
out.save('src/cover_graded.png')
print('ok')
