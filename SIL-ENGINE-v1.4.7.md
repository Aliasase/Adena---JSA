> **Repository Record (AD-008 §6):** Implementation record for build v1.4.7-p1 — SIL Package 009 (Ride testing and trench controls, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.4.7-p1

**Authority:** `SIL-PKG-009-RECONCILED.md` r2 (Architect review of `d6dd158`: APPROVE; merged by the PO as `7d09015`, December 23, 2026) · PO request of December 23, 2026 ("Merge PR 36 and build")
**Branch:** `feat/pkg009-build` · **Build:** `APP_VERSION 1.4.7`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.7-p1`
**Base:** v1.4.6-p1 (app as merged at `8e79cca`; `main` at `7d09015`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.6-p1` (`7d09015`, the v1.4.6-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 4 hazards H-RT-001 to H-RT-004 and 11 controls C-000672 to C-000682, with the conditions of `SIL-PKG-009-RECONCILED.md` §2 and §3. No existing control text changed |
| SIL engine, ride steps | A new layer in front of the earlier packages. A step is read one part at a time (`silP9Read`, `silP9Part`). A part that is ride testing or ride vehicle work gets the lines of §4 (`silP9Lines`), plus what the earlier packages show for any other work it names, less the lines §1 and §4 take off. The other parts are read by the earlier packages exactly as before. `silHazards` and `silControls` are now that layer; the earlier code is unchanged under `silHazardsLib` and `silControlsLib` |
| SIL engine, trench lines | The five old lines of §6 bring their controls when picked alone (`silP9Trench`). A locate step that names no drilling brings the two general utility controls instead of C-000669 (`silP8Ctl`) |
| Suggestion drawer | A conditional ride line carries a "Confirm first" note that states its own condition (`silP9ConfirmNotes`) |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.7`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.7-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 181 | 185 |
| Controls in the app | 661 | 672 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg009.js` (new) — the 32 approved ride steps, every line on them picked alone, the 23 excavation steps with each of the five lines picked alone, the pairs of §7, other names for the same work, words that only look like ride testing, ride steps joined with each other and with 18 other jobs, the notes, and the app's words and conditions compared with `SIL-PKG-009-RECONCILED.md` | 7,240 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg006.js` | 513 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg007.js` | 1,606 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg008.js` | 3,896 pass, 0 fail — changed in the two library counts and in the one approved check, "Call in utility locates" (§6) |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.4.6-p1, the "Confirm first" notes, saved JSAs and offline use |

A side-by-side run of the 3,698 quoted phrases in the earlier suites against v1.4.6-p1 shows no change in any suggested hazard. The controls change in 78: 71 trench steps gain C-000681 and C-000682, and 7 locate steps swap C-000669 for the general hand dig control.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P9-1 | The "Confirm first" notes are new crew-facing words. Each starts "Confirm first: only if" and ends with the condition from §4: "people work near moving ride parts", "a vehicle could roll or roll back", "someone goes onto the track or adjusts the ride", "the run is loud", "the crew works where they could fall to a lower level", "the ride has power", "a winch, come-along or tugger is used", "a vehicle is on the track", "a ride vehicle moves during the check, under power or by gravity", "someone has to go onto the track", "show equipment is part of the test", "show equipment is part of the work", "a ride vehicle or train is launched", "the ride could still be cycled", "the vehicle is pulled", "the vehicle is lifted", "the vehicle is lifted off". | §4 asks for a note that states its own condition. |
| ED-P9-2 | Each part of a mixed step is read by itself and nothing is taken away from any part, in hazards, certainty or controls. Two actions on one thing are two jobs, so "Install and test ride vehicle on track with crane" keeps the setting and landing lines (Codex review of `9d9a0a8`). Two things that share one action keep it: "Remove ride vehicle and steel bracing from track" is also read as "remove steel bracing", and "with crane" at the end belongs to both (Codex review of `f500b67`). The glove and face shield policies still pick the more protective control across the whole step. | "Push train and test brakes" is two jobs. Package 008 showed that reading them together loses lines. |
| ED-P9-3 | The lifting lines shown as possible on "Remove ride vehicle from track" and "Recover stalled ride vehicle" are the ones "Set ride vehicle on track" shows as definite. With a crane, forklift, slings or rigging named they are definite. | §4 says "lifting lines" without naming them. |
| ED-P9-4 | "Struck-by from overhead steel" and H-BT-002 stay on the steps that name ride track today. A test step that names ride track, such as "Cycle ride vehicle on ride track", keeps today's fall lines as definite. | §4 doesn't take them off, both bring controls, and E-5 says not to weaken a live line. |
| ED-P9-5 | The show lines are Confirm first on any ride part that brings them, such as "LOTO ride system", unless the part names show equipment. | Same reason as E-10. |
| ED-P9-6 | Ordinary steps next to the 32 follow the closest one: "Run ride" and "Coaster test runs" are test runs; "Load test dummies in train" on a coaster is step 5; "Rope off test area for ride" is step 13; "Work on lift hill" and "Grease lift hill chain" are step 27; "Inspect ride vehicle", "Clean ride vehicle", "Chock ride vehicle", "Tie down ride vehicle", "Jack up ride vehicle" and "Install seats on ride vehicle" are step 29, with fall lines definite if the track or lift hill is named; other work done during a ride test, such as "Weld bracket during ride testing", is step 25 plus its own lines. | They showed nothing, or the wrong work. No new words except the notes. |
| ED-P9-7 | "Install track before testing" and "Install lift hill track" show the ride track installation lines, not drywall and not test lines. | §5: track with testing is ride track. |
| ED-P9-8 | Weld, bolt, soil, concrete, pressure, electrical and alarm tests are not ride tests. "Load test crane with water bags" and "Test ride track welds" are read as before. | The word "test" alone doesn't mean the ride runs. |
| ED-P9-9 | "Install ride vehicle on track" is read as "Set ride vehicle on track", so it gains H-RH-018 (hands caught at the landing). | Same work. |
| ED-P9-10 | "Remove" is read as taking something off only for a ride vehicle and its parts, ride brakes and the lift chain, test weights, tools, debris, barriers, sensors and locks. Removing anything else, such as steel bracing, keeps the removal and demolition lines. Other work done while the ride is tested keeps every line it has today (Codex review of `5f9fd09`), also when a ride vehicle or part is only named as the place, as in "Remove steel bracing under ride vehicle", or as what the steel holds up, as in "Remove steel bracing supporting ride vehicle" (Codex reviews of `c92dd19` and `f238913`); "Remove ride vehicle bracing" keeps them too. The five hand material lines of E-7 leave only where a vehicle or gauge is pushed, pulled or recovered. "At ground level" takes no fall line off when the step names an edge, pit, trench, platform or other place to fall (Codex review of `55c7e63`). | E-7 and the "must not show" column are about the ride work, not other work beside it. |
| ED-P9-11 | When several trench hazards are picked together, C-000681 and C-000682 show as well as the old trench controls, each once. | They belong to those lines. |
| ED-P9-12 | What is lifted decides the landing control, not what it lands on. A ride vehicle, clearance gauge, test weight or ride part set on ride track brings the general landing and load control lines (C-000472, C-000457), not the steel member ones (C-000032, C-000034 to C-000037). "Set steel column with crane" keeps its steel controls, also when it is paired with a ride step. The ride track lines themselves stay (ED-P9-4). | Architect review of `07d2876`, finding 3. |
| ED-P9-13 | Test weights loaded, unloaded or lifted with a crane, boom truck, gantry, hoist, slings or rigging bring the Package 004 lifting and landing lines with the test weight lines. Loading, or lifting "by hand", brings none of them. A forklift or telehandler keeps its equipment lines. | Same finding: hand loading alone must not imply a crane. |
| ED-P9-14 | "Stop", "shut down", "turn off" or "power down" the ride is read as the work that follows it, on a stopped ride: track access, adjusting, climbing the lift hill, loading weights. It always brings unexpected energization with C-000674 and C-000680. Other work named after it, such as setting steel, keeps every line and control of its own. With no work named it shows unexpected energization, with the ride and fall lines as Confirm first. | Finding 1: stopping the ride is not isolation. |
| ED-P9-15 | Brake pads, calipers, lines, systems and similar words, and "adjust ride", "adjust chain on ride" and wheels or restraints "on coaster", are read like "Adjust brakes on coaster" or "Adjust ride vehicle wheels". Truck, forklift and crane brakes near a ride are not ride brakes. "Test brake system on ride" is step 21. | Findings 1 and 2. |
| ED-P9-16 | A clearance check that names a run at the same time ("during test run", "while cycling", "with test run", "between test runs") shows H-RT-001, H-RT-004 and unauthorized access as definite, and H-RT-002 as definite if a ride vehicle is named. "Before test run" and "after test run" stay as "Check ride clearances". | Finding 2. Before and after a run, the crew still has to say whether a vehicle moves during the check. |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P9-U1 to P9-U4 stay open. P8-U2 is updated.
