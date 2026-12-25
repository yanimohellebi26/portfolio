"""Small pictures of the projects list: public/thumbs/<id>.webp, 320 pixels wide.

The lines of the list (src/components/Projects/ProjectRow.js) show their picture 70 to 84 pixels
wide: the full capture is only fetched when it is opened larger. Run `python3 scripts/thumbs.py`
(needs Pillow) after a picture changes in src/data/projects.js. shared/thumbs.json keeps the
fingerprint of each source file, and a test fails when a thumbnail is older than its picture.
"""
import hashlib
import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
WIDTH = 320
FOLDER = ROOT / "public/thumbs"

source = (ROOT / "src/data/projects.js").read_text(encoding="utf-8")
files = dict(re.findall(r'^import (\w+) from "\.\./([^"]+\.webp)";$', source, re.M))
pages = {page["path"] for page in json.loads((ROOT / "shared/pages.json").read_text(encoding="utf-8"))}

FOLDER.mkdir(exist_ok=True)
fingerprints = {}
total = 0
for project, name in re.findall(r'^    id: "([\w-]+)",\n    imgPath: (\w+),$', source, re.M):
    if f"/project/{project}" in pages:
        continue  # A project with its own page is shown large.
    original = ROOT / "src" / files[name]
    picture = Image.open(original).convert("RGB")
    picture = picture.resize((WIDTH, round(picture.height * WIDTH / picture.width)), Image.LANCZOS)
    target = FOLDER / f"{project}.webp"
    picture.save(target, quality=80, method=6)
    total += target.stat().st_size
    fingerprints[project] = hashlib.sha256(original.read_bytes()).hexdigest()

(ROOT / "shared/thumbs.json").write_text(json.dumps(fingerprints, indent=2) + "\n", encoding="utf-8")
print(len(fingerprints), "thumbnails,", total // 1024, "kB")
