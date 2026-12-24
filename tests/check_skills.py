import os, pathlib, re, subprocess, sys, tempfile
import yaml
K = pathlib.Path(__file__).resolve().parents[1] / '.claude/skills'
for s in ['anesthesiologist', 'clinical-case-simulator', 'med-mentor', 'anesthesia-or-trainer']:
    fm = yaml.safe_load((K/s/'SKILL.md').read_text().split('---')[1])
    miss = set()
    for f in (K/s).rglob('*.md'):
        for r in re.findall(r'`((?:\./)?(?:references|formats|scripts|assets)/[\w./-]+\.\w+)`', f.read_text()):
            if not (K/s/r).exists():
                miss.add((f.name, r))
    print(s, '| name ok', fm['name'] == s, '| desc', len(fm['description']), '| missing refs', miss or 'none')
print('cases', len(list((K/'clinical-case-simulator/references/cases').glob('*.md'))))
x = str(K/'anesthesia-or-trainer/scripts/progress.py')
env = {**os.environ, 'ANESTHESIA_PROGRESS': tempfile.mkdtemp() + '/p.json'}
def run(*a):
    r = subprocess.run([sys.executable, x, *a], env=env, capture_output=True, text=True)
    print(a, r.returncode, (r.stdout + r.stderr).strip())
run('status'); run('miss', 'a', 'Q', 'L'); run('status')
for _ in range(4):
    run('review', 'a', 'right'); run('status')
run('review', 'a', 'wrong'); run('status'); run('review', 'zz', 'right'); run('day', '2')
