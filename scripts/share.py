"""Share pictures of the project pages: public/share/<id>.jpg, 1200 x 630, the top of the page's cover.

Run `python3 scripts/share.py` (needs Pillow) after a cover changes in src/data/studies.js, once
`npm run prompt` has updated shared/pages.json. JPEG, because not every preview reads WebP.
"""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
WIDTH, HEIGHT = 1200, 630

(ROOT / "public/share").mkdir(exist_ok=True)
for page in json.loads((ROOT / "shared/pages.json").read_text(encoding="utf-8")):
    if "cover" not in page or page["language"] != "fr":  # The two languages share one picture.
        continue
    picture = Image.open(ROOT / "src/Assets/Projects/real" / page["cover"]).convert("RGB")
    picture = picture.resize((WIDTH, round(picture.height * WIDTH / picture.width)), Image.LANCZOS)
    target = ROOT / "public/share" / (page["path"].rsplit("/", 1)[1] + ".jpg")
    picture.crop((0, 0, WIDTH, HEIGHT)).save(target, quality=86, optimize=True, progressive=True)
    print(target.relative_to(ROOT), target.stat().st_size // 1024, "kB")
