# Working on this project with more than one AI

Claude, ChatGPT and Gemini cannot talk to each other directly. They share work through the files in this repository, and a person carries results between them.

## State

Days 1 to 13 of the 42 teaching days are built. Next is Day 14, ventilator modes. The full list is in `.claude/skills/anesthesia-or-trainer/references/curriculum.md`, and the facts and sources for each day are in `day1.md` to `day13.md` beside it. `ai-room/` joins these days with a demonstration, an AI consultant and an AI oral exam. `ai-room/`, `day8-simulator/`, `day9-simulator/`, `day10-simulator/`, `day11-simulator/`, `day12-simulator/` and `day13-simulator/` hold a copy of the day notes: after changing them, run `python3 ai-room/update_notes.py`.

## Suggested roles

| Assistant | Job | Output |
|---|---|---|
| Claude | Builds pages, tests them, updates this repository | Code |
| ChatGPT | Checks medical content against full source texts | `reviews/dayN-chatgpt.md` |
| Gemini | Makes realistic pictures and gives a second review | `dayN-simulator/photos/`, `reviews/dayN-gemini.md` |

## Rules for everyone

- Education only. Cases are fictional. No real patient data or identifiable photos.
- English first, with an Egyptian Arabic version. Keep medical terms in English.
- Pictures are realistic, high quality and unique, with no text or logos. Label them as AI-generated, or as a computer-generated 3D model.
- Name a source for every number. Say what was not checked. Never invent a reference.
- If two assistants disagree, record both views with sources. An anesthesia consultant decides, not a vote between AIs.
- Work on a branch, run the tests in `CONTRIBUTING.md`, and do not merge to `main` without the owner's approval.

## Review format

For each point: page and case, the claim, correct or wrong or unsure, the source with a link, and the suggested wording.
