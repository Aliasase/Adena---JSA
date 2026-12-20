> **Repository Record (AD-008 §6):** Production crosswalk for Package 004, revision r2.2: what v1.4.1-p1 presented for each required scenario (§A, unchanged since r1), the defects found (§B — the 20 defects accepted for correction by Architect Response 001, renamed CD-1 to CD-20 in r2.2), and the re-run on the current implementation base v1.4.1-p12c (§C, r2.2, Architect Response 003 finding 16). Candidate under review — not approved. Nothing in production is changed by this document. No Package 004 implementation is authorized.

# SIL-PKG-004 — Production Crosswalk (r2.2)

§A and §B were run against the v1.4.1-p1 engine (the code in `adena-jsa.html` on `main` at the time), November 26, 2026. Scenario numbers in §A are the regression IDs A-1 to A-50. **L** = legacy keyword library line, otherwise the canonical record ID. Hazard and control counts are the full suggestion lists (the drawer shows 15 at a time).

## A. Baseline by scenario

| # | Task | Hazards / controls | What v1.4.1-p1 presents (first 8) |
|---|---|---|---|
| A-1 | Inspect slings and shackles | 9 / 43 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Pinch points in rigging components; L Rigging failure from overload or damage; L Line of fire during rigging operations; L Overhead work hazard |
| A-2 | Rig structural steel | 14 / 62 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Fall exposure at leading edge and open sides; L Struck-by from overhead steel; L Pinch points in rigging components; L Rigging failure from overload or damage |
| A-3 | Lift beam with two synthetic slings | 14 / 62 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Fall exposure at leading edge and open sides; L Struck-by from overhead steel; L Pinch points in rigging components; L Rigging failure from overload or damage |
| A-4 | Lift sharp-edged steel with roundslings | 9 / 43 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Pinch points in rigging components; L Rigging failure from overload or damage; L Line of fire during rigging operations; L Overhead work hazard |
| A-5 | Hoist unbalanced fabricated assembly | 9 / 43 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Pinch points in rigging components; L Rigging failure from overload or damage; L Line of fire during rigging operations; L Overhead work hazard |
| A-6 | Set up crane beside excavation | 20 / 44 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Cave-in / trench collapse; L Underground utility strike (gas, electric, water; L Falls into open excavation; L Equipment struck-by near excavation edge |
| A-7 | Set crane outriggers over underground vault | 29 / 72 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Cave-in / trench collapse; L Underground utility strike (gas, electric, water; L Falls into open excavation; L Equipment struck-by near excavation edge |
| A-8 | Lift near overhead power lines | 2 / 10 | H-BT-018 Dropped tools, equipment, hardware or materials ; L Overhead load exposure |
| A-9 | Swing steel into building | 0 / 0 | **nothing** |
| A-10 | Land beam on columns | 5 / 26 | L Fall exposure at leading edge and open sides; L Struck-by from overhead steel; H-BT-018 Dropped tools, equipment, hardware or materials ; H-BT-002 Cuts and punctures from sharp metal surfaces, bu; L Overhead work exposure |
| A-11 | Remove rigging after securing steel | 19 / 94 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Falling debris from demolition; L Struck-by from collapsing material; L Pinch points in rigging components; L Rigging failure from overload or damage |
| A-12 | Lift pipe spool fabricated in shop | 9 / 65 | L Chemical exposure from process fluid release (ph; L Struck-by from pressurized line failure; L Fall from elevated pipe racks; L Toxic atmosphere from process fluid vapor; L Thermal burns from hot process piping or steam; L Stored pressure release injury; H-BT-002 Cuts and punctures from sharp metal surfaces, bu; L Fire from flammable process fluids |
| A-13 | Remove existing process pump with crane | 29 / 84 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Falling debris from demolition; L Struck-by from collapsing material; L Struck-by from sudden release; L Electrical shock from pump motor |
| A-14 | Lift vessel using two cranes | 27 / 72 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Oxygen deficiency or enrichment; L Toxic / hazardous atmosphere (H2S, CO, ammonia, ; L Engulfment from bulk material; L Oxygen deficiency or toxic atmosphere inside ves |
| A-15 | Tail and upend vessel | 18 / 51 | L Oxygen deficiency or enrichment; L Toxic / hazardous atmosphere (H2S, CO, ammonia, ; L Engulfment from bulk material; L Oxygen deficiency or toxic atmosphere inside ves; L Engulfment from residual process material; L Chemical exposure from phosphoric acid, sulfuric; L Explosion or fire from flammable residue; L Fall from vessel entry point or manway |
| A-16 | Transfer load between chain hoists | 9 / 43 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Pinch points in rigging components; L Rigging failure from overload or damage; L Line of fire during rigging operations; L Overhead work hazard |
| A-17 | Lift motor with overhead bridge crane | 11 / 24 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; H-BT-018 Dropped tools, equipment, hardware or materials ; L Crane swing radius exposure; L Power line contact; L Rigging failure |
| A-18 | Install chain fall on existing beam | 14 / 62 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Fall exposure at leading edge and open sides; L Struck-by from overhead steel; L Pinch points in rigging components; L Rigging failure from overload or damage |
| A-19 | Pull equipment with come-along | 16 / 49 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Crush hazard from dropped material; L Struck-by from shifting material; L Pinch points in rigging components; L Rigging failure from overload or damage |
| A-20 | Hoist equipment with lever hoist | 9 / 43 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Pinch points in rigging components; L Rigging failure from overload or damage; L Line of fire during rigging operations; L Overhead work hazard |
| A-21 | Lift plate using vertical plate clamp | 0 / 0 | **nothing** |
| A-22 | Lift steel using beam lifting clamps | 14 / 62 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Fall exposure at leading edge and open sides; L Struck-by from overhead steel; L Pinch points in rigging components; L Rigging failure from overload or damage |
| A-23 | Install beamers for fall protection | 7 / 39 | H-BT-017 Fall from an elevated work position; H-DF-026 Failure of an anchor used for fall protection, s; H-DF-042 Beam anchorage connector traveling off the beam ; H-DF-043 Swing fall — striking structure or a lower level; H-DF-044 Insufficient fall clearance — striking a lower l; H-BT-018 Dropped tools, equipment, hardware or materials ; H-BT-001 Pinch points while fitting, bolting, anchoring o |
| A-24 | Use beam trolley to move material | 8 / 30 | H-DF-026 Failure of an anchor used for fall protection, s; L Crush hazard from dropped material; L Struck-by from shifting material; L Strains and sprains from improper lifting; L Pinch points from material handling; L Hand injury; L Slip and trip from material in path; L Poor body mechanics |
| A-25 | Lift precast panel using embedded lifting inserts | 17 / 56 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Electrical shock; L Arc flash and arc blast; L Stored energy release; L Burns from electrical contact |
| A-26 | Lift sheet material using vacuum lifter | 0 / 0 | **nothing** |
| A-27 | Lift steel plate with magnetic lifter | 0 / 0 | **nothing** |
| A-28 | Travel with suspended load on telehandler | 18 / 49 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Struck-by from equipment; L Caught-between equipment and fixed object; L Crushing from equipment movement; L Tip-over |
| A-29 | Lift equipment using approved excavator lifting point | 19 / 52 | H-DF-026 Failure of an anchor used for fall protection, s; L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Struck-by from equipment; L Caught-between equipment and fixed object; L Crushing from equipment movement |
| A-30 | Guide suspended load with tag line | 9 / 43 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Pinch points in rigging components; L Rigging failure from overload or damage; L Line of fire during rigging operations; L Overhead work hazard |
| A-31 | Recover snagged load | 0 / 0 | **nothing** |
| A-32 | Lift large panel during gusty winds | 16 / 43 | L Electrical shock; L Arc flash and arc blast; L Stored energy release; L Burns from electrical contact; L Fire from electrical fault; L Unexpected energization; H-BT-027 Trips from hoses and cords; L Improper grounding |
| A-33 | Perform blind lift using radio communication | 0 / 0 | **nothing** |
| A-34 | Assemble crane counterweights | 19 / 51 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Fall from rigging and truss systems; L Electrical shock from show power systems; L Crush from counterweight or fly system; L Pyrotechnic and fire hazard |
| A-35 | Dismantle lattice-boom crane | 18 / 61 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Falling debris from demolition; L Struck-by from collapsing material; L Crane swing radius exposure; L Power line contact |
| A-36 | Hoist personnel using crane-suspended platform | 18 / 43 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement |
| A-37 | Move materials using forklift forks | 16 / 34 | L Struck-by from equipment; L Caught-between equipment and fixed object; L Crushing from equipment movement; L Tip-over; L Dropped load from equipment; L Crush hazard from dropped material; L Struck-by from shifting material; L Blind spots around equipment |
| A-38 | Lift suspended load using approved forklift attachment | 18 / 49 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Struck-by from equipment; L Caught-between equipment and fixed object; L Crushing from equipment movement; L Tip-over |
| A-39 | Remove pump after isolating process lines | 28 / 98 | L Falling debris from demolition; L Struck-by from collapsing material; L Struck-by from sudden release; L Chemical exposure from process fluid release (ph; L Struck-by from pressurized line failure; L Fall from elevated pipe racks; L Toxic atmosphere from process fluid vapor; L Electrical shock from pump motor |
| A-40 | Install structural steel while using sliding fall protection anchors | 15 / 85 | H-DF-024 Anchor failure or pullout from incorrect selecti; H-DF-026 Failure of an anchor used for fall protection, s; H-HW-029 Flying particles, sparks and fragments; H-BT-013 Structural instability or collapse during erecti; L Fall exposure at leading edge and open sides; L Struck-by from overhead steel; L Puncture hazard; L Hand injury |
| A-41 | Land machinery on cribbing | 0 / 0 | **nothing** |
| A-42 | Remove rigging from unstable load | 18 / 83 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Falling debris from demolition; L Struck-by from collapsing material; L Pinch points in rigging components; L Rigging failure from overload or damage |
| A-43 | Inspect crane without operating it | 9 / 21 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Crane swing radius exposure; L Power line contact; L Rigging failure; L Communication failure between operator and rigge |
| A-44 | Move unloaded crane through site | 16 / 34 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Crush hazard from dropped material; L Struck-by from shifting material; L Crane swing radius exposure; L Power line contact |
| A-45 | Lift steel while welding occurs nearby | 18 / 114 | H-HW-001 Fire from hot work sparks, slag, flame or heat; H-HW-011 Electrical shock from the welding circuit; H-HW-003 Delayed ignition or smoldering fire after hot wo; H-HW-006 Burns from sparks, molten metal and slag; H-HW-008 Burns from touching recently heated material; H-HW-009 Eye and skin injury from arc or flame radiation ; H-HW-012 Inhalation of welding or cutting fume; H-HW-038 Clothing or protective equipment catching fire |
| A-46 | Lift ride component through restricted opening | 0 / 0 | **nothing** |
| A-47 | Lift load with changing center of gravity | 0 / 0 | **nothing** |
| A-48 | Use winch to pull equipment horizontally | 7 / 26 | L Crush hazard from dropped material; L Struck-by from shifting material; L Strains and sprains from improper lifting; L Pinch points from material handling; L Hand injury; L Slip and trip from material in path; L Poor body mechanics |
| A-49 | Use pulling-only winch for proposed overhead lift | 18 / 52 | L Suspended load / dropped load; L Struck-by from swinging load; L Crushing / caught-between from load; L Stored energy in rigging under tension; L Crush hazard from dropped material; L Struck-by from shifting material; H-BT-018 Dropped tools, equipment, hardware or materials ; L Pinch points in rigging components |
| A-50 | Perform critical lift | 9 / 21 | L Suspended load / struck-by; L Equipment tip-over from overload or soft ground; L Dropped load; L Crushed-by from crane movement; L Crane swing radius exposure; L Power line contact; L Rigging failure; L Communication failure between operator and rigge |

## B. Defects in v1.4.1-p1 rigging and hoisting suggestions

| # | Defect | Scenarios | Correction (Package 004) |
|---|---|---|---|
| CD-1 | **No suggestions at all** for nine common lifting tasks | A-9, A-21, A-26, A-27, A-31, A-33, A-41, A-46, A-47 | Lifting-operation recognition (§7.1) |
| CD-2 | **No power-line hazard when power lines are named** ("Lift near overhead power lines" gives 2 suggestions, neither electrical) | A-8 | H-RH-044 Explicit, ranked first |
| CD-3 | Mobile-crane hazards (outriggers, ground bearing, tip-over, power lines, swing radius) on an **overhead bridge crane** | A-17 | Equipment classes (§7.4) |
| CD-4 | **Rigging inspection** presents every active-lift hazard | A-1, A-43 | Inspection-only rule (§7.3) |
| CD-5 | **Removing rigging, cranes or pumps** presents demolition hazards (silica, lead and asbestos, hidden utilities, collapsing structure) | A-11, A-13, A-35, A-39, A-42 | Collision correction (§9) |
| CD-6 | **Lifting or upending a vessel** presents confined-space entry hazards | A-14, A-15 | Vessel rule (§7.9) |
| CD-7 | **Precast or large panel** presents electrical-panel hazards (shock, arc flash) | A-25, A-32 | Collision correction |
| CD-8 | **Crane counterweights** present entertainment fly-system and pyrotechnic hazards | A-34 | Collision correction |
| CD-9 | **Shop pipe spool** presents process-fluid hazards and no lifting hazards | A-12 | P3-U17 + lifting recognition |
| CD-10 | **Crane outriggers over a vault** present confined-space atmosphere and engulfment hazards | A-7 | Collision correction; H-RH-030 first |
| CD-11 | **Personnel platform** has no personnel-hoisting records, and duplicate legacy lines from the rigging and crane entries | A-36 | H-RH-073, H-RH-074; supersession (§9) |
| CD-12 | **Duplicate legacy lines** on every crane lift ("Suspended load / dropped load" and "Suspended load / struck-by"; "Swing radius exposure" and "Crane swing radius exposure"; "Rigging failure" in both entries) | A-13, A-14, A-17, A-36, A-43, A-50 | Supersession (§9) |
| CD-13 | **Horizontal pulling** with a come-along or winch presents suspended-load hazards, and no recoil or anchorage hazard | A-19, A-48 | Pulling vs. lifting (§7.6) |
| CD-14 | **Moving or inspecting an unloaded crane** presents suspended-load and rigging-failure hazards | A-43, A-44 | Inspection-only and travel rules |
| CD-15 | **Lifting with a welder nearby** presents hot work only; no suspended-load records | A-45 | Lifting recognition; H-HW-037 kept |
| CD-16 | **Excavator lifting point** presents the fall protection anchor record H-DF-026 | A-29 | Collision correction |
| CD-17 | **Leading-edge fall** presented for any task containing "beam" (lifting a beam, chain fall on a beam) | A-3, A-18, A-22 | Collision correction |
| CD-18 | **No tag-line entanglement or recoil hazard** when guiding with a tag line | A-30 | H-RH-022 |
| CD-19 | **Manual lifting and "pick up"** present rigging and crane hazards | N-1, N-2 | Collision correction |
| CD-20 | **"JLG telehandler"** read as an aerial lift | N-4 | Brand rule |

These are production behaviors, not regressions from Package 003. Each becomes a regression assertion in `SIL-PKG-004-REGRESSION.md`. In that file, D-*n* is a regression scenario; the defects here are CD-*n*.

## C. Re-run on the implementation base v1.4.1-p12c (r2.2)

Architect Response 003 (finding 16) asked for each reported delta to be verified against the actual implementation base, not only the historical v1.4.1-p1 run. On December 20, 2026 the r2.1 scenarios were run against the engine in `adena-jsa.html` on `main` at `9b3be25` (v1.4.1-p12c — the A3-U1 and P3-U17 to P3-U19 corrections and the hot-work flammables fix) with the same method as §A, and against the v1.4.1-p1 engine (`6da0a1f`) for comparison.

**What changed between v1.4.1-p1 and v1.4.1-p12c.** 64 of the 80 r2.1 scenarios give the same hazards and controls. These 16 differ:

| # | Task | p1 hazards / controls | p12c hazards / controls | Difference |
|---|---|---|---|---|
| A-2 | Rig structural steel | 14 / 62 | 14 / 56 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| A-3 | Lift beam with two synthetic slings | 14 / 62 | 14 / 56 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| A-10 | Land beam on columns | 5 / 26 | 5 / 20 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| A-12 | Lift pipe spool fabricated in shop | 9 / 65 | 3 / 19 | removed: Chemical exposure from process fluid release; Fire from flammable process fluids; Stored pressure release injury; Struck-by from pressurized line failure; Thermal burns from hot process piping or steam; Toxic atmosphere from process fluid vapor · process-fluid readings of a new shop spool removed (P3-U17) |
| A-18 | Install chain fall on existing beam | 14 / 62 | 14 / 56 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| A-22 | Lift steel using beam lifting clamps | 14 / 62 | 14 / 56 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| A-40 | Install structural steel while using sliding fall protection anchors | 15 / 85 | 15 / 79 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| A-45 | Lift steel while welding occurs nearby | 18 / 114 | 19 / 114 | added: H-HW-043 Flammable or combustible materials near the hot work · flammables near hot work (PR #10) |
| M-2 | Lift new pump off skid, then break existing process flange | 19 / 84 | 19 / 78 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| M-3 | Hoist load with chain hoist while welding overhead | 32 / 154 | 33 / 154 | added: H-HW-043 Flammable or combustible materials near the hot work · flammables near hot work (PR #10) |
| M-6 | Perform multiple lift of beams (christmas tree rigging) | 14 / 62 | 14 / 56 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| M-7 | Set rockwork panel with crane, then weld clips at height | 38 / 147 | 39 / 147 | added: H-HW-043 Flammable or combustible materials near the hot work · flammables near hot work (PR #10) |
| D-1 | Christmas-tree structural steel | 5 / 26 | 5 / 20 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| D-2 | Hoist beams on a multiple-lift rigging assembly | 14 / 62 | 14 / 56 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| D-13 | Christmas-tree beams at an MSHA-regulated mine | 5 / 26 | 5 / 20 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |
| D-12 | Crane-suspended personnel platform during steel erection | 14 / 42 | 14 / 36 | 6 fewer controls — cutting-tool controls no longer added by sharp steel alone (P3-U18) |

**The 20 defects on v1.4.1-p12c.**

| Defect | Status on v1.4.1-p12c | Evidence |
|---|---|---|
| CD-1 | Still present | A-9, A-21, A-26, A-27, A-31, A-33, A-41, A-46 and A-47 still return no suggestions |
| CD-2 | Still present | A-8 returns 2 hazards, neither electrical |
| CD-3 | Still present | A-17 (bridge crane) still presents outrigger, ground-bearing and power-line lines |
| CD-4 | Still present | A-1 and A-43 still present the active-lift lines |
| CD-5 | Still present | A-11, A-13, A-35, A-39 and A-42 still present demolition lines |
| CD-6 | Still present | A-14 and A-15 still present confined-space atmosphere lines |
| CD-7 | Still present | A-25 and A-32 still present shock and arc-flash lines |
| CD-8 | Still present | A-34 still presents fly-system and pyrotechnic lines |
| CD-9 | **Partly corrected** | P3-U17 removed the process-fluid lines from A-12 (9 / 65 → 3 / 19). The shop spool lift still gets no lifting records; that part stays with Package 004 |
| CD-10 | Still present | A-7 still presents confined-space atmosphere and engulfment lines |
| CD-11 | Still present | A-36 has no personnel-hoisting records and 18 legacy lines |
| CD-12 | Still present | A-13, A-14, A-17, A-36, A-43 and A-50 still show both the rigging and crane duplicates |
| CD-13 | Still present | A-19 still presents suspended-load lines; A-48 still has no recoil or anchorage hazard |
| CD-14 | Still present | A-43 and A-44 still present suspended-load and rigging-failure lines |
| CD-15 | Still present | A-45 presents hot work only (now including the flammables hazard), no suspended-load records |
| CD-16 | Still present | A-29 still presents H-DF-026 for the excavator lifting point |
| CD-17 | Still present | A-3, A-18 and A-22 still present the leading-edge fall line |
| CD-18 | Still present | A-30 has no tag-line entanglement or recoil hazard |
| CD-19 | Still present | N-1 and N-2 still present rigging lines (N-2 also crane lines) |
| CD-20 | Still present | N-4 still presents aerial-lift lines from "JLG" |

So 19 defects stand as reported, and CD-9 is partly corrected. Nothing in v1.4.1-p12 to p12c touched lifting recognition, so the Package 004 corrections in §B still apply to the current base. The r2.2 regression library (`SIL-PKG-004-REGRESSION.md`) is written against this base: §F lists the next-cycle assertions that stay in force, and the approved assertions that change under P-1 to P-5.
