> **Repository Record (AD-008 §6):** Implementation record for build v1.4.6-p1 — SIL Package 008 (Drill rigs, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. He checks it there on iPad and iPhone after the deploy, and rolls back if it fails (his rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.4.6-p1

**Authority:** `SIL-PKG-008-RECONCILED.md` r2 (Architect review of `3c48f7c`: APPROVE; merged by the PO as `b41ac5a`, December 23, 2026) · PO request of December 23, 2026 ("Merge PR 32 and build")
**Branch:** `feat/pkg008-build` · **Build:** `APP_VERSION 1.4.6`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.6-p1`
**Base:** v1.4.5-p1 (app as merged at `0aeb881`; `main` at `b41ac5a`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.5-p1` (`b41ac5a`, the v1.4.5-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 5 hazards H-DR-001 to H-DR-005 and 14 controls C-000658 to C-000671, with the conditions of `SIL-PKG-008-RECONCILED.md` §2 and §3. On rig steps only: C-000668 and C-000316 on H-DF-017, and C-000661 on H-BT-007. No numbered control text changed |
| Old control library | One control reworded, as approved in E-1: "Hand dig or hydrovac within 18 inches of marked utilities" now says 24 inches from either outside edge, with machine digging supervised. It changes on **every step that shows it**, trench and footing steps included. The Product Owner's yes of December 23, 2026 named that reach |
| SIL engine | The words of rig work are swapped for tokens before the other packages read the step (`silP8Norm`, `silP8Part`). So "Drill piers" is not a hand drill, "foundation holes" are not a pour and "Remove spoils" is not demolition. The H-DR rules and the rig rules for approved records, old lines on rig steps (`silP8Lines`) and their controls (`silP8Ctl`), conditions (`silP8Cond`), ranking (`silFocusP8`), and misread words (`silLegacyTextP8`) |
| Suggestion drawer | A conditional rig line carries a "Confirm first" note that states its own condition (`silP8ConfirmNotes`) |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.6`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.6-p1` |
| Lab page, demo page, `A4-LIBRARY-EXPORT.md` | Only the hand dig control, with the same new words (ED-P8-12) |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding. A saved JSA keeps its text, the 18-inch wording included.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 176 | 181 |
| Controls in the app | 647 | 661 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg008.js` (new) — the 32 approved steps, the 14 pairs, the 24-inch line, the ordinary names, words that only look like rig work, rig steps joined with each other and with 15 other jobs, rig steps with a place, the notes, and the app's words and conditions compared with `SIL-PKG-008-RECONCILED.md` | 3,895 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg006.js` | 513 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg007.js` | 1,606 pass, 0 fail — changed only in the two library counts |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.4.5-p1, the "Confirm first" notes, saved JSAs and offline use |

No approved check changed its expectation. A side-by-side run of the 3,268 quoted phrases in the earlier suites against v1.4.5-p1 shows 136 that change, and in all 136 the only change is the 24-inch wording.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P8-1 | The "Confirm first" notes are new crew-facing words. Each starts "Confirm first: only if" and ends: H-DR lines "a drill rig or auger is used", "a drill rig is used", "it is a drill rig mast", "near a rig that could move or restart" or "power lines are near"; silica "drilling in rock or concrete, or it raises silica dust"; caught-between "the rig swings or moves near people"; open hole "a hole is open nearby" or "the hole is big enough to step or fall into"; utilities "drilling into ground that could have utilities"; hand drill lines "a handheld drill is used"; lifting lines "a load is lifted", "the mats are lifted", "the cage is lifted" or "a hoist line lifts them"; spoils "equipment loads or hauls the spoils"; H-RB-001 "bar ends stick up". | §4 asks for a note that states its own condition. |
| ED-P8-2 | **Differs from §4, step 32.** On "Drill rock" and "Drill post holes" the noise line is definite, and so is silica on "Drill rock". All the other lines are Confirm first, as approved. | A rig and a handheld drill both make noise, and both raise silica in rock, so neither depends on which tool it is. §4 already makes silica definite when rock is named. |
| ED-P8-3 | The three lifting lines shown as possible on mats, rods, casing and the rebar cage are H-BT-014, H-RH-002 and H-RH-016, with their approved controls. With a crane or hoist named they are definite, beside the Package 004 lift lines. | §4 says "rigging lines" without naming them. These are the load, the rigging and the hands. |
| ED-P8-4 | When the step names the rig, it settles a doubtful word: "Raise mast on drill rig", "Drill through rock with drill rig" and "Change drill bit on rig" are rig work, definite, with no hand drill or hoisting lines. | §5 of the candidate keeps both sets only where the step could be either. |
| ED-P8-5 | Ordinary steps next to the 32: "Work near drill rig" shows H-DR-001, 002, 003 and 005 as possible. "Inspect drill rig" shows H-DR-001 and H-DR-004 as possible. "Service", "Repair" and "Grease drill rig" show both as definite, with C-000660, beside today's maintenance lines. "Measure hole depth", "Clean out drilled shaft" and "Inspect drilled shaft" show the open hole and H-DR-001 as possible. | They showed nothing about the rig or the hole. C-000660 covers servicing. No new words except the notes. |
| ED-P8-6 | C-000055 (face shield) shows when the rig drills and when the auger is cleaned. | The steps where fragments can reach the face. |
| ED-P8-7 | On "Cover open holes" C-000666 and C-000618 come with H-FP-003. "Cover holes in deck" and other floor openings don't get them. | §4, step 28. C-000666 is about drilled holes. |
| ED-P8-8 | Old lines on rig steps bring only the controls of §3. When trench work or footings are named too, the old trench controls stay beside them. C-000669 replaces the old hand dig control wherever both would show, so the crew reads one distance. | §3 and E-2. |
| ED-P8-9 | A hole dug with a two-person or hand auger keeps the hand drill lines and gains the utility line. | It is not a rig, but it goes into the same ground. |
| ED-P8-10 | "Pour auger cast piles" shows the drilling lines and the pour lines. "Pour concrete in pier holes" is the same as "Place concrete in drilled shaft". When other concrete work is named in the step, the jackhammer and form lines stay. | The grout goes in while the auger comes out. |
| ED-P8-11 | "Set outriggers on drill rig" shows the setup lines, not the old crane lines, unless a crane is named. A "track drill rig" is not stud track. | The old library read "outrigger" as a crane and "track" as drywall. |
| ED-P8-12 | The lab page, the demo page and the library export get the 24-inch control too. Nothing else on them changes. | A wrong utility distance shouldn't stay on a page that people can open. |
| ED-P8-13 | Rig work and other work in the same step each keep their own lines, tested in both orders. A line that other work makes certain carries no "Confirm first" note: "Drill piers beside operating forklift" shows caught-between as definite (Codex review of `2b1f9a8`). What only stands beside the work changes nothing about it: "Drill piers beside excavator" is still rig drilling, and only a machine that carries the auger is read as a skid steer auger (Architect and Codex reviews of `d849ec9`). Covering a drilled hole or drill casing shows what "Cover holes in deck" shows, with no handheld-drill lines unless drilling is named as work (Architect review of `d849ec9`). "Set up drill rig on mats" is still setup; only placing the mats is mat work (Codex review of `84821df`). An ordinary step beside the rig, an auger or a drilled shaft ("Drill holes in steel beam near auger", "Dig trench near drill rig") keeps all of its own lines and adds what the nearby rig brings (Codex review of `3b5a37e`). Fueling the rig or calling in locates only quiets lines its own words bring; "Fuel drill rig and mix hardener" keeps every chemical line (Codex review of `12ad7f2`). In a mixed step the parts that are not rig work are also read by themselves, once, and any hazard the joined reading missed is added; a hazard that part makes certain carries no "Confirm first" note. "Set up rig over hole and drill concrete wall" shows the rig lines and the full hand drilling set, and what stands beside one part never reaches the next (Codex review of `79c22d5`). A screw auger in a conveyor or hopper, a door or pump casing, a pump shaft, a mast climber and "drill rods" in a storage rack are not rig work. | When wording is unclear the hazards stay (PO decision, December 19, 2026). |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P8-U1, P8-U2, P8-U4 and P8-U5 stay open. P8-U3 (24 inches) and P3-U16 close when this build is released.
