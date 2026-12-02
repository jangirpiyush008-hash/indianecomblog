"""Content monitoring audit for all 10 editions.

Classifies every article into a monitoring class (how often its topic changes),
works out when it was last checked, and lists what is due today.

  python3 scripts/content-audit.py            # print summary + write content-ops/audit-latest.md
  python3 scripts/content-audit.py --json     # machine-readable list of due articles

"Last checked" = the latest of the article's updatedAt, publishedAt and any entry
in content-ops/reviews.json. Record a "checked, no change" review there instead of
touching updatedAt — the public "Updated" date must only move when content changes:

  python3 scripts/content-audit.py --reviewed in:a-digiyatra-explained us:some-id ...

Override a classification in content-ops/monitoring.json -> "overrides": {"cc:id": "class"}.
"""
import datetime as dt
import glob
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OPS = ROOT / "content-ops"
CONFIG = json.loads((OPS / "monitoring.json").read_text())
REVIEWS_PATH = OPS / "reviews.json"
REVIEWS = json.loads(REVIEWS_PATH.read_text()) if REVIEWS_PATH.exists() else {}
CLASSES = CONFIG["classes"]
TODAY = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30)))


def parse_articles():
    out = []
    for f in sorted(glob.glob(str(ROOT / "src/content/articles/*.ts"))):
        cc = pathlib.Path(f).stem
        if len(cc) != 2:
            continue
        s = f and open(f, encoding="utf-8").read()
        for chunk in re.split(r"\n  \{\n", s)[1:]:
            m = re.search(r'\n?    id: "([^"]+)",\n    slug: "([^"]+)",', "\n" + chunk)
            if not m:
                continue
            g = lambda k: (re.search(rf'\n    {k}: "([^"]*)"', "\n" + chunk) or [None, ""])[1]
            tags = re.search(r"tags: \[([^\]]*)\]", chunk)
            out.append({
                "cc": cc, "id": m.group(1), "slug": m.group(2), "title": g("title"),
                "category": g("category"), "publishedAt": g("publishedAt"), "updatedAt": g("updatedAt"),
                "tags": re.findall(r'"([^"]+)"', tags.group(1)) if tags else [],
                "hasProducts": 'type: "products"' in chunk,
            })
    return out


def classify(a):
    key = f'{a["cc"]}:{a["id"]}'
    if key in CONFIG.get("overrides", {}):
        return CONFIG["overrides"][key]
    if a["hasProducts"]:
        return "product-prices"
    hay = " ".join([a["slug"], a["category"], *a["tags"]]).lower()
    for rule in CONFIG["rules"]:
        if rule.get("category") and rule["category"] != a["category"]:
            continue
        if any(k in hay for k in rule.get("keywords", [])) or (rule.get("category") and not rule.get("keywords")):
            return rule["class"]
    return CONFIG["default"]


def when(s):
    return dt.datetime.fromisoformat(s) if s else None


def main():
    arts = parse_articles()
    rows = []
    for a in arts:
        cls = classify(a)
        key = f'{a["cc"]}:{a["id"]}'
        dates = [d for d in (when(a["publishedAt"]), when(a["updatedAt"]), when(REVIEWS.get(key))) if d]
        last = max(dates)
        days = CLASSES[cls]["days"]
        due = last + dt.timedelta(days=days)
        rows.append({**a, "class": cls, "lastChecked": last.date().isoformat(),
                     "nextDue": due.date().isoformat(), "overdueDays": (TODAY - due).days})

    if "--reviewed" in sys.argv:
        for key in sys.argv[sys.argv.index("--reviewed") + 1:]:
            REVIEWS[key] = TODAY.isoformat(timespec="seconds")
        REVIEWS_PATH.write_text(json.dumps(REVIEWS, indent=2, sort_keys=True) + "\n")
        print(f"recorded {len(sys.argv) - sys.argv.index('--reviewed') - 1} review(s)")
        return

    due = sorted([r for r in rows if r["overdueDays"] >= 0], key=lambda r: (CLASSES[r["class"]]["days"], -r["overdueDays"]))
    if "--json" in sys.argv:
        print(json.dumps(due, indent=1, ensure_ascii=False))
        return

    lines = [f"# Content audit — {TODAY.date().isoformat()}", "",
             f"Articles: **{len(rows)}** · due for a check today: **{len(due)}**", "",
             "## Monitoring schedule (articles per class)", "",
             "| Class | Check every | " + " | ".join(c.upper() for c in sorted({r['cc'] for r in rows})) + " | Total |",
             "|---|---|" + "---|" * (len({r['cc'] for r in rows}) + 1)]
    ccs = sorted({r["cc"] for r in rows})
    for cls, meta in sorted(CLASSES.items(), key=lambda kv: kv[1]["days"]):
        counts = [sum(1 for r in rows if r["cc"] == c and r["class"] == cls) for c in ccs]
        if sum(counts):
            lines.append(f"| {meta['label']} | {meta['days']} days | " + " | ".join(map(str, counts)) + f" | {sum(counts)} |")
    lines += ["", "## Due now", ""]
    if not due:
        lines.append("Nothing is due today.")
    for r in due:
        lines.append(f"- `{r['cc']}` **{r['class']}** — {r['title']} (`{r['slug']}`), last checked {r['lastChecked']}, "
                     f"{'due today' if r['overdueDays'] == 0 else str(r['overdueDays']) + ' days overdue'}")
    lines += ["", "## Coming up (next 7 days)", ""]
    soon = sorted([r for r in rows if -7 <= r["overdueDays"] < 0], key=lambda r: r["nextDue"])
    for r in soon:
        lines.append(f"- {r['nextDue']} · `{r['cc']}` {r['class']} — {r['title']}")
    (OPS / "audit-latest.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines[:12 + len(CLASSES)]))
    print(f"\nDue now: {len(due)} · coming up in 7 days: {len(soon)} · full list in content-ops/audit-latest.md")


if __name__ == "__main__":
    main()
