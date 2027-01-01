> **Repository Record (AD-008 §6):** Package 017, the final library package, r2. Engineer reconciliation of the Architect candidate (`SIL-PKG-017.md`) with the app (v1.5.4-p1) and the registries. **Approved:** Architect review of `f987853`: APPROVE; merged by the PO as `30ffedb`, January 1, 2027. Implemented in build v1.5.5-p1 (`SIL-ENGINE-v1.5.5.md`). The text below is the approved r2. The same pull request carries the build, as the Architect accepted in the candidate (§8–10).

# SIL Package 017 — Final Library Package: Reconciled, r2

**Scope.** On December 31, 2026 (11:18 UTC) the Product Owner answered "Add the 46 steps too" to the scope question in `SIL-PKG-017-ENGINEER-BASELINE.md` §1. That covers planning and building. It does not authorize a merge, a release or a deploy.

**The rule.**

1. **It adds.** Every line, note and control of v1.5.4-p1 stays on every step, apart from the six take-offs in §6, the two heat lines in §6 that become Confirm first, and nothing else.
2. A step here is plain work: a verb and a thing. The hazard is a separate line under it.
3. A condition the step states, an exposure beside the work, and every step an earlier package covers keep what they show today.
4. "Final library package" means the agreed scope is done. It is not a claim that every possible task is covered. §9 lists what isn't.

**Confirm first** means the app offers the line with the note in the "When" column, and the foreman decides. Every note in this file is shown as "Confirm first: " and then the words in the column.

**What changed in r2.** The Architect reviewed r1 on commit `34b6a1a` and asked for five corrections (PR #67, comment 8258675675). E-1 to E-4, E-8 to E-10, E-12 and T-1 to T-6 were accepted.

| # | Finding | r2 |
|---|---|---|
| 1 | E-6 refused; Part C must be held to the approved steps | E-6 is out. §5 lists the steps Part C covers, line by line, and the line has to show on the step |
| 2 | The named handling method decides the power line | E-11 and the "How the step is done" table in §5 |
| 3 | C-000236 doesn't stop anyone from stepping onto an unsound surface | E-5 and C-000770 |
| 4 | Rain is not heat | E-7 and T-4 |
| 5 | The check behind the older suites accepted too much | §8. It now works out the exact answer for each step from the tables of this file |

Writing out the steps for finding 5, and running every "Do" word with every "To" word of the lists in §4 and §5, also closed gaps on plain steps: a telehandler named as the machine and a step ladder now bring the power line, "Pump slab" and "boom pump" read as pumping concrete, "Caulk" counts as the second job of a step, "Install vinyl" reads as flooring, "Install foam insulation" as spray foam, and "Install new trench box" as installing a trench box. The named method now decides the power line the same way for every job in Part B: a crane or boom truck, a jib or hook, slings or a bucket hang the load, and forks carry it.

## 1. Engineer notes for the Architect to accept or correct

| # | Note | Why |
|---|---|---|
| E-1 | An existing line is used wherever one says the same thing, so nothing new was made beyond §2. "Unexpected energization during maintenance" is the separate line for setting up or adjusting show equipment (rows 14, 15). "Pinch points from rotating or moving parts" is the escalator's moving-parts line. "Slip and trip from material in path" is the insulation trip line | The candidate asks for no duplicate labels |
| E-2 | On flooring, one definite "Cuts and lacerations" line brings C-000654 for sharp material, and C-000112 and the old hands-clear line for the knife | The app shows a line once per step, so it can't be definite and Confirm first together. C-000112 says it is for knife work |
| E-3 | When the step names a ladder, scaffold or aerial lift, that access method's own fall lines show, with the Product Owner's lift rule, and the general Confirm first fall line doesn't | The candidate keeps access-specific controls. Two fall lines would say the same thing twice |
| E-4 | "Hang speakers" and "Mount speakers" show dropped speaker, tools and hardware as definite. "Install speakers" shows it as Confirm first | Row 10 of the candidate: Confirm first unless hanging or mounting is named |
| E-5 | **Corrected in r2.** "Unstable or wet substrate" brings C-000770, a new control: check the surface first, and stay off until it is sound. The wet-surface and weather controls stay. C-000555 and C-000556 come only when the step names a skylight, deck or grating. C-000236 is off | No approved control says it. C-000236 stops work after something has moved. C-000742 to C-000744 are about demolition, and C-000646 is about shoring |
| E-6 | **Withdrawn in r2.** Plain "Remove" steps and "Demo conveyor" bring on the old demolition lines what they brought in v1.5.4-p1, which is nothing on three of them. P17-U2 stays open. Part C is held to the steps in §5 | The Architect refused the addition: it wasn't in the 46 steps, and giving a wrong match controls doesn't make it apply |
| E-7 | **Corrected in r2.** "Heat exchanger": "Heat stress and heat illness" and "Dehydration from heat exposure" are both Confirm first, also when the step says rain or other weather. Both are definite when the step says it is hot. Weather the step states keeps its lines, and lightning and visibility bring their Part C controls there | Rain doesn't make the area or the equipment hot |
| E-8 | C-000529 shows on the plain step only when a crane, or a forklift or telehandler with a hook, jib or winch, is named. Steps with a crane already show their own power line from Package 005, unchanged | Part B of the candidate |
| E-9 | "Stored pressure release injury" brings C-000736 only when the step names a truck, lift, hydraulics or mobile equipment. C-000601 comes with lightning only where the step has work at height | Part C of the candidate |
| E-10 | "Tension cables": the temporary-support control is C-000472. C-000723 comes only when guys or bracing are named | Row 13 of the candidate asks for approved stability controls |
| E-11 | **Corrected in r2.** The named method decides the power line. A large piece carried on a forklift, telehandler or forks shows H-SW-004. With a hook, jib, winch or slings it shows H-RH-044. "Tarp load" shows H-FP-019, and tarping with a machine or on a raised bed shows H-SW-004 with C-000706, C-000478 and C-000480 | Part B of the candidate |
| E-12 | When a step joins one of these jobs with other work, and both bring the same line, the line brings the controls of both and is definite if it is definite for either: "Carve rockwork and frame walls". What the other work showed comes first, unchanged | Two jobs in one step both count |

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-EL-001 | Struck, crushed or caught by an elevator car, counterweight or platform moving or dropping | C-000765; C-000732; C-000734; C-000733; C-000469 |
| H-SH-001 | Struck by or caught in moving show equipment, such as a figure, turntable or lift | C-000764 |

## 3. New controls

Word for word from the candidate §7, apart from C-000770, which r2 adds (E-5). The basis is record metadata and is not shown to the crew.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000763 | Set work at a comfortable height where possible. Use a bench, stand or suitable work platform. Change positions and share long runs. Use knee pads or long-handled tools to limit kneeling, bending and overhead reaching. | Best practice |
| C-000764 | One assigned person controls the test. Barricade the full area the equipment can reach. Clear and account for everyone, announce the test and wait for the all-clear before moving. Stop if someone enters or communication is lost. Stop, isolate, secure stored energy and verify safe before anyone goes back in to work on it. | Best practice; same intent as approved C-000673 and C-000674 |
| C-000765 | Follow the approved elevator installation and test plan; only authorized elevator workers control movement. Isolate, lock out and verify before working on or entering the path of parts that could move. During a necessary test, clear the travel path and keep others out of the shaft and pit. Before working on or beneath an incompletely supported car/platform, have its approved safeties and independent backup support in place. Never rely on a suspended car or counterweight alone. | Best practice, and OSHA guidance on elevator installation |
| C-000766 | Restrict the spray area to trained, protected workers; isolate and ventilate it as the product requires. Applicators and helpers wear the respiratory, skin and eye protection specified by the exposure assessment, SDS and respiratory protection program. Keep others out until safe re-entry is confirmed per the manufacturer's instructions and ventilation/cleanup are complete. Use required protection when trimming foam. Keep ignition sources away from flammable products and foam dust. | Best practice, and OSHA and EPA guidance; manufacturer and SDS |
| C-000767 | Stay clear of loose or unstable rock. Have the designated competent person check the face and top edge before work and after conditions change. After a blast, stay out until authorized clearance and rockfall protection are in place. Have loose rock removed or secured by the approved method; barricade and keep everyone out until the area is safe. | Best practice; OSHA requirement (construction) for excavation faces where it applies |
| C-000768 | Wear suitable safety eyewear for bright reflected light. Keep reflective material positioned and secured to avoid glare toward other workers or operators where practical. Stop moving or lifting if glare prevents seeing the route, load or people. Resume only when visibility is safe. | Best practice |
| C-000769 | Secure or brace upright frames, cabinets, panels and other unstable pieces until they are fastened to their approved supports. Do not let go or release a lift until the piece cannot tip, shift or fall. | Best practice. The Architect added it |
| C-000770 | Check the roof or other surface before anyone steps on it. If it is soft, loose, cracked or sagging, stay off and keep others off until the competent person says it is sound. | Best practice. Added in r2 for the Architect's finding on E-5 |

## 4. Part A — steps that showed nothing

Each table is what the step shows, in order. A line in quotation marks is an existing line of the older library. "Definite" has no note.

**Row 1.** "Carve rockwork", "Shape rockwork"

| Line | When | Controls, picked alone |
|---|---|---|
| H-HW-029 Flying particles, sparks and fragments | Definite | C-000054; C-000055 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| "Struck-by from shifting material" | only if a piece isn't secured yet | C-000769; C-000231 |
| H-DF-022 Skin and eye burns from wet cement, concrete slurry or other alkaline material | only if you handle wet cement, plaster or grout | C-000330; C-000331; C-000332; C-000333 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut, grind or sand concrete, stone, mortar or tile | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| "Cuts and lacerations" | only if you handle lath, wire or a knife | C-000654; C-000286; C-000112 |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 1b.** "Install rockwork", "Apply rockwork"

| Line | When | Controls, picked alone |
|---|---|---|
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-HW-029 Flying particles, sparks and fragments | only if you carve it or use a tool that throws debris | C-000054; C-000055 |
| "Struck-by from shifting material" | only if a piece isn't secured yet | C-000769; C-000231 |
| H-DF-022 Skin and eye burns from wet cement, concrete slurry or other alkaline material | only if you handle wet cement, plaster or grout | C-000330; C-000331; C-000332; C-000333 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut, grind or sand concrete, stone, mortar or tile | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| "Cuts and lacerations" | only if you handle lath, wire or a knife | C-000654; C-000286; C-000112 |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 2.** "Frame walls", "Frame interior walls", "Frame partitions", "Frame soffit", "Build walls", "Install studs"

| Line | When | Controls, picked alone |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000755; C-000655 |
| "Cuts and lacerations" | Definite | C-000654; "Keep hands out of line of cut at all times"; "Use all tool guards as designed — never remove or bypass"; C-000218 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-032 Unintended discharge of a nail or staple from a powered nailer or stapler | only if you use a nail gun | C-000405; C-000371; C-000355; C-000351; C-000352; C-000224; C-000360; C-000363 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-027 Trips from hoses and cords | only if you use power tools | C-000074; C-000075 |
| H-FP-001 Fall exposure at leading edge and open sides | only if you work near an open edge | C-000039; C-000042; C-000043; C-000044; C-000609 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if there is a floor opening | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 3.** "Install caulking", "Caulk joints", "Caulk windows", "Apply caulk", "Seal joints"

| Line | When | Controls, picked alone |
|---|---|---|
| "Chemical exposure through skin or inhalation" | Definite | C-000702; C-000334; C-000335; C-000336; C-000164 |
| "Cuts and lacerations" | only if you use a knife | C-000112; "Keep hands out of line of cut at all times" |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 4–5.** "Install elevator", "Install elevator car", "Install elevator doors", "Install elevator equipment", "Install elevator rails", "Set elevator rails"

| Line | When | Controls, picked alone |
|---|---|---|
| H-FP-022 Fall through a wall, window or door opening, or off an unguarded landing | Definite | C-000614; C-000039; C-000042; C-000043; C-000044 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | Definite | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| H-EL-001 Struck, crushed or caught by an elevator car, counterweight or platform moving or dropping | Definite | C-000765; C-000732; C-000734; C-000733; C-000469 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | Definite | C-000047; C-000231; C-000609; C-000046 |
| H-BT-001 Pinch points while fitting, bolting, anchoring or fastening | Definite | C-000002; C-000003; "Keep hands and body clear of all pinch points and nip points" |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| "Electrical shock" | only if you work on wiring or controls | C-000628; C-000741; C-000242 |

**Row 4b.** "Install escalator", "Set escalator"

| Line | When | Controls, picked alone |
|---|---|---|
| "Pinch points from rotating or moving parts" | Definite | C-000698; C-000732; C-000734; C-000733 |
| H-BT-001 Pinch points while fitting, bolting, anchoring or fastening | Definite | C-000002; C-000003; "Keep hands and body clear of all pinch points and nip points" |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if there is an open pit, edge or floor opening | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| "Electrical shock" | only if you work on wiring or controls | C-000628; C-000741; C-000242 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 6.** "Install insulation", "Install wall insulation", "Install batt insulation", "Install ceiling insulation", "Insulate walls"

| Line | When | Controls, picked alone |
|---|---|---|
| H-PE-003 Insulation dust or fibers irritating eyes, skin or lungs | Definite | C-000701; C-000334; C-000164 |
| "Slip and trip from material in path" | Definite | C-000653; "Keep all walkways and access routes clear of debris, cords, and materials" |
| "Cuts and lacerations" | only if you use a knife | C-000112; "Keep hands out of line of cut at all times" |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 7.** "Spray foam insulation", "Install spray foam", "Apply spray foam"

| Line | When | Controls, picked alone |
|---|---|---|
| "Chemical exposure through skin or inhalation" | Definite | C-000766; C-000334; C-000335; C-000336; C-000331; C-000164 |
| H-BT-027 Trips from hoses and cords | Definite | C-000074; C-000075 |
| "Flammable vapor and fire hazard" | only if the product is flammable or an ignition source is nearby | C-000766; "Maintain charged fire extinguisher in the work area at all times" |
| H-BT-025 Hose whip from pressurized hose or coupling separation | only if you spray with a pressurized rig | C-000063; C-000231 |
| H-BT-023 High-pressure hydraulic fluid injection | only if you spray with a pressurized rig | C-000059; C-000062; C-000695 |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 8.** "Install ride control cabinet", "Install control cabinet", "Set control cabinet", "Mount control cabinet"

| Line | When | Controls, picked alone |
|---|---|---|
| "Crush hazard from dropped material" | Definite | C-000769; C-000756; C-000697; C-000471 |
| "Pinch points from material handling" | Definite | C-000471; C-000756 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| "Electrical shock" | only if you work on wiring or controls | C-000628; C-000741; C-000242 |

**Row 9.** "Install scenic facade", "Install facade", "Install scenic", "Install scenery", "Install theming"

| Line | When | Controls, picked alone |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000655; C-000471 |
| H-BT-001 Pinch points while fitting, bolting, anchoring or fastening | Definite | C-000002; C-000003; "Keep hands and body clear of all pinch points and nip points" |
| "Cuts and lacerations" | Definite | C-000654 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-SE-002 Loose deck or sheets catching the wind, sliding or falling | only if wind can catch a loose sheet or panel | C-000655 |
| H-DF-024 Anchor failure or pullout from incorrect selection, installation, curing or substrate | only if it hangs from or is held by anchors | C-000338; C-000339; C-000341 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 10.** "Install speakers", "Install audio equipment", "Install cameras", "Install projectors"

| Line | When | Controls, picked alone |
|---|---|---|
| H-BT-001 Pinch points while fitting, bolting, anchoring or fastening | Definite | C-000002; C-000003; "Keep hands and body clear of all pinch points and nip points" |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609; C-000769 |
| H-DF-024 Anchor failure or pullout from incorrect selection, installation, curing or substrate | only if it hangs from or is held by anchors | C-000338; C-000339; C-000341 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| "Electrical shock" | only if you work on wiring or controls | C-000628; C-000741; C-000242 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |

**Row 10b.** "Hang speakers", "Mount speakers"

| Line | When | Controls, picked alone |
|---|---|---|
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | Definite | C-000047; C-000046; C-000108; C-000609; C-000769 |
| H-BT-001 Pinch points while fitting, bolting, anchoring or fastening | Definite | C-000002; C-000003; "Keep hands and body clear of all pinch points and nip points" |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-024 Anchor failure or pullout from incorrect selection, installation, curing or substrate | only if it hangs from or is held by anchors | C-000338; C-000339; C-000341 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| "Electrical shock" | only if you work on wiring or controls | C-000628; C-000741; C-000242 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |

**Row 11.** "Lay flooring", "Install flooring", "Install vinyl flooring", "Install wood flooring", "Lay carpet", "Install carpet"

| Line | When | Controls, picked alone |
|---|---|---|
| "Cuts and lacerations" | Definite | C-000654; C-000112; "Keep hands out of line of cut at all times" |
| "Musculoskeletal strain" | Definite | C-000763; C-000697 |
| "Slip and trip from material in path" | Definite | C-000653; "Keep all walkways and access routes clear of debris, cords, and materials" |
| "Chemical exposure through skin or inhalation" | only if you use adhesive | C-000702; C-000334; C-000335; C-000336; C-000164 |
| H-DF-018 Inhalation of dust from drilling, cutting or sanding wood, drywall, metal or composite materials | only if you cut or sand it | C-000320; C-000321; C-000318; C-000164 |
| H-HW-029 Flying particles, sparks and fragments | only if you use a powered saw or cutter | C-000054; C-000055 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use a powered saw or cutter | C-000071; C-000072; C-000073 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut, grind or sand concrete, stone, mortar or tile | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| H-DF-019 Exposure to lead, asbestos or other hazardous materials disturbed by drilling, cutting or fastening into existing coatings or building materials | only if you disturb old flooring | C-000322; C-000323; C-000324 |

**Row 12.** "Set cabinets", "Install cabinets", "Hang cabinets", "Install casework", "Install millwork", "Install countertops"

| Line | When | Controls, picked alone |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000655; C-000471 |
| "Pinch points from material handling" | Definite | C-000471 |
| "Cuts and lacerations" | Definite | C-000654 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| H-DF-024 Anchor failure or pullout from incorrect selection, installation, curing or substrate | only if it hangs from or is held by anchors | C-000338; C-000339; C-000341 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut, grind or sand concrete, stone, mortar or tile | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 13.** "Tension cables", "Tension cable", "Tension wire rope"

| Line | When | Controls, picked alone |
|---|---|---|
| H-RH-023 Struck by tensioned rigging, rope or a pulling device releasing its energy | Definite | C-000460; C-000473; C-000463; C-000231; C-000512 |
| H-RH-060 Failure, displacement or unintended travel of the beam clamp, trolley, structure or anchorage supporting a hoist, winch or pulling device | Definite | C-000489; C-000490; C-000491; C-000406 |
| H-BT-002 Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges | Definite | C-000543; C-000006 |
| H-BT-001 Pinch points while fitting, bolting, anchoring or fastening | Definite | C-000512; C-000002; C-000003 |
| H-BT-013 Structural instability or collapse during erection, modification or removal | only if the cable holds something up | C-000031; C-000236; C-000472 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |

**Row 14.** "Test animated figure", "Program animated figure", "Test show action equipment"

| Line | When | Controls, picked alone |
|---|---|---|
| H-SH-001 Struck by or caught in moving show equipment, such as a figure, turntable or lift | Definite | C-000764 |
| "Unauthorized access during live system testing" | Definite | C-000764 |
| "Unexpected energization during maintenance" | only if you set it up, adjust it or work on it | C-000732; C-000734; C-000733 |
| "Electrical shock" | only if electrical parts are exposed | C-000628; C-000741; C-000242 |
| "Stored pressure release injury" | only if it runs on air or hydraulics | C-000764; C-000734; C-000695 |

**Row 15.** "Test turntable", "Run turntable", "Cycle turntable"

| Line | When | Controls, picked alone |
|---|---|---|
| H-SH-001 Struck by or caught in moving show equipment, such as a figure, turntable or lift | Definite | C-000764 |
| "Unauthorized access during live system testing" | Definite | C-000764 |
| "Unexpected energization during maintenance" | only if you set it up, adjust it or work on it | C-000732; C-000734; C-000733 |
| "Electrical shock" | only if electrical parts are exposed | C-000628; C-000741; C-000242 |
| "Stored pressure release injury" | only if it runs on air or hydraulics | C-000764; C-000734; C-000695 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if there is an open pit, edge or floor opening | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |

**Row 16.** "Tile floor", "Lay tile", "Install tile", "Set tile", "Install floor tile"

| Line | When | Controls, picked alone |
|---|---|---|
| H-DF-022 Skin and eye burns from wet cement, concrete slurry or other alkaline material | Definite | C-000330; C-000331; C-000332; C-000333 |
| "Cuts and lacerations" | Definite | C-000654 |
| H-DF-021 Slips on water, slurry or other wet material on walking and working surfaces | Definite | C-000065; "Clean spills promptly and mark wet areas" |
| "Musculoskeletal strain" | Definite | C-000763; C-000697 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut, grind or sand concrete, stone, mortar or tile | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| "Chemical exposure through skin or inhalation" | only if you use adhesive, sealer or cleaner | C-000702; C-000334; C-000335; C-000336 |
| H-HW-029 Flying particles, sparks and fragments | only if you use a powered saw or cutter | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use a powered saw or cutter | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use a powered saw or cutter | C-000071; C-000072; C-000073; C-000325 |
| H-DF-019 Exposure to lead, asbestos or other hazardous materials disturbed by drilling, cutting or fastening into existing coatings or building materials | only if you disturb old flooring | C-000322; C-000323; C-000324 |

**Row 16b.** "Tile walls", "Install wall tile"

| Line | When | Controls, picked alone |
|---|---|---|
| H-DF-022 Skin and eye burns from wet cement, concrete slurry or other alkaline material | Definite | C-000330; C-000331; C-000332; C-000333 |
| "Cuts and lacerations" | Definite | C-000654 |
| H-DF-021 Slips on water, slurry or other wet material on walking and working surfaces | Definite | C-000065; "Clean spills promptly and mark wet areas" |
| "Musculoskeletal strain" | Definite | C-000763; C-000697 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut, grind or sand concrete, stone, mortar or tile | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| "Chemical exposure through skin or inhalation" | only if you use adhesive, sealer or cleaner | C-000702; C-000334; C-000335; C-000336 |
| H-HW-029 Flying particles, sparks and fragments | only if you use a powered saw or cutter | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use a powered saw or cutter | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use a powered saw or cutter | C-000071; C-000072; C-000073; C-000325 |
| H-DF-019 Exposure to lead, asbestos or other hazardous materials disturbed by drilling, cutting or fastening into existing coatings or building materials | only if you disturb old flooring | C-000322; C-000323; C-000324 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 17.** "Move transformer", "Relocate transformer"

| Line | When | Controls, picked alone |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000756; C-000755; C-000696; C-000471 |
| "Crush hazard from dropped material" | Definite | C-000769; C-000756; C-000696; C-000697; C-000471; "Keep hands and body clear of all pinch points and nip points" |
| "Pinch points from material handling" | Definite | C-000471; "Keep hands and body clear of all pinch points and nip points" |
| H-SW-004 Contact with overhead power lines from site equipment, raised bed, mast or tree limbs | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480 |
| "Strains and sprains from improper lifting" | only if you lift or move it by hand | C-000697; C-000655 |
| "Struck-by from equipment" | only if a machine is moving or working nearby | C-000753; C-000469; "Establish barricades and exclusion zones around equipment and work areas"; "Use spotters when equipment is operating near workers"; "Wear high-visibility clothing in all equipment and traffic areas" |
| "Backing hazard" | only if a machine is moving or working nearby | C-000753; C-000469; "Use spotters when equipment is operating near workers"; "Wear high-visibility clothing in all equipment and traffic areas" |
| "Tip-over" | only if a machine is moving or working nearby | C-000704; C-000448 |
| "Dropped load from equipment" | only if a machine is moving or working nearby | C-000753; C-000469; C-000471; C-000231 |
| H-RH-066 Load falling or equipment tipping from an unapproved or misapplied forklift, telehandler or excavator lifting attachment | only if the load hangs from a hook, chain or sling | C-000499; C-000500; C-000547; C-000033; C-000469 |
| H-FP-022 Fall through a wall, window or door opening, or off an unguarded landing | only if you are near an open edge or a floor opening | C-000614; C-000039; C-000042; C-000609 |

"Install drywall", "Install roof insulation", "Insulate pipe", "Install control panel" and "Install scenic panels" already show lines, and keep them.

### Steps that count as the same work

A row covers its named steps and other plain names for the same work, and nothing else: one of the "Do" words, up to three describing words, then one of the "To" words. Words such as "in", "on", "near", "with" and "from" end the match, so "Install lights in elevator" is not installing an elevator. A word under "Not" makes it other work. "First word" and "last word" mean the first or last word of the step, or of one job in a joined step. The tests read these tables too.

| Row | Do | To | Not |
|---|---|---|---|
| 1 | carve, shape, sculpt | rockwork, rock work | — |
| 1b | install, apply, build | rockwork, rock work | — |
| 2 | frame, build | wall, partition, soffit | block, brick, cmu, concrete, retaining, masonry, steel, metal, stone, precast, form, forms, formwork, scaffold, shear, panel, panels, tie, ties |
| 2 | install, set | studs, wall studs, wood studs | metal, shear, steel, anchor, weld |
| 3 | install, apply | caulk, caulking | — |
| 3 | caulk (first word) | — | — |
| 3 | seal | joints | — |
| 4–5 | install, set, hang, build | elevator | shaft, pit, lobby, penthouse, machine |
| 4b | install, set | escalator | — |
| 6 | install, hang | insulation | roof, pipe, duct, tank, vessel, equipment, foam, spray, blown, boiler |
| 6 | insulate | wall, ceiling, attic, building | — |
| 7 | spray, apply | spray foam, foam, foam insulation, spray foam insulation | board, panel, sheet, pipe |
| 7 | install | spray foam, foam insulation, spray foam insulation | board, panel, sheet, pipe |
| 8 | install, set, hang, mount | control cabinet | — |
| 9 | install, set, hang, mount | facade, scenery, theming, scenic facade, scenic element, scenic piece, scenic flat, scenic (last word) | — |
| 10 | install, set | speaker, camera, projector, audio equipment | — |
| 10b | hang, mount | speaker, camera, projector, audio equipment | — |
| 11 | install, lay | flooring, carpet, carpet tile, vinyl (last word), vinyl plank, vinyl tile, vct, lvt | deck, metal, raised, siding |
| 12 | install, set, hang, mount | cabinet, casework, millwork, countertop | control, electrical, fire, network, server, hose, relay, terminal, file |
| 13 | tension | cable, wire rope | — |
| 14 | test, program, cycle, run | animated figure, animatronic, animatronic figure, show action equipment, show set, show lift, show equipment | — |
| 15 | test, program, cycle, run | turntable | — |
| 16b | install, set | wall tile, shower tile, backsplash tile | — |
| 16b | tile | wall, shower | — |
| 16 | install, lay, set | tile, floor tile, wall tile | ceiling, acoustical, acoustic, roof, drain, grid, carpet, vinyl |
| 16 | tile | floor, wall, shower, bathroom, restroom | — |
| T-3 | install, apply, spray, patch | fireproofing, fire proofing | — |
| T-1 | cut, saw cut, vibrate | concrete, slab | — |
| T-1 | vibrate | footing, footer, wall, column, form | — |
| T-1 | concrete vibrator, vibrator, vibrating screed, vibratory screed | — | — |

Some controls follow a word in the step. This list then replaces the one in the row:

| Row | Line | The step says | Controls, picked alone |
|---|---|---|---|
| 2 | "Cuts and lacerations" | metal, steel | C-000654; "Keep hands out of line of cut at all times"; "Use all tool guards as designed — never remove or bypass"; C-000218; C-000286 |
| 4–5 | H-FP-022 | ladder | C-000614; C-000616; C-000039; C-000042; C-000043; C-000044 |
| 9, 10, 10b, 12 | H-DF-024 | adhesive, epoxy | C-000338; C-000339; C-000341; C-000345; C-000398 |
| 13 | H-BT-013 | guy, brace, bracing | C-000723; C-000031; C-000236; C-000472 |

## 5. Parts B and C

### Part B — overhead power lines on the plain step

One line per step. A step that shows one of H-SW-004, H-RH-044, H-FP-019 or H-DR-003 today keeps it unchanged, definite or not, and gets no second one. Parking, fueling, inspecting or repairing a machine, and digging or unloading by hand, don't gain the line. Two jobs in one step still show one line, with the controls of each. A large piece set with a forklift or telehandler, with no hook, jib or winch named, reads as carried on the forks and shows H-SW-004. Long material handled with a named machine or crane shows that machine's line, with C-000585 added.

| Line | When | Controls, picked alone | Steps that gain it |
|---|---|---|---|
| H-SW-004 | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480; C-000530 | Operate excavator; Operate mini excavator; Operate trackhoe; Operate backhoe; Operate loader; Operate wheel loader; Operate track loader; Operate skid steer; Operate forklift; Drive forklift; Operate dozer; Operate grader; Operate roller; Operate equipment; Use hoe ram |
| H-SW-004 | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480 | Dig trench; Dig footings; Dig foundation; Dig hole; Excavate; Excavate trench; Dig with excavator; Dig with backhoe; Backfill trench; Backfill foundation; Compact soil; Grade site; Rough grade; Install trench box; Load truck; Load dump trucks; Load out demo debris; Unload truck; Unload truck with forklift; Unload material with forklift; Unload pipe with forklift; Break concrete with hoe ram; Demo building; Demo structure with excavator; Move transformer; Pump concrete; Set up concrete pump; Operate concrete pump; Set beams with forklift; Set beams with forklift using forks; Tarp load on raised truck bed |
| H-RH-044 | only if overhead power lines are near the work or the route | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516; C-000706 | Set pipe with excavator; Lift pipe with excavator; Set manhole with excavator; Install trench box with excavator |
| H-RH-044 | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 | Erect steel; Erect columns; Set beams; Set joists; Set trusses; Land deck bundles; Unload steel; Set precast panels; Set tilt up panels; Set equipment; Set HVAC unit; Install generator |
| H-FP-019 | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480; C-000584 | Work from ladder; Climb ladder; Set up ladder; Move ladder |
| H-FP-019 | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 | Work from scaffold; Move rolling scaffold; Install roofing; Install metal roofing; Remove roofing; Replace roofing; Repair roof; Install roof insulation; Install flashing; Install signs; Install solar panels; Paint building exterior; Install metal decking; Tarp load |

**Which steps Part B covers.** The steps above and other plain names for the same work, read the same way as in §4.

| Kind | Do | To | Not |
|---|---|---|---|
| lift | erect, set, hoist, fly | steel, column, beam, joist, truss, precast, tilt up, hvac, rtu, rooftop unit, equipment, generator | up, lighting, stage, door, doors, anchor, reinforcing, rebar, form, forms, formwork, casing, pipe, pile, piles, stud, studs, frame, frames, deck, plate, plates, post, posts, stair, stairs, handrail, handrails, grating, lath, angle, angles, clamp, clamps, tie, ties, cage, cages |
| lift | land | deck, decking, bundle | — |
| lift | unload, offload | steel | — |
| lift | install | generator | — |
| long | climb ladder, set up ladder, move ladder, use ladder, work from ladder, work from scaffold, move scaffold | — | — |
| long | install, remove, tear off, repair, replace | roofing, roof | — |
| long | install | flashing, sign, signage, solar panel, metal decking, metal deck, decking | — |
| long | paint building exterior, paint exterior walls, tarp load | — | — |
| ground | dig (first word), excavate (first word), trenching (first word), backfill (first word), mass excavation (first word) | — | — |
| ground | compact | soil, dirt, subgrade, backfill, base | — |
| ground | grade, rough grade, fine grade | site, pad, dirt, road, subgrade, area | — |
| ground | rough grade, fine grade | — | — |
| ground | install, set | trench box, trench shield | — |
| ground | load or unload a truck (or a trailer, a flatbed or pipe; the load can be named) | — | — |
| ground | load out debris, demo building, demo structure, demolish building, demolish structure | — | — |
| ground | pump | concrete, slab, footing | — |
| ground | concrete pump, pump truck, boom pump, line pump, pour concrete with a pump, place concrete with a pump | — | — |

Equipment or rigging after an "and" belongs to the job before it, so "with forklift and slings" is one job. Straps, wire rope, eye bolts, tag lines, a hook, a jib or a winch count as rigging when a machine is named, except on a tarp.

How the step is done then decides the line. Long material that hangs also brings C-000585:

| The step says | Line | Controls, picked alone |
|---|---|---|
| a lift or long material, with a crane or boom truck, or any of these jobs with a hook, jib or winch on a forklift or telehandler | H-RH-044 | C-000476; C-000477; C-000529; C-000478; C-000479; C-000480; C-000516, and C-000706 with a forklift or telehandler |
| something set, lifted, lowered, unloaded or installed with an excavator or backhoe | H-RH-044 | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516; C-000706 |
| any of these jobs, with slings, chains or other rigging on a machine | H-RH-044 | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516; C-000706 |
| a lift, long material or a transformer, with slings, chains or other rigging and no machine named | H-RH-044 | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |
| a lift, with a forklift, telehandler or forks | H-SW-004 | C-000706; C-000478; C-000480 |
| a lift, with no method named ("only if it is lifted or hung and overhead power lines are near"), and C-000706 with another machine named | H-RH-044 | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |
| tarping with a machine or a raised bed | H-SW-004 | C-000706; C-000478; C-000480 |
| long material with a machine or forks named | H-SW-004 | C-000706; C-000478; C-000480; C-000585 |
| long material, a ladder or a scaffold | H-FP-019 | C-000585; C-000478; C-000480, and C-000584 with a ladder |
| a machine, digging, loading, demolition, concrete pumping or moving a transformer | H-SW-004 | C-000706; C-000478; C-000480, and C-000530 when the machine is what is operated |

### Part C — lines that brought nothing

Controls are added only where the line shows on the step and brings nothing today. A line that brings controls today keeps exactly those. There is no fallback for any other line. The table shows the everyday steps.

| Line | Controls, picked alone | Steps |
|---|---|---|
| "Skin irritation and sensitization" | C-000335; C-000334; C-000337 | Apply epoxy coating; Paint structural steel; Paint walls; Spray paint steel |
| "Ventilation deficiency" | C-000336; C-000334; C-000164; C-000174 | Apply epoxy coating; Paint structural steel; Paint walls; Spray paint steel |
| "Inadequate ventilation during use" | C-000336; C-000334; C-000164; C-000174 | Apply epoxy coating; Mix chemicals; Repair acid line |
| "Rock face instability and rockfall" | C-000767 | Blast rock |
| "Blocked access and egress" | C-000587; "Keep all walkways and access routes clear of debris, cords, and materials" | Clean up work area; Housekeeping |
| "Impalement from protruding objects" | C-000631; C-000653; C-000654 | Clean up work area; Housekeeping |
| "Poor emergency access" | C-000587; "Keep all walkways and access routes clear of debris, cords, and materials" | Clean up work area; Housekeeping |
| "Puncture hazard" | C-000273; C-000281 | Core drill slab |
| "Hand injury" | C-000273; C-000274; C-000218; C-000276 | Core drill slab |
| "Hand injury" | C-000471; C-000654 | Work on dragline |
| "Vibration exposure from jackhammer" | Comes off (§6) | Core drill slab; Cut concrete; Dig footings; Finish concrete; Grout base plates; Install brick; Lay block; Pour concrete slab; Pump concrete; Vibrate concrete |
| "Musculoskeletal strain" | C-000763; C-000697 | Core drill slab; Cut concrete; Dig footings; Finish concrete; Grout base plates; Install brick; Lay block; Pour concrete slab; Pump concrete; Vibrate concrete |
| "Ergonomic strain from overhead work" | C-000763 | Finish concrete; Finish drywall; Hang ceiling grid; Hang drywall; Install drywall |
| "Unauthorized access during live system testing" | C-000764; C-000732; C-000734; C-000733 | Hang lighting truss; Install animatronic figure; Install show set; Install theatrical lighting; Rig truss |
| "Simultaneous operations with show systems active" | C-000764; C-000732; C-000734; C-000733 | Hang lighting truss; Install animatronic figure; Install show set; Install theatrical lighting; Rig truss |
| "Unstable or wet substrate" | Comes off (§6) | Install fireproofing |
| "Unstable or wet substrate" | C-000770; C-000601; "Wear proper slip-resistant footwear for conditions"; "Clean spills promptly and mark wet areas" | Install flashing; Install roof insulation; Install roofing; Lay TPO; Remove roofing |
| H-RH-048 "Lightning strike exposure" | Comes off (§6) | Install heat exchanger |
| H-RH-048 "Lightning strike exposure" | C-000483 | Work in heat |
| "Reduced visibility from weather" | Comes off (§6) | Install heat exchanger |
| "Reduced visibility from weather" | C-000712 | Work in heat |
| "Asphyxiation from nitrogen or inert gas purging" | C-000133; C-000134; C-000174; C-000175; C-000270 | Install heat exchanger |
| "Ergonomic strain from plant maintenance work" | C-000763; C-000697 | Install heat exchanger |
| "Glare from reflective panels" | Comes off (§6) | Install racking |
| "Glare from reflective panels" | C-000768 | Install solar panels |
| "Overhead work exposure" | C-000047; C-000231; C-000609; C-000108 | Install ride track; Paint structural steel; Weld beam connections |
| "Stored pressure release injury" | C-000231; C-000695 | Pump concrete |
| "Stored pressure release injury" | C-000734; C-000695 | Rebuild pump |
| "Stored pressure and process fluid release during disassembly" | Comes off (§6) | Pump concrete |
| "Stored pressure and process fluid release during disassembly" | C-000734; C-000695; C-000750; C-000331 | Rebuild pump |
| "Heat from pump motor and bearings" | Comes off (§6) | Pump concrete |
| "Heat from pump motor and bearings" | C-000147; C-000148; C-000242 | Rebuild pump |
| "Ergonomic strain from heavy pump components" | Comes off (§6) | Pump concrete |
| "Ergonomic strain from heavy pump components" | C-000697; C-000655 | Rebuild pump |
| "Unexpected energization during maintenance" | C-000732; C-000734; C-000733; C-000242 | Rebuild pump; Repair acid line |
| "Ergonomic strain from awkward access positions" | C-000763; C-000697 | Rebuild pump; Repair acid line |
| "Hand and foot injury" | C-000363; C-000355; C-000351; C-000360; C-000354; C-000654 | Shoot pins with powder actuated tool |
| "Poor visibility conditions" | C-000712; C-000711 | Traffic control on road; Work near live traffic |
| "Fatigue from prolonged vibration" | Comes off (§6) | Use table saw |
| "Reduced communication in noisy areas" | "Communicate with hand signals or radios in high-noise areas" | Use table saw |
| "Strains and sprains from improper lifting" | C-000697; C-000655 | Work on dragline |
| "Poor body mechanics" | C-000697; C-000655 | Work on dragline |
| "Heavy component handling strain" | C-000697; C-000655 | Work on dragline |
| "Unexpected bucket or boom movement" | "Coordinate with dragline operator and apply LOTO before approaching bucket"; "Block and support bucket fully on stable ground before working on or under it"; C-000733 | Work on dragline |

**Which steps Part C covers.** The 46 everyday steps and other plain names for the same work, read the same way as in §4, and only where the line shows. On any other step the line brings what it brought before, even if that is nothing.

| Work | Do | To | Not |
|---|---|---|---|
| paint | paint, spray paint, brush paint, touch up paint | — | — |
| paint | apply, spray | epoxy, coating, paint, primer | — |
| paint | coat, prime | steel, wall, floor, concrete, pipe | — |
| chemicals | mix | chemical | — |
| acid | repair, replace | acid line, acid pipe, acid piping | — |
| blast | blast | rock | — |
| cleanup | clean up, cleanup, housekeeping | — | — |
| cleanup | clean | area, site | — |
| core | core drill, core bore, core hole, drill core | — | — |
| concrete | cut, saw cut, finish, pour, place, pump, vibrate, screed | concrete, slab, footing, footer | — |
| concrete | dig, hand dig, excavate | footing, footer, foundation | — |
| concrete | grout | base plate, baseplate, base | — |
| concrete | install, lay, set | brick, block, cmu | — |
| breaker | jackhammer, break, bust, chip | concrete, slab, footing, footer, asphalt | — |
| breaker | use, operate, run | jackhammer, breaker, chipping hammer | — |
| drywall | hang, finish, install, sand, tape, cut | drywall, sheetrock, ceiling grid, ceiling tile | — |
| drywall | install, frame | studs, framing | — |
| finish | finish | concrete, slab | — |
| show | hang, fly, rig | truss | roof, steel |
| show | hang, rig, install, set, test, program, cycle, run | animatronic, animatronic figure, animated figure, show set, show props, show action equipment, show equipment, show lighting, show lights, show lift, theatrical lighting, theatrical lights, stage lighting, stage lights | — |
| roof | install, remove, replace, repair, patch, tear off, lay | roofing, roof, flashing, tpo, epdm | — |
| weather | work in heat, work in cold, work in rain, work in hot weather, work in cold weather | — | — |
| exchanger | install, set, replace | heat exchanger | — |
| solar | install, set, mount | solar panel, solar module, pv panel, pv module | — |
| overhead | install, set | ride track | — |
| overhead | paint, spray paint | steel | — |
| overhead | weld | connection, beam, column, steel | — |
| pump | rebuild, overhaul | pump | concrete |
| concrete pump | pump | concrete, slab, footing | — |
| concrete pump | set up, operate, run, use | concrete pump, pump truck, boom pump | — |
| concrete pump | pour concrete with a pump, place concrete with a pump | — | — |
| pins | shoot | pin, shot, track | — |
| pins | use, operate | powder actuated tool, powder-actuated tool, hilti gun, ramset | — |
| traffic | traffic control, flag, flagging, work near traffic, work near live traffic, work in traffic, work next to traffic, work beside traffic | — | — |
| traffic | set up, set, place, direct | traffic control, traffic, cones, lane closure | — |
| saw | use, operate, run | saw | — |
| saw | saw cut, cut with a saw | — | — |
| dragline | work on dragline | — | — |

| Line | Work |
|---|---|
| "Musculoskeletal strain" | core, concrete, concrete pump |
| "Vibration exposure from jackhammer" | breaker |
| "Fatigue from prolonged vibration" | breaker, saw |
| "Ergonomic strain from overhead work" | finish, drywall |
| "Ergonomic strain from awkward access positions" | pump, acid |
| "Ergonomic strain from plant maintenance work" | exchanger, acid, pump |
| "Ergonomic strain from heavy pump components"; "Stored pressure and process fluid release during disassembly"; "Heat from pump motor and bearings" | pump |
| "Heavy component handling strain"; "Strains and sprains from improper lifting"; "Poor body mechanics"; "Unexpected bucket or boom movement" | dragline |
| "Unstable or wet substrate" | roof |
| "Unauthorized access during live system testing"; "Simultaneous operations with show systems active" | show |
| "Skin irritation and sensitization"; "Ventilation deficiency" | paint |
| "Inadequate ventilation during use" | paint, chemicals, acid |
| "Overhead work exposure" | overhead |
| "Unexpected energization during maintenance" | pump, acid |
| "Stored pressure release injury" | pump, acid, concrete pump |
| "Hand injury" | core, dragline |
| "Puncture hazard" | core |
| "Hand and foot injury" | pins |
| "Blocked access and egress"; "Poor emergency access"; "Impalement from protruding objects" | cleanup |
| "Lightning strike exposure"; "Reduced visibility from weather" | weather, exchanger |
| "Poor visibility conditions" | traffic |
| "Asphyxiation from nitrogen or inert gas purging" | exchanger |
| "Rock face instability and rockfall" | blast |
| "Glare from reflective panels" | solar |
| "Reduced communication in noisy areas" | saw |

Some controls follow a word in the step. This list then replaces the one in the table above it:

| Line | The step says | Controls, picked alone |
|---|---|---|
| "Musculoskeletal strain" | shovel, hand dig, hand digging, by hand | C-000763; C-000697; C-000671 |
| "Unstable or wet substrate" | skylight, deck, decking, grating | C-000770; C-000601; "Wear proper slip-resistant footwear for conditions"; "Clean spills promptly and mark wet areas"; C-000555; C-000556 |
| "Unauthorized access during live system testing"; "Simultaneous operations with show systems active" | test, testing, program, programming, cycle, run, running | C-000764 |
| "Vibration exposure from jackhammer" | jackhammer, jack hammer, break, bust, chip | C-000380; C-000050; C-000381; C-000382; C-000051 |
| "Fatigue from prolonged vibration" | saw, jackhammer, jack hammer, break, bust, chip (a table saw doesn't show the line, T-6) | C-000020; C-000050; C-000381; C-000382 |
| "Lightning strike exposure" | roof, steel, scaffold, lift, ladder, crane, height, beam, deck | C-000483; C-000601 |
| "Reduced visibility from weather" | traffic, road, street | C-000712; C-000711 |
| "Poor visibility conditions" | no traffic, road or street | C-000712 |
| "Stored pressure release injury" | loader, excavator, dozer, backhoe, telehandler, forklift, truck, lift, hydraulic (not with a concrete pump) | C-000734; C-000695; C-000736 |

## 6. Take-offs — all six accepted by the Architect

| # | Line | Comes off | Stays |
|---|---|---|---|
| T-1 | "Vibration exposure from jackhammer" | Concrete, block, brick, grout and footing steps that name no jackhammer, breaker, chipping, hammer, hoe ram, breaking, demo or removal, and no other tool or act that shakes the hands: chisel, needle gun, scaling, sanding, polishing, routing, milling, chasing, notching, planing, tamping, grooving, blasting or a power tool | Every step that names one. "Cut concrete", "Vibrate concrete" and "Use concrete vibrator" gain H-BT-020 with C-000020; C-000050; C-000051; C-000381 |
| T-2 | "Stored pressure and process fluid release during disassembly"; "Chemical exposure from process fluid residue"; "Chemical burns from acid or slurry residue"; "Heat from pump motor and bearings"; "Ergonomic strain from heavy pump components" | "Pump concrete"; "Set up concrete pump"; "Operate concrete pump"; "Pour concrete with pump truck" | Stored pressure, hose whip, the pump hose striking someone, splash and wet cement. "Rebuild pump" and repairing a concrete pump are not affected |
| T-3 | "Fall exposure at leading edge and roof perimeter"; "Heat stress and heat illness"; "Slips on membrane or wet surface"; "Unstable or wet substrate" | "Install fireproofing"; "Spray fireproofing" | Dropped tools and material. The step gains the lines in the table below |
| T-4 | "Lightning strike exposure"; "Reduced visibility from weather"; "Cold stress and hypothermia"; "Wind-blown materials and debris"; "Slippery surfaces from rain or ice"; "Sun exposure and UV damage" | "Install heat exchanger"; "Repair heat exchanger" | All of them, if the step states sun, wind, rain, cold, snow, a storm or other weather, or work outside. "Heat stress and heat illness" and "Dehydration from heat exposure" stay as Confirm first: only if the area or the equipment is hot. They are definite when the step says it is hot |
| T-5 | "Glare from reflective panels" | "Install racking"; "Remove racking" | "Install solar panels" and racking for solar panels |
| T-6 | "Fatigue from prolonged vibration" | "Use table saw" | H-BT-020 and every other line of the step |

**What "Install fireproofing" gains (T-3)**

| Line | When | Controls, picked alone |
|---|---|---|
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | Definite | C-000047; "Secure tools, materials, and loads to prevent falling or shifting"; "Establish barricades and exclusion zones around equipment and work areas"; "Use spotters when equipment is operating near workers"; "Maintain clear and constant communication between operators and ground crew"; "Keep workers out of equipment swing radius at all times"; "Wear high-visibility clothing in all equipment and traffic areas"; "Never assume equipment operator can see you — make eye contact before approaching"; C-000046; C-000108; C-000609 |
| "Dust inhalation" | Definite | C-000320; C-000321; C-000396; C-000164 |
| H-DF-021 Slips on water, slurry or other wet material on walking and working surfaces | Definite | C-000065; "Clean spills promptly and mark wet areas" |
| H-BT-027 Trips from hoses and cords | Definite | C-000074; C-000075 |
| H-DF-022 Skin and eye burns from wet cement, concrete slurry or other alkaline material | only if it is a wet mix | C-000330; C-000331; C-000332; C-000333 |
| H-DF-019 Exposure to lead, asbestos or other hazardous materials disturbed by drilling, cutting or fastening into existing coatings or building materials | only if you disturb old fireproofing | C-000322; C-000323; C-000324 |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |

## 7. How each row of the candidate was taken

| Candidate | Result |
|---|---|
| Fall and Dropped | Corrected as asked: C-000039, 042, 043, 044 and C-000047, 046, 108, 609, written out on every row |
| 1 Rockwork | Corrected: wet cement, silica, flying particles, lath and overhead strain are Confirm first; loose rockwork, lifting strain, C-000315 and C-000318 added. "Carve" and "Shape" name the act that throws chips, so flying particles is definite there |
| 2 Frame walls | Corrected: C-000769 in place of C-000641; H-DF-013, H-DF-014, H-FP-003 and Dropped added; C-000360, 363 and 218 added; C-000286 when metal is named; power tool lines Confirm first |
| 3 Caulking | Corrected: C-000336 and C-000164 added; overhead strain Confirm first |
| 4–5 Elevator and rails | Corrected: C-000616 only with a ladder; the new controls on H-EL-001; no C-000545; pinch and shock controls. Escalator has its own row, with no shaft or car |
| 6 Insulation | Corrected: C-000164; knife and overhead strain Confirm first; Dropped added |
| 7 Spray foam | Corrected: fire Confirm first without C-000114 and C-000118; hose whip, injection and Dropped added |
| 8 Control cabinet | Corrected: C-000769; hidden pipes; C-000741 |
| 9 Scenic facade | Corrected: C-000769 in place of C-000696; hidden wires and pipes, anchors; wind only for loose sheets or panels |
| 10 Speakers, cameras, projectors | Corrected: E-4; C-000769; hidden wires and pipes; C-000345 and C-000398 when adhesive anchors are named |
| 11 Flooring | Corrected: E-2; powered saw, shock and silica added |
| 12 Cabinets, countertops | Corrected: C-000769; anchors, Fall and Dropped added; C-000315 and C-000318 |
| 13 Tension cables | Corrected: C-000512; E-10 |
| 14–15 Show tests | Corrected: C-000764 alone on the moving equipment and access lines; lockout on its own Confirm first line; the pit uses H-FP-003 |
| 16 Tile | Corrected: chemical, flying particles and noise added; C-000329 off, because it is for slurry disposal; wall tile has Fall and Dropped |
| 17 Move transformer | Accepted, with C-000769 and C-000756 on the tipping and crush lines, and the power line |
| Part B | Corrected: dozers, graders, rollers, compacting and grading are in; the excavator used as a crane brings C-000706 and no C-000529; tarping by hand uses H-FP-019, and with a machine or a raised bed H-SW-004 |
| Part C | Corrected line by line in §5 |
| §6, T-1 to T-6 | Yes to all six, built with the limits the candidate gives |
| §7 | Word for word in §2 and §3. C-000770 is added in r2 |

## 8. Tests

`tests/sil-pkg017.js` reads the steps, lines, notes and controls from this file. It checks every table above on the finished app, the 192 everyday steps and "Move transformer" with every line picked alone, and the pairs the candidate and the review name. The suites of Packages 003 to 016 keep their approved expectations, and every call goes to the finished app through `tests/sil-layer16.js`. That file works out the answer from v1.5.4-p1 and the tables of this file: which steps count as the same work, each line, note, control and place in the list, also with several lines picked together. The finished app has to match it exactly. `tests/sil-pkg017.js` proves it with made-up faults, the Architect's two among them: each one has to fail before an older answer is handed on. Results are in `SIL-ENGINE-v1.5.5.md` §3.

## 9. Not covered, logged in `SIL-UNRESOLVED-REGISTER.md`

- Steps outside the 192 that still show nothing: "Install light poles", "Set poles", "Install siding", "Install gutters", "Install antenna", "Install shelving", "Frame house", "Frame floor", "Grading", "Clean windows" and "Strip topsoil". "Frame roof" and "Install shingles" show one line.
- Lines that still bring nothing on other steps: the old demolition lines on plain "Remove" steps (E-6), Part C lines on work Part C doesn't cover, such as carrying material by hand, and older lines such as "Power line contact" and "Ground bearing failure under outriggers".
- Manuals and standards not read: elevator, show equipment, foam and machine manuals, ASME A17.1 and 30 CFR 56.3401. The crew wording points to the site's plan and the maker's instructions.
- Mining and process plant extras, and the items logged before this package.
