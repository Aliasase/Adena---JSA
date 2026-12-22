> **Repository Record (AD-008 §6):** Package 006, Rebar, r1. Engineer reconciliation of the Architect candidate (`SIL-PKG-006.md`) with the live app (v1.4.3-p1) and the registries. **Not approved.** Needs the Architect's review and the Product Owner's authorization on the exact commit. Records only; the app is not changed.

# SIL Package 006 — Rebar: Reconciled, r1

The Architect's hazards, controls, classifications and scope are kept. The Engineer's changes are listed in §1 so the Architect can accept or refuse each one. Totals: **6 new hazards, 14 new controls, no new policy, no change to the text of any approved control.**

## 1. Engineer changes for the Architect to decide

| # | Change | Why |
|---|---|---|
| E-1 | C-000631 says plainly that plastic scratch caps don't count | The candidate's notes say it, but the crew would not see it. "Impalement-resistant" alone won't stop someone reaching for mushroom caps |
| E-2 | C-000632 covers uncapping for a pour | As drafted, other protection must be in place before any cap comes off. OSHA's April 24, 2006 letter accepts that caps can't stay on during the pour if only the work section is uncapped, access is limited, and the rest is recapped right after. The control also shows when a pour names rebar |
| E-3 | "Install reinforcing steel" shows H-RB-001, H-RB-002 and H-RB-006 | The candidate gave this step no new hazard. It is the plainest way to write the work |
| E-4 | "Inspect rebar", "Tie wall rebar", "Tie column rebar", "Climb wall rebar" and "Tie rebar for rockwork" show H-RB-001 as conditional. "Inspect rebar" also shows H-RB-002 | Those crews can be next to or above exposed ends, but the step doesn't say so |
| E-5 | C-000643 belongs to H-RB-003 | The candidate listed the control with no hazard. H-RB-003 shows on both unloading steps |
| E-6 | H-BT-012, C-000029 and C-000376 are not used | Their wording is about steel members, making the connection and material being fastened |
| E-7 | C-000020 is not used for tying | It names bolting, impact, drilling and fastening runs. C-000640 covers changing position, and C-000021 stays |
| E-8 | Small additions: C-000039 on H-RB-001 when work above exposed bars is named; C-000054 on H-RB-004; conditional H-RB-001 on "Tie rebar mat"; H-RB-002 on "Install rebar in footings"; H-RB-006 on "Tie rebar on slab" and "Tie rebar on elevated deck" | OSHA's May 29, 1997 memo puts fall protection first above exposed rebar. The rest gives the same work the same lines wherever it is done |
| E-9 | On rebar steps H-BT-002 leaves out C-000005 and C-000006 | They are about flange burrs and plate, pipe and hole edges |

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-RB-001 | Impalement from falling onto exposed rebar or dowels | C-000631; C-000632 *(if caps are handled, or concrete is poured over or around named rebar)*; C-000039 *(if work above exposed bars is named)* |
| H-RB-002 | Trips and loss of footing on loose bars, tie wire and rebar mats | C-000633 |
| H-RB-003 | Bars rolling or shifting and bands springing back when cut | C-000634; C-000635 *(if bands are cut)*; C-000643 *(if a crane, telehandler or forklift lifts them)*; C-000547 *(if a telehandler or forklift is named)*; C-000054 *(if bands are cut)*; C-000055 *(if bands are cut)* |
| H-RB-004 | Wire mesh springing back or recoiling | C-000636; C-000644; C-000054 |
| H-RB-005 | Hands caught at the bender or shear; struck by the moving bar | C-000637; C-000638 |
| H-RB-006 | Back and shoulder strain from carrying bars or tying rebar in awkward positions | C-000639 *(if bars are carried or placed)*; C-000640 *(if rebar is tied or a cage is built)* |

## 3. New controls

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000631 | Cover bar ends anyone could fall onto with caps or guards made to stop impalement. Plain plastic scratch caps don't count. | OSHA requirement: 1926.701(b). Cap detail: OSHA memos of January 15 and May 29, 1997 (guidance) |
| C-000632 | Keep people clear of bar ends while caps go on or come off. Leave caps on until another guard is in place. For a pour, uncap only the section being poured and recap what still sticks up right after. | OSHA requirement: 1926.701(b). Pour detail: OSHA letter of April 24, 2006 (guidance) |
| C-000633 | Keep walkways clear of loose bars and wire; use a secure walking route across the mat. | Best practice |
| C-000634 | Land bundles on stable blocking and secure them against rolling or shifting. | Best practice |
| C-000635 | Secure the bars before cutting bands; stand clear of the band's release path and moving bars. | Best practice |
| C-000636 | Secure the mesh against recoil as it is unrolled. | OSHA requirement: 1926.703(d)(2) |
| C-000637 | Keep machine guards in place and hands out of the bending or cutting points. | OSHA requirement: 1926.300(b) |
| C-000638 | Support long bars and keep people clear of the bar's swing path. | Best practice |
| C-000639 | Use a material-handling aid or get help with long or heavy bars; carry them together on a clear route. | Best practice |
| C-000640 | Set up tying at a comfortable height where possible; change position and use a tying tool or extension handle when practical. | Best practice; NIOSH 2010-103 |
| C-000641 | Support and brace vertical rebar cages, walls and columns so they cannot tip or collapse. | OSHA requirement: 1926.703(d)(1) |
| C-000642 | Keep workers out of the cage's collapse path; do not climb or load it until it is adequately supported. | Best practice |
| C-000643 | Lift bundles with an approved lifting method, never by shipping bands or tie wire. | Best practice. No source read |
| C-000644 | Restrain the roll before cutting its ties and stay clear of its spring-back path. | Best practice |

Added to an approved hazard: **H-BT-013** offers C-000641, C-000642 and C-000031 *(if bracing is in place or removed)* when a vertical rebar cage, wall or column is built, braced, set, tied or climbed. Its steel erection and structural drilling controls don't show on those steps.

## 4. What each step shows

"Conditional" means the app shows it as possible, not confirmed. Crane, rigging, scaffold, lift, trench, drilling, cutting and torch lines stay as they are today wherever the step names that work.

| # | Step | Shows | Must not show |
|---|---|---|---|
| 1 | Unload rebar bundles with crane | H-RB-003; crane and rigging lines | |
| 2 | Unload rebar with telehandler | H-RB-003 with C-000547; equipment lines | |
| 3 | Stage rebar bundles in laydown yard | H-RB-003, H-RB-002, H-BT-002 | |
| 4 | Cut bands on rebar bundles | H-RB-003, H-BT-002 | Hot work lines |
| 5 | Carry rebar to work area | H-RB-006, H-RB-002, H-BT-002 | Equipment and suspended load controls |
| 6 | Cut rebar with chop saw | Saw and spark lines; H-BT-002 | "Wood chips" |
| 7 | Cut rebar with torch | Torch lines; H-BT-002 | |
| 8 | Bend rebar | H-RB-005, H-BT-002 | |
| 9 | Build rebar cages | H-RB-006, H-BT-002, H-BT-008; conditional H-BT-013 | |
| 10 | Install rebar in footings | H-RB-001, H-RB-002, H-BT-002; trench lines | Wet cement, silica, pump hose, jackhammer |
| 11 | Tie rebar mat | H-RB-002, H-RB-006, H-BT-002, H-BT-008; conditional H-RB-001 | |
| 12 | Tie rebar on slab | H-RB-001, H-RB-002, H-RB-006, H-BT-002, H-BT-008 | Wet cement, silica, jackhammer |
| 13 | Install reinforcing steel | H-RB-001, H-RB-002, H-RB-006, H-BT-002; conditional H-BT-017 | |
| 14 | Tie wall rebar | H-BT-013, H-RB-006, H-BT-002, H-BT-008; conditional H-RB-001 and H-BT-017 | |
| 15 | Tie column rebar | Same as step 14 | Structural steel and leading edge lines |
| 16 | Set rebar cage with crane | H-BT-013; crane and rigging lines, H-BT-015 with C-000472 | |
| 17 | Brace rebar cage | H-BT-013, H-BT-002 | |
| 18 | Tie rebar on elevated deck | H-BT-017, H-BT-018, H-RB-002, H-RB-006, H-BT-002, H-BT-008 | |
| 19 | Tie rebar from scaffold | Scaffold lines; H-BT-002, H-BT-008 | |
| 20 | Tie rebar from scissor lift | Lift lines with C-000040; H-BT-002, H-BT-008 | |
| 21 | Install rebar caps | H-RB-001 with C-000632, H-BT-002 | |
| 22 | Remove rebar caps | H-RB-001 with C-000632, H-BT-002 | Demolition lines |
| 23 | Work around exposed rebar | H-RB-001, H-BT-002 | |
| 24 | Install wire mesh | H-RB-002, H-BT-002; conditional H-RB-004 | |
| 25 | Install welded wire mesh | Same as step 24 | Welding lines |
| 26 | Drill and epoxy rebar dowels | H-RB-001; drilling, silica, concealed service and adhesive lines | Paint coating and confined space lines |
| 27 | Tie rebar for rockwork | H-RB-006, H-BT-002, H-BT-008; conditional H-RB-001 | |
| 28 | Inspect rebar | H-BT-002; conditional H-RB-001 and H-RB-002 | Cutting, lifting and climbing lines |
| 29 | Unroll wire mesh | H-RB-004, H-BT-002 | |
| 30 | Climb wall rebar | H-BT-017 with C-000039, C-000042, C-000044; H-BT-013; conditional H-RB-001 | |

The ordinary names count as the same work: rebar, re-bar, reinforcing steel, reinforcing bars, reinforcement, resteel, dowels, wire mesh. So do install, place, set and tie.

**Fall height.** C-000039 (P-000003, 6 feet or lower where required) applies to climbing rebar. There is no climbing exception, and no step suggests the cage or rebar as an anchor.

**Unchanged.** "Cut rebar" with no tool named keeps today's lines, because the app keeps hazards when wording is ambiguous (Product Owner decision, December 19, 2026).

## 5. Checks for the build

The 30 steps above, plus these pairs, and nothing else unless an ordinary step fails (Package 006 wording rule, PR #24):

| Shows the hazard | Does not |
|---|---|
| Tie rebar on elevated deck (H-BT-017) | Tie rebar on slab (H-BT-017) |
| Unroll wire mesh (H-RB-004) | Lay flat mesh sheets (H-RB-004) |
| Unload rebar bundles with crane (crane lines) | Carry rebar to work area (crane lines) |
| Weld rebar (welding lines) | Install welded wire mesh (welding lines) |
| Pour concrete over rebar mat (wet cement, and H-RB-001 with C-000632) | Tie rebar on slab (wet cement) |
| Demo reinforced concrete (demolition lines) | Remove rebar caps (demolition lines) |
| Set steel column with crane (steel erection lines) | Tie column rebar (steel erection lines) |

All existing suites must keep passing. If an approved check would have to change, the Engineer stops and brings it to the Architect first.

## 6. Still open

- C-000643 has no source behind it yet, so it stays labeled best practice.
- ANSI/ASSP A10.9 and CRSI guidance have not been read.
- OSHA text was read through a tool that returns extracts. The Engineer has not read 1926.250 or 1926.102, which the Architect cites, for this package.
- Post-tension stressing, formwork, drill rigs and ride vehicle testing stay out.
