"""Fail if an edition shows the same hero photo twice, or reuses a photo its homepage hero displays.

Usage: python3 scripts/check-images.py
The homepage hero shows all three photos in the "mosaic" layout and only the first in the others.
"""
import collections
import glob
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
heroes = open(ROOT / "src/config/heroes.ts", encoding="utf-8").read()
shown = collections.defaultdict(set)
for cc, block in re.findall(r"\n  (\w\w): \{(.*?)\n  \},", heroes, re.S):
    ids = re.findall(r'u\("([0-9a-f-]+)"', block)
    shown[cc].update(ids if 'layout: "mosaic"' in block else ids[:1])

img_re = re.compile(r'heroImage: "https://images\.unsplash\.com/photo-([0-9a-f-]+)\?')
problems = []
for f in sorted(glob.glob(str(ROOT / "src/content/articles/*.ts"))):
    cc = pathlib.Path(f).stem
    if cc == "index":
        continue
    s = open(f, encoding="utf-8").read()
    seen = collections.defaultdict(list)
    for part in re.split(r'(?=\n  \{\n    id: ")', s):
        m, i = re.search(r'id: "([^"]+)"', part), img_re.search(part)
        if m and i:
            seen[i.group(1)].append(m.group(1))
    for img, ids in seen.items():
        if len(ids) > 1:
            problems.append(f"{cc}: photo {img} used by {', '.join(ids)}")
        if img in shown[cc]:
            problems.append(f"{cc}: photo {img} ({ids[0]}) is also on the {cc} homepage hero")

if problems:
    print("\n".join(problems))
    sys.exit(1)
print("no repeated photos within any edition")
