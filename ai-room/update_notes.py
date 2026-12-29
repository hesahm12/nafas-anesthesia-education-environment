"""Copies the day notes into the AI pages, so the AI teaches from the current text.

python3 ai-room/update_notes.py          rewrite the notes in the pages
python3 ai-room/update_notes.py --check  only report whether they are current
"""
import json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
refs = root / '.claude/skills/anesthesia-or-trainer/references'
pages = {'ai-room/index.html': range(1, 14), 'day8-simulator/index.html': [8],
         'day9-simulator/index.html': [9], 'day10-simulator/index.html': [10],
         'day11-simulator/index.html': [11], 'day12-simulator/index.html': [12],
         'day13-simulator/index.html': [13]}


def note(day):
    full = (refs / f'day{day}.md').read_text()
    limits = re.search(r'Checked on.*|Standard teaching.*', full)
    text = re.sub(r'https?://\S+', '', full.split('\n## Sources')[0]).strip()
    return text + ('\n\n' + limits.group(0) if limits else '')


for name, days in pages.items():
    page = root / name
    line = 'const NOTES=' + json.dumps({d: note(d) for d in days}, ensure_ascii=False).replace('<', '\\u003c') + ';'
    old = page.read_text()
    new, count = re.subn(r'(?m)^const NOTES=.*$', lambda _: line, old)
    if count != 1:
        sys.exit(f'NOTES line not found in {name}')
    if '--check' in sys.argv:
        if new != old:
            sys.exit(f'The notes in {name} are out of date. Run python3 ai-room/update_notes.py')
        print('ok notes are current in', name)
    else:
        page.write_text(new)
        print('updated', name)
