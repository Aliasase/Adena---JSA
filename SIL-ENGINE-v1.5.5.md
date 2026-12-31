> **Repository Record (AD-008 §6):** Implementation record for build v1.5.5-p1 — SIL Package 017 (final library package, r1) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.5-p1

**Authority:** `SIL-PKG-017-RECONCILED.md` r1, in review in the same pull request (PR #67) · PO scope answer of December 31, 2026 ("Add the 46 steps too")
**Branch:** `records/pkg017-final` · **Build:** `APP_VERSION 1.5.5`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.5-p1`
**Base:** v1.5.4-p1 (app as merged at `036586b`; `main` at `9b87def`). The earlier engine records still apply.
**Rollback:** branch `rollback/v1.5.4-p1` (`036586b`, the v1.5.4-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 2 hazards, H-EL-001 and H-SH-001, and 7 controls, C-000763 to C-000769, word for word from `SIL-PKG-017-RECONCILED.md` §2 and §3. No existing text changed |
| SIL engine | One new layer in front of the earlier packages (`silP17All`). It adds the lines of §4 to the steps that showed nothing, adds one overhead power line to the plain steps of §5 Part B, and gives controls to the lines of §5 Part C only where the layer below brings none. It takes off the six lines of §6. If a step needs none of this, the answer of the Package 016 layer goes out unchanged. That layer is unchanged under `silHazards16` and `silControls16` |
| Suggestion drawer | The new conditional lines carry a "Confirm first" note (`silP17ConfirmNotes`), worded as in the package |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.5`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.5-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; PPE and permits; branding; the HIGH RISK banner; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 209 | 211 |
| Controls in the app | 752 | 759 |
| Policies | 10 | 10 |
| Of 192 everyday steps, steps that show nothing | 16 | 0 |
| Of 192 everyday steps, steps with a line that brings no controls | 46 | 0 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg017.js` (new) — every table of the package, read from the approved file: each step with its lines in order, each note, each line picked alone; the 192 everyday steps and "Move transformer"; the power line on every plain step of Part B, and the same step with the line named, where nothing changes; the six take-offs and the steps that keep those lines; the candidate's pairs; two jobs in one step; quoted steps of Packages 004 to 016 compared with v1.5.4-p1 | 4,936 pass, 0 fail |
| `tests/sil-regression.js`, `sil-next-cycle.js`, `sil-pkg004.js` | 447, 2,051 and 1,411 pass, 0 fail — unchanged, on the finished app |
| `tests/sil-pkg003.js`, `sil-pkg005.js` to `sil-pkg010.js` | 1,174, 4,958, 515, 1,610, 3,896, 7,238, 3,181 pass, 0 fail |
| `tests/sil-pkg011.js` to `sil-pkg016.js` | 8,163, 4,834, 6,327, 22,399, 20,472, 42,851 pass, 0 fail |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.5.4-p1, the "Confirm first" notes, saved JSAs and offline use |

**How the older suites run.** Packages 003 and 005 to 016 check lines and controls that this package now adds to, so their approved expectations run on the layer under it. No check was deleted or loosened. While they run, `tests/sil-layer16.js` compares that layer with the finished app: 98,119 steps and lines, 0 differences. A line may be missing only if §6 takes it off, and controls that were there must be the same, in the same order. One difference fails the suite. The other edits are the library counts, the drawer's list of note functions, and a version number in the Package 016 suite.

**Side by side with v1.5.4-p1.** 4,145 equipment, handling and trade steps from the earlier packages' word lists, joined steps among them, were run through the layer of v1.5.4-p1 and the finished app. 3,215 show the same lines. The other 930 gain lines, nearly all of them one Confirm first power line, or lose a line that §6 takes off, and nothing else is lost.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P17-1 | The version is 1.5.5 | One package, one patch number |
| ED-P17-2 | Definite lines come first, then Confirm first. The power line stays within the first ten lines, so it is on the drawer's first page | A foreman shouldn't have to press Show More to find it |
| ED-P17-3 | The step is read as a verb and its thing, with up to three plain words between. "Install lights in elevator", "Install wall forms", "Install roof insulation" and "Install ceiling tile" don't read as the new steps | A word that only names a place or another product is not the job |
| ED-P17-4 | A misread word is taken out of the step and the step is read again. A line that still shows comes from something else in the step, and stays: "Install heat exchanger in rain" keeps its weather lines, "Install fireproofing on roof" keeps the roof edge | §6 |
| ED-P17-5 | Two jobs in one step show one power line: the lift's first, then the machine's, then the ladder's, with the controls of each | §5, one line per step |
| ED-P17-6 | "Set RTU" and "Set rooftop unit" read as "Set HVAC unit", and "Test show lift" as testing show equipment | Ordinary names for the listed steps |
| ED-P17-7 | H-EL-001 and H-SH-001 bring their own controls on any step a foreman adds them to | They are new, so no older list may answer for them |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P17-U1 to P17-U3 are new. P16-U4 is answered by this build and closes when it is released.
