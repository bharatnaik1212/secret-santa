"""Optional: shrink photos so the site loads fast.
   pip install pillow
   python optimize_photos.py          (run inside this folder, after adding photos)
Resizes every .jpg in images/ in place (long side max 1600 px). Keep your originals."""
from pathlib import Path
from PIL import Image, ImageOps

for f in (Path(__file__).parent / "images").rglob("*.jpg"):
    im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
    limit = 700 if f.name.startswith("ceo-") else 1600
    im.thumbnail((limit, limit))
    im.save(f, quality=82, optimize=True, progressive=True)
    print("optimized", f)
