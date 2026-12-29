"""Recovers a transparent photo from two copies of it, one over black and one over white.

Usage: python tools/matte.py black.jpg white.jpg output.webp [--box L,T,R,B] [--turn 90]

A pixel that looks the same over both backgrounds is solid. The more it changes, the more
transparent it is. This keeps hair, straps and hanger hooks soft instead of cutting them.
"""

import argparse

import numpy as np
from PIL import Image

# Compression noise near both ends is treated as fully clear or fully solid.
CLEAR, SOLID = 0.06, 0.94


def read(path: str) -> np.ndarray:
    return np.asarray(Image.open(path).convert('RGB'), dtype=np.float32) / 255


def recover(black: np.ndarray, white: np.ndarray) -> Image.Image:
    alpha = 1 - (white - black).mean(axis=2)
    alpha = np.clip((alpha - CLEAR) / (SOLID - CLEAR), 0, 1)
    color = np.clip(black / np.maximum(alpha, 0.05)[..., None], 0, 1)
    rgba = np.dstack([color, alpha])
    return Image.fromarray((rgba * 255).round().astype(np.uint8), 'RGBA')


def trim(image: Image.Image) -> Image.Image:
    solid = image.getchannel('A').point(lambda value: 255 if value > 24 else 0)
    return image.crop(solid.getbbox())


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('black')
    parser.add_argument('white')
    parser.add_argument('output')
    parser.add_argument('--box', help='left,top,right,bottom of the piece to keep')
    parser.add_argument('--turn', type=int, default=0, help='clockwise degrees')
    options = parser.parse_args()

    image = recover(read(options.black), read(options.white))
    if options.box:
        image = image.crop(tuple(int(side) for side in options.box.split(',')))
    if options.turn:
        image = image.rotate(-options.turn, expand=True)
    trim(image).save(options.output, quality=88, alpha_quality=95, method=6)


if __name__ == '__main__':
    main()
