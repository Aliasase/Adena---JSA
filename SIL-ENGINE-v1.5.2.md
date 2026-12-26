> **Repository Record (AD-008 §6):** Implementation record for build v1.5.2-p1 — SIL Package 014 (Lockout and maintenance, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.2-p1

**Authority:** `SIL-PKG-014-RECONCILED.md` r2 (Architect review of `04c5a3a`: APPROVE, comment 8091396479; merged by the PO's authorization as `e29b7fb`, December 26, 2026) · PO request of December 26, 2026 ("Merge PR 56 and build", recorded in PR #56)
**Branch:** `feat/pkg014-build` · **Build:** `APP_VERSION 1.5.2`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.2-p1`
**Base:** v1.5.1-p1 (app as merged at `e83a9aa`; `main` at `e29b7fb`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.5.1-p1` (`e29b7fb`, the v1.5.1-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 4 hazards, H-LO-001 to H-LO-004, and 10 controls, C-000732 to C-000741, with the conditions of `SIL-PKG-014-RECONCILED.md` §2. No existing control text changed |
| SIL engine | A new layer in front of the earlier packages. It reads a step for the lockout and maintenance jobs of §5 (`silP14Read`). If it finds one, it shows that step's lines, keeps every other line the step showed before unless §6 names it, and sets what each line brings when picked alone (`silP14Build`, `silP14Own`, §4). If it finds none, the answer of the Package 013 layer goes out unchanged. That layer is unchanged under `silHazards13` and `silControls13` |
| Suggestion drawer | A conditional line carries a "Confirm first" note that states its own condition (`silP14ConfirmNotes`), worded as in §5 |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.2`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.2-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 197 | 201 |
| Controls in the app | 721 | 731 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg014.js` (new) — every step of §5 and every wording under "The same reading covers", with every line, every note, definite lines first and nothing extra; the words that change a step; every line of §4 picked alone; each step's lines together; the pairs of §7 in the order of the table; the steps named in §6 and a list of 90 that must not change, with lines, notes and controls compared with the layer under this one; lockout beside other work; and the app's words compared with the approved file. The step names, notes, short names and wordings are read from the approved file | 13,965 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg004.js` | 1,411 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js`, `sil-pkg005.js`, `sil-pkg006.js`, `sil-pkg007.js`, `sil-pkg008.js` | 1,174, 4,958, 515, 1,610 and 3,896 pass, 0 fail — two library counts each |
| `tests/sil-pkg010.js`, `sil-pkg012.js` | 3,181 and 4,834 pass, 0 fail — two library counts each |
| `tests/sil-pkg009.js` | 7,238 pass, 0 fail — two library counts and two expectations (below) |
| `tests/sil-pkg011.js` | 8,163 pass, 0 fail — two library counts and four expectations (below) |
| `tests/sil-pkg013.js` | 6,327 pass, 0 fail — two library counts; its version check no longer names 1.5.1, and its drawer check names this package's notes too |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.5.1-p1, the "Confirm first" notes, saved JSAs and offline use |

**Older expectations that changed, each because the approved r2 says so:**

| Suite and step | Was | Now | From |
|---|---|---|---|
| 009 "Lockout conveyor" | Compared with the finished app | Compared with the layer under this one. The new suite checks the finished app | §5, step 14 |
| 009, ride steps beside "Apply lockout" | Must keep everything the finished app shows on "Apply lockout" alone | Must keep everything "Apply lockout" showed in v1.5.1-p1. A step with ride work is not read by this package (ED-P14-3) | §6 |
| 011 "Replace belt", "Lockout conveyor", "Remove motor" | "Read as before" in the finished app | Read as before in the layers under this one | §5, steps 12, 14 and 47 |
| 011 "Replace bearing", "Replace coupling", "Replace fan" | Six lines and their controls in the finished app | The same check, on the layer under this one. The finished app adds Stored, Shock (CF) and Heavy part (CF), and the new suite checks that the six lines stay definite | §5, step 46 |
| 011, mixed electrical and mechanical isolation ("Lockout hydraulic system and terminate panel") | The mechanical set is "Identify ALL energy sources", "Apply LOTO per site energy control program" and "Verify zero energy state" | The mechanical set is "Identify ALL energy sources", C-000732 and C-000733. A conveyor keeps the old three on this line | E-4 |
| 011 "Lockout hydraulic system" | "Unchanged" with the old mechanical set | The mechanical set in its new words, and still no electrical control | E-4, E-8 |

**Side by side with v1.5.1-p1.** 5,093 phrases, taken from the earlier suites and the Engineer's step lists, were run through the v1.5.1-p1 app and this one. 4,805 are not read by this package, and for them the lines, their order, the notes, the controls of each line alone and the controls of all lines together are the same. The other 288 are lockout and maintenance steps: each keeps every old line that §6 or the access rule of §5 doesn't take off, no step shows both names for start-up or stored energy unless it did before, and every line this package adds brings a control.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P14-1 | The version is 1.5.2 | One package, one patch number |
| ED-P14-2 | The restart rule of E-21 covers all five pressure lines (Pressure, Sudden, Whip, Inject and Spray), on "Test run hydraulic press" too: C-000735, C-000698 and staying out of the line of fire | The Architect's build note in the r2 review |
| ED-P14-3 | **A lockout, restart or test step that names ride work is not read at all**, and keeps v1.5.1-p1's lines and controls. So "Apply lockout, set ride vehicle on track" shows today's lockout lines and the ride isolation control, not C-000732 A ride, a pump or a tank that is only a place or something nearby doesn't hide the job: "Charge forklift battery beside operating pump", "Repair equipment near coaster" and "Lock out fan in ride building" are read. Work on the ride or the pump itself is not | §6 leaves ride lockout to Package 009 and pump repair to a later package. The ride control names the ride's own supply. The nearby pump was raised by the Codex review of `425c361` |
| ED-P14-4 | A step that has a lockout and names a tank, vessel or other space is not read. A duct alone doesn't count unless Package 010 reads the step: "Seal duct and lockout conveyor" is read | §6 |
| ED-P14-5 | "Lock out and terminate panel" is read as locking out the panel, so it keeps today's electrical lines | §6, "Lock out panel" |
| ED-P14-6 | Where a step has two jobs of this package, both show, definite over Confirm first, and one name for start-up and one for stored energy. If another part of the step already uses one of the names, that name stays. A part that isn't lockout or maintenance keeps the lines, certainty and controls it brings by itself | E-2; the mixed steps of Packages 007, 009 and 011 |
| ED-P14-7 | "Change generator oil" keeps Exhaust and no other electrical line than Shock (CF). "Repair generator" shows Ground (CF, power), and it brings C-000700 when picked | §5, "Generator"; the Architect's build note |
| ED-P14-8 | "Remove lockout" keeps the stored energy line it shows today, with the restart controls. "Return equipment to service" and "Repair tire" keep their other lines | §6 doesn't name them |
| ED-P14-9 | "Replace water hose" reads as step 25 without Inject and Spray. "Replace garden hose" is not read | §5, "Water alone never brings Inject or Spray" |
| ED-P14-10 | Zero energy wins over a test run: "Test equipment for zero energy" reads as step 8 | A test run brings restart controls, which would be wrong for proving it is off |
| ED-P14-11 | **Ordinary ways of writing the listed steps are read too**, with no new words shown: "Shut the machine down", "Turn off equipment", "Put guards back on", "Apply personal locks", "Hang lock on lockbox", "Perform PM on equipment", "Repair AC unit", "Put equipment on jack stands", "Crawl under truck", "Raise truck with jack", "Grease forklift", "Lubricate motor", "Remove jam", "Change oil and filter", "Repair forklift hydraulic hose". Named shop machines (press, press brake, drill press, lathe, shear and grinder) read as "Lock out machine" | They miss the same hazards. A foreman writes them |
| ED-P14-12 | "Block up", "block" and "crib" standing alone after a jack or a raised machine are about that machine. "Block walls" and "Lay CMU and block up" are masonry | §6, "The word is block, not masonry" |
| ED-P14-13 | Not read, so today's lines stay: "Repair loader", "Repair telehandler", "Repair backhoe" and other machines §5 doesn't list; "Repair mixer"; "Clean filters"; lockout on a gas, sprinkler or process valve; torch, gas, fire and concrete hoses; seat and safety belts; chainsaws, chain falls and load binders; batteries of smoke detectors, radios, phones and emergency lights; transformer oil; coolant in a saw; a jammed nailer, pipe, drain or pump | §6 and E-20 limit the package to the listed steps. "Repair loader", "Repair telehandler" and "Repair backhoe" wait for a later package, as the Architect ruled in the build review. Their start-up gap stays in P14-U2 |
| ED-P14-14 | The operating lines come off every service step on a parked forklift or crane, such as "Repair hydraulic hose on forklift", "Change oil in forklift" and "Grease crane". They stay when operation, traffic or a machine nearby is named, when the forklift does the lifting ("Repair equipment with telehandler"), and on a test run. "Tip-over" brings C-000736 wherever it shows on these steps, traffic included | Finding 3 of the build review (B-3) |
| ED-P14-15 | A line §6 takes off stays when the step names the work it comes from: "Repair welder beside active welding" keeps the welding lines, "Remove guards during demolition" the demolition lines, "Clean concrete mixer with jackhammer" its two jackhammer lines, "Repair saw while others are cutting" the running saw lines, and "Replace drive belt near conveyor" the conveyor lines. Any other work or hazard a step says is around it ("beside", "near", "next to", "while", "during") is read as another part of the step, so it keeps the lines, certainty and controls it shows by itself: "Change generator oil beside active electrical work" keeps shock, arc flash, burns and electrical fire as definite. "Drive belt" with no conveyor named never shows them. A machine beside the job never changes the job itself: "Charge battery beside operating forklift" stays a plain battery, and shows the forklift lines as well. What is beside the job shows every line it shows by itself: "Raise dump bed near overhead loads" shows "Overhead load exposure". A tool or hot weather the step names keeps its lines too: "Repair welder in extreme heat" keeps heat stress, and "Repair saw in hot weather with grinder" keeps the grinder lines as well | §6, "They stay when welding is named", applied to every group. The words that keep a line are read anywhere in the step: "Inspect equipment, access is awkward" keeps the awkward position line, and "Change hydraulic hose on filter press" the ten process filter lines. Raised by the Codex reviews of `10cc1e6`, `6f8f99e`, `120a73b` and `f2850e0`. The battery case was raised by the Codex review of `6b7d15c`, the overhead load by the review of `f2858ba`, several tools in one step by the review of `7d6489f`, drills and other named tools by the review of `57874ba` |
| ED-P14-16 | One verb covers a list: "Change oil, oil filter, and fuel filter" and "Change oil and tires" read each item. Fuel named beside the oil makes Flammable definite | §5, the "Fuel" rule. Raised by the Codex review of `10cc1e6` |
| ED-P14-17 | A condition of the machine stays with the job, however it is joined on: "Repair forklift while raised on jack stands" shows what "Repair forklift on jack stands" shows. It stays with the job when something beside it is named too, in either order ("Repair forklift while raised on jack stands near traffic", raised by the Codex review of `75f0a07`). A condition written last goes to the job as well ("Repair motor near traffic on jack stands"), unless another machine stands right before it ("near truck on jack stands"). Two conditions of the machine can share one clause ("Repair forklift, on jack stands with exposed wiring"), and what the machine has belongs to it ("Repair forklift, its hydraulic lines are pressurized" brings C-000060, as "with hydraulic lines under pressure" does). "Charge battery on forklift" reads as "Charge forklift battery", and "Change battery in drill" as "Change drill battery". Any vehicle or equipment battery reads the same in both word orders, generators, loaders, telehandlers, compressors and welders included. "Charge forklift battery, battery is hot" reads as "Charge hot forklift battery". A condition the step already states makes its Confirm first line definite: "Change oil while engine is hot" (Hot), "Change table saw blade" (Start and Moving, a stationary saw), "Clean equipment by reaching inside" (Start and Moving), "Lock out equipment at breaker" (Arc, with the controls for throwing a switch, E-22), "Unjam equipment from inside" (Confined), "Replace coolant hose" (Chemical), "Change tire while rim is damaged" (Tire), "Test run equipment indoors" (Exhaust) and an energized machine (Shock) | §5, "Raised", "on stands" and the battery rules. Raised by the Codex reviews of `825c132`, `3a62033`, `474ad48` and `bd8a39d` |
| ED-P14-18 | Power coming back after a lockout is a restart: "Energize equipment after lockout" brings C-000735 and not C-000732. "Unlock equipment" and "Take locks off equipment" read as step 37. "Restart equipment after lockout" stays with Package 011, like "Restart equipment" | §4, restart steps; §6 |
| ED-P14-19 | "Test run hydraulic system" and "Test hydraulic system" read as step 11, and "Test hydraulic system for zero energy" as step 8. The other listed machines may be named in a zero energy check too ("Test motor for zero energy") | Finding 1 of the build review (B-1) |
| ED-P14-20 | A zero energy check that names a circuit, wiring or a panel brings C-000628 and C-000741 on Start and Stored alone. So does a repair, service or troubleshooting step that names wiring, a breaker or another electrical part ("Repair motor with exposed wiring"), and its Shock line is definite. A lockout or a restart does too when it names exposed or damaged wiring or live parts ("Lock out equipment with exposed wiring"). A hydraulic circuit, an access panel and wiring that is only nearby are not | Finding 2 of the build review (B-2); §4, "Electrical" steps. The repair case was raised by the Codex review of `294f5f5`, the lockout case by the review of `459d07a` |
| ED-P14-21 | On these steps' hydraulic machines, "Eye injury from pressure spray" brings the controls §4 lists for Spray (H-BT-024): C-000735, C-000698 and staying out of the line of fire on a restart or test run, and C-000736 *(if Raised shows)*, C-000060, C-000695, C-000063, C-000065, C-000066 and C-000331 on the others. The line itself stays where §5 keeps today's lines, and H-BT-024 takes its place only where §5 lists Spray | The second build review, of `c741feb` (B-4); E-12, the same exposure |
| ED-P14-22 | Work beside the job never adds a line that brings nothing. An older crane or overhead line is not added when its Package 004 line (`SIL-PKG-004-RECONCILED.md` §9) is already there: "Raise dump bed beside active crane" shows H-RH-044, H-RH-050 and H-RH-030, not the older power line, communication and ground bearing lines. Where the older line stays and has no controls of its own, it brings Package 004 controls: "Overhead load exposure" and "Overhead work hazard" C-000033, C-000457 and C-000469 (out from under the load, out of the fall zone and the travel path); power line C-000476; communication C-000465 and C-000466; ground bearing C-000448, C-000449 and C-000450. This holds only on the steps of this package with work beside them. A line that already brought controls keeps them | The third build review, of `89e7f5d` (B-5) |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P14-U1 and P14-U2 stay open.
