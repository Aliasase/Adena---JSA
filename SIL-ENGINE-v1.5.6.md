> **Repository Record (AD-008 §6):** Implementation record for build v1.5.6-p1 — SIL Package 018 (library gaps before HECA) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.6-p1

**Authority:** `SIL-PKG-018-PLAN.md` (Architect review of `9cd1eea`: APPROVE; merged by the PO's authorization as `1b99882`, January 2, 2027, PR #70) · PO answer of January 1, 2027 ("Fix them first.", "All 302 now" and "Add the seven now") and January 2, 2027 ("Add them first")
**Branch:** `records/pkg018-library-gaps` · **Build:** `APP_VERSION 1.5.6`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.6-p1`
**Base:** v1.5.5-p1 (app as merged at `30ffedb`; `main` at `f762097`, plus the closing record of PR #69, `d5c5693`). The earlier engine records still apply.
**Rollback:** branch `rollback/v1.5.5-p1` (`30ffedb`, the v1.5.5-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 8 hazards, H-RF-001 to H-RF-003, H-NR-001, H-WA-001, H-RR-001, H-DV-001 and H-DV-002, and 14 controls, C-000771 to C-000784, word for word from `SIL-PKG-018-PLAN.md` §2 and §3. No existing text changed |
| SIL engine | One new layer in front of the earlier packages (`silP18All`). It adds the rows of §4 to the steps of §5, takes off the lines of §6 where the app misread a word, and on every step gives the controls of §7 to lines that bring none. If a step needs none of this, the answer of the Package 017 layer goes out unchanged. That layer is unchanged under `silHazards17` and `silControls17` |
| Suggestion drawer | The new conditional lines carry a "Confirm first" note (`silP18ConfirmNotes`), worded as in the plan |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.6`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.6-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; PPE and permits; branding; the HIGH RISK banner; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 211 | 219 |
| Controls in the app | 760 | 774 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg018.js` (new) — the new records; all 221 rows with each note and each line picked alone; all 610 steps of the approved scope by name, and every "Do" word with every "To" word, with no empty step and no empty line; the take-offs, and the mixed steps that keep those lines; steps that must not change; one power line per step; two jobs in one step, with one word or two; the corrections of the first review; the check behind the older suites, with 14 made-up faults. It can run in four parts side by side (`1/4` to `4/4`) | 36,655 pass, 0 fail |
| `tests/sil-regression.js`, `sil-next-cycle.js`, `sil-pkg004.js` | 447, 2,051 and 1,411 pass, 0 fail — unchanged, on the finished app |
| `tests/sil-pkg003.js`, `sil-pkg005.js` to `sil-pkg010.js` | 1,174, 4,958, 515, 1,610, 3,896, 7,238, 3,181 pass, 0 fail |
| `tests/sil-pkg011.js` to `sil-pkg017.js` | 8,163, 4,834, 6,327, 22,399, 20,472, 42,851, 7,948 pass, 0 fail |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.5.5-p1, the "Confirm first" notes, saved JSAs and offline use |

**How the older suites run.** The suites of Packages 003 and 005 to 017 keep their expectations, and every call goes to the finished app through `tests/sil-layer17.js`. Where the finished app answers as v1.5.5-p1 did, the suite checks that answer. Where it differs, the whole answer must be the one worked out from v1.5.5-p1 and the tables of `SIL-PKG-018-PLAN.md`: the exact lines, notes, controls and order. The step words are read from that file, never from the app's Package 018 code. 118,785 steps and lines went through it: 113,876 the same, 4,909 listed differences, 0 not listed. No older check was deleted or loosened. The other edits are the library counts, the drawer's list of note functions, and a version number in the Package 017 suite.

**Side by side with v1.5.5-p1.** Of Package 017's 192 everyday steps, 180 show exactly what they showed. Six of the other twelve name stairs, handrails, doors, windows or precast, and six are in the seven the Product Owner added. Of 688 plain foreman steps, 355 changed: the 302 by name, and 53 that are the first 21 steps and their close neighbors; 333 show exactly what they showed. No step of the 688 or the 192 shows fewer than two hazards, or a line that brings no controls. Of 1,297 plain steps of the third check, all 130 in the Product Owner's trades show two hazards or more, and no step shows a line that brings no controls.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P18-1 | The version is 1.5.6 | One package, one patch number |
| ED-P18-2 | Definite lines come first, then Confirm first. The power line stays within the first ten lines. **Reading set by the Architect at approval (comment 8306687348, January 2, 2027):** the intended safeguard is that the line shows on the first suggestion page (15 lines). On "Install light poles with forklift using forks", the forklift's own overhead power line, kept from before and marked Confirm first, is 13th. When the step names power lines, the line is definite and within the first ten. No engine change was asked for | As in Package 017 (ED-P17-2) |
| ED-P18-3 | The step is read as a verb and its thing, with up to three plain words between, as in Package 017. "Install pole lights", "Remove deck forms", "Remove rock wool insulation" and "Clean up broken glass" don't read as the new steps | A word that only names a place or another product is not the job |
| ED-P18-4 | The new hazards bring their own controls on any step a foreman adds them to | They are new, so no older list may answer for them |
| ED-P18-5 | The app builds its rows from the approved steps themselves ("from" in §4), and the plan writes the result out in full. The tests read the written tables | If an approved line changes later, the two differ and the suite fails |

## 5. Changes after the first push

The first commit of PR #70 (`ed0c03d`) held the first 21 steps. What changed after it:

- The Product Owner added the 302 steps (§4, rows 37 to 130 of the plan, and §7).
- The second reviewer found that "Remove plywood and remove drywall" lost three lines of "Remove drywall". Correct, and fixed: each removal keeps what it shows as a step of its own. The same check showed that "Remove drywall and rebar" read only the first thing, so one word now goes with both things (§5 of the plan). The next review, on `551cbb0`, found the same thing for repairs: "Repair roof and roof fan" lost the fan's maintenance lines. Fixed the same way, for every misread word. Then 920 steps with two jobs were compared with v1.5.5-p1: none loses a line that one of its jobs shows alone. What doesn't carry over is as on v1.5.5-p1: a scaffold brings its own fall lines in place of the general one, and a second thing with no row of its own ("Remove drywall and props") isn't read without its verb.
- The third review, on `8d2281e`, found two more. Doors with springs, closers or hydraulics lost their stored energy line: those keep the whole maintenance list now, and "Repair door" offers the line as Confirm first. And where two jobs each bring a power line, the one that shows now brings the controls of both.
- The fourth review, on `d4607af`, found two more: "Repair fence tensioner" and "Remove plywood and load bearing wall". Instead of adding one more word, a repair step now leaves the machine maintenance list only when the thing itself is what gets repaired (plan §5, Repairs), and words like "load bearing" no longer read as a job.
- The fifth review, on `d9053a4`, found that "Power washing building" showed nothing. The "-ing" forms of every "Do" word were read over, and the wrong ones corrected.
- The sixth review, on `13120cb`, found two more: "Remove lead-painted plywood" lost the lead or asbestos line, and "Power wash building" lacked the hose whip line that "Pressure wash building" shows. Both show now, with controls.
- The seventh review, on `2eb4963`, found that "Set up lights and tents" lacked the tent's lines, because only "set" was carried over. Whole words like "set up" and "clean out" carry over now. Then 484 steps with one word and two things were compared with the two steps apart: the few that still showed a line less got it with the ninth review. Five repair steps with a scaffold or a ladder show its own fall line in place of the general one, by the rule from Package 017.
- The eighth review, on `564c98a`: "Remove silica-contaminated plywood" keeps the silica line now.
- The ninth review, on `887964c`: "Remove plywood and load bearing wall" lacked the wall's collapse and silica lines. The thing a word is carried to now shows every line it shows as a step of its own, with its controls.
- The Product Owner added the last seven steps with "Add the seven now" (16:32 UTC). They have rows 131 to 135, and the washing row now takes any "Pressure wash" or "Power wash" step.
- The Product Owner added the last 280 steps with "Add them first" (January 2, 2027, 00:19 UTC). The 130 have rows 136 to 218. For the 150, one rule now gives the missing controls on every step, in place of a list of steps. "Hidden utilities in walls and slabs", "Unstable structure during phased demolition" and "Lead or asbestos exposure in older structures" got the controls of their twins, because "Demo conveyor" showed them empty. A check of 1,353 other steps then found no line without controls.
- **The Architect's first review** (on `f4837ae`, `VERDICT: CHANGES`, January 2, 2027, 01:18 UTC) had six findings. All are taken:
  1. Fall, edge and opening lines on "Frame floor", "Frame roof", "Install gutters" and "Install antenna" are Confirm first. They are definite when the step names a height or an opening. A step put together on the ground shows its general fall lines as Confirm first, also the one v1.5.5-p1 had as definite. The plain "Frame roof" keeps that one older line as definite.
  2. C-000772 is the Architect's text. C-000771, C-000774 and C-000775 are corrected, and H-RF-001 and H-RF-002 cover refrigerants that burn skin or are toxic.
  3. The power line goes by how the piece is moved, and two lines are no longer put together. Steps with two jobs show one for each.
  4. Bad air in an excavation, hose whip, hot pipes, steam, gas lines and incoming water in rain have controls that fit. Every line of all 221 rows was read against its controls.
  5. Equipment, elevators and rides have their own removal rows, with isolation, stored energy and support before release.
  6. "Repair ladder", the track control and cold dives are corrected. C-000777 gives no distance now.
- The next review by the second reviewer, on `2715333`, found that "Working near power lines" lacked the power line and "Working near steam line" showed nothing. Work near, around or under power lines, with or without "overhead", now always shows H-FP-019 with its controls, and the steam line row has the missing form. Then 900 steps were compared with their "-ing" form: "Firewatch" and "Jacking and boring" were added too. "Dismantling" belongs to earlier packages and is logged (plan §11).
- The review after that, on `bfe0fd0`, found that "Remove plywood before removing drywall" lost three lines of "Remove drywall". Correct, and fixed for any joining word. 490 steps with two jobs joined by "to", "before", "after", "while", "for", "prior to" and "so we can" were compared with v1.5.5-p1. Two lose one line that one of their jobs shows alone, both "Repair roof" joined to "remove plywood" with "to" or "so we can". They are logged here and not changed.
- The next review, on `28e7550`, found two more: "Remove plywood before removing load bearing wall" lacked the wall's silica line, and "Install canopies" showed nothing. Each of two joined removals now shows every line it shows alone, and words that end in y have their plural. The Engineer then read every word of §5 of the plan again in the plural, and with "the", "a", "new", "existing" and "all" in front, more than 3,500 steps. That found a bigger gap of the same kind: place steps showed less, or nothing, with "the" or "a" ("Work on the roof", "Work near the gas line"). All of them show the same lines now. "Repair existing roof" and "Locate existing utilities" got the lines the plain step shows. What is left is a missing trip or heat line on "compressors", "furnaces" and "kilns", as on v1.5.5-p1, two odd plurals, and "Install new steel angle", which shows 11 lines and not 14.
- The review after that, on `b4e90eb`, found the same loss with other words: "Remove plywood before stripping drywall" and "before taking down drywall". Fixed once for every job word of §5: where the old demolition list comes off, each of two joined jobs shows every line it shows alone. A step joined to a "demo" job keeps the old list, as on v1.5.5-p1. 1,248 joined steps were compared with v1.5.5-p1: 18 lose one line that one of their jobs shows alone, all of them "Repair door" joined to another job with "before", "after" or "while".
- The review after that, on `94ed21d`, found "Remove plywood to shore wall": "shore" was missing from the job words. Correct. The list was held against every step and verb the library knows, and 98 missing words were added. Words that are also names of things, such as "tap", "purge" and "vacuum", are added only in the "-ing" form. Two jobs joined by "and" now show every line of both too, where the old demolition list comes off. Of 540 joined steps with the new words, none loses a line against v1.5.5-p1. Any further finding on how two jobs are joined in one step is logged and not changed: a JSA step is one job.
- The review after that, on `f271227`, found a real one: "Remove switchgear access panel" had lost its arc flash line, because T-8 took every access panel for one in a wall. T-8 now counts only for a plain access panel in a building, by a list of words in §5 of the plan. Any other access panel keeps every electrical line. The Engineer then compared 336 steps with equipment, panels, doors and piping for lost energy and fire lines. "Repair door on switchgear", "Repair furnace door" and "Repair bus duct" had lost their maintenance lines, and keep them now. 102 plain "Remove" steps were compared for lost collapse, hidden utility, dust, lead and falling lines: five show fewer kinds, such as no collapse line on "Remove fireproofing", and all five come from approved rows.
- The review after that, on `181e306`, found that a place at the end could lose the step: "Install ceiling in hallway" showed nothing. Correct. A thing marked "last word" in §5 of the plan now also counts when a place or a way follows it. The Engineer then added five places and five ways of working to the first two steps of every "—" row and every thing in the table, 5,840 steps in all. That found the repairs: "Repair light fixture from lift" and "Repair fence with forklift" were read as repairs of the lift and the forklift. After "from", "with" and "using" a machine is now the tool. One step is left that shows fewer lines, "Remove counterweight with crane", and it should: that isn't a stage counterweight.

## 6. Still open

`SIL-UNRESOLVED-REGISTER.md`: P18-U1 to P18-U3 are new.
