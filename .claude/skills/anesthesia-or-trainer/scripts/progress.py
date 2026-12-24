#!/usr/bin/env python3
"""Local training progress and error notebook. Standard library only, no network.

  progress.py status
  progress.py miss ID "question" "lesson"
  progress.py review ID right|wrong
  progress.py day N

Reviews fall 1, 3, 7 and 14 days after the previous one. A wrong review restarts at 1.
File: $ANESTHESIA_PROGRESS or ~/.anesthesia-trainer/progress.json
"""
import datetime as dt
import json
import os
import pathlib
import sys

GAPS = [1, 3, 7, 14]
FILE = pathlib.Path(os.environ.get("ANESTHESIA_PROGRESS", "~/.anesthesia-trainer/progress.json")).expanduser()


def load():
    return json.loads(FILE.read_text("utf-8")) if FILE.exists() else {"day": 1, "errors": {}}


def save(d):
    FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(d, ensure_ascii=False, indent=2), "utf-8")
    tmp.replace(FILE)


def due_in(days):
    return (dt.date.today() + dt.timedelta(days=days)).isoformat()


def main(a):
    d = load()
    if a == ["status"] or not a:
        today = dt.date.today().isoformat()
        live = {k: e for k, e in d["errors"].items() if e["due"]}
        due = {k: e for k, e in live.items() if e["due"] <= today}
        print(f"day {d['day']} | open errors {len(live)} | mastered {len(d['errors']) - len(live)} | due today {len(due)}")
        for k, e in sorted(live.items(), key=lambda x: x[1]["due"]):
            print(f"{'DUE ' if k in due else '    '}{e['due']}  {k}: {e['question']} -> {e['lesson']} (missed {e['misses']}x)")
        return 0
    if a[0] == "miss" and len(a) == 4:
        old = d["errors"].get(a[1], {"misses": 0})
        d["errors"][a[1]] = {"question": a[2], "lesson": a[3], "misses": old["misses"] + 1, "stage": 0, "due": due_in(GAPS[0])}
    elif a[0] == "review" and len(a) == 3 and a[2] in ("right", "wrong"):
        e = d["errors"].get(a[1])
        if not e:
            print(f"No error with id {a[1]}", file=sys.stderr)
            return 1
        if a[2] == "right":
            e["stage"] += 1
            e["due"] = due_in(GAPS[e["stage"]]) if e["stage"] < len(GAPS) else None
        else:
            e.update(stage=0, misses=e["misses"] + 1, due=due_in(GAPS[0]))
    elif a[0] == "day" and len(a) == 2 and a[1].isdigit() and int(a[1]) > 0:
        d["day"] = int(a[1])
    else:
        print(__doc__, file=sys.stderr)
        return 2
    save(d)
    print("saved")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
