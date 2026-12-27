# nafas-anesthesia-education-environment

Anesthesia residency training. The project and its pages are in English. Days 1 to 10 and the chat trainer also teach in Egyptian Arabic.

Education only. All cases are fictional. Simulation performance never authorises independent patient care. Never add patient data to this repository.

## Contents

- `.claude/skills/`: four skills that Claude Code loads when it opens this repository
  - `anesthesia-or-trainer`: virtual shifts, vivas, error notebook and 1/3/7/14-day review. Start with "Start Day 1".
  - `anesthesiologist`, `clinical-case-simulator`, `med-mentor`: third-party, see `THIRD_PARTY.md`
- `day1-simulator/index.html`: Day 1 page with machine parts, six picture scenarios, pre-use check, five equipment failures and an error notebook. `ar.html` is the Egyptian Arabic version. `photos/` holds AI-generated equipment pictures (made with Higgsfield), not photographs of real devices. Opened from here it saves in the browser only. The hosted copy is private: https://claude.ai/artifact/NDGM49DcUbUSiFNR6PFpUX
- `day2-simulator/index.html`: gas supply and vaporisers, with an oxygen cylinder calculator, a vaporiser lab and six cases. One file, with an English and Arabic switch. Its pictures are AI-generated too. Hosted copy, private: https://claude.ai/artifact/ViSk9nJq8CaDGJL9sj6Ur9
- `day3-simulator/index.html`: breathing systems and CO2 absorption. A machine connected to a patient with moving gas, faults, a live CO2 trace, low flow and Mapleson calculators, and six cases. English and Arabic switch. AI-generated pictures. Hosted copy, private: https://claude.ai/artifact/NGUJ4kR1UCVshXuzqKanH9
- `day4-simulator/index.html`: capnography and pulse oximetry. A live monitor inside a realistic picture, eleven wave patterns, an apnoea comparison, the oxygen dissociation curve and six cases. English and Arabic switch. AI-generated picture. Hosted copy, private: https://claude.ai/artifact/6gSz3Z35kSSbJxcQiu3DrE
- `day5-simulator/index.html`: ECG, NIBP and arterial line. A machine that runs by itself with moving bellows and a live monitor, twelve wave patterns, labs for transducer height, damping, cuff size and ECG leads, and six cases. English and Arabic switch. AI-generated pictures, with moving parts added to the machine picture. Hosted copy, private: https://claude.ai/artifact/EwSDvHf2rDj7FPtnKQcjVN
- `day6-simulator/index.html`: airway assessment. A 3D mouth with a movable light, a Mallampati quiz, a 3D head and neck for thyromental distance, a 1,000-patient picture of what the tests miss, and six cases. English and Arabic switch. The models are drawn in the browser with WebGL; `photos/` holds still pictures of them for browsers without it. Hosted copy, private: https://claude.ai/artifact/YXF8n1MdgYkWmSEVxzkCtM
- `day7-simulator/index.html`: mask ventilation. A see-inside 3D patient: tilt the head, lift the jaw, add an oral airway and squeeze, and watch oxygen reach the lungs or the stomach beside a live monitor. Eight steps, six study results and six cases. English and Arabic switch. Drawn with WebGL; `photos/` holds still pictures for browsers without it. Hosted copy, private: https://claude.ai/artifact/2dNnqXMTb4bU6QxF4ezswk
- `day8-simulator/index.html`: supraglottic airways. A demonstration plays first: a laryngeal mask goes in, seen from inside the patient. Then the learner sets size, depth, jaw lift, cuff and squeeze beside an AI consultant that can move the mask. Eight steps, six study results and six cases. English and Arabic switch. Drawn with WebGL; `photos/` holds still pictures for browsers without it. The AI works only on the hosted copy. Hosted copy, private: https://claude.ai/artifact/PEN327GfXBEEaxt9q5kvmK
- `day9-simulator/index.html`: intubation and confirmation. Three linked pictures: the head from inside with the line of sight, the larynx as seen past the blade, and a drawn chest view. A demonstration plays first, including three common mistakes. Then the learner positions, lifts, passes the tube and proves it with seven CO2 waves, beside an AI consultant that can move the blade and tube. Stiff neck, videolaryngoscope, stylet and bougie. Eight steps, six study results and six cases. English and Arabic switch. Drawn with WebGL; `photos/` holds still pictures for browsers without it. The AI works only on the hosted copy. Hosted copy, private: https://claude.ai/artifact/NkC3mL7qW5oFpFX1hc2xFU
- `day10-simulator/index.html`: failed intubation and front-of-neck access. Two linked 3D models: the front of the neck, and the head and neck cut in half. A demonstration walks from Plan A to Plan D. Then the learner runs the emergency against the clock, says each failure aloud, and does scalpel, bougie, tube, beside an AI consultant that can do the steps. Patients differ: sometimes a mask works and waking up is right. Eight steps, six study results and six cases. English and Arabic switch. Drawn with WebGL; `photos/` holds still pictures for browsers without it. The AI works only on the hosted copy. Hosted copy, private: https://claude.ai/artifact/Luj8DdseBoUHu8qqoEtWxE
- `day11-simulator/index.html`: the oxygen cascade. Two linked 3D models: an alveolus with its capillary, and working tissue with its mitochondria. A demonstration walks the six steps from the air in the room to the inside of a cell. Then the learner sets inspired oxygen, breathing, shunt, altitude, haemoglobin, cardiac output and the cells themselves, and watches the cascade, the content, the delivery and the extraction move together, beside an AI consultant that can change the patient. Eight steps, six study results and six cases. English and Arabic switch. Drawn with WebGL; `photos/` holds still pictures for browsers without it. The AI works only on the hosted copy. Hosted copy, private: https://claude.ai/artifact/M3F7W8Bu7QyVMdGY2KaUuQ
- `ai-room/index.html`: AI training room for Days 1 to 11. First a demonstration that plays by itself, then the learner controls the Day 7 patient beside an AI consultant that can move the patient, then an AI oral exam with scores. English and Arabic switch. The AI works only on the hosted copy, uses the viewer's own Claude account, and can be wrong. It reads the day notes, so run `python3 ai-room/update_notes.py` after changing them. Hosted copy, private: https://claude.ai/artifact/FRKsULFYFx9hB1xcjt9y5b
- `reviews/`: content reviews. `days1-8-claude.md` is an AI review with a checklist for a human anesthesia consultant
- `consultant-review/index.html`: the problems found so far and nine questions for a human consultant, with answer buttons and a copy button. English and Arabic switch
- `AGENTS.md`: how several AI assistants share this project
- `project-overview/index.html`: what is built and a proposed six-month plan, for showing the project to others
- `simulators/fetch.sh`: downloads four reviewed third-party simulators at pinned commits
- `tests/`: `python3 tests/check_skills.py` (needs PyYAML) and `node tests/check_simulator.js [output folder] [ar.html]`, `node tests/check_day2.js [output folder]`, `node tests/check_day3.js [output folder]`, `node tests/check_day4.js [output folder]`, `node tests/check_day5.js [output folder]`, `node tests/check_day6.js [output folder]`, `node tests/check_day7.js [output folder] [live|learn|case|phone]`, `node tests/check_day8.js [output folder] [watch|try|learn|case|phone]`, `node tests/check_day9.js [output folder] [watch|try|hard|ai|learn|case|phone]`, `node tests/check_day10.js [output folder] [watch|plan|neck|slim|false|ai|show|learn|case|phone]`, `node tests/check_day11.js [output folder] [watch|calc|rules|ai|show|learn|case|phone]`, `node tests/check_ai_room.js [output folder] [watch|try|exam|phone]` (need Playwright)

## Third-party simulators

| Simulator | Licence | Status |
|---|---|---|
| SimTIVA | GPL-3.0 | Page loads. Contacts an analytics service |
| Patient-Monitor | AGPL-3.0 | Display loads. Remote control uses the public relay ntfy.sh |
| Open Vent Sim | MIT | Not run. Needs a Node build |
| AReS | MIT | Not run. Needs Python packages |

## Still open

- The original `nafas-anesthesia` package has not been supplied, so it is not here. `anesthesia-or-trainer` is an interim replacement.
- Clinical sources for Days 1 to 8 were checked through search excerpts, not full text. For Day 9, eight sources were read in full. For Day 10, the official 2025 action cards and three papers were read in full, but not the full 2025 guideline paper. For Day 11, one short paper was read in full; the others were searched for the facts used, and the Everest, low haemoglobin and capillary time figures come from abstracts and search excerpts. Each day note says what was not confirmed.
- The AI room and the Day 8 to Day 11 AI consultants were tested with a stand-in for the AI. The quality of its real answers and marks has not been reviewed.
- Training progress is stored in `~/.anesthesia-trainer/progress.json`, outside this repository.
