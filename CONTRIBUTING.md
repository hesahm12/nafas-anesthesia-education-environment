# How to help

You don't need to know how to code. A correction from a doctor is the most useful thing this project can get. English or Arabic is fine.

## Report a mistake or give feedback

Open the **Issues** tab, click **New issue**, and choose a form:

- **Medical correction**: something is wrong, unsafe or out of date.
- **Learner feedback**: something was confusing, or did not work.

**Never post patient information.** No names, hospital numbers, dates, photographs or screenshots of real patients or monitors. Issues are public.

## Review a day as a consultant

1. Open one day page and read its steps and cases.
2. For each point, give the page and case, what it says, whether it is correct, a source, and the wording you suggest.
3. Send it as a medical correction. `consultant-review/index.html` has nine questions that are already waiting for an answer.

If two reviewers disagree, both views are recorded with their sources, and an anesthesia consultant decides.

## Change the files yourself

1. Fork the repository and make a branch.
2. Make one change at a time.
3. Run the tests for the pages you changed.
4. Open a pull request and fill in the form.

Rules for content:

- Cases are fictional.
- Every number has a source with a link. If you could not check it, say so.
- English first, with an Egyptian Arabic version. Keep medical terms in English.
- Pictures are realistic, have no text or logos, and are labelled as AI-generated or as 3D models.
- After changing a day note, run `python3 ai-room/update_notes.py`.

Your contribution is shared under the [MIT license](LICENSE).

## Tests

These need Python 3 with PyYAML, and Node with Playwright and its Chromium browser. Run them from the main folder. `out` is any folder for screenshots.

| Pages | Command |
|---|---|
| Skills | `python3 tests/check_skills.py` |
| Day 1 | `node tests/check_simulator.js out`, and `node tests/check_simulator.js out ar.html` for Arabic |
| Days 2 to 6 | `node tests/check_day2.js out`, and the same for 3 to 6 |
| Day 7 | `node tests/check_day7.js out [live\|learn\|case\|phone]` |
| Day 8 | `node tests/check_day8.js out [watch\|try\|learn\|case\|phone]` |
| Day 9 | `node tests/check_day9.js out [watch\|try\|hard\|ai\|learn\|case\|phone]` |
| Day 10 | `node tests/check_day10.js out [watch\|plan\|neck\|slim\|false\|ai\|show\|learn\|case\|phone]` |
| Days 11 and 12 | `node tests/check_day11.js out [watch\|calc\|rules\|ai\|show\|learn\|case\|phone]` |
| Day 13 | `node tests/check_day13.js out [watch\|calc\|rules\|sums\|ai\|show\|learn\|case\|phone]` |
| AI room | `node tests/check_ai_room.js out [watch\|try\|exam\|phone]` |

The word in brackets runs one part. Leave it out to run all of them.
