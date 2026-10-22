"""Builds the deployed photos in public/images from the originals in assets-src/images.

Each photo is saved as WebP, resized to about twice the largest size it is shown at on the
site, so Vercel only stores and serves what the page needs. Originals stay in assets-src
(not deployed). Run:  python scripts/optimize-images.py
"""
from pathlib import Path
from PIL import Image

SRC = Path("assets-src/images")
OUT = Path("public/images")
OUT.mkdir(parents=True, exist_ok=True)

# original file -> (output name, max width, max height)
PHOTOS = {
    "balisilentretreat-view-from-lodge-and-bungalows-2.jpg": ("hero-lodge-view.webp", 1500, 1000),
    "balisilentretreat-the-view-rice-and-4-mtns-2.jpg": ("hero-rice-mountains.webp", 1500, 1000),
    "bali-silent-retreat-view-3-sisters-mountains.jpg": ("hero-three-sisters.webp", 1000, 1000),
    "balisilentretreat-the-view-rice-and-4-mtns-1030x824.jpg": ("hero-rice-mountains-mobile.webp", 900, 900),
    "bali-silent-retreat-flower-1.jpg": ("garden-flowers.webp", 845, 845),
    "yoga-octagon-bale-1-bali-silent-retreat.jpg": ("yoga-octagon.webp", 1100, 1100),
    "bali-silent-retreat-bungalows.jpg": ("bungalows.webp", 1200, 1200),
    "bali-silent-retreat-the-lodge-level-3-dining-2.jpg": ("lodge-cowork.webp", 1100, 1100),
    "Co-Work-Space.jpg": ("cowork-pavilion.webp", 800, 800),
    "bali-silent-retreat-crying-bench.jpg": ("crying-bench.webp", 800, 800),
    "bali-silent-retreat-garden-to-table-5.jpg": ("buffet.webp", 800, 800),
    "bali-silent-retreat-food-bowl.jpg": ("food-bowl.webp", 800, 800),
    "bali-silent-retreat-juices.jpg": ("juices.webp", 1100, 800),
    "bali-silent-retreat-foods-salad.jpg": ("salad.webp", 960, 800),
    "bali-silent-retreat-hot-spring-4a.jpg": ("hot-springs.webp", 1300, 1300),
    "bali-silent-retreat-mountain-range-and-rice-terrace-1.jpg": ("mountain-range.webp", 1920, 1920),
    "Final-Fix2-2048x1024.jpg": ("beyond-the-chaos.webp", 1600, 1600),
    "Final-Fix2-1030x515.jpg": ("beyond-the-chaos-mobile.webp", 1030, 1030),
}

def fit(im, w, h):
    im = im.convert("RGB")
    im.thumbnail((w, h), Image.LANCZOS)
    return im

total_in = total_out = 0
for src, (name, w, h) in PHOTOS.items():
    path = SRC / src
    im = fit(Image.open(path), w, h)
    out = OUT / name
    im.save(out, "WEBP", quality=78, method=6)
    a, b = path.stat().st_size, out.stat().st_size
    total_in += a; total_out += b
    print(f"{name:34s} {im.size[0]}x{im.size[1]:<5} {a/1024:7.0f} KB -> {b/1024:5.0f} KB")

# Link previews (Facebook, WhatsApp, LinkedIn) get a plain 1200 x 630 JPEG
og = Image.open(SRC / "balisilentretreat-view-from-lodge-and-bungalows-2.jpg").convert("RGB")
og = og.resize((1200, round(og.height * 1200 / og.width)), Image.LANCZOS)
top = max(0, (og.height - 630) // 2)
og.crop((0, top, 1200, top + 630)).save(OUT / "og-image.jpg", "JPEG", quality=80, optimize=True, progressive=True)
print(f"og-image.jpg {(OUT / 'og-image.jpg').stat().st_size/1024:.0f} KB")
print(f"TOTAL {total_in/1024/1024:.2f} MB -> {total_out/1024/1024:.2f} MB")
