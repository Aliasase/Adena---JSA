> **Repository Record (AD-008 §6):** Implementation record for build v1.4.9-p1 — SIL Package 011 (Pipe, duct, electrical and mechanical, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.4.9-p1

**Authority:** `SIL-PKG-011-RECONCILED.md` r2 (Architect review of `a5835e4`: APPROVE; merged by the PO's authorization as `4ec66db`, December 24, 2026) · PO request of December 24, 2026 (thumbs-up on "Should I merge PR 44 and start the build?", recorded in PR #44)
**Branch:** `feat/pkg011-build` · **Build:** `APP_VERSION 1.4.9`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.9-p1`
**Base:** v1.4.8-p1 (app as merged at `c8573e3`; `main` at `4ec66db`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.8-p1` (`4ec66db`, the v1.4.8-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 3 hazards, H-PE-001 to H-PE-003, and 11 controls, C-000693 to C-000703, with the condition of `SIL-PKG-011-RECONCILED.md` §2. No existing control text changed |
| SIL engine | A new layer in front of the earlier packages. It reads each part of a step for one of the jobs of §5 and §6 (`silP11Read`), adds that job's lines, takes off the lines §6 says do not belong (`silP11Build`), and sets what each line brings when picked alone (`silP11Own`, §4). Everything else the earlier packages show stays. A step with none of these jobs goes to the earlier code unchanged. `silHazards` and `silControls` are now that layer; the Package 010 layer is unchanged under `silHazards10` and `silControls10` |
| Wherever the line shows (E-13) | "Unexpected energization", "Improper grounding" and "Electrical shock" bring the §4 controls on any electrical step, and a plain lockout gets the mechanical set |
| Old library word matching | "Seal" on something other than a pump no longer reads as pump work, and "track" in track lighting no longer reads as drywall track (`silP11LegacyText`, §6) |
| Suggestion drawer | A conditional line carries a "Confirm first" note that states its own condition (`silP11ConfirmNotes`). Every condition is worded as in §5 and §6 |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.9`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.9-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 186 | 189 |
| Controls in the app | 682 | 693 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg011.js` (new) — the 40 approved steps with every line, every note and nothing extra; the wordings under the tables; every line of §4 picked alone on 61 steps; the pairs of §7; other names for the same work; 49 steps that only look like this work; 15 of the steps joined with 15 other jobs in both orders, 17 of this package's own jobs joined with each other, and 30 jobs in 14 places; and the app's words, conditions and notes compared with `SIL-PKG-011-RECONCILED.md` | 8,163 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg006.js` | 513 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg007.js` | 1,606 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg008.js` | 3,896 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg009.js` | 7,240 pass, 0 fail — changed in the two library counts, one phrase of §5, and one helper that now also reads the new notes (see below) |
| `tests/sil-pkg010.js` | 3,181 pass, 0 fail — changed in the two library counts and five phrases of §5, and its version check no longer names 1.4.8. One more line to check than before ("Pull cable in manhole" also shows shock) |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.4.8-p1, the "Confirm first" notes, saved JSAs and offline use |

**The only approved expectations that changed are the six in §5, as the Architect authorized.** The Package 009 helper that collects "Confirm first" notes for its mixed steps did not know the new notes, so it read "Install conduit" as showing a definite fall. It now reads them, as the drawer does.

A side-by-side run of 2,421 phrases quoted in the earlier suites against v1.4.8-p1 shows 102 that change. 93 gain lines and lose none, and 3 show the same lines in another order. The other 6 lose wrong lines: pump lines on sealing a roof or a duct, drywall lines on track lighting, demolition lines on removing a pipe spool, and process piping lines on pipe supports and on piping taken off a tank.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P11-1 | A job is read only when the pipe, duct, conduit or equipment is what the work is done to. "Install steel deck over pipe", "Set column near conduit", "Install pipe handrail" and "Install light pole" are read as before. "Cut and thread pipe, then install it" is read as three jobs on the pipe. | Wrong lines are the fault Part B fixes. |
| ED-P11-2 | Setting or positioning pipe, duct or equipment with a crane, forklift or hoist shows no fall line of its own, unless the step puts someone up. "Install pipe with crane" keeps it as Confirm first. | Approved Package 005 checks (EX-155, 162, 164, 166, 267) say no fall line there. |
| ED-P11-3 | When a roof is named, H-BT-017 is definite, as in the live app. On a ladder, lift or scaffold only the Package 005 fall lines show. | §5. |
| ED-P11-4 | "Remove water line from tank" and other pipe taken off a tank or vessel keeps the demolition lines, and gains the "Remove pipe" lines. | An approved Package 010 check (ED-P10-4) keeps them. |
| ED-P11-5 | "Pull cable in manhole" and other confined space steps keep the vehicle controls E-6 takes off elsewhere. | An approved Package 010 check says those lines lose nothing. Manholes are often in a street. |
| ED-P11-6 | Pipe spools keep the process piping lines and the pressure reading approved in Package 003, and gain the §5 lines. | 26 approved checks. |
| ED-P11-7 | "Hot", "cold" and "storm" in front of a pipe, line or duct no longer bring the weather lines on these steps, and "steel" in front of a pipe, duct or conduit no longer brings the steel erection lines. Weather the step names itself, such as freezing temperatures, keeps its lines (Codex review of `7f3744a`). "Insulate cold water pipe" showed hypothermia, and "Install steel pipe" showed a leading edge fall. | Wrong hazards on an ordinary step. |
| ED-P11-8 | "Install refrigerant piping" shows step 1 without the pressure line. Other refrigerant work, leak checks and pressure tests included, is read as before. A refrigerant line beside the work does not count (Codex review of `a619bb3`). | E-16: C-000695 must not be used on refrigerant (Codex review of `7e3a9b5`). |
| ED-P11-9 | Ordinary steps next to the 40 follow the closest one: replacing a light, outlet, transformer or switchgear follows installing it; "Replace air handler" is step 15 with shock and energization definite; "Install gearbox" is step 24 without the electrical lines; "Remove cable tray" is "Remove conduit"; "Remove pipe supports" is "Remove duct"; "Leak check pipe" with no gas named is a pressure test; an air or nitrogen test on a tank, hose or valve, and a pipe or line put under pressure, gas lines too, are pressure tests (Codex reviews of `bdf7e7b` and `04112b5`). The thing tested decides, not the place, as in "Pressure test pipe under concrete slab", and a line the step calls live or pressurized keeps its pressure lines as definite (Codex review of `165ae24`). A stated test pressure or test gas always makes it a pressure test (Codex review of `eb60291`). A leak check on a gas line the step calls live, in service or at operating pressure, checks with a gas detector, or checks once the gas is on (Codex review of `f911184`), such as "Test live gas line for leaks", shows step 12's gas line as definite with C-000699 and never says to raise the pressure, unless a pressure test is named (Architect review of `470973e`, finding 2). "To 150 psi" names one; "at 60 psi" is the pressure the line already has (Codex review of `13fd3cd`). LPG, LNG, methane, propane, butane, natural gas, hydrogen and acetylene lines, valves, meters and fittings read as gas ones do (Codex reviews of `b9f2618` and `ea83bab`). "New" takes the gas or asbestos line away only when the pipe worked on is new, not a new gauge, pump or saw (Codex review of `0f41c48`). "PVC" and "plastic" count the same way, so plastic straps on metal conduit take nothing away. "Glue PVC fittings" reads as "Glue PVC pipe". "Tie new pipe into existing pipe" is step 7's tie-in, and "Connect power to motor" reads as "Terminate wire". "Air test tank before entry" is air monitoring as before; "Bleed line" and "Tie into line" name no line and are steps 8 and 7, and "Break into pipe" is step 7; "Hook up motor", "Connect motor leads" and "Connect power" are "Terminate wire"; "Weld pipe supports" loses the process piping lines; "Thread conduit" and "Glue conduit" are steps 4 and 5; "Install hydraulic cylinder" loses the gas cylinder line. | They showed nothing or the wrong work. No new words. |
| ED-P11-10 | In a step with two jobs, each part is also read by itself, for its lines and its controls, also when both jobs are in this package, as in "Replace pump and seal duct" (Codex review of `7e3a9b5`). Jobs joined by "while", "or", "followed by", a slash, "during", a plus sign or a full stop count as two (Codex reviews of `fba5dfe` and `19e69cb`). An exclusion takes a line away only when the job's own word brought it, so "Seal duct next to pump" keeps the pump lines. "Install pipe and weld steel beam" shows the steel lines the pipe hid before. | Mixed steps must not lose lines. |
| ED-P11-11 | On a ride step with two jobs, C-000613 and the tool tether control could be missing if the control list was opened before the hazard list. The layer now reads the hazards first, so the list is the same either way. The fault is in v1.4.8-p1 too. | Found while testing. No wording change. |
| ED-P11-12 | "Electrical" for E-13 means wiring, panels, breakers, motors, generators, lights, outlets, conduit, transformers and similar. Wall and concrete panels, hydraulic motors, wire rope, and proximity, limit, float and pressure switches do not count. A step that names electrical work and also hydraulic work, or a lockout of something not electrical, brings both isolation sets, with C-000060 when hydraulics are named (Architect review of `470973e`, finding 3). Ride and tank lockouts keep their own. | Architect finding 4: actual electrical exposure. |
| ED-P11-13 | At a powered threader with no other work named, the two glove controls and the old glove line leave the whole control list, not only the cuts and hand lines. Handling or any other job named in the step brings them back. "Hand injury" alone goes by the material of each part of the step: copper, aluminum, brass, cast iron and sheet metal bring C-000286, steel or pipe with no material named brings C-000004, and a step with both brings both. What the pipe or duct hangs from or rests on does not count, as in "Hang ductwork from steel beam" (Architect review of `470973e`, finding 4). PVC and other plastic pipe brings neither, because §4 names no glove for it. | E-17. Another line could bring them back beside C-000276. |

## 5. Six approved checks, changed as the Architect authorized

Six steps were named "is read as before" in the Package 009 and 010 suites, and the approved §5 gives them lines. The Engineer held them and brought them to the Architect, who accepted a narrow change for each (Architect review of `470973e`, finding 1). The hold (`SIL_P11_HOLD`) is gone.

| Step | Check | What the app shows now |
|---|---|---|
| Insulate duct | `tests/sil-pkg010.js`, "words that only look like a confined space" | Step 13 |
| Install air handler and duct | same | Steps 14 and 15, both jobs' lines |
| Install sewer pipe in trench | same | Step 1, with every trench line and its controls |
| Test gas line for leaks | same | Step 12, gas as Confirm first |
| Install lights inside show building | same | Step 18, no confined space line |
| Install track lighting and test | `tests/sil-pkg009.js`, "words that only look like ride testing" | Step 18, no ride testing or drywall line |

**The exact change:** for those five Package 010 phrases the check still says "not read as a confined space", and compares the Package 010 layer with the layer under it. For the one Package 009 phrase the check still says "not read as ride testing" and "shows no ride testing line". Every other phrase in both checks is still compared in the whole app. `tests/sil-pkg011.js` now checks the six outcomes from end to end: the approved lines and notes, nothing else, and each line's controls picked alone.

## 6. Still open

`SIL-UNRESOLVED-REGISTER.md`: P11-U1 and P11-U2 stay open, P9-U2 is updated, and P11-U3 is new.
