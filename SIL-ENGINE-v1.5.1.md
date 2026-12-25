> **Repository Record (AD-008 §6):** Implementation record for build v1.5.1-p1 — SIL Package 013 (Steel erection, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.1-p1

**Authority:** `SIL-PKG-013-RECONCILED.md` r2 (Architect review of `8b7b7f8`: APPROVE; merged by the PO's authorization as `43e62b1`, December 25, 2026) · PO request of December 25, 2026 ("Yes" to "Should I merge PR 52 and start the build?", recorded in PR #52)
**Branch:** `feat/pkg013-build` · **Build:** `APP_VERSION 1.5.1`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.1-p1`
**Base:** v1.5.0-p1 (app as merged at `06a836b`; `main` at `43e62b1`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.5.0-p1` (`43e62b1`, the v1.5.0-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 2 hazards, H-SE-001 and H-SE-002, and 10 controls, C-000722 to C-000731, with the conditions of `SIL-PKG-013-RECONCILED.md` §2. No existing control text changed |
| SIL engine | A new layer in front of the earlier packages. It reads a step for the steel jobs of §5 (`silP13Read`). If it finds one, it shows that step's lines, keeps every other line the step showed before unless §6 names it, and sets what each line brings when picked alone (`silP13Build`, `silP13Own`, §4). If it finds none, the answer of the Package 012 layer goes out unchanged. That layer is unchanged under `silHazards12` and `silControls12` |
| Trench controls | The eight trench controls come off the collapse line (H-BT-013) on the steel steps, and on steps that cut, demolish or remove steel (`silP13Takes`), unless the step names digging |
| Suggestion drawer | A conditional line carries a "Confirm first" note that states its own condition (`silP13ConfirmNotes`), worded as in §5 |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.1`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.1-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 195 | 197 |
| Controls in the app | 711 | 721 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg013.js` (new) — every step of §5 and every wording under "The same reading covers", with every line, every note and nothing extra, checked against the step names in the approved file; the words that change a step; the lines of §4 picked alone; each step's lines together; the pairs of §7; 88 steps that must not change, with lines, notes and controls compared with the layer under this one; steps that mix steel with other work; the corrections of the build review; what the finished app shows on the four steps that the Package 011 suite compares one layer down; 500 odd word orders; and the app's words compared with the approved file | 6,327 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — two library counts and one expectation (below) |
| `tests/sil-pkg004.js` | 1,411 pass, 0 fail — two expectations (below) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — two library counts |
| `tests/sil-pkg006.js` | 515 pass, 0 fail — two library counts and one expectation (below) |
| `tests/sil-pkg007.js` | 1,610 pass, 0 fail — two library counts and two expectations (below) |
| `tests/sil-pkg008.js` | 3,896 pass, 0 fail — two library counts; reads this package's notes too |
| `tests/sil-pkg009.js` | 7,238 pass, 0 fail — two library counts; reads this package's notes too; two expectations (below) |
| `tests/sil-pkg010.js` | 3,181 pass, 0 fail — two library counts; one step compares the layers under this one |
| `tests/sil-pkg011.js` | 8,163 pass, 0 fail — two library counts; four named steps compare the layers under this one. Every other step there is still checked in the finished app |
| `tests/sil-pkg012.js` | 4,834 pass, 0 fail — two library counts; its version check no longer names 1.5.0; "Weld beam connections" replaces "Erect steel columns" in the list of steps that must not change |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.5.0-p1, the "Confirm first" notes, saved JSAs and offline use |

**Older expectations that changed, each because the approved r2 says so:**

| Suite and step | Was | Now | From |
|---|---|---|---|
| 003, FP-2 "Use beamers while erecting structural steel" | Shows "Struck-by from overhead steel" | Shows H-BT-014, the suspended load | §6 |
| 004, A-40 "Install structural steel while using sliding fall protection anchors" | Brings C-000034 | Brings C-000545 | E-11 |
| 004, M-13 "Set steel beams with crane and connect to columns" | Brings C-000034 | Brings C-000545, and neither C-000033 nor C-000034 | E-11, B-3 |
| 006, P7 and 007, P3 "Set steel column with crane"; 007, m "Set wall forms and structural steel columns" | Shows "overhead steel" | Shows H-BT-014, and not the old line | §6 |
| 009, R2 "Stop ride before unloading steel" | Five old handling lines | H-SE-001, strain and trips | §6 |
| 009 "Set lift hill steel"; 010 "Set box girder with crane"; 011 "Install steel deck over pipe", "Set column near conduit", "Install roof deck", "Set steel beam" | Compared with the finished app | Compared with the layer each suite tests | §5 |

**Side by side with v1.5.0-p1.** 4,821 phrases, taken from the earlier suites and the Engineer's step lists, were run through the v1.5.0-p1 app and this one. 4,500 are not read by this package, and for them the lines, their order, the notes, the controls of each line alone and the controls of all lines together are the same. The one exception is 33 steps that take steel down, which lose only the trench controls on the collapse line. The other 321 are steel steps: each keeps every old line that §6 or the ground level rule doesn't take off, and every line this package adds brings a control.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P13-1 | The version is 1.5.1 | One package, one patch number, as before 1.5.0 |
| ED-P13-2 | **"Cut steel" loses the trench controls on its collapse line.** Nothing else on it changes. "Cut steel near trench" keeps them | The Architect's ruling in the build review: accepted as a narrow exception for structural steel (B-1). r2 §6 now says so |
| ED-P13-3 | "Shake out beams", "Shake out joists", "Shake out decking" and "Stage beams" keep today's edge fall and dropped tools lines. They bring the controls of §4 | §6 takes those lines off the unloading steps only. "Assemble trusses on ground" keeps its dropped tools line for the same reason |
| ED-P13-4 | A line that is definite today stays definite where the table says Confirm first, apart from the truck line (E-21). When the step names a lift, ladder, scaffold or height, Fall and Drop are definite. A come-along or turnbuckle makes Tension definite | "Only if you work off the ground" says nothing on "Install girts from lift" |
| ED-P13-5 | "On the ground" does not count when it says where other people are, or in "slab on grade": "Install steel beams above crew on the ground" keeps Fall and Edge. Steel set "in the yard" keeps today's lines without the general fall line, as Package 005 has it | Package 005's approved cases |
| ED-P13-6 | "Overhead crane", "bridge crane", "gantry" and "jib crane" make Load, Release and Landing definite and keep today's approved lines. They do not add the outrigger and power line set | Package 004's approved case M-15, a crane in a fab shop |
| ED-P13-7 | "Install crane beams" and "crane runway beams" read as beams. The old crane lines come off, because the crane is what is being built | Same as step 52 |
| ED-P13-8 | A named power line shows H-RH-044 as definite on any steel step. A sling, choker or strap named with a forklift or telehandler shows H-RH-066 | §5, "a step always shows what it names"; §7, the pair for slings on a forklift |
| ED-P13-9 | An edge, opening or overhead work named in the step shows Edge, Opening or Drop as definite on any steel step, ground level included | §5 |
| ED-P13-10 | A step with two steel jobs shows the lines of both, definite over Confirm first. "Bolt up", "connect", "plumb" or "shoot down" standing alone beside a steel step is about that steel. The part of a step that is not steel keeps the lines and controls it brings by itself, on the shared lines too: "Set wall forms and structural steel columns" brings C-000645 on Collapse, in either order. The collapse and edge lines also take the approved controls of a part that doesn't show them by itself, such as demolition | "Set beams and bolt up"; the mixed steps of Packages 007, 009 and 011; finding 1 of the build review (B-2) |
| ED-P13-11 | On a safety cable, the edge line keeps C-000559, which it brings today. A fall line keeps today's other controls, such as C-000040 in a lift. With a crane named, Load, Release and Landing bring the §4 controls and today's, apart from the stay-clear wordings that C-000545 replaces | §6 names every control that comes off, and these are not on it; finding 2 of the build review (B-3) |
| ED-P13-12 | Static lines also bring C-000569 and C-000566 on the gear line | §4 |
| ED-P13-13 | Ordinary names next to the approved wordings follow the same step: "Install steel", "Raise columns", "Install bracing", "Set I-beams", "Receive steel", "Align beams" and "Unload girts" | They miss the same hazards. No new words |
| ED-P13-14 | Not read as steel: rebar, forms, concrete, precast, masonry, wood, engineered wood, floor and ceiling joists, form stringers and joists, scaffold, shoring, pipe, duct, electrical, doors, tanks, elevator beams, spreader beams, composite, pool and bridge decks, metal studs, scenery and stage work. "Install truss" and "Unload trusses" may be show trusses, so they keep today's lines | §6. Ambiguous wording keeps its hazards |
| ED-P13-15 | C-000545 also replaces C-000457 on a step that only sets steel, such as "Hang iron with crane". A step with another load ("Set ride vehicle and steel beam with crane", "Unload and set steel") keeps C-000457 for that load, and keeps what that part's own lines say about standing under it | C-000457 says "Never go under a moving load", and C-000545 lets connectors under it. Package 004 already shows one or the other |
| ED-P13-16 | "On forks" takes off Load and Release on the yard and unloading steps only. "Land deck bundles on forks" keeps them, because the bundle is still being set down on the frame. "On forklift" and "with forklift" stay Confirm first | Finding 3 (B-4). Ambiguous wording keeps its hazards |
| ED-P13-17 | "By hand" with a crane named only as nearby keeps six crane lines that fit a crew beside it (H-RH-002, H-RH-020, H-RH-029, H-RH-038, H-RH-042, H-RH-044), and Equipment. Beside a shop crane it keeps H-RH-002 and H-RH-042. Load is Confirm first, "only if the crane has a load in the air near you", and brings the stay-clear control alone. On "Set beams by hand near crane", Load, Release and Landing stay definite, because §5 has them on every beam | Finding 3 (B-5) |
| ED-P13-18 | "Move steel near crane", with no "by hand", keeps the full crane set | It doesn't say how the steel is moved. Ambiguous wording keeps its hazards |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P13-U1 and P13-U2 stay open, and P13-U3 is new. It lists steel wordings that did not change, such as "Fly joists with crane" and "Install clip angles".
