> **Repository Record (AD-008 §6):** Package 011, Pipe, Duct, Electrical and Mechanical, r1. Engineer reconciliation of the Architect candidate (`SIL-PKG-011.md`) with the app (v1.4.8-p1) and the registries. **Proposed, not approved. Nothing here is in the app.**

# SIL Package 011 — Pipe, Duct, Electrical and Mechanical: Reconciled, r1

The Architect's three hazards, eleven controls, relationships and scope are kept. The Engineer's changes are in §1 for the Architect to accept or correct. Totals: **3 new hazards, 11 new controls, no new policy, no change to the text of any existing control.**

**Scope.** The Product Owner picked "Pipe and electrical" on December 24, 2026 (12:24 UTC). Asked whether to add the wrong hazards and the missing controls too, he said "Yes, add both" (12:36 UTC; PR #44, comment 8033121143). **Both parts are in**, as the candidate records. Neither answer authorizes a merge, a build or a release.

## 1. Engineer changes for the Architect to accept or correct

| # | Change | Why |
|---|---|---|
| E-1 | The eleven controls are reworded for the crew (§3). Each keeps the Architect's instruction | Shorter sentences and field words. "Medium", "intended system" and "breathing zone" are not how a crew talks |
| E-2 | C-000694 adds "Raise the pressure slowly" | It is in the Michigan State University alert and the Mechanical Contractors Association guide, and no other control says it |
| E-3 | C-000693 names the pipe or fitting manufacturer for the air and gas limit | One PVC manufacturer (Charlotte Pipe) warns against air testing any of its pipe. Others may differ, so the control sends the crew to the manufacturer instead of banning it for all pipe |
| E-4 | H-PE-002 does not bring C-000133 | C-000699 already says to use a gas detector where gas could collect. C-000133 would say it twice |
| E-5 | No existing control text is added to a line that already says the same thing. Lines that bring controls today keep them, with the new control first. The one exception is E-6. The full pairing is in §4 | Same rule as Package 010, E-3 |
| E-6 | On the steps in this package, five vehicle controls leave the lines "Struck-by from sudden release", "Struck-by from pressurized line failure" and "Struck-by from shifting material", **unless a vehicle, crane, lift, forklift or other equipment is named**: spotters near workers, operator and ground crew communication, swing radius, high-visibility clothing, and eye contact with the operator. "Secure tools, materials, and loads…" and "Establish barricades…" stay | The candidate asks for traffic controls only where there is traffic. This takes controls off a line, so please confirm it. The lines gain the controls that fit |
| E-7 | "Tie off to an approved anchorage… before working on steel" (C-000042) is not added anywhere. H-BT-017 brings what it brings today | The candidate lists C-000042 under HEIGHT, but it is worded for steel. H-BT-017 already brings it on any step where the line shows, so nothing changes |
| E-8 | "Lead or asbestos in older structures" is the asbestos line here, not H-DF-019. It is definite on "Remove pipe insulation" and Confirm first on "Insulate pipe" | H-DF-019 reads "disturbed by drilling, cutting or fastening". The old line reads right for insulation and is definite today, so Confirm first would weaken it |
| E-9 | "Moving" lines are split. Pipe, duct, conduit and tray show "Struck-by from shifting material" and the strain line. Air handlers, transformers, switchgear, motors, gearboxes, pumps and cylinders also show "Crush hazard from dropped material". Light fixtures show only the strain line; outlets and wire terminations show none | Keeps each step to the lines a crew would pick |
| E-10 | Glue and sealant steps show one chemical line, "Chemical exposure through skin or inhalation", and the flammable line as Confirm first | The separate respiratory line says the same thing and brings the same controls |
| E-11 | Hot bearings and gearboxes use H-HW-008 (burns from recently heated material), with C-000147 and C-000148 | Approved line that fits. "Thermal burns from hot process piping or steam" is for pipe |
| E-12 | Steps 30 and 31, which the candidate's tables skip: "Pull wire" keeps its lines and gains "Electrical shock" as Confirm first. "Terminate panel" keeps its eight lines | An electrician was killed by a live conductor while holding a fish tape (NIOSH FACE 87-63) |
| E-13 | The candidate keeps these pairings to the electrical and handling work in the baseline's §6. The pairings for "Unexpected energization" and "Improper grounding" apply wherever those old lines show from a panel, breaker, disconnect, generator, lockout or other electrical word, except ride steps (Package 009) and tank lockouts (Package 010), which keep theirs | The baseline listed them that way in §6, and the Product Owner's question named panel work. The strain, hand and body mechanics pairings apply only on this package's steps. Other handling work ("Unload steel") stays in P8-U2 |
| E-14 | "Remove pipe", "Remove duct" and "Remove conduit" are treated like "Remove pipe insulation": the demolition lines leave. If something else is removed too ("Remove ductwork and floor grating"), they stay. "Demo pipe" and "Demo duct" keep them | Same word, same fault. An approved Package 005 check (EX-271) keeps the demolition lines on the grating step |
| E-15 | "Hidden utilities…" and "Unstable structure during phased demo" get controls only where pipe, duct or conduit is demolished. Other demolition work stays in P9-U2 | They belong to the demolition trade |
| E-16 | "Charge refrigerant" loses the battery line and shows nothing until refrigerant work is taken up (P11-U2) | As the candidate says. C-000695 must not be used there, because it tells the crew to bleed the line down, and the refrigerant rules have not been read |
| E-17 | On a powered threader, H-BT-002 brings C-000276, and both glove instructions leave: C-000004 and the old "Wear proper cut-resistant gloves appropriate for the task". At a drill press the app does this today only when the rotating parts line is picked too. Here it applies to the cuts line picked alone as well. "Thread pipe" alone keeps C-000004, and H-BT-010 is Confirm first | Package 003 decision P3-U1: no gloves at an exposed rotating spindle |
| E-18 | "Start up equipment" shows "Unexpected energization during maintenance" as Confirm first, not definite | Its controls say to lock out and verify zero energy, which is wrong for a planned start-up. The candidate keeps isolation to adjustments (Codex review of `7441c5c`) |

Checked with no change needed: every reused control number exists and keeps its registry label. 1926.404(f)(6) and (f)(7) say what the candidate says. The Chemical Safety Board bulletin supports C-000699 (Garner, North Carolina, June 9, 2009: gas purged indoors, three workers killed). NIOSH says fibrous glass can harm the eyes, skin and lungs. Megger's insulation testing guide supports discharging the cable after a test (C-000703).

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-PE-001 | Pipe, cap, plug or fitting moving, bursting or being thrown during a pressure test | C-000693; C-000694; C-000695; C-000109 and C-000110 *(if a test hose is named)* |
| H-PE-002 | Fire or explosion from fuel gas leaking or collecting during line testing or purging | C-000699; C-000198; C-000242 |
| H-PE-003 | Insulation dust or fibers irritating eyes, skin or lungs | C-000701; C-000334 |

H-PE-001 shows wherever a pipe, duct, tank, hose or line is put under pressure to test it. "Test voltage", "Test circuit" and "Megger test cable" are not pressure tests.

## 3. New controls

References stay out of crew wording. **No OSHA construction rule on pressure testing pipe was found, and none is claimed.** The Engineer has not read all of Part 1926.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000693 | Follow the approved test plan. Before raising the pressure, check that every joint, cap, plug and support is tight, secured and rated for the test. Test with water instead of air where you can, and bleed off the trapped air as it fills. Never use air or gas where the pipe or fitting manufacturer says not to. | Best practice; manufacturer |
| C-000694 | Barricade the test area and keep people out of line with caps, plugs, joints and anything that could move. Raise the pressure slowly and check the line from a safe spot. Never tighten, adjust or repair anything under pressure. | Best practice; manufacturer |
| C-000695 | Shut off the pressure source. Bleed every section down to zero at the approved valve or drain, including sections behind closed valves, and prove it is at zero before you loosen anything. Never loosen a cap, fitting, coupling or bolt to let pressure out or to see if there is any. | Best practice; manufacturer |
| C-000696 | Block pipe so it can't roll. Support and secure pipe, duct and equipment before you release the lift, take out a temporary support or loosen a connection. Keep hands and feet out from under it. | OSHA requirement for stacked pipe that isn't racked: 1926.250(b)(9). Best practice for the rest |
| C-000697 | Use a cart, lift or other handling aid, or get help, with heavy, long or awkward pieces and long wire pulls. Agree on the move first, keep the route clear, and don't jerk or reach overhead with a heavy load. | Best practice |
| C-000698 | Keep hands, tools and loose clothing out of moving shafts, couplings, belts, chains and gears. Shut down and isolate before you reach in or adjust anything. Before start-up, put the guards back, clear people and tools, and have one person give the all-clear. | OSHA requirement for guarding exposed moving parts: 1926.300(b)(2), 1926.307. Best practice for the rest |
| C-000699 | Follow the approved gas test or purge plan. Keep ignition sources and anyone not needed away, and use a gas detector where gas could collect. Vent gas to a safe spot outdoors, away from people and ignition sources. If gas is found where it shouldn't be, stop, clear the area and have the line checked. Don't count on smell. | Best practice (Chemical Safety Board safety bulletin, 2009) |
| C-000700 | Have the qualified electrical worker check that the required grounding and bonding are in place before the equipment is energized. Never remove or bypass a ground. | OSHA requirement for grounding where it applies: 1926.404(f)(6), (f)(7). Best practice for the check |
| C-000701 | Keep insulation dust down. Wear eye protection, gloves and long sleeves, and a respirator where the material or the job requires it. If old insulation could contain asbestos, stop and leave it alone until it has been checked. | Best practice; manufacturer. OSHA requirement to treat pipe, boiler, tank and duct insulation in buildings from 1980 or earlier as asbestos unless shown otherwise: 1926.1101(k)(1) |
| C-000702 | Keep primer, cement and sealant cans closed when you aren't using them, and stay out of the fumes. Wear gloves and eye protection. Keep flames, sparks and other ignition sources away if the product is flammable. | Best practice; safety data sheet |
| C-000703 | Disconnect the cable or equipment from its supply before the test. Keep everyone clear of the test leads and both ends of the cable. Follow the tester's instructions, discharge the cable after the test, and check that it is dead before anyone touches or reconnects it. | Best practice; manufacturer |

## 4. What each line brings when picked alone

"Old" is a control from the old library. "Today's" means everything the line brings in v1.4.8-p1.

**On the steps in this package:**

| Line | Controls when picked alone |
|---|---|
| Stored pressure release injury | C-000695; C-000242; C-000243; C-000060 *(if hydraulic)*; C-000694 *(if a test)* |
| Stored pressure and process fluid release during disassembly | C-000695; C-000242; C-000243 |
| Struck-by from sudden release; Struck-by from pressurized line failure | C-000695; C-000242; C-000060 *(if hydraulic)*; C-000694 *(if a test)*; today's, less E-6 |
| Hose whip from pressurized hose or coupling separation (H-BT-025) | C-000109; C-000110; today's. An air hose keeps C-000067 to C-000070, C-000389 and C-000390 as today |
| Chemical exposure from process fluid release…; Toxic atmosphere from process fluid vapor | C-000242; C-000243; today's |
| Thermal burns from hot process piping or steam | C-000243; C-000147; today's |
| Fire from flammable process fluids | C-000242; C-000243; today's |
| Struck-by from shifting material | C-000696; today's, less E-6 |
| Crush hazard from dropped material | C-000696; today's |
| Strains and sprains from improper lifting; Poor body mechanics; Ergonomic strain from heavy pump components | C-000697 |
| Hand injury | C-000376; C-000006; C-000004 |
| Heat from pump motor and bearings | C-000147; C-000242 |
| Unexpected energization during maintenance | C-000242; C-000698; old "Apply LOTO per site energy control program"; old "Block, support, or restrain equipment and materials against gravity"; old "Verify zero energy state before beginning work" |
| Pinch points from rotating or moving parts | C-000698; today's |
| Electrical shock | C-000628; today's; C-000703 *(if insulation testing)* |
| Stored energy release, on insulation testing | C-000703; today's |
| Chemical exposure through skin or inhalation; Flammable liquid and vapor hazard, on glue, primer, cement and sealant | C-000702; today's |
| Lead or asbestos in older structures | C-000701; C-000322; C-000323; C-000324 |
| Hidden utilities in walls and floors, and in walls and slabs, where pipe, duct or conduit is demolished | C-000301; C-000302; C-000304; C-000305 |
| Unstable structure during phased demo, and demolition, same work | C-000234; C-000235; C-000236 |
| Lead or asbestos exposure in older structures, same work | C-000701; C-000322; C-000323; C-000324 |

**Wherever the line shows (E-13):**

| Line | Controls when picked alone |
|---|---|
| Unexpected energization | C-000242; C-000628; old "Apply LOTO per site energy control procedure"; old "Verify absence of energy with calibrated tester before starting work" |
| Improper grounding | C-000700 |

H-BT-001, H-BT-002, H-BT-010, H-BT-017, H-BT-018, H-BT-023, H-BT-024, H-DF-021, H-HW-008 and "Arc flash and arc blast" bring what they bring today, apart from E-17.

# Part A

## 5. What steps 1 to 29 show

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

**Short names in this table:**

| Short name | Lines |
|---|---|
| Fit | H-BT-001 |
| Cuts | H-BT-002 |
| Shifting | "Struck-by from shifting material" |
| Crush | "Crush hazard from dropped material" |
| Strain | "Strains and sprains from improper lifting" |
| Height | H-BT-017 and H-BT-018, CF (only if you work off the floor) |
| Pressure | "Stored pressure release injury" |
| Contents | "Chemical exposure from process fluid release…" and "Toxic atmosphere from process fluid vapor", CF (only if the line held a hazardous product); "Thermal burns from hot process piping or steam", CF (only if the line is hot); "Fire from flammable process fluids", CF (only if the line held something flammable) |
| Shock | "Electrical shock" |
| Energized | "Unexpected energization" |
| Arc | "Arc flash and arc blast", CF (only if parts are live or can't be proven dead) |
| Ground | "Improper grounding" |
| Start | "Unexpected energization during maintenance" |
| Moving parts | "Pinch points from rotating or moving parts" |

| # | Step | Shows |
|---|---|---|
| 1 | Install pipe | Fit; Shifting; Strain; Cuts; Height; Pressure (CF, only if it ties into an existing line) |
| 2 | Install pipe hangers | Fit; Cuts; Height |
| 3 | Fit up pipe | Same as step 1 |
| 4 | Thread pipe | Fit; Shifting; Cuts; H-BT-010 (CF, only if a powered threader is used) |
| 5 | Glue PVC pipe | "Chemical exposure through skin or inhalation"; "Flammable liquid and vapor hazard" (CF, only if the primer or cement is flammable); Fit |
| 6 | Install sprinkler pipe | Same as step 1 |
| 7 | Tie into existing pipe | Pressure; Contents; Fit; Shifting; Cuts; Height |
| 8 | Drain pipe | Pressure; H-DF-021; Contents |
| 9 | Pressure test pipe | H-PE-001; Pressure; H-BT-025 (CF, only if a hose is connected); H-DF-021 (CF, only if water can spill) |
| 10 | Hydro test | Same as step 9 |
| 11 | Air test pipe | H-PE-001; Pressure; H-BT-025 (CF, as step 9) |
| 12 | Test gas line | Same as step 11, with H-PE-002 (CF, only if there is gas in the line) |
| 13 | Insulate pipe | H-PE-003 (CF, only if the insulation is fibrous or dusty); Height; "Thermal burns from hot process piping or steam" (CF, only if the line is hot); "Lead or asbestos in older structures" (CF, only if you disturb old insulation) |
| 14 | Install ductwork | Fit; Shifting; Strain; Cuts; Height |
| 15 | Install air handler | Same as step 14, with Crush; Shock and Start (CF, only if power is connected) |
| 16 | Install conduit | Same as step 14, with Shock (CF, only if you work near or tie into live wiring); Ground (CF, only if it is metal) |
| 17 | Install cable tray | Same as step 16 |
| 18 | Install light fixtures | Shock; Energized; Arc; Fit; Strain; Height |
| 19 | Install outlets | Shock; Energized; Arc; Ground; Fit; Cuts |
| 20 | Terminate wire | Shock; Energized; Arc; Fit; Cuts; Height |
| 21 | Megger test cable | Shock; "Stored energy release"; Energized; Arc |
| 22 | Install transformer | Shifting; Crush; Fit; Strain; Shock; Energized; Ground; Arc; Height |
| 23 | Install switchgear | Same as step 22 |
| 24 | Install motor | Shifting; Crush; Fit; Strain; Shock, Start and Ground (CF, only if power is connected) |
| 25 | Replace motor | Shifting; Crush; Fit; Strain; Shock; Start; Moving parts; Ground; Arc |
| 26 | Align coupling | Fit; Start; Moving parts; Strain; Shock (CF, only if electrical parts are exposed) |
| 27 | Replace bearing | Fit; Start; Moving parts; Shifting; Strain; H-HW-008 (CF, only if the parts are hot) |
| 28 | Replace gearbox | Same as step 27, with Crush; "Chemical exposure from lubricants and process fluids" (CF, only if oil can leak or spill) |
| 29 | Start up equipment | Moving parts (guards, clear people, all-clear); Start (CF, only if someone has to reach in or adjust it); Shock (CF, only if electrical parts are exposed); Pressure (CF, only if it holds pressure) |

**A word in the step makes its line definite.** "Overhead", "ceiling" or "pipe rack" does that for Height, "hot" or "steam" for burns, "fiberglass" for H-PE-003, "gas" with "leak check" or "purge" for H-PE-002, and "live" or "energized" for Arc. When a ladder, lift, scaffold or roof is named, the Package 005 lines show as today, H-BT-017 is not added beside them, and H-BT-018 is definite.

**PVC and other plastic pipe** shows no Cuts line unless the step names cutting.

**The same reading covers:**

| Reads as step | Other ways a crew writes it |
|---|---|
| 1 | "Hang pipe", "Install piping", "Install copper pipe", "Install gas pipe" |
| 6 | "Install fire sprinkler system" |
| 7 | "Replace pipe" |
| 11 | "Leak test pipe", "Pressure test duct" |
| 13 | "Insulate duct" |
| 14 | "Hang duct", "Install diffusers" |
| 15 | "Install exhaust fan" |
| 16 | "Run EMT", "Bend conduit" (without Height, Shock and Ground) |
| 18 | "Change light bulbs" |
| 19 | "Install switches", "Install junction box" |
| 20 | "Install wiring", "Splice cable" |
| 24 | "Set motor" |
| 27 | "Replace coupling", "Replace fan" |

"Purge gas line" shows H-PE-002 as definite, and Pressure.

Hazards for work that is named beside these stay: drilling and anchors, hot work, rigging, trenches, confined spaces, conveyors.

# Part B

## 6. What steps 30 to 40 show

| # | Step | Shows | Must not show |
|---|---|---|---|
| 30 | Pull wire | Today's seven lines; Shock (CF, only if the conduit, box or panel has live wires) | |
| 31 | Terminate panel | Today's eight lines | |
| 32 | Install valve | Today's four lines, with Pressure and "Struck-by from sudden release" CF (only if the line has been in service) and H-BT-025 CF (only if a hose is connected); Fit | |
| 33 | Replace valve | Today's four lines, with H-BT-025 CF as step 32; Contents; Fit | |
| 34 | Break flange | Today's nine lines, with the four Contents lines CF | |
| 35 | Replace pump | Today's eleven lines, with "Chemical exposure from process fluid residue" and "Chemical burns from acid or slurry residue" CF (only if it pumped a hazardous product) and H-BT-025 CF as step 32; Start; Crush | |
| 36 | Install pipe supports | Fit; Shifting; Strain; Cuts; Height | The other process piping lines |
| 37 | Install pipe insulation | Same as step 13 | Process piping lines, apart from burns (CF) |
| 38 | Remove pipe insulation | H-PE-003; "Lead or asbestos in older structures"; Cuts; Height; "Thermal burns from hot process piping or steam" (CF, only if the line is hot) | The other demolition and process piping lines |
| 39 | Seal duct | "Chemical exposure through skin or inhalation"; "Flammable liquid and vapor hazard" (CF, only if the sealant is flammable); Cuts; Height | Pump lines |
| 40 | Replace hydraulic cylinder | Today's lines apart from H-HW-022, with H-BT-025 CF as step 32; H-BT-024; Start; Crush | H-HW-022 (gas cylinder rupture) |

**Lines that name a product stay definite when the step names it:** "Break flange on acid line", "Drain steam pipe", "Replace pump" with slurry named.

**The same reading covers:**

- "Seal pipe" as step 39. "Seal windows" and "Seal concrete" lose the pump lines and gain nothing, because they belong to other trades. "Seal concrete" keeps its concrete lines. "Seal windows" shows nothing until its trade is taken up (P11-U2). "Replace pump seal" and "Replace mechanical seal" keep the pump lines.
- "Install pipe fittings" as step 1. "Install pipe rack" as step 36, keeping "Fall from elevated pipe racks" as definite. "Install process piping", and pipe that names acid, steam, a chemical or a process line, keep the process lines.
- "Remove conduit" and "Remove duct": Shifting; Strain; Cuts; Height; asbestos line (CF, only if old insulation or coating is on it); and on conduit, Shock (CF, as step 30). "Remove pipe" is the same with Pressure and Contents. No demolition lines (E-14).
- "Charge refrigerant": no battery line (E-16). "Charge tool battery" keeps it.

## 7. Checks for the build

The 40 steps, the wordings under both tables, every line in §4 picked alone, plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard or control | Does not |
|---|---|
| Pressure test pipe (H-PE-001) | Install pipe (H-PE-001) |
| Hydro test (H-PE-001) | Megger test cable (H-PE-001, Pressure) |
| Pressure test pipe (H-DF-021, CF) | Air test pipe (H-DF-021) |
| Test gas line (H-PE-002, CF) | Air test new pipe (H-PE-002) |
| Purge gas line (H-PE-002, definite) | Install gas pipe (H-PE-002) |
| Tie into existing pipe (Pressure, definite) | Fit up new pipe (Pressure, definite) |
| Install conduit from ladder (ladder lines, H-BT-018) | Install conduit from ladder (H-BT-017) |
| Install light fixtures (Shock, definite) | Install conduit (Shock, definite; it shows as CF) |
| Megger test cable, shock alone (C-000703) | Install outlets, shock alone (C-000703) |
| Replace motor (Start, definite) | Install motor (Start, definite; it shows as CF) |
| Start up equipment, moving parts alone (C-000698) | Start up equipment (Start, definite; it shows as CF), and moving parts alone (the lockout controls) |
| Thread pipe on powered threader (H-BT-010 definite; cuts alone brings C-000276) | Thread pipe by hand (H-BT-010) |
| Thread pipe by hand, cuts alone (C-000004) | Thread pipe on powered threader, cuts alone (C-000004, the old cut-resistant glove line) |
| Glue PVC pipe (chemical line) | Install steel pipe (chemical line) |
| Insulate hot pipe (burns, definite) | Insulate new cold pipe (burns) |
| Insulate pipe with fiberglass (H-PE-003, definite) | Install pipe (H-PE-003) |
| Replace pump seal (pump lines) | Seal duct (pump lines) |
| Break flange (process piping lines) | Install pipe supports (acid and toxic vapor lines) |
| Replace valve, pressure alone (C-000695, C-000242, C-000243) | Install valve (Pressure, definite; it shows as CF) |
| Replace valve, sudden release alone (C-000695) | Replace valve, sudden release alone (the five vehicle controls) |
| Replace valve with forklift, sudden release alone (the vehicle controls) | Replace valve, hose whip alone (C-000695) |
| Move compressed gas cylinders (H-HW-022) | Replace hydraulic cylinder (H-HW-022) |
| Charge tool battery (battery line) | Charge refrigerant (battery line) |
| Demo pipe (demolition lines) | Remove pipe insulation ("Unstable structure during phased demo") |
| Demolish wall (demolition lines) | Remove conduit (demolition lines) |
| Terminate panel, energization alone (C-000242, C-000628) and grounding alone (C-000700) | Lockout ride before track access (C-000628 on energization; Package 009 keeps its own) |
| Remove pipe insulation, asbestos alone (C-000701, C-000324) | Insulate new pipe (asbestos line, definite) |
| Pull wire, strain alone (C-000697) | Unload steel, strain alone (C-000697) |

On the 40 steps, every line in §4 must bring its controls when picked alone. All existing suites must keep passing. If an approved check would have to change, the Engineer stops and brings it to the Architect first. Saved and signed JSAs are not changed.

## 8. Still open

- **P11-U1:** ANSI/ASSP A10.35, NFPA 70, 70E, 13 and 54, ASME B31, the plumbing and mechanical codes, SMACNA, the EPA refrigerant rules and most manufacturer manuals have not been read. No control cites them. Part 1926 has not been read in full for a pressure test rule.
- **P11-U2:** gaps left out: refrigerant work, sealing windows and concrete, new flanges and gaskets ("Install gasket" and "Bolt up flange" still show the process lines), changing oil and filters, and strain, hand and body mechanics lines on handling work outside these trades.

**Wording rounds.** The Engineer is working to one round of wording fixes, then logging odd phrasings. That is a working approach here, not a Product Owner decision for Package 011.
