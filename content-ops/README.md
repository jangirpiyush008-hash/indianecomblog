# Content operations

- `monitoring.json` — monitoring classes (how often each topic type is checked) and the keyword/category rules that assign articles to them. Override one article with `"overrides": {"cc:articleId": "class"}`.
- `reviews.json` — "checked, no change" records. Recording a review here never changes an article's public updated date.
- `audit-latest.md` — output of `python3 scripts/content-audit.py` (what's due today, what's coming up).
- `plans/YYYY-MM-DD.md` — the daily research report and P0–P3 proposal from the scheduled task.
- `changelog.md` — every applied change, with sources.

The scheduled task "TrendNations daily content check" runs at about 09:00 IST, writes the plan, sends a phone notification, and applies changes only after you reply "go".
