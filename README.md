# nafas-anesthesia-education-environment

Anesthesia residency training: Egyptian Arabic explanations, English medical terms.

Education only. All cases are fictional. Simulation performance never authorises independent patient care. Never add patient data to this repository.

## Contents

- `.claude/skills/`: four skills that Claude Code loads when it opens this repository
  - `anesthesia-or-trainer`: virtual shifts, vivas, error notebook and 1/3/7/14-day review. Start with "Start Day 1".
  - `anesthesiologist`, `clinical-case-simulator`, `med-mentor`: third-party, see `THIRD_PARTY.md`
- `day1-simulator/index.html`: Day 1 page with machine parts, pre-use check, five equipment failures and an error notebook. Opened from here it saves in the browser only. The hosted copy is private: https://claude.ai/artifact/NDGM49DcUbUSiFNR6PFpUX
- `simulators/fetch.sh`: downloads four reviewed third-party simulators at pinned commits
- `tests/`: `python3 tests/check_skills.py` (needs PyYAML) and `node tests/check_simulator.js` (needs Playwright)

## Third-party simulators

| Simulator | Licence | Status |
|---|---|---|
| SimTIVA | GPL-3.0 | Page loads. Contacts an analytics service |
| Patient-Monitor | AGPL-3.0 | Display loads. Remote control uses the public relay ntfy.sh |
| Open Vent Sim | MIT | Not run. Needs a Node build |
| AReS | MIT | Not run. Needs Python packages |

## Still open

- The original `nafas-anesthesia` package has not been supplied, so it is not here. `anesthesia-or-trainer` is an interim replacement.
- Clinical sources were checked through search excerpts, not full text. See `.claude/skills/anesthesia-or-trainer/references/day1.md`.
- Training progress is stored in `~/.anesthesia-trainer/progress.json`, outside this repository.
