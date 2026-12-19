"""يجهّز صور عبوات الأدوية للموقع.

1) حط الصور في مجلد new_photos جنب الملف ده.
2) سمّي كل صورة برقم تسجيل الدواء (ظاهر في صفحته):
       2207257788.jpg
   ولو أكتر من صورة لنفس الدواء:  2207257788_2.jpg
3) شغّل الملف. الصور بتتصغّر وتتحط في photos، ومكان التصوير بيتمسح منها.
"""
import json
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow ناقصة. شغّل:  C:\\Python315\\python.exe -m pip install pillow")

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

HERE = Path(__file__).resolve().parent
SRC, OUT = HERE / "new_photos", HERE / "photos"
SRC.mkdir(exist_ok=True)
OUT.mkdir(exist_ok=True)

names = {}
for row in json.loads((HERE / "data.json").read_text(encoding="utf-8")):
    names.setdefault(str(row[7]), f"{row[1]} | {row[4]} | {row[5]}")

added = failed = 0
for f in sorted(SRC.iterdir()):
    if not f.is_file() or f.name.lower() in ("thumbs.db", "desktop.ini"):
        continue
    reg = f.stem.split("_")[0].strip()
    if reg not in names:
        print(f"X  {f.name}: مفيش دواء برقم التسجيل ده")
        failed += 1
        continue
    try:
        with Image.open(f) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im.thumbnail((1200, 1200))
            im.save(OUT / f"{f.stem.replace(' ', '')}.webp", quality=82)
    except Exception as e:
        print(f"X  {f.name}: الصورة ما اتقرتش ({e})")
        failed += 1
        continue
    print(f"OK {f.name}  ->  {names[reg]}")
    added += 1

index = {}
for f in sorted(OUT.glob("*.webp")):
    index.setdefault(f.stem.split("_")[0], []).append(f.name)
(OUT / "index.json").write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
print(f"PHOTOS_READY added={added} failed={failed} drugs_with_photos={len(index)}")
