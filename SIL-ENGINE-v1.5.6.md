> **Repository Record (AD-008 §6):** Implementation record for build v1.5.6-p1 — SIL Package 018 (library gaps before HECA) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.6-p1

**Authority:** `SIL-PKG-018-PLAN.md`, in review in the same pull request (PR #70) · PO answer of January 1, 2027 ("Fix them first.")
**Branch:** `records/pkg018-library-gaps` · **Build:** `APP_VERSION 1.5.6`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.6-p1`
**Base:** v1.5.5-p1 (app as merged at `30ffedb`; `main` at `f762097`, plus the closing record of PR #69, `d5c5693`). The earlier engine records still apply.
**Rollback:** branch `rollback/v1.5.5-p1` (`30ffedb`, the v1.5.5-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 4 hazards, H-RF-001 to H-RF-003 and H-NR-001, and 5 controls, C-000771 to C-000775, word for word from `SIL-PKG-018-PLAN.md` §2 and §3. No existing text changed |
| SIL engine | One new layer in front of the earlier packages (`silP18All`). It adds the rows of §4 to the steps of §5, takes off the lines of §6 where the app misread a word, and gives the controls of §7 to lines that bring none on those steps and on pump repair and removal. If a step needs none of this, the answer of the Package 017 layer goes out unchanged. That layer is unchanged under `silHazards17` and `silControls17` |
| Suggestion drawer | The new conditional lines carry a "Confirm first" note (`silP18ConfirmNotes`), worded as in the plan |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.6`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.6-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; PPE and permits; branding; the HIGH RISK banner; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 211 | 215 |
| Controls in the app | 760 | 765 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg018.js` (new) — the new records; all 36 rows with each note and each line picked alone; every step the Product Owner was told about and every "Do" word with every "To" word, with no empty step and no empty line; the take-offs, and the mixed steps that keep those lines; steps that must not change; one power line per step; two jobs in one step; the check behind the older suites, with 13 made-up faults | 3,436 pass, 0 fail |
| `tests/sil-regression.js`, `sil-next-cycle.js`, `sil-pkg004.js` | 447, 2,051 and 1,411 pass, 0 fail — unchanged, on the finished app |
| `tests/sil-pkg003.js`, `sil-pkg005.js` to `sil-pkg010.js` | 1,174, 4,958, 515, 1,610, 3,896, 7,238, 3,181 pass, 0 fail |
| `tests/sil-pkg011.js` to `sil-pkg017.js` | 8,163, 4,834, 6,327, 22,399, 20,472, 42,851, 7,948 pass, 0 fail |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.5.5-p1, the "Confirm first" notes, saved JSAs and offline use |

**How the older suites run.** The suites of Packages 003 and 005 to 017 keep their expectations, and every call goes to the finished app through `tests/sil-layer17.js`. Where the finished app answers as v1.5.5-p1 did, the suite checks that answer. Where it differs, the whole answer must be the one worked out from v1.5.5-p1 and the tables of `SIL-PKG-018-PLAN.md`: the exact lines, notes, controls and order. The step words are read from that file, never from the app's Package 018 code. 118,785 steps and lines went through it: 118,090 the same, 695 listed differences, 0 not listed. No older check was deleted or loosened. The other edits are the library counts, the drawer's list of note functions, and a version number in the Package 017 suite.

**Side by side with v1.5.5-p1.** The 192 everyday steps of Package 017 show exactly what they showed. Of 688 plain foreman steps, 54 changed, all of them steps of `SIL-PKG-018-PLAN.md` §5 and §6; 634 show exactly what they showed. None of the 54 shows a line that brings no controls. The same list shows more gaps outside this package, logged as P18-U2 for the Product Owner.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P18-1 | The version is 1.5.6 | One package, one patch number |
| ED-P18-2 | Definite lines come first, then Confirm first. The power line stays within the first ten lines | As in Package 017 (ED-P17-2) |
| ED-P18-3 | The step is read as a verb and its thing, with up to three plain words between, as in Package 017. "Install pole lights", "Remove deck forms", "Remove rock wool insulation" and "Clean up broken glass" don't read as the new steps | A word that only names a place or another product is not the job |
| ED-P18-4 | The new hazards bring their own controls on any step a foreman adds them to | They are new, so no older list may answer for them |
| ED-P18-5 | The app builds its rows from the approved steps themselves ("from" in §4), and the plan writes the result out in full. The tests read the written tables | If an approved line changes later, the two differ and the suite fails |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P18-U1 to P18-U3 are new.
