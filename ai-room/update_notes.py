"""Copies the day notes into index.html, so the AI teaches from the current text.

python3 ai-room/update_notes.py          rewrite the notes in index.html
python3 ai-room/update_notes.py --check  only report whether they are current
"""
import json, re, sys
from pathlib import Path

here = Path(__file__).resolve().parent
refs = here.parent / '.claude/skills/anesthesia-or-trainer/references'
page = here / 'index.html'

notes = {}
for day in range(1, 8):
    full = (refs / f'day{day}.md').read_text()
    text = full.split('\n## Sources')[0]
    limits = re.search(r'Checked on.*|Standard teaching.*', full)
    text = re.sub(r'https?://\S+', '', text).strip()
    notes[day] = text + ('\n\n' + limits.group(0) if limits else '')

line = 'const NOTES=' + json.dumps(notes, ensure_ascii=False).replace('<', '\\u003c') + ';'
old = page.read_text()
new, count = re.subn(r'(?m)^const NOTES=.*$', lambda _: line, old)
if count != 1:
    sys.exit('NOTES line not found in index.html')
if '--check' in sys.argv:
    if new != old:
        sys.exit('The notes in ai-room/index.html are out of date. Run python3 ai-room/update_notes.py')
    print('ok AI notes are current')
else:
    page.write_text(new)
    print('AI notes updated')
