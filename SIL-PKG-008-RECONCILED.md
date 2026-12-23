> **Repository Record (AD-008 §6):** Package 008, Drill Rigs, r2. Engineer reconciliation of the Architect candidate (`SIL-PKG-008.md`) with the app (v1.4.5-p1) and the registries. **Approved:** Architect review of `3c48f7c`: APPROVE; merged by the PO as `b41ac5a`, December 23, 2026 ("Merge PR 32 and build", given with the 24-inch hand dig wording on every step that shows it named in the question). Implemented in build v1.4.6-p1 (`SIL-ENGINE-v1.4.6.md`). The text below is the approved r2, unchanged.

# SIL Package 008 — Drill Rigs: Reconciled, r2

The Architect's five hazards, 13 controls, classifications and scope are kept, with one more control (E-15). The Engineer's changes and the Architect's decisions on them (review of `be6c02c`, December 23, 2026: CHANGES) are in §1. The fixes made for that review are in §7. Totals: **5 new hazards, 14 new controls, no new policy, no change to the text of any numbered control.** One old library control, which has no number, gets new wording (E-1).

**Needs the Product Owner's explicit OK:** E-1 reaches past drill rigs. It changes the hand dig line on every step that shows it today, such as trenching, footings and utility locates. The merge of this record is his OK for that wording only if the ask to him says so.

## 1. Engineer changes and the Architect's decisions

| # | Change | Why | Architect |
|---|---|---|---|
| E-1 | **Live wording to correct.** The old library control "Hand dig or hydrovac within 18 inches of marked utilities" becomes "Hand dig or hydrovac within 24 inches of either outside edge of a marked utility, or a wider zone the state or site requires, to find its exact location. Supervise any machine digging in that zone. Stop if the clearance is uncertain." It applies on every step that shows it, trench steps included | Florida's tolerance zone is 24 inches from the outer edge of either side of a marked line (Florida Statutes 556.102(15), 2026). The work is in Florida, so 18 inches is too narrow. The candidate keeps 18 only where a site approves it, but the app can't know that | 24 inches accepted. Wording refused and rewritten (§7, finding 1) |
| E-2 | C-000669 names the distance and the method instead of "clearance area" | "Clearance area" gives the crew no number. On drill rig steps C-000669 replaces the hand dig line, so the crew reads one instruction, not two | One utility control on rig steps accepted. Wording refused and rewritten (§7, finding 1) |
| E-3 | C-000659 adds "Stay at the controls while anything is turning" | In the 1993 Massachusetts death the operator had walked away from the controls. "Run the rig from its designated controls" doesn't say to stay there | Accepted |
| E-4 | C-000665 is shorter and says when more than 10 feet is needed (over 50 kV). C-000479 is not used beside it | Same content. 1926.600(a)(6)(i) and (ii) set 10 feet up to 50 kV and more above it. C-000479 repeats its last sentence | Accepted, with voltage and clearance confirmed first (§7, finding 2) |
| E-5 | H-DR-003 is definite on "Set up drill rig" and on raising or lowering a drill mast. It is Confirm first elsewhere | The candidate leaves it off setup. In the 1999 Alaska death the mast touched the line while the rig was being set up | Accepted. Definite whenever a power line is named |
| E-6 | H-RH-030 is not shown beside H-DR-002. Its ground controls C-000448, C-000449, C-000450 and C-000452 stay, on H-DR-002 | Both lines say the rig goes over because the ground gives way. The candidate says not to duplicate a hazard for the same exposure | Accepted |
| E-7 | H-HW-030 is not used. C-000660 stays, on H-DR-001 and H-DR-004 | Unexpected startup of a rig is being caught in the auger or rods, which H-DR-001 already says | Accepted, with C-000660 reworded (§7, finding 3) |
| E-8 | The open hole shows as the old library line "Falls into open excavation", with C-000666, C-000113 and C-000039. H-FP-003 and H-FP-004 stay on "Cover open holes", as today | H-FP-003 reads "Fall through a floor, roof, skylight, grating or shaft opening…", which is wrong for a post hole. C-000039 carries P-000003, which the candidate cites but doesn't attach | Accepted, with the cover controls kept (§7, finding 4) |
| E-9 | C-000666 allows the people setting the cage or placing concrete near the hole, and says to protect them | "Keep people back during … cage setting and pouring" can't be followed, because that work is done at the hole | Accepted, with C-000666 reworded (§7, finding 4) |
| E-10 | C-000660 says "auger or rods", and drops "isolate" for "secure it so it can't restart" | Rods are the other thing hands go near. Plain field wording | Rods accepted. Dropping "isolate" refused, so it is back (§7, finding 3) |
| E-11 | "Drill post holes with skid steer auger" shows H-DR-001, H-DR-005, the utility line and the open hole, with its mobile equipment lines. It doesn't show H-DR-002 or H-DR-003 | A skid steer auger has no mast, and the app already shows "Tip-over" there | No mast or second tip-over line: accepted. Leaving out power lines, ground and silica: refused (§7, finding 2) |
| E-12 | Drilling steps add "Caught-between equipment and fixed object" as Confirm first | Track rigs swing to throw spoils off the auger. The candidate covers swing only while the rig travels | Accepted. Confirm first unless stated |
| E-13 | H-DR-004 is not used for the rebar cage. The cage keeps H-BT-012 and H-BT-013 | H-DR-004 names rods, augers, casing and mast, not cages | Accepted. C-000631 where someone could fall onto exposed ends |
| E-14 | On rig steps H-DF-017 offers C-000668 and C-000316, not C-000315 | C-000315's examples are handheld drills and core drills. C-000668 is written for the rig | Accepted |
| E-15 | **One control added, C-000671**, for strain on "Take soil samples", "Shovel spoils away from hole" and "Remove spoils". The hazard is the old line "Strains and sprains from improper lifting" | The candidate asks for strain on these steps but names no control that fits. The old line has no control of its own in the app today, and C-000661 is about rods and casing. This makes 14 new controls, one over the size the Engineer asked for | Accepted |
| E-16 | "Raise mast" and "Lower mast" alone follow §5 of the candidate (both sets Confirm first), not §4 (definite). "Raise drill mast" is added as step 31 and is definite, with no hoisting lines | §4 and §5 of the candidate differ on these two steps | Accepted |
| E-17 | On "Drill blast holes" every old mining line stays, and the H-DR lines are added. No utility line. C-000668 joins the old mining silica line instead of adding a second silica line | P3-U16 says to preserve the mining coverage. OSHA's silica table doesn't govern a mine site, so C-000668 is best practice there | Mining coverage and one silica line: accepted. Leaving out utilities and the open hole: refused (§7, finding 5) |

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-DR-001 | Caught in a turning auger, drill rod or drive head | C-000658; C-000659 *(if the rig is operated or drills)*; C-000660; C-000026; C-000275 |
| H-DR-002 | Drill rig tipping or rolling over during travel, setup or drilling | C-000662 *(if loaded or unloaded)*; C-000663 *(if the rig moves)*; C-000664 *(if set up, mast raised or lowered, or drilling)*; C-000448; C-000449; C-000450; C-000452 *(if an excavation or edge is named)* |
| H-DR-003 | Drill mast, rods or rig contacting overhead power lines | C-000665; C-000478; C-000480 |
| H-DR-004 | Hands or body crushed by moving, dropping or shifting drill rods, augers, casing or mast | C-000660; C-000661 *(if rods, augers or casing are handled)*; C-000060 *(if hydraulics are named)* |
| H-DR-005 | Struck by soil or rock thrown or falling from the auger or drill | C-000667; C-000054; C-000055 *(if fragments can reach the face)* |

## 3. New controls

"MSHA" means a requirement on surface metal and nonmetal mine sites only. References stay out of crew wording.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000658 | Keep clear of turning or moving drill steel and augers. Never reach over, step across or shovel beside a moving auger. Keep helpers outside the marked work zone, at least 10 feet from a running auger or farther if required. | Best practice: OSHA bulletin SHIB 04-16-2008, which gives the 10 feet as guidance. Keeping clear: MSHA 56.7005, 56.7018 |
| C-000659 | Run the rig from its designated controls, and stay at them while anything is turning. Keep guards and emergency stops in place and working; never bypass them. Stop if anyone enters the danger area. | Best practice (same bulletin). Attended while operating: MSHA 56.7012. Guards: OSHA requirement 1926.300(b) where it applies |
| C-000660 | Stop all movement before hands or tools go near the auger or rods. Before hand cleaning, clearing jams, changing tools or servicing, shut down, isolate the energy and secure against restart; release stored pressure and block parts that could move or fall. | Best practice. Repairs and maintenance: MSHA 56.14105. Blocking suspended parts: OSHA requirement 1926.600(a)(3)(i) where it applies |
| C-000661 | Support and secure rods, auger sections and casing before releasing a connection or clamp. Keep hands out of joints and the path of moving parts; use a handling aid or get help with heavy pieces. | Best practice |
| C-000662 | Secure the trailer and rated ramps on firm, level ground. Keep the rig lined up on the ramps, move slowly and keep everyone clear. | Best practice |
| C-000663 | Check the travel route for soft ground, slopes, holes and overhead clearance. Secure rods and tools, put the mast in its approved travel position and keep helpers in sight or in communication. | Best practice. MSHA 56.7008, 56.7009 |
| C-000664 | Set the rig up on a firm, level working surface within its operating limits. Stop if the rig shifts, sinks or the ground changes. | Best practice: NIOSH 2023 drill rig overturn guidance. Checking the area first: MSHA 56.7003 |
| C-000665 | Look up for power lines before you set up, move the rig, or raise or lower the mast. Confirm the voltage and required clearance before starting, and stop if you can't confirm it. Keep every part of the rig at least 10 feet away, and farther for lines over 50 kV or where the site requires it. Use a spotter if the operator can't judge the distance, and stop if you can't keep it. | OSHA requirement: 1926.600(a)(6)(i), (ii), (iv) where it applies, as the OSHA auger bulletin applies it. The 10-foot floor is conservative guidance where that rule differs, such as traveling with the mast down ((a)(6)(iii) allows less). Actual crane work keeps its crane rules |
| C-000666 | Guard or securely cover each exposed drilled hole, including open casing, whenever work pauses or the rig moves away. While the hole is open, keep everyone except the necessary crew clear, and protect those working at the opening from falling in. | OSHA requirement: 1926.501(b)(7)(ii) for shafts 6 feet or deeper. Company policy P-000003. Smaller holes: best practice. MSHA 56.7013 |
| C-000667 | Keep clear of soil and rock dropping or being thrown from the auger; never stand beneath raised drill parts. Place spoils at least 2 feet back from the hole edge or use a retaining method, and keep the approach clear. | Best practice. OSHA requirement: 1926.651(e), (j)(2) where the excavation rules apply |
| C-000668 | Follow the task's silica control plan. For vehicle-mounted rock or concrete drilling, collect dust at the bit with a shroud and wet the collector discharge, or use an enclosed cab with water at the bit. | OSHA requirement: 1926.1153 Table 1 (ix), or an assessed method under (d). Not a default for soil. On a mine site: best practice |
| C-000669 | Confirm the 811 responses and utility marks before drilling. Within 24 inches of either outside edge of a marked utility, or a wider zone the state or site requires, hand dig or hydrovac to find its exact location before the auger goes in. Supervise any machine work in that zone. Stop if the clearance is uncertain, and never drill through or against a line. | OSHA requirement: 1926.651(b)(1) to (b)(3). Florida law: 24-inch zone, 556.102(15); hand digging, vacuum excavation or similar, and supervised machines, inside it, 556.105(5)(c); positive responses verified before starting, 556.105(9)(c). Outside Florida 24 inches is conservative guidance, not law. Stop, and never drill through: best practice |
| C-000670 | Shut off the engine for fueling, keep ignition sources away and have an extinguisher available. Clean spilled fuel before restarting. | OSHA requirement: 1926.152(g)(8), (10), (11) where it applies. Spills: best practice |
| C-000671 | Keep shovel loads small, turn with your feet instead of twisting, and trade off on long jobs. Get help or use equipment for heavy loads. | Best practice |

Old library lines reused on these steps, each with only the controls that fit:

| Old line | Controls |
|---|---|
| "Underground utility strike (gas, electric, water, communications)" | "Call 811 and verify all utilities located before any digging"; C-000669. Today this line brings no control by itself |
| "Falls into open excavation" | C-000666; C-000113; C-000039; C-000552 and C-000553 *(if a cover is named)*; C-000618 *(if equipment could cross a cover)* |
| **Rig travel:** "Struck-by from equipment" and "Caught-between equipment and fixed object" | C-000469; "Use spotters when equipment is operating near workers"; "Keep workers out of equipment swing radius at all times"; "Wear high-visibility clothing in all equipment and traffic areas" |
| "Strains and sprains from improper lifting" on steps 16, 22 and 23 | C-000671 |
| "Slip and trip from material in path" | "Keep all walkways and access routes clear of debris, cords, and materials"; "Wear proper slip-resistant footwear for conditions" |
| "Flammable liquid and vapor hazard" on step 30 | C-000670 |

**Gloves.** H-BT-002 with C-000004 (P-000001) shows when steel rods, augers or casing are handled. There is no glove exemption, no new glove rule, and C-000276 is not used, as the candidate says. Hands stay away because the rotation is stopped first.

## 4. What each step shows

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

**Drilling lines** means H-DR-001, H-DR-002, H-DR-005, utility strike, "Falls into open excavation", H-BT-019 with C-000049, and as CF: H-DR-003 (only if power lines are near; definite when they are named), H-DF-017 with C-000668 and C-000316 (only if the drilling is in rock or concrete, or raises silica dust; definite when rock or concrete is named), and "Caught-between equipment and fixed object" (only if the rig swings or moves near people).

**Hand drill lines** means the Package 003 lines and the two old ones with them (puncture, hand injury).

| # | Step | Shows | Must not show |
|---|---|---|---|
| 1 | Unload drill rig from trailer | H-DR-002 with C-000662; rig travel; H-FP-020; H-DR-003 (CF) | Hand material handling lines |
| 2 | Walk drill rig to hole location | H-DR-002 with C-000663; rig travel; H-DR-003 (CF) | |
| 3 | Move drill rig to next hole | Same as step 2 | |
| 4 | Set up drill rig | H-DR-002 with C-000664; H-DR-003; H-DR-004; rig travel | |
| 5 | Set mats for drill rig | H-DR-002 with C-000664 and C-000450; "Pinch points from material handling" with C-000376; rigging lines (CF, only if the mats are lifted) | |
| 6 | Raise mast | H-DR-003, H-DR-004 and H-DR-002, all CF (only if it is a drill rig mast); today's hoisting lines, CF (only if a load is lifted) | |
| 7 | Lower mast | Same as step 6 | |
| 8 | Call in utility locates | Utility strike | Trench entry and cave-in lines |
| 9 | Operate drill rig | Drilling lines | |
| 10 | Drill holes with drill rig | Drilling lines | Hand drill lines |
| 11 | Drill piers | Drilling lines | Hand drill lines, structural collapse |
| 12 | Drill foundation holes | Drilling lines | Hand drill lines, pump hose, wet cement, jackhammer |
| 13 | Auger holes for foundations | Drilling lines | Pump hose, wet cement, jackhammer |
| 14 | Drill auger cast piles | Drilling lines | Hand drill lines |
| 15 | Drill soil borings | Drilling lines | Hand drill lines |
| 16 | Take soil samples | H-DR-001 with C-000658 and C-000660 (CF, only if near a rig that could move or restart); "Falls into open excavation" (CF, only if a hole is open); "Strains and sprains from improper lifting" | |
| 17 | Drill post holes with skid steer auger | H-DR-001, H-DR-005, utility strike, "Falls into open excavation", H-BT-019; mobile equipment lines, as today, with C-000448, C-000449 and C-000452 *(if near an edge)* on "Tip-over"; H-DF-017 (CF, as in the drilling lines); H-DR-003, definite, when power lines are named | Hand drill lines, H-DR-002 |
| 18 | Add drill rods | H-DR-001, H-DR-004 with C-000661, H-BT-002, H-BT-007 with C-000661; rigging lines (CF, only if a hoist line lifts them) | Hand drill lines |
| 19 | Add auger sections | Same as step 18. "Remove auger sections" is the same | Demolition lines |
| 20 | Change auger | Same as step 18 | |
| 21 | Clean auger | H-DR-001 with C-000660, H-DR-004, H-DR-005, H-BT-002 | |
| 22 | Shovel spoils away from hole | H-DR-001 with C-000658 and C-000660 (CF, only if near a rig that could move or restart); H-DR-005 (CF, same); "Falls into open excavation"; "Slip and trip from material in path"; "Strains and sprains from improper lifting" | |
| 23 | Remove spoils | Step 22, with the strain and trip lines definite and the rest CF; mobile equipment lines (CF, only if equipment loads or hauls them) | Demolition lines |
| 24 | Load spoils into dump truck | Mobile equipment lines, as today | Drilling lines |
| 25 | Set casing | H-DR-004 with C-000661, "Falls into open excavation", H-BT-002; rigging lines (CF, only if lifted) | |
| 26 | Set rebar cage in hole | H-BT-012, H-BT-013, as today; "Falls into open excavation"; H-RB-001 with C-000631 (CF, only if bar ends stick up); rigging lines (CF; definite with a crane or hoist) | Hand drill lines |
| 27 | Place concrete in drilled shaft | Pour lines, as today, with "Falls into open excavation" in place of "Fall into form or excavation". "Pour drilled shafts" is the same | Jackhammer vibration, unless a jackhammer is named |
| 28 | Cover open holes | H-FP-003 and H-FP-004, as today, including C-000552, C-000553, C-000559 and C-000039; C-000666 and C-000618 added | Drilling lines |
| 29 | Drill blast holes | Old mining lines, as today, with C-000668 added to the silica line; H-DR-001, H-DR-002, H-DR-005; H-DR-003 (CF); "Falls into open excavation" with C-000666 (CF, only if a hole is big enough to be a hazard); utility strike when a buried utility is named | Hand drill lines |
| 30 | Fuel drill rig | "Flammable liquid and vapor hazard" with C-000670; "Spill and slip hazard" and "Skin and chemical burns", as today | The other old chemical lines, drilling lines |
| 31 | Raise drill mast | H-DR-002, H-DR-003, H-DR-004, all definite | Hand drill lines, hoisting lines |
| 32 | Drill rock | Drilling lines and hand drill lines, both CF with separate notes (drill rig or handheld drill). "Drill post holes" is the same | |

The ordinary names count as the same work: piers, drilled shafts, caissons, auger cast piles, soil borings and test borings; drill, auger and bore; set, install and lower. "Drill holes" and "Change drill bit" alone stay with Package 003. Hydraulic, lightning, crane, rigging, welding and handheld drill lines show when the step names that work.

**Fall height.** C-000039 (P-000003, 6 feet or lower where required) applies at the hole. No line suggests the mast, rods or casing as an anchor.

## 5. Checks for the build

The 32 steps above, plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard | Does not |
|---|---|
| Drill holes in steel beam (hand drill lines) | Drill piers (hand drill lines) |
| Core drill concrete slab (Package 003 core lines) | Drill soil borings (Package 003 core lines) |
| Drill through rock with drill rig (H-DF-017, definite) | Drill soil borings (H-DF-017, definite; it shows as CF) |
| Demo old wall (demolition lines) | Remove spoils (demolition lines) |
| Excavate trench (cave-in lines) | Call in utility locates (cave-in lines) |
| Pour footing (wet cement) | Drill foundation holes (wet cement) |
| Set rebar cage with crane (rigging lines, definite) | Set rebar cage in hole (rigging lines, definite; they show as CF) |
| Conduct fire drill (as today) | Conduct fire drill (H-DR-001) |
| Shovel spoils away from hole (C-000671) | Add drill rods (C-000671) |
| Drill post holes with skid steer auger under power lines (H-DR-003) | Drill post holes with skid steer auger (H-DR-003) |
| Drill blast holes near buried gas line (utility strike) | Drill blast holes (utility strike) |
| Drill post holes in rock with skid steer auger (H-DF-017, definite) | Drill post holes with skid steer auger (H-DF-017, definite; it shows as CF) |
| Clean auger (H-DR-001) | Clean and stack forms (H-DR-001) |
| Excavate trench (24 inches, supervised machines) | Excavate trench (18 inches) |

All existing suites must keep passing. No current test names the 18-inch wording. If an approved check would have to change, the Engineer stops and brings it to the Architect first.

## 6. Still open

- **P8-U1:** ANSI/ASSP A10.19, A10.23 and A10.30, the ADSC working platform guidance, the National Drilling Association guide and rig manuals have not been read. Controls labeled best practice stay labeled that way.
- **P8-U4:** which MSHA silica rule governs drilling on a mine site was not checked (30 CFR Part 60 not read). C-000668 is best practice there, and the mine's own dust controls stay.
- **P8-U2:** the old lines "Underground utility strike" and "Strains and sprains from improper lifting" bring no control by themselves on ordinary steps outside this package.
- **P8-U3:** tolerance zones outside Florida were not checked state by state. The wording says "or a wider zone the state or site requires". The live 18-inch line stays wrong until the build is released.
- OSHA, MSHA and Florida text was read through a tool that returns extracts. For this review the Engineer added 1926.152(g), 30 CFR 56.14105, Florida Statutes 556.102 (2026) and 556.105 (2025, then 2026). The Architect's citations to 556.105(5)(c) and (9)(c) were checked against the 2026 page.
- Out: as in the candidate (§5, last point) and `SIL-PKG-008-ENGINEER-BASELINE.md` §6.

**Wording rounds.** The Engineer is working to one round of wording fixes, then logging odd phrasings. That is a working approach here, not a Product Owner decision for Package 008.

## 7. Architect review of `be6c02c` (CHANGES): what was done

| Finding | Done |
|---|---|
| 1. Utility tolerance | Both lines now measure 24 inches from either outside edge, require machines in the zone to be supervised, and stop work if the clearance is uncertain. C-000669 adds the 811 responses and "never drill through or against a line". The 811 line stays. The wider reach of E-1 is flagged for the Product Owner at the top of this record |
| 2. Rig and accessory exposure | C-000665 has the voltage and clearance check. Step 17 keeps "Tip-over" with ground controls, shows H-DR-003 when power lines are named, and shows silica as Confirm first |
| 3. Hands near the rig | C-000660 uses the Architect's isolation wording. Steps 16, 22 and 23 turn on being near a rig that could move or restart, and offer C-000660 |
| 4. Open holes | C-000666 uses the Architect's wording, open casing included. Cover controls C-000552, C-000553, C-000559 and C-000618 are kept. C-000055 shows wherever fragments can reach the face |
| 5. Blast holes | Step 29 shows the open hole as Confirm first and the utility line when one is named. Old mining lines stay. The MSHA silica question is logged as P8-U4 |
