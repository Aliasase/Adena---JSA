> **Repository Record (AD-008 §6):** Package 017, the final library package, r1. Engineer reconciliation of the Architect candidate (`SIL-PKG-017.md`) with the app (v1.5.4-p1) and the registries. **Not approved** until the Architect's APPROVE and the Product Owner's authorization are both on the exact commit. The same pull request carries the build, as the Architect accepted in the candidate (§8–10).

# SIL Package 017 — Final Library Package: Reconciled, r1

**Scope.** On December 31, 2026 (11:18 UTC) the Product Owner answered "Add the 46 steps too" to the scope question in `SIL-PKG-017-ENGINEER-BASELINE.md` §1. That covers planning and building. It does not authorize a merge, a release or a deploy.

**The rule.**

1. **It adds.** Every line, note and control of v1.5.4-p1 stays on every step, apart from the six take-offs in §6, the two heat lines in §6 that become Confirm first, and nothing else.
2. A step here is plain work: a verb and a thing. The hazard is a separate line under it.
3. A condition the step states, an exposure beside the work, and every step an earlier package covers keep what they show today.
4. "Final library package" means the agreed scope is done. It is not a claim that every possible task is covered. §9 lists what isn't.

**Confirm first** means the app offers the line with the note in the "When" column, and the foreman decides. Every note in this file is shown as "Confirm first: " and then the words in the column.

## 1. Engineer notes for the Architect to accept or correct

| # | Note | Why |
|---|---|---|
| E-1 | An existing line is used wherever one says the same thing, so nothing new was made beyond §2. "Unexpected energization during maintenance" is the separate line for setting up or adjusting show equipment (rows 14, 15). "Pinch points from rotating or moving parts" is the escalator's moving-parts line. "Slip and trip from material in path" is the insulation trip line | The candidate asks for no duplicate labels |
| E-2 | On flooring, one definite "Cuts and lacerations" line brings C-000654 for sharp material, and C-000112 and the old hands-clear line for the knife | The app shows a line once per step, so it can't be definite and Confirm first together. C-000112 says it is for knife work |
| E-3 | When the step names a ladder, scaffold or aerial lift, that access method's own fall lines show, with the Product Owner's lift rule, and the general Confirm first fall line doesn't | The candidate keeps access-specific controls. Two fall lines would say the same thing twice |
| E-4 | "Hang speakers" and "Mount speakers" show dropped speaker, tools and hardware as definite. "Install speakers" shows it as Confirm first | Row 10 of the candidate: Confirm first unless hanging or mounting is named |
| E-5 | "Unstable or wet substrate" also brings C-000236, stop work if the structure moves unexpectedly | It is the approved control closest to the candidate's "stop on unstable substrate until sound" |
| E-6 | **Proposed addition.** "Remove rebar", "Remove plywood" and other plain "Remove" steps show three old demolition lines that bring nothing: hidden utilities, unstable structure, and lead or asbestos. "Demo conveyor" also shows them a second time, in slightly different words. They now bring the controls Package 015 approved for these lines. No line is added and none comes off. The question of which "Remove" steps should show those lines at all stays logged (P17-U2) | They are the largest group of empty lines left, on plain steps, and the controls are already approved. Take it out if you want §5 held to the 46 steps |
| E-7 | "Heat exchanger": "Heat stress and heat illness" and "Dehydration from heat exposure" both become Confirm first | T-4 of the candidate names heat stress. The dehydration line comes from the same misread word |
| E-8 | C-000529 shows on the plain step only when a crane, or a forklift or telehandler with a hook, jib or winch, is named. Steps with a crane already show their own power line from Package 005, unchanged | Part B of the candidate |
| E-9 | "Stored pressure release injury" brings C-000736 only when the step names a truck, lift, hydraulics or mobile equipment. C-000601 comes with lightning only where the step has work at height | Part C of the candidate |
| E-10 | "Tension cables": the temporary-support control is C-000472. C-000723 comes only when guys or bracing are named | Row 13 of the candidate asks for approved stability controls |
| E-11 | "Tarp load" shows H-FP-019, for tarping by hand. There is no separate wording for tarping with a machine | Nobody writes the machine method as a step |
| E-12 | When a step joins one of these jobs with other work, and both bring the same line, the line brings the controls of both and is definite if it is definite for either: "Carve rockwork and frame walls". What the other work showed comes first, unchanged | Two jobs in one step both count |

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-EL-001 | Struck, crushed or caught by an elevator car, counterweight or platform moving or dropping | C-000765; C-000732; C-000734; C-000733; C-000469 |
| H-SH-001 | Struck by or caught in moving show equipment, such as a figure, turntable or lift | C-000764 |

## 3. New controls

Word for word from the candidate §7. The basis is record metadata and is not shown to the crew.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000763 | Set work at a comfortable height where possible. Use a bench, stand or suitable work platform. Change positions and share long runs. Use knee pads or long-handled tools to limit kneeling, bending and overhead reaching. | Best practice |
| C-000764 | One assigned person controls the test. Barricade the full area the equipment can reach. Clear and account for everyone, announce the test and wait for the all-clear before moving. Stop if someone enters or communication is lost. Stop, isolate, secure stored energy and verify safe before anyone goes back in to work on it. | Best practice; same intent as approved C-000673 and C-000674 |
| C-000765 | Follow the approved elevator installation and test plan; only authorized elevator workers control movement. Isolate, lock out and verify before working on or entering the path of parts that could move. During a necessary test, clear the travel path and keep others out of the shaft and pit. Before working on or beneath an incompletely supported car/platform, have its approved safeties and independent backup support in place. Never rely on a suspended car or counterweight alone. | Best practice, and OSHA guidance on elevator installation |
| C-000766 | Restrict the spray area to trained, protected workers; isolate and ventilate it as the product requires. Applicators and helpers wear the respiratory, skin and eye protection specified by the exposure assessment, SDS and respiratory protection program. Keep others out until safe re-entry is confirmed per the manufacturer's instructions and ventilation/cleanup are complete. Use required protection when trimming foam. Keep ignition sources away from flammable products and foam dust. | Best practice, and OSHA and EPA guidance; manufacturer and SDS |
| C-000767 | Stay clear of loose or unstable rock. Have the designated competent person check the face and top edge before work and after conditions change. After a blast, stay out until authorized clearance and rockfall protection are in place. Have loose rock removed or secured by the approved method; barricade and keep everyone out until the area is safe. | Best practice; OSHA requirement (construction) for excavation faces where it applies |
| C-000768 | Wear suitable safety eyewear for bright reflected light. Keep reflective material positioned and secured to avoid glare toward other workers or operators where practical. Stop moving or lifting if glare prevents seeing the route, load or people. Resume only when visibility is safe. | Best practice |
| C-000769 | Secure or brace upright frames, cabinets, panels and other unstable pieces until they are fastened to their approved supports. Do not let go or release a lift until the piece cannot tip, shift or fall. | Best practice. The Architect added it |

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

## 5. Parts B and C

### Part B — overhead power lines on the plain step

One line per step. A step that shows one of H-SW-004, H-RH-044, H-FP-019 or H-DR-003 today keeps it unchanged, definite or not, and gets no second one. Parking, fueling, inspecting or repairing a machine, and digging or unloading by hand, don't gain the line. Two jobs in one step still show one line, with the controls of each. A large piece set with a forklift or telehandler, with no hook, jib or winch named, reads as carried on the forks and shows H-SW-004. Long material handled with a named machine or crane shows that machine's line, with C-000585 added.

| Line | When | Controls, picked alone | Steps that gain it |
|---|---|---|---|
| H-SW-004 | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480; C-000530 | Operate excavator; Operate mini excavator; Operate trackhoe; Operate backhoe; Operate loader; Operate wheel loader; Operate track loader; Operate skid steer; Operate forklift; Drive forklift; Operate dozer; Operate grader; Operate roller; Operate equipment; Use hoe ram |
| H-SW-004 | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480 | Dig trench; Dig footings; Dig foundation; Dig hole; Excavate; Excavate trench; Dig with excavator; Dig with backhoe; Backfill trench; Backfill foundation; Compact soil; Grade site; Rough grade; Install trench box; Load truck; Load dump trucks; Load out demo debris; Unload truck; Unload truck with forklift; Unload material with forklift; Unload pipe with forklift; Break concrete with hoe ram; Demo building; Demo structure with excavator; Move transformer; Pump concrete; Set up concrete pump; Operate concrete pump |
| H-RH-044 | only if overhead power lines are near the work or the route | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516; C-000706 | Set pipe with excavator; Lift pipe with excavator; Set manhole with excavator; Install trench box with excavator |
| H-RH-044 | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 | Erect steel; Erect columns; Set beams; Set joists; Set trusses; Land deck bundles; Unload steel; Set precast panels; Set tilt up panels; Set equipment; Set HVAC unit; Install generator |
| H-FP-019 | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480; C-000584 | Work from ladder; Climb ladder; Set up ladder; Move ladder |
| H-FP-019 | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 | Work from scaffold; Move rolling scaffold; Install roofing; Install metal roofing; Remove roofing; Replace roofing; Repair roof; Install roof insulation; Install flashing; Install signs; Install solar panels; Paint building exterior; Install metal decking; Tarp load |

### Part C — lines that brought nothing

Controls are added only where the line shows on the step and brings nothing today. A line that brings controls today keeps exactly those. There is no fallback for any other line. The steps are the everyday ones; the same line on another step brings the same controls. The last six rows are E-6, with some of the steps as examples.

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
| "Unstable or wet substrate" | C-000601; C-000236; "Wear proper slip-resistant footwear for conditions"; "Clean spills promptly and mark wet areas" | Install flashing; Install roof insulation; Install roofing; Lay TPO; Remove roofing |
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
| "Hidden utilities in walls and floors" | C-000747; C-000301; C-000302; C-000304; C-000305 | Remove gutters; Remove light poles; Remove plywood; Remove rebar; Remove speakers; Remove trench box; Demo conveyor |
| "Unstable structure during phased demo" | C-000742; C-000234; C-000235; C-000236 | Remove gutters; Remove light poles; Remove plywood; Remove rebar; Remove speakers; Remove trench box; Demo conveyor |
| "Lead or asbestos in older structures" | C-000322; C-000323; C-000324 | Remove gutters; Remove light poles; Remove plywood; Remove rebar; Remove speakers; Remove trench box; Demo conveyor |
| "Hidden utilities in walls and slabs" | C-000747; C-000301; C-000302; C-000304; C-000305 | Demo conveyor |
| "Unstable structure during phased demolition" | C-000742; C-000234; C-000235; C-000236 | Demo conveyor |
| "Lead or asbestos exposure in older structures" | C-000322; C-000323; C-000324 | Demo conveyor |

## 6. Take-offs — all six accepted by the Architect

| # | Line | Comes off | Stays |
|---|---|---|---|
| T-1 | "Vibration exposure from jackhammer" | Concrete, block, brick, grout and footing steps that name no jackhammer, breaker, chipping, hammer, hoe ram, breaking, demo or removal | Every step that names one. "Cut concrete" and "Vibrate concrete" gain H-BT-020 with C-000020; C-000050; C-000051; C-000381 |
| T-2 | "Stored pressure and process fluid release during disassembly"; "Chemical exposure from process fluid residue"; "Chemical burns from acid or slurry residue"; "Heat from pump motor and bearings"; "Ergonomic strain from heavy pump components" | "Pump concrete"; "Set up concrete pump"; "Operate concrete pump"; "Pour concrete with pump truck" | Stored pressure, hose whip, the pump hose striking someone, splash and wet cement. "Rebuild pump" and repairing a concrete pump are not affected |
| T-3 | "Fall exposure at leading edge and roof perimeter"; "Heat stress and heat illness"; "Slips on membrane or wet surface"; "Unstable or wet substrate" | "Install fireproofing"; "Spray fireproofing" | Dropped tools and material. The step gains the lines in the table below |
| T-4 | "Lightning strike exposure"; "Reduced visibility from weather"; "Cold stress and hypothermia"; "Wind-blown materials and debris"; "Slippery surfaces from rain or ice"; "Sun exposure and UV damage" | "Install heat exchanger"; "Repair heat exchanger" | Weather the step states. "Heat stress and heat illness" and "Dehydration from heat exposure" stay as Confirm first: only if the area or the equipment is hot |
| T-5 | "Glare from reflective panels" | "Install racking"; "Remove racking" | "Install solar panels" and racking for solar panels |
| T-6 | "Fatigue from prolonged vibration" | "Use table saw" | H-BT-020 and every other line of the step |

**What "Install fireproofing" gains (T-3)**

| Line | When | Controls, picked alone |
|---|---|---|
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
| Part B | Corrected: dozers, graders, rollers, compacting and grading are in; the excavator used as a crane brings C-000706 and no C-000529; tarping uses H-FP-019 |
| Part C | Corrected line by line in §5 |
| §6, T-1 to T-6 | Yes to all six, built with the limits the candidate gives |
| §7 | Word for word in §2 and §3 |

## 8. Tests

`tests/sil-pkg017.js` reads the steps, lines, notes and controls from this file. It checks every table above on the finished app, the 192 everyday steps and "Move transformer" with every line picked alone, and the pairs the candidate names. The suites of Packages 003 to 016 keep their approved expectations on the layer under this one, and compare that layer with the finished app on every step and line they use (`tests/sil-layer16.js`). Results are in `SIL-ENGINE-v1.5.5.md` §3.

## 9. Not covered, logged in `SIL-UNRESOLVED-REGISTER.md`

- Steps outside the 192 that still show nothing: "Install light poles", "Set poles", "Install siding", "Install gutters", "Install antenna", "Install shelving", "Frame house", "Frame floor", "Grading", "Clean windows" and "Strip topsoil". "Frame roof" and "Install shingles" show one line.
- Old lines outside the 192 that still bring nothing, such as "Power line contact" and "Ground bearing failure under outriggers".
- Manuals and standards not read: elevator, show equipment, foam and machine manuals, ASME A17.1 and 30 CFR 56.3401. The crew wording points to the site's plan and the maker's instructions.
- Mining and process plant extras, and the items logged before this package.
