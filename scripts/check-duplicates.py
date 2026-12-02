"""Fail if any edition has two articles with the same id, the same slug, or near-identical slugs.

Usage: python3 scripts/check-duplicates.py
Run it after adding articles and before committing.
"""
import collections
import glob
import itertools
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
STOP = set(
    "the a an and or to of in for on your what how is are it its with from at by vs new guide explained "
    "de la le les des du et en pour une un der die das und fur im mit von o os as do da e em para um uma que como".split()
)
problems = []
for f in sorted(glob.glob(str(ROOT / "src/content/articles/*.ts"))):
    cc = pathlib.Path(f).stem
    if cc == "index":
        continue
    s = open(f, encoding="utf-8").read()
    arts = re.findall(r'\n    id: "([^"]+)",\n    slug: "([^"]+)",', s)
    for kind, idx in (("id", 0), ("slug", 1)):
        for value, n in collections.Counter(a[idx] for a in arts).items():
            if n > 1:
                problems.append(f"{cc}: duplicate {kind} '{value}' ({n}x)")
    words = [(a[1], {w for w in a[1].split("-") if w not in STOP and len(w) > 2 and not w.isdigit()}) for a in arts]
    for (sa, wa), (sb, wb) in itertools.combinations(words, 2):
        if wa and wb and len(wa & wb) / len(wa | wb) >= 0.6:
            problems.append(f"{cc}: near-duplicate topics '{sa}' and '{sb}'")

if problems:
    print("\n".join(problems))
    sys.exit(1)
print("no duplicate ids, slugs or topics")
