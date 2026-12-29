# Anesthesia training before the operating room

Interactive simulators for new anesthesia residents. Watch what happens inside the patient, take control, make the decision, and see why it was right or wrong. In English and Egyptian Arabic. Free and open source.

![Day 10, a failed intubation: the head and neck cut in half with a laryngoscope in the mouth, the four airway plans, and a monitor with no carbon dioxide wave](docs/day10.jpg)

> **Education only.** All cases are fictional. No anesthesia consultant has reviewed the content yet. Success in a simulation never authorises unsupervised patient care. Always follow your supervisor and local protocols.

## Start

1. Download this repository: the green **Code** button, then **Download ZIP**. Unzip it.
2. Open `index.html` in a browser. There is nothing to install.

Each page is one HTML file. Your answers stay in your own browser.

## What is ready

13 of 42 planned days, in folders `day1-simulator` to `day13-simulator`. Each has six cases and a notebook that brings mistakes back after 1, 3, 7 and 14 days.

| Day | Topic | What you do |
|---|---|---|
| 1 | The machine and its failures | Learn 16 parts, check the machine, handle five failures |
| 2 | Gas supply and vaporisers | Work out how long a cylinder lasts, fill a vaporiser with the wrong agent |
| 3 | Breathing circuit | Switch on faults and watch the CO2 trace change |
| 4 | Capnography and pulse oximetry | Read eleven moving waves |
| 5 | ECG and blood pressure | Read twelve patterns, set the transducer, damping and cuff |
| 6 | Airway assessment | Examine a 3D mouth and neck, see how often bedside tests miss |
| 7 | Mask ventilation | Tilt, lift and squeeze, and see where the oxygen goes |
| 8 | Supraglottic airways | Place a laryngeal mask, seen from inside |
| 9 | Intubation and confirmation | Pass the tube, then prove where it is |
| 10 | Failed intubation, front-of-neck access | Go from Plan A to Plan D against the clock |
| 11 | Oxygen cascade | Follow oxygen from the room to the inside of a cell |
| 12 | Preoxygenation | Fill the lung with oxygen, stop the breathing, watch the time |
| 13 | Dead space and shunt | Block the air, then block the blood, and see which number moves |

![Day 13, dead space and shunt: three lung units cut open in 3D, one with its airway plugged and one with its artery clotted, with PaO2, saturation, PaCO2, end-tidal CO2 and the gap between them beside it](docs/day13.jpg)

- **AI training room** (`ai-room/`): a demonstration, an AI consultant beside you, and an AI oral exam.
- **Chat trainer** (`.claude/skills/anesthesia-or-trainer/`): open this repository in Claude Code and type "Start Day 1".
- **Project overview** (`project-overview/`): what is built, and a proposed six-month plan.
- **Next:** Day 14, ventilator modes. The full list is in the [curriculum](.claude/skills/anesthesia-or-trainer/references/curriculum.md).

The AI consultant and AI exam need a copy of the page hosted on claude.ai, and use the viewer's own Claude account. Everything else works from the downloaded files.

## You can help

**Doctors:** no coding is needed. Tell us what is wrong, or answer the nine questions in `consultant-review/index.html`. **Residents:** try a day and say what confused you. See [CONTRIBUTING.md](CONTRIBUTING.md).

## What has not been checked

- No human anesthesia consultant has reviewed the content. `reviews/` holds an AI review of Days 1 to 8.
- Sources for Days 1 to 8 were checked through search excerpts, not full text. For Days 9 to 13, some papers were read in full and others only as abstracts.
- The simulators are teaching models, not validated ones. They are not for predicting what a real patient will do.
- The AI consultants were tested with a stand-in, so the quality of real AI answers has not been reviewed.
- The Arabic text has not been reviewed line by line.

Each [day note](.claude/skills/anesthesia-or-trainer/references/) lists its sources, what its model cannot show, and what was not confirmed.

## How it was made

Claude, an AI, wrote most of the code, lessons and Arabic text under the direction of the repository's owner. Equipment pictures are AI-generated. Patients and organs in Days 6 to 13 are computer-generated 3D models, not photographs.

## Tests

The commands are in [CONTRIBUTING.md](CONTRIBUTING.md#tests). `AGENTS.md` has the rules for AI assistants.

## License

[MIT](LICENSE) for this project's own work. The three third-party skills keep their own licenses, listed in [THIRD_PARTY.md](THIRD_PARTY.md).
