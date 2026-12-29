"""Cuts the front of the shopping bag (front panel, left side and front handle) out of its photo.

Usage: python tools/bag_front.py shopping-bag.webp shopping-bag-front.webp

The page draws the full bag, then the piece that falls, then this front, so the piece goes inside.
"""

import sys

from PIL import Image, ImageChops, ImageDraw

# Outline of the paper in front of the opening, in pixels of the photo.
PANEL = [(6, 208), (79, 238), (83, 270), (614, 213), (617, 714), (0, 714), (0, 208)]
HANDLE = [
    (232, 303), (236, 262), (241, 222), (251, 184), (265, 152), (284, 119), (311, 90), (341, 72),
    (372, 65), (405, 69), (434, 84), (453, 108), (467, 138), (477, 172), (483, 212), (484, 250),
    (482, 280),
]
HANDLE_WIDTH = 16
SMOOTHING = 4


def draw_front(size: tuple[int, int]) -> Image.Image:
    mask = Image.new('L', (size[0] * SMOOTHING, size[1] * SMOOTHING))
    pen = ImageDraw.Draw(mask)
    scale = [(x * SMOOTHING, y * SMOOTHING) for x, y in PANEL]
    pen.polygon(scale, fill=255)
    curve = [(x * SMOOTHING, y * SMOOTHING) for x, y in HANDLE]
    pen.line(curve, fill=255, width=HANDLE_WIDTH * SMOOTHING, joint='curve')
    return mask.resize(size, Image.Resampling.LANCZOS)


def main() -> None:
    source, output = sys.argv[1:3]
    bag = Image.open(source).convert('RGBA')
    bag.putalpha(ImageChops.multiply(bag.getchannel('A'), draw_front(bag.size)))
    bag.save(output, quality=88, alpha_quality=95, method=6)


if __name__ == '__main__':
    main()
