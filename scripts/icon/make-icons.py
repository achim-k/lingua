#!/usr/bin/env python3
"""
Builds the app icons from one drawing: two speech bubbles, "ã" (Portuguese) and "ä" (German),
on the landing page's teal. Writes the SVG sources next to this script and the PNGs to
public/icons/. Needs ImageMagick (`magick`) and the DejaVu Sans font.

Run: python3 scripts/icon/make-icons.py
"""
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / "public" / "icons"

TEAL = "#155e63"
SUN = "#ffcc29"
WHITE = "#ffffff"

# The drawing, on a 512 x 512 canvas.
ART = f"""
  <!-- back bubble (German, yellow), tail to the bottom right -->
  <path d="M244 92 H388 A52 52 0 0 1 440 144 V246 A52 52 0 0 1 388 298 H384 L410 352 L332 298 H244
           A52 52 0 0 1 192 246 V144 A52 52 0 0 1 244 92 Z" fill="{SUN}"/>
  <text x="316" y="236" font-family="DejaVu Sans" font-weight="bold" font-size="150"
        text-anchor="middle" fill="{TEAL}">ä</text>
  <!-- front bubble (Portuguese, white), tail to the bottom left, with a teal gap around it -->
  <path d="M124 206 H272 A54 54 0 0 1 326 260 V364 A54 54 0 0 1 272 418 H186 L104 470 L128 418 H124
           A54 54 0 0 1 70 364 V260 A54 54 0 0 1 124 206 Z" fill="{WHITE}" stroke="{TEAL}"
        stroke-width="16" stroke-linejoin="round" paint-order="stroke"/>
  <text x="198" y="372" font-family="DejaVu Sans" font-weight="bold" font-size="150"
        text-anchor="middle" fill="{TEAL}">ã</text>
"""


def svg(rounded: bool, scale: float) -> str:
    """rounded: app-icon corners (else full bleed, for maskable). scale: shrink the art to fit a safe zone."""
    bg = (
        f'<rect width="512" height="512" rx="112" fill="{TEAL}"/>'
        if rounded
        else f'<rect width="512" height="512" fill="{TEAL}"/>'
    )
    off = 256 * (1 - scale)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <title>Lingua</title>
  {bg}
  <g transform="translate({off:.1f} {off - 14 * scale:.1f}) scale({scale})">{ART}</g>
</svg>
"""


def render(src: Path, size: int, dest: Path, flatten: bool = False) -> None:
    cmd = ["magick", "-background", "none", "-density", "288", str(src), "-resize", f"{size}x{size}"]
    if flatten:
        cmd += ["-background", TEAL, "-flatten"]
    subprocess.run([*cmd, str(dest)], check=True)


def main() -> None:
    icon = HERE / "icon.svg"
    maskable = HERE / "icon-maskable.svg"
    icon.write_text(svg(rounded=True, scale=0.94))
    # Maskable icons get cropped to a circle of 80% diameter: keep the art inside it.
    maskable.write_text(svg(rounded=False, scale=0.74))
    render(icon, 192, OUT / "icon-192.png")
    render(icon, 512, OUT / "icon-512.png")
    render(maskable, 512, OUT / "icon-maskable-512.png", flatten=True)
    # iOS rounds the corners itself and shows transparency as black.
    render(maskable, 180, OUT / "apple-touch-icon.png", flatten=True)
    print(f"Icons written to {OUT}")


if __name__ == "__main__":
    main()
