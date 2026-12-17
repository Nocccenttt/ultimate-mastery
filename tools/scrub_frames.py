"""Convert the stage frame sequence (4K PNGs of MJ on white) into web frames for the scroll scrub.

Usage: python -I tools/scrub_frames.py <frames-dir> <out-dir>

- Keys out the white background into alpha and removes the white fringe (unpremultiply),
  so the figure can be darkened into a silhouette and coloured in without touching the background.
- Crops every frame to one shared box around MJ (union of all frames), so he never jumps.
- Writes desktop (900px tall) and mobile (560px tall) WebP sets plus manifest.json.
Re-running replaces the output folder's frames, so it is safe to repeat.
"""
import json
import pathlib
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SIZES = {'d': 900, 'm': 560}


def key_white(rgb):
    """Alpha from distance to white; unpremultiply so edges don't keep a white halo."""
    rgb = rgb.astype(np.float32)
    dist = 255.0 - rgb.min(axis=2)
    alpha = np.clip((dist - 10.0) / 22.0, 0.0, 1.0)
    safe = np.maximum(alpha, 1e-3)[..., None]
    color = np.clip((rgb - (1.0 - alpha[..., None]) * 255.0) / safe, 0, 255)
    return color, alpha


def background_only(alpha):
    """Mask of the real background: only white connected to the frame edge is background; white inside him (scalp shine, marker) stays opaque."""
    near_white = Image.fromarray(np.where(alpha < 0.5, 255, 0).astype(np.uint8)).copy()  # writable for floodfill
    w, h = near_white.size
    edge = [(x, 0) for x in range(0, w, 4)] + [(x, h - 1) for x in range(0, w, 4)]
    edge += [(0, y) for y in range(0, h, 4)] + [(w - 1, y) for y in range(0, h, 4)]
    for seed in edge:  # every edge-touching white region, including the gap between his legs
        if near_white.getpixel(seed) == 255:
            ImageDraw.floodfill(near_white, seed, 128)
    outside = np.asarray(near_white.filter(ImageFilter.MaxFilter(7))) == 128
    return outside


def main(src, out):
    frames = sorted(pathlib.Path(src).glob('*.png'), key=lambda p: int(p.stem) if p.stem.isdigit() else p.stem)
    if not frames:
        sys.exit(f'No PNG frames in {src}')

    # Pass 1: shared crop box from a quick downscaled alpha of every frame.
    box = None
    for path in frames:
        small = Image.open(path).convert('RGB').reduce(8)
        _, alpha = key_white(np.asarray(small))
        ys, xs = np.nonzero(alpha > 0.5)
        if not len(xs):
            continue
        b = (xs.min() * 8, ys.min() * 8, (xs.max() + 1) * 8, (ys.max() + 1) * 8)
        box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    full_w, full_h = Image.open(frames[0]).size
    pad = 60
    left, top = max(0, box[0] - pad), max(0, box[1] - pad)
    right, bottom = min(full_w, box[2] + pad), full_h  # keep the floor edge: he is cut at the frame bottom
    crop = (left, top, right, bottom)

    out = pathlib.Path(out)
    for key in SIZES:
        (out / key).mkdir(parents=True, exist_ok=True)
        for old in (out / key).glob('*.webp'):
            old.unlink()

    for i, path in enumerate(frames):
        rgb = np.asarray(Image.open(path).convert('RGB').crop(crop))
        color, alpha = key_white(rgb)
        outside = background_only(alpha)
        # Inside him, keep the original pixels and full opacity (scalp shine, marker label).
        color = np.where(outside[..., None], color, rgb.astype(np.float32))
        alpha = np.where(outside, alpha, 1.0) * 255.0
        # Pull the matte in by ~1px so the source cut-out's light edge doesn't ring the figure.
        alpha = np.asarray(Image.fromarray(alpha.astype(np.uint8)).filter(ImageFilter.MinFilter(3)), dtype=np.float32)
        rgba = np.dstack([color, alpha]).astype(np.uint8)
        img = Image.fromarray(rgba, 'RGBA')
        for key, height in SIZES.items():
            w = round(img.width * height / img.height)
            img.resize((w, height), Image.LANCZOS).save(out / key / f'{i:03d}.webp', 'WEBP', quality=72, method=5)
        print(f'{i + 1}/{len(frames)} {path.name}', end='\r')

    manifest = {'count': len(frames), 'aspect': round((right - left) / (bottom - top), 4),
                'sizes': {k: [round((right - left) * h / (bottom - top)), h] for k, h in SIZES.items()}}
    (out / 'manifest.json').write_text(json.dumps(manifest))
    total = sum(f.stat().st_size for f in out.rglob('*.webp'))
    print(f'\n{len(frames)} frames, crop {crop}, {total // 1024} KB total')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
