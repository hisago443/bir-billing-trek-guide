"""Bakes the cotton and ink-wear textures the site prints its flags with.

Run from the project root:  python scripts/make_textures.py
Needs numpy, scipy and Pillow. Outputs go to src/assets/cloth.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom

OUT = Path("src/assets/cloth")
FLAG = (800, 640)  # height, width
HEM = 46
TILE = 384
rng = np.random.default_rng(76077)


def clouds(shape, cells, weights):
    """Smooth random fields at several sizes, summed and normalised to 0..1."""
    h, w = shape
    total = np.zeros(shape)
    for n, weight in zip(cells, weights):
        field = rng.random((int(n * h / w) + 3, n + 3))
        big = zoom(field, (h / (field.shape[0] - 2), w / (field.shape[1] - 2)), order=3)
        total += big[:h, :w] * weight
    total -= total.min()
    return total / total.max()


def threads(length, spacing):
    """Brightness of individual threads across one axis, each a little different."""
    out = np.zeros(length)
    x = 0
    while x < length:
        out[x : x + spacing] = np.clip(rng.normal(0, 1), -1.4, 1.4)
        x += spacing
    return gaussian_filter(out, 0.55)


def cotton():
    h, w = FLAG
    base = clouds(FLAG, [4, 9, 22], [1, 0.6, 0.3])
    warp = threads(w, 3)[None, :]
    weft = threads(h, 3)[:, None]
    slub = gaussian_filter(rng.normal(0, 1, FLAG), (0.5, 9)) * 2.2 + gaussian_filter(rng.normal(0, 1, FLAG), (9, 0.5)) * 2.2
    light = 0.935 + (base - 0.5) * 0.14 + (warp + weft) * 0.026 + slub * 0.026
    light[:HEM] *= 0.88
    light[HEM - 3 : HEM] *= 0.76
    light[HEM : HEM + 5] *= np.linspace(0.93, 1, 5)[:, None]
    save(light, "cotton.webp", 90)


def wear():
    """White where the ink did not take. Screened over the black print."""
    patches = clouds(FLAG, [14, 46, 130], [1, 0.7, 0.45])
    grain = rng.random(FLAG)
    loss = np.clip((patches - 0.63) * 3.0, 0, 1) * (0.25 + 0.75 * grain)
    specks = gaussian_filter((rng.random(FLAG) > 0.9955).astype(float), 0.7) * 1.5
    save(np.clip(loss * 0.8 + specks, 0, 1), "wear.webp", 46)


def weave_tile():
    """Small repeating weave for the big colour panels, multiplied over a flat colour."""
    warp = threads(TILE, 3)[None, :]
    weft = threads(TILE, 3)[:, None]
    noise = rng.normal(0, 1, (TILE, TILE))
    slub = gaussian_filter(noise, (0.5, 7), mode="wrap") * 2 + gaussian_filter(noise.T, (7, 0.5), mode="wrap") * 2
    save(0.955 + (warp + weft) * 0.02 + slub * 0.018, "weave.webp", 92)


def wood_grain():
    """Mid-grey streaks along the block. Laid over a photo before it is pushed to pure ink and cloth."""
    size = (640, 640)
    long = gaussian_filter(rng.normal(0, 1, size), (34, 0.7), mode="wrap")
    short = gaussian_filter(rng.normal(0, 1, size), (7, 0.5), mode="wrap")
    broad = gaussian_filter(rng.normal(0, 1, size), (60, 9), mode="wrap")
    streaks = long / long.std() * 0.55 + short / short.std() * 0.5 + broad / broad.std() * 0.35
    save(0.5 + np.clip(streaks, -2.4, 2.4) * 0.15, "grain.webp", 62)


def save(light, name, quality):
    OUT.mkdir(parents=True, exist_ok=True)
    pixels = (np.clip(light, 0, 1) * 255).astype(np.uint8)
    path = OUT / name
    Image.fromarray(pixels, "L").convert("RGB").save(path, quality=quality, method=6)
    print(f"{path}  {path.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    cotton()
    wear()
    weave_tile()
    wood_grain()
