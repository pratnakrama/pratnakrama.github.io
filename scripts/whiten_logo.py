"""Turn a bank logo into a single-colour white version for the dark UI.

Coloured and dark parts become white; white parts (backgrounds, highlights inside
the mark) become transparent, so the shape still reads as the bank's mark.

    python scripts/whiten_logo.py in.png out.png [--height 96]
    python scripts/whiten_logo.py in.svg out.svg
"""
from __future__ import annotations

import argparse
import re
from pathlib import Path


def whiten_png(src: Path, dst: Path, height: int) -> None:
    from PIL import Image

    im = Image.open(src).convert("RGBA")
    px = im.load()
    out = Image.new("RGBA", im.size, (255, 255, 255, 0))
    opx = out.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            # How much "ink" the pixel has: near-white → 0, anything darker or coloured → 1.
            lightest = min(r, g, b)
            ink = max(0.0, min(1.0, (242 - lightest) / 40))
            opx[x, y] = (255, 255, 255, round(a * ink))
    box = out.getbbox()
    if box:
        out = out.crop(box)
    if out.height > height:
        out = out.resize((round(out.width * height / out.height), height), Image.LANCZOS)
    out.save(dst, optimize=True)


def whiten_svg(src: Path, dst: Path) -> None:
    """Re-draw the logo as a mask: white fills hide, every other fill shows."""
    text = src.read_text(encoding="utf-8")
    m = re.search(r'viewBox="([\d.\s-]+)"', text)
    if not m:
        raise SystemExit("SVG needs a viewBox")
    x, y, w, h = m.group(1).split()
    inner = re.search(r"<svg[^>]*>(.*)</svg>", text, re.S).group(1)
    inner = re.sub(r"<defs>.*?</defs>", "", inner, flags=re.S)
    inner = re.sub(r'\sclip-path="[^"]*"', "", inner)

    def fill(mt: re.Match) -> str:
        value = mt.group(1).strip().lower()
        if value == "none":
            return 'fill="none"'
        return 'fill="black"' if value in ("white", "#fff", "#ffffff") else 'fill="white"'

    inner = re.sub(r'fill="([^"]*)"', fill, inner)
    out = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}">'
        f'<defs><mask id="m" maskUnits="userSpaceOnUse" x="{x}" y="{y}" width="{w}" height="{h}">'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="black"/>{inner}</mask></defs>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fff" mask="url(#m)"/></svg>\n'
    )
    dst.write_text(out, encoding="utf-8")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("src", type=Path)
    ap.add_argument("dst", type=Path)
    ap.add_argument("--height", type=int, default=96)
    args = ap.parse_args()
    if args.src.suffix.lower() == ".svg":
        whiten_svg(args.src, args.dst)
    else:
        whiten_png(args.src, args.dst, args.height)


if __name__ == "__main__":
    main()
