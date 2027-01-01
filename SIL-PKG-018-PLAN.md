> **Repository Record (AD-008 §6):** Package 018, library gaps before HECA. Engineer plan and the basis of the build in the same pull request. **Not approved** until the Architect's APPROVE and the Product Owner's authorization are both on the exact commit. Under AD-008 §3 the Architect leads hazard and control content: every line, note, control and new record here is a proposal to accept, correct or replace.

# SIL Package 018 — Library Gaps Before HECA: Plan

**Scope.** On January 1, 2027 the Product Owner was told that a check of the live app, v1.5.5-p1, still found gaps, and was asked whether to fix them first or go straight to HECA. He answered "Fix them first." (12:43 UTC). That covers planning and building these steps. It does not authorize a merge, a release or a deploy. Nothing from HECA is in this package, and the HIGH RISK banner is untouched.

| What he was told | Steps |
|---|---|
| Show nothing | Install light poles; Set poles; Install siding; Install gutters; Install antenna; Install shelving; Frame house; Frame floor; Grading; Clean windows; Strip topsoil; Charge refrigerant; Wire transformer; Clean out catch basin |
| Show one hazard | Frame roof; Install shingles |
| Show the old demolition list, with three hazards that bring no controls | Plain "Remove" steps, such as Remove rebar and Remove plywood |
| Show hazards that bring no controls | Repair pump; Repair roof |
| Shows weather hazards that don't belong | Enter storm drain |

**The rule.**

1. A step is plain work: a verb and a thing. The hazard is a separate line under it.
2. Approved lines and controls are used first. Where an approved step is the same kind of work, its lines come over as they are, with their notes and controls. §4 writes them out.
3. Lines come off only where the app misread a word (§6). The step is then read again without that word, and a line that still shows stays.
4. A condition the step states, an exposure beside the work, and every step an earlier package covers keep what they show today.

**Confirm first** means the app offers the line with the note in the "When" column, and the foreman decides. Every note is shown as "Confirm first: " and then the words in the column.

## 1. Engineer notes for the Architect to accept or correct

| # | Note | Why |
|---|---|---|
| E-1 | Plan and build come together, with no separate draft round. Corrections go in a `VERDICT: CHANGES` and are taken as the Architect's text | GOVERNANCE.md §2 moves a change by pull request, review and verdict. Nearly all the content is approved text used on more steps |
| E-2 | "Install gutters" and "Install antenna" show the fall as definite. "Install downspouts" and the other rows show it as Confirm first | Gutters and antennas are always above the ground. The rest may not be |
| E-3 | "Frame floor" shows the open edge and floor openings as definite, and "Frame roof" the roof edge and the collapse of a roof that isn't braced yet | The edge and the openings are part of the work |
| E-4 | "Enter storm drain" shows the confined space lines of "Enter manhole" as definite. Today they are Confirm first | Going into a storm drain is going into a confined space. Once the weather lines are off, nothing definite would be left |
| E-5 | "Clean storm drain" and "Install storm drain" are in, because they show the same eight weather lines for the same reason | The word is "storm drain". Without them the same misreading would stay on two plain steps |
| E-6 | The old demolition list comes off every plain "Remove" step that Package 015 doesn't cover, not only the two named. Steps with their own row get it. Any other gets row 36, which is what Package 015 approved for "Remove scenery", plus two Confirm first electrical lines | In Package 017 the review said that giving a false match controls doesn't make it applicable. Here the list goes, and approved removal lines take its place. "Demo" steps are not touched |
| E-7 | "Hidden utilities in walls and floors", "Falling debris from demolition" and "Lead or asbestos in older structures" are in the old list and in the lines Package 015 approved. Where a row has one, it shows with that package's note and controls | Same words, but the approved version has controls and says when it applies |
| E-8 | "Repair roof" loses nine machine maintenance lines, lockout and rotating parts among them, and gains roof lines. A roof fan or hatch is not read as the roof, and a machine on a roof ("Repair AC unit on roof") keeps its maintenance lines | The app read "repair" as working on a machine |
| E-9 | On the steps of this package, and on repairing or removing a pump, a line that brings nothing brings the controls Package 017 approved for that line in its §5, Part C. No other step changes | The Product Owner was told that these steps have hazards with no controls |
| E-10 | Refrigerant gets three new hazards and four new controls, and a transmitting antenna one of each | No approved record says frostbite, refrigerant in place of air, a refrigerant that burns, an overfilled recovery cylinder or radio frequency exposure |
| E-11 | A step is never left empty by a take-off. "Work near storm drain" keeps its weather lines | The Product Owner's rule of December 19: when wording is ambiguous, keep the hazards |

## 2. New hazards

| ID | Hazard | Its own controls |
|---|---|---|
| H-RF-001 | Frostbite or eye injury from liquid refrigerant | C-000771 |
| H-RF-002 | Leaking refrigerant pushing out the air you breathe | C-000772; C-000133; C-000134; C-000270 |
| H-RF-003 | Flammable refrigerant catching fire | C-000773; C-000772 |
| H-NR-001 | Radio frequency (RF) burns or overexposure from a transmitting antenna | C-000775 |

The prefixes H-RF (refrigerant) and H-NR (non-ionizing radiation) are new. H-DF-041 is close to H-NR-001 but names induction heating.

## 3. New controls

| ID | Control | Basis |
|---|---|---|
| C-000771 | Wear goggles, plus a face shield when you connect or disconnect hoses, and insulated gloves rated for cold liquid. Close the valves before you take a hose off, open valves slowly, and keep your face and hands out of the line of the fitting. | OSHA guidance: fact sheet FS-3836 (gloves and face shields against liquid refrigerant). ASHRAE/UNEP handling sheet 1 (frostbite, blindness). Best practice for valves and body position |
| C-000772 | Keep fresh air moving where you work, low spots included. Refrigerant is heavier than air. If it leaks, stop, get everyone out, and stay out until the space is aired out and tested. Keep flames and hot surfaces away, because heat can turn refrigerant into a toxic gas. | OSHA guidance: FS-3836 (heavier than air, pushes oxygen out, ventilate, stop hot work on a leak, test before going back). ASHRAE/UNEP sheet 1 (leave until it is ventilated) |
| C-000773 | Read the label before you connect. If the refrigerant can burn, use only gauges, hoses, leak detectors and recovery machines rated for it. Shut off heaters, flames and anything else that can spark, and keep air moving. Never braze or cut a system that still has refrigerant in it. | Best practice: manufacturer and trade guidance on A2L refrigerants. OSHA guidance: FS-3836 (take the refrigerant out before hot work) |
| C-000774 | Use only hoses, gauges and cylinders rated for the pressure of that refrigerant. Recover into an approved recovery cylinder, on a scale, and stop at 80 percent full. Never refill a throwaway cylinder, never heat a cylinder with a flame, and never let refrigerant out to the air. | EPA requirement: no intentional venting during service (Clean Air Act section 608). 80 percent: 40 CFR Part 82, Subpart B, Appendix C, which covers recovery equipment for vehicle air conditioning; used here as best practice for all recovery cylinders. Best practice for the rest |
| C-000775 | Find out who runs the antennas before you go up. Follow the posted signs and limits, and stay out from in front of any antenna that could be on. If the work puts you there, have the owner turn it off and lock it out first. Treat every antenna as on until the owner confirms it is off. | OSHA requirement (construction): 1926.54(l) sets an exposure limit. Best practice for how the crew stays under it |

Who may service refrigerant is a certification matter (EPA section 608) and stays out of the crew wording, under the owner's depth rule in `AGENTS.md`.

## 4. The lines, row by row

Every line picked alone brings the controls in its row, in this order. O-numbers are controls of the old library, written out in §8. If the step already shows a line, it stays once, keeps its controls, and gains any that are missing; it is definite if either place says so. A step that already shows an overhead power line gets no second one. If the step names a ladder, scaffold or aerial lift that brings its own fall lines, the general "only if you could fall to a lower level" line is left out.

**Row 1. Set poles**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000755; C-000471 |
| "Pinch points from material handling" | Definite | C-000471 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-RH-044 Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |
| "Underground utility strike (gas, electric, water, communications)" | only if a pole or an anchor goes in the ground | O-1; O-2 |
| "Falls into open excavation" | only if you leave a hole open | O-3; O-4 |
| "Struck-by from equipment" | only if a machine is moving or working nearby | C-000753; C-000469; O-5; O-6; O-7 |
| "Tip-over" | only if a machine is moving or working nearby | C-000704; C-000448 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |
| "Electrical shock" | only if you work on wiring or controls | C-000628; C-000741; C-000242 |

**Row 2. Install siding**

| Line | When | Controls |
|---|---|---|
| "Cuts and lacerations" | Definite | C-000654; C-000286; C-000112; O-8 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |
| H-SE-002 Loose deck or sheets catching the wind, sliding or falling | only if wind can catch a loose sheet or panel | C-000655 |
| H-DF-032 Unintended discharge of a nail or staple from a powered nailer or stapler | only if you use a nail gun | C-000405; C-000371; C-000355; C-000351; C-000352; C-000224; C-000360; C-000363 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-027 Trips from hoses and cords | only if you use power tools | C-000074; C-000075 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut or drill fiber cement, stone or stucco | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 3. Install gutters**

| Line | When | Controls |
|---|---|---|
| H-BT-017 Fall from an elevated work position | Definite | C-000039; C-000042; C-000043; C-000044 |
| "Cuts and lacerations" | Definite | C-000654; C-000286 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |
| H-FP-002 Fall exposure at leading edge and roof perimeter | only if you work on a roof or near its edge | C-000557; C-000039; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-027 Trips from hoses and cords | only if you use power tools | C-000074; C-000075 |

**Row 4. Install downspouts**

| Line | When | Controls |
|---|---|---|
| "Cuts and lacerations" | Definite | C-000654; C-000286 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-027 Trips from hoses and cords | only if you use power tools | C-000074; C-000075 |

**Row 5. Install antenna**

| Line | When | Controls |
|---|---|---|
| H-BT-017 Fall from an elevated work position | Definite | C-000039; C-000042; C-000043; C-000044 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |
| H-NR-001 Radio frequency (RF) burns or overexposure from a transmitting antenna | only if transmitting antennas are on or near the structure | C-000775 |
| H-FP-002 Fall exposure at leading edge and roof perimeter | only if you work on a roof or near its edge | C-000557; C-000039; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| "Electrical shock" | only if you work on wiring or controls | C-000628; C-000741; C-000242 |
| H-RH-048 Lightning strike exposure | only if a storm could move in | C-000483; C-000601 |
| H-DF-024 Anchor failure or pullout from incorrect selection, installation, curing or substrate | only if it hangs from or is held by anchors | C-000338; C-000339; C-000341 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-027 Trips from hoses and cords | only if you use power tools | C-000074; C-000075 |

**Row 6. Install shelving**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000655; C-000471 |
| "Pinch points from material handling" | Definite | C-000471 |
| "Cuts and lacerations" | Definite | C-000654 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| H-DF-024 Anchor failure or pullout from incorrect selection, installation, curing or substrate | only if it hangs from or is held by anchors | C-000338; C-000339; C-000341 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 7. Frame house**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000755; C-000655 |
| "Cuts and lacerations" | Definite | C-000654; O-8; O-9; C-000218 |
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
| H-BT-013 Structural instability or collapse during erection, modification or removal | Definite | C-000769; C-000031; C-000236 |
| H-FP-002 Fall exposure at leading edge and roof perimeter | only if you work on a roof or near its edge | C-000557; C-000039; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |

**Row 8. Frame floor**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000755; C-000655 |
| "Cuts and lacerations" | Definite | C-000654; O-8; O-9; C-000218 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-032 Unintended discharge of a nail or staple from a powered nailer or stapler | only if you use a nail gun | C-000405; C-000371; C-000355; C-000351; C-000352; C-000224; C-000360; C-000363 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-027 Trips from hoses and cords | only if you use power tools | C-000074; C-000075 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |
| H-FP-001 Fall exposure at leading edge and open sides | Definite | C-000557; C-000039; C-000042; C-000043; C-000044; C-000609 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | Definite | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |

**Row 9. Frame roof**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000755; C-000655 |
| "Cuts and lacerations" | Definite | C-000654; O-8; O-9; C-000218 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-032 Unintended discharge of a nail or staple from a powered nailer or stapler | only if you use a nail gun | C-000405; C-000371; C-000355; C-000351; C-000352; C-000224; C-000360; C-000363 |
| H-HW-029 Flying particles, sparks and fragments | only if you use power tools | C-000054; C-000055 |
| H-BT-019 Noise exposure | only if you use power tools | C-000049 |
| H-BT-026 Electrical shock from powered tools and equipment | only if you use power tools | C-000071; C-000072; C-000073 |
| H-BT-027 Trips from hoses and cords | only if you use power tools | C-000074; C-000075 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if there is a floor opening | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| H-DF-013 Contact with concealed energized conductors when drilling or fastening into walls, floors, slabs, ceilings or equipment | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304 |
| H-DF-014 Release of contents from concealed or adjacent piping, process lines or equipment damaged by drilling or fastening | only if you drill or fasten into an existing wall, floor or ceiling | C-000301; C-000302; C-000303; C-000304; C-000305 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |
| H-FP-002 Fall exposure at leading edge and roof perimeter | Definite | C-000557; C-000039; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-BT-013 Structural instability or collapse during erection, modification or removal | Definite | C-000769; C-000031; C-000236 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |

**Row 10. Frame ceiling**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000755; C-000655 |
| "Cuts and lacerations" | Definite | C-000654; O-8; O-9; C-000218 |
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
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |

**Row 11. Grading** *(from "Grade site")*

| Line | When | Controls |
|---|---|---|
| "Struck-by from traffic or moving equipment" | Definite | O-10; O-5; O-6; O-11; O-12; O-7; O-13 |
| "Trip from grade stakes and uneven terrain" | Definite | O-14; O-15; O-16; O-17; O-18; O-19 |
| H-HW-021 Heat stress and heat illness | Definite | C-000264; C-000262; C-000182; C-000183; C-000263; C-000184; C-000185; O-20; O-21; O-22 |
| "Working in active equipment zones without adequate protection" | Definite | O-10; O-5; O-6; O-11; O-12; O-7; O-13 |
| "Sun and UV exposure" | Definite | C-000184; C-000263; C-000185; O-20; O-21; O-22 |
| H-SW-004 Contact with overhead power lines from site equipment, raised bed, mast or tree limbs | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480 |

**Row 12. Strip topsoil** *(from "Operate dozer" and "Grade site")*

| Line | When | Controls |
|---|---|---|
| "Tip-over" | Definite | C-000704; C-000448 |
| "Struck-by from equipment" | Definite | C-000753; C-000469; O-5; O-6; O-7 |
| "Backing hazard" | Definite | C-000753; C-000469; O-6; O-7 |
| "Caught-between equipment and fixed object" | Definite | C-000753; C-000469; O-23 |
| H-SW-004 Contact with overhead power lines from site equipment, raised bed, mast or tree limbs | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480; C-000530 |
| "Dust inhalation" | only if it is dry and dusty | C-000320; C-000396; C-000164 |
| H-DF-017 Respirable crystalline silica exposure | only if the material could contain silica | C-000319; C-000396; C-000164 |
| "Struck-by from traffic or moving equipment" | Definite | O-10; O-5; O-6; O-11; O-12; O-7; O-13 |
| "Trip from grade stakes and uneven terrain" | Definite | O-14; O-15; O-16; O-17; O-18; O-19 |
| H-HW-021 Heat stress and heat illness | Definite | C-000264; C-000262; C-000182; C-000183; C-000263; C-000184; C-000185; O-20; O-21; O-22 |
| "Working in active equipment zones without adequate protection" | Definite | O-10; O-5; O-6; O-11; O-12; O-7; O-13 |
| "Sun and UV exposure" | Definite | C-000184; C-000263; C-000185; O-20; O-21; O-22 |
| "Underground utility strike (gas, electric, water, communications)" | only if buried lines could be in the area | O-1; O-2 |

**Row 13. Clean windows**

| Line | When | Controls |
|---|---|---|
| H-DF-021 Slips on water, slurry or other wet material on walking and working surfaces | Definite | C-000065; O-17 |
| "Chemical exposure through skin or inhalation" | only if you use a cleaning product | C-000702; C-000334; C-000335; C-000336 |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |
| H-FP-022 Fall through a wall, window or door opening, or off an unguarded landing | only if the window is open or has no glass in it | C-000614; C-000039; C-000042; C-000043; C-000044 |
| H-DM-002 Cuts or punctures from broken or falling glass | only if glass is cracked or broken | C-000749; C-000112; C-000054; C-000055; C-000654 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 14. Charge refrigerant**

| Line | When | Controls |
|---|---|---|
| H-RF-001 Frostbite or eye injury from liquid refrigerant | Definite | C-000771 |
| "Stored pressure release injury" | Definite | C-000774; C-000771 |
| H-HW-022 Cylinder rupture or valve break-off turning the cylinder into a projectile | Definite | C-000186; C-000187; C-000189; C-000190; C-000774 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-RF-002 Leaking refrigerant pushing out the air you breathe | only if you work indoors or in a closed-in space | C-000772; C-000133; C-000134; C-000270 |
| H-RF-003 Flammable refrigerant catching fire | only if the label or data sheet says the refrigerant can burn | C-000773; C-000772 |
| "Electrical shock" | only if electrical parts are exposed | C-000628; C-000741; C-000242 |
| H-FP-002 Fall exposure at leading edge and roof perimeter | only if you work on a roof or near its edge | C-000557; C-000039; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |

**Row 15. Wire transformer** *(from "Wire panel")*

| Line | When | Controls |
|---|---|---|
| "Electrical shock" | Definite | C-000628; O-24; O-25; O-26; O-27; O-28; O-29; O-30; O-31 |
| "Arc flash and arc blast" | Definite | C-000054; C-000047; O-24; O-25; O-32; O-33; O-34; O-35; O-26; O-27; O-28; O-29; O-30; O-31 |
| "Stored energy release" | Definite | O-24; O-25; O-36; O-37; O-26; O-27; O-28; O-29; O-30; O-31; O-38; O-39; O-40; O-41 |
| "Burns from electrical contact" | Definite | O-24; O-25; O-26; O-27; O-28; O-29; O-30; O-31 |
| "Fire from electrical fault" | Definite | O-24; O-25; O-42; O-26; O-27; O-28; O-29; O-30; O-31 |
| "Unexpected energization" | Definite | C-000242; C-000628; O-27; O-28 |
| H-BT-027 Trips from hoses and cords | Definite | C-000074; O-14; O-15; O-16; O-17; O-18; O-19 |
| "Improper grounding" | Definite | C-000700 |

**Row 16. Clean out catch basin** *(from "Clean manhole")*

| Line | When | Controls |
|---|---|---|
| "Oxygen deficiency or enrichment" | only if someone goes inside | C-000685; C-000691; C-000270; O-43; O-44; O-45; O-46; O-47; O-48; O-49; O-50; O-51 |
| "Toxic / hazardous atmosphere (H2S, CO, ammonia, methane)" | only if someone goes inside | C-000685; C-000691; C-000692; C-000683; C-000684; C-000270; O-52; O-53; O-54; O-55; O-56; O-57; O-58; O-59 |
| "Flammable atmosphere / ignition risk" | only if someone goes inside | O-44; C-000690; C-000691; C-000685; O-42 |
| "Rescue difficulty" | only if someone goes inside | C-000683; C-000684; C-000692; C-000688; O-47; O-48 |
| "Limited access and egress" | only if someone goes inside | C-000688; C-000684; C-000683 |
| "Communication failure in confined space" | only if someone goes inside | C-000685; C-000692; O-43; O-44; O-45; O-46; O-47; O-48; O-49; O-50; O-51 |
| H-HW-021 Heat stress and heat illness | only if someone goes inside | C-000264; C-000262; C-000182; C-000183; C-000263; C-000184; C-000185; O-20; O-21; O-22 |
| "Entrapment from converging walls" | only if the walls or floor slope or narrow | C-000689; C-000686; C-000688; C-000683; C-000684 |
| H-CS-001 Engulfment by incoming water, sewage or other liquid | only if water, sewage or product could come in | C-000686; C-000687; C-000685; C-000683; C-000684 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | Definite | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| "Pinch points from material handling" | Definite | C-000471 |
| "Cuts and lacerations" | Definite | C-000654 |
| H-DF-021 Slips on water, slurry or other wet material on walking and working surfaces | Definite | C-000065; O-17 |
| "Struck-by from equipment" | only if a machine is moving or working nearby | C-000753; C-000469; O-5; O-6; O-7 |
| "Struck-by from vehicle" | only if you work near public traffic | C-000711; O-5; O-6; O-11; O-12; O-7; O-13; O-10 |

**Row 17. Enter storm drain** *(from "Enter manhole")*

| Line | When | Controls |
|---|---|---|
| "Oxygen deficiency or enrichment" | Definite | C-000685; C-000691; C-000270; O-43; O-44; O-45; O-46; O-47; O-48; O-49; O-50; O-51 |
| "Toxic / hazardous atmosphere (H2S, CO, ammonia, methane)" | Definite | C-000685; C-000691; C-000692; C-000683; C-000684; C-000270; O-52; O-53; O-54; O-55; O-56; O-57; O-58; O-59 |
| "Flammable atmosphere / ignition risk" | Definite | O-44; C-000690; C-000691; C-000685; O-42 |
| "Rescue difficulty" | Definite | C-000683; C-000684; C-000692; C-000688; O-47; O-48 |
| "Limited access and egress" | Definite | C-000688; C-000684; C-000683 |
| "Communication failure in confined space" | Definite | C-000685; C-000692; O-43; O-44; O-45; O-46; O-47; O-48; O-49; O-50; O-51 |
| H-HW-021 Heat stress and heat illness | Definite | C-000264; C-000262; C-000182; C-000183; C-000263; C-000184; C-000185; O-20; O-21; O-22 |
| "Entrapment from converging walls" | only if the walls or floor slope or narrow | C-000689; C-000686; C-000688; C-000683; C-000684 |
| H-CS-001 Engulfment by incoming water, sewage or other liquid | only if water, sewage or product could come in | C-000686; C-000687; C-000685; C-000683; C-000684 |

**Row 18. Install storm drain** *(from "Lay underground pipe")*

| Line | When | Controls |
|---|---|---|
| "Cave-in / trench collapse" | Definite | O-60; O-61; O-62; O-63; O-64; O-1; O-2; O-65 |
| "Underground utility strike (gas, electric, water, communications)" | Definite | O-1; O-2 |
| "Falls into open excavation" | Definite | C-000039; C-000042; C-000044; C-000043; O-4; O-3; O-66; O-60; O-61; O-62; O-63; O-64; O-1; O-2; O-65 |
| "Equipment struck-by near excavation edge" | Definite | O-10; O-5; O-6; O-11; O-12; O-7; O-13; O-67; O-8; O-9; O-68; O-69; O-70; O-71; O-60; O-61; O-62; O-63; O-64; O-1; O-2; O-65 |
| "Engulfment from soil collapse" | Definite | O-60; O-61; O-62; O-63; O-64; O-1; O-2; O-65 |
| "Hazardous atmosphere in deep excavation" | Definite | O-60; O-61; O-62; O-63; O-64; O-1; O-2; O-65 |
| "Water accumulation and hydrostatic pressure" | Definite | C-000681; O-60 |
| "Spoil pile surcharge causing wall failure" | Definite | O-62 |
| "Inadequate access and egress" | Definite | O-63 |
| "Soil type misclassification" | Definite | O-60; O-61; O-62; O-63; O-64; O-1; O-2; O-65 |
| "Undermining adjacent structures" | Definite | C-000682; O-60 |
| H-BT-001 Pinch points while fitting, bolting, anchoring or fastening | Definite | C-000002; C-000003; O-72; O-73; O-74; O-75; O-23; O-76; O-77 |
| "Struck-by from shifting material" | Definite | C-000696; O-10; O-5 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| H-BT-002 Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges | Definite | C-000004; C-000005; C-000006; O-67 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000044; C-000043; O-4; O-3; O-66 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if pipe, tools or material could fall on people below | C-000047; C-000046; C-000108; O-10; O-5; O-6; O-11; O-12; O-7; O-13 |
| "Stored pressure release injury" | only if it ties into an existing line | C-000695; C-000242; C-000243 |

**Row 19. Install shingles** *(from "Install roofing")*

| Line | When | Controls |
|---|---|---|
| H-FP-002 Fall exposure at leading edge and roof perimeter | Definite | C-000039; C-000557; C-000555; C-000551; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-HW-021 Heat stress and heat illness | Definite | C-000264; C-000262; C-000182; C-000183; C-000263; C-000184; C-000185; O-20; O-21; O-22 |
| "Slips on membrane or wet surface" | Definite | O-14; O-15; O-16; O-17; O-18; O-19 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | Definite | C-000047; C-000046; C-000108; C-000609; O-10; O-5; O-6; O-11; O-12; O-7; O-13 |
| "Unstable or wet substrate" | Definite | C-000770; C-000601; O-19; O-17 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |
| "Cuts and lacerations" | Definite | C-000654; C-000112; O-8 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-DF-032 Unintended discharge of a nail or staple from a powered nailer or stapler | only if you use a nail gun | C-000405; C-000371; C-000355; C-000351; C-000352; C-000224; C-000360; C-000363 |

**Row 20. Repair roof**

| Line | When | Controls |
|---|---|---|
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| "Cuts and lacerations" | only if you use a knife | C-000112; O-8 |
| "Chemical exposure through skin or inhalation" | only if you use adhesive, sealer or cleaner | C-000702; C-000334; C-000335; C-000336; C-000164 |
| H-DM-001 Floor or work surface giving way under equipment, debris or workers | only if part of it is soft, damaged or weak | C-000770; C-000236 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if there is a skylight, hatch or opening, or you open up the roof | C-000551; C-000552; C-000553; C-000554; C-000039; C-000042; C-000043; C-000044 |
| H-HW-001 Fire from hot work sparks, slag, flame or heat | only if you use a torch or hot asphalt | C-000114; C-000115; C-000116; C-000118; C-000119; C-000120; C-000121; C-000126; C-000128; C-000129; C-000130; C-000131; C-000117 |
| "Lead or asbestos in older structures" | only if the site survey found it or nobody has checked. Check the survey before you disturb anything | C-000322; C-000323; C-000324 |

**Row 21. Remove rebar**

| Line | When | Controls |
|---|---|---|
| H-RB-003 Bars rolling or shifting and bands springing back when cut | Definite | C-000634; C-000635; C-000643 |
| H-BT-002 Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges | Definite | C-000654; C-000653; C-000006 |
| H-RB-002 Trips and loss of footing on loose bars, tie wire and rebar mats | Definite | C-000633 |
| H-RB-006 Back and shoulder strain from carrying bars or tying rebar in awkward positions | Definite | C-000639 |
| H-RB-001 Impalement from falling onto exposed rebar or dowels | only if someone could fall onto exposed bar ends | C-000631; C-000632 |
| H-HW-032 Cut-free material falling, swinging or springing | only if you cut or pry it loose | C-000230; C-000231; C-000232 |
| H-HW-029 Flying particles, sparks and fragments | only if you cut or pry it loose | C-000054; C-000055 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |

**Row 22. Remove plywood**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000655; C-000471 |
| H-FW-003 Cuts, punctures, eye injuries or trips from nails, splinters, stakes and form tie ends | Definite | C-000653; C-000654; C-000054 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if it covers a hole or an opening | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| H-HW-032 Cut-free material falling, swinging or springing | only if you cut or pry it loose | C-000230; C-000231; C-000232 |
| H-HE-002 Stacked or stored material sliding, rolling or falling | only if you stack it | C-000755; C-000657 |
| H-SE-002 Loose deck or sheets catching the wind, sliding or falling | only if wind can catch a loose sheet or panel | C-000655 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 23. Remove plates**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000471 |
| "Pinch points from material handling" | Definite | C-000471 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if it covers a hole or an opening | C-000551; C-000113; C-000039; C-000042; C-000043; C-000044 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-RH-044 Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |
| "Struck-by from equipment" | only if a machine is moving or working nearby | C-000753; C-000469; O-5; O-6; O-7 |
| "Struck-by from vehicle" | only if you work near public traffic | C-000711; O-5; O-6; O-11; O-12; O-7; O-13; O-10 |
| H-HW-032 Cut-free material falling, swinging or springing | only if you cut or pry it loose | C-000230; C-000231; C-000232 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |

**Row 24. Remove light poles**

| Line | When | Controls |
|---|---|---|
| H-HW-032 Cut-free material falling, swinging or springing | Definite | C-000230; C-000231; C-000232 |
| H-RH-071 Load held or released unexpectedly by residual fasteners, connections, attachments or process lines during equipment removal | Definite | C-000501; C-000503; C-000502 |
| "Struck-by from shifting material" | Definite | C-000769; C-000755; C-000471 |
| "Pinch points from material handling" | Definite | C-000471 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-RH-044 Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |
| "Falls into open excavation" | only if you leave a hole open | O-3; O-4 |
| "Struck-by from equipment" | only if a machine is moving or working nearby | C-000753; C-000469; O-5; O-6; O-7 |
| "Tip-over" | only if a machine is moving or working nearby | C-000704; C-000448 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |
| "Underground utility strike (gas, electric, water, communications)" | only if buried lines could be in the area | O-1; O-2 |
| "Unexpected energization" | only if it has power to it | C-000732; C-000734; C-000733; C-000242; C-000628; C-000741 |
| "Electrical shock" | only if it has power to it | C-000628; C-000741; C-000242 |

**Row 25. Remove gutters** *(from "Remove siding")*

| Line | When | Controls |
|---|---|---|
| H-HW-032 Cut-free material falling, swinging or springing | Definite | C-000230; C-000231; C-000232; O-73 |
| "Cuts and lacerations" | Definite | C-000112; C-000654; C-000653 |
| H-HW-029 Flying particles, sparks and fragments | Definite | C-000054; C-000055; C-000111 |
| "Dust inhalation" | Definite | C-000318; C-000164 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| "Falling debris from demolition" | Definite | C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |
| H-BT-013 Structural instability or collapse during erection, modification or removal | only if it holds something up | C-000742; C-000234; C-000235; C-000236 |
| "Lead or asbestos in older structures" | only if the site survey found it or nobody has checked. Check the survey before you disturb anything | C-000322; C-000323; C-000324 |
| H-BT-017 Fall from an elevated work position | only if you climb or work off the ground | C-000039; C-000042; C-000043; C-000044; O-66 |
| H-BT-019 Noise exposure | only if you use a power tool | C-000049; O-78 |
| H-FP-019 Contact with overhead power lines from a ladder, scaffold, lift or long material | only if overhead power lines are near the work or the route | C-000585; C-000478; C-000480 |

**Row 26. Remove speakers** *(from "Remove signs")*

| Line | When | Controls |
|---|---|---|
| H-HW-032 Cut-free material falling, swinging or springing | Definite | C-000230; C-000231; C-000232; O-73 |
| "Cuts and lacerations" | Definite | O-67; C-000654; C-000653 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| "Electrical shock" | only if it is still tied to power, gas or piping | C-000628; C-000741 |
| H-BT-013 Structural instability or collapse during erection, modification or removal | only if it holds something up | C-000742; C-000234; C-000235; C-000236 |
| H-BT-017 Fall from an elevated work position | only if you climb or work off the ground | C-000039; C-000042; C-000043; C-000044; O-66 |
| "Falling debris from demolition" | only if people could be under it | C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |

**Row 27. Remove sealant**

| Line | When | Controls |
|---|---|---|
| "Cuts and lacerations" | only if you use a knife | C-000112; O-8 |
| "Chemical exposure through skin or inhalation" | only if you use a stripper, solvent or cleaner | C-000702; C-000334; C-000335; C-000336; C-000164 |
| H-DF-018 Inhalation of dust from drilling, cutting or sanding wood, drywall, metal or composite materials | only if you sand, scrape or grind it | C-000320; C-000321; C-000318; C-000164 |
| H-DF-017 Respirable crystalline silica exposure | only if you cut, grind or sand concrete, stone, mortar or tile | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |
| "Lead or asbestos in older structures" | only if the site survey found it or nobody has checked. Check the survey before you disturb anything | C-000322; C-000323; C-000324 |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 28. Remove generator** *(from "Remove equipment")*

| Line | When | Controls |
|---|---|---|
| "Unexpected energization during maintenance" | Definite | C-000732; C-000734; C-000733; C-000242 |
| "Stored energy release (hydraulic, pneumatic, gravity, spring)" | Definite | C-000734; C-000732; C-000733; C-000242 |
| H-RH-071 Load held or released unexpectedly by residual fasteners, connections, attachments or process lines during equipment removal | Definite | C-000501; C-000503; C-000502; C-000242 |
| H-BT-002 Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges | Definite | O-67; C-000654; C-000653; C-000006 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| "Electrical shock" | only if it is still tied to power, gas or piping | C-000628; C-000741 |
| "Stored pressure release injury" | only if it holds pressure | C-000736; C-000695; C-000732; C-000242; C-000243 |
| H-DM-003 Harmful or flammable contents left in a pipe, tank or equipment being removed | only if something could be left in it | C-000750; C-000242; C-000243 |
| H-LO-001 Raised equipment or parts dropping, rolling or shifting while being worked on | only if a part is raised or you work under it | C-000736; C-000734; C-000242 |
| "Hidden utilities in walls and floors" | only if it is still tied to power, gas or piping | C-000301; C-000302; C-000304; C-000305 |
| H-BT-013 Structural instability or collapse during erection, modification or removal | only if it holds something up | C-000742; C-000234; C-000235; C-000236 |
| H-BT-017 Fall from an elevated work position | only if you climb or work off the ground | C-000039; C-000042; C-000043; C-000044; O-66 |
| "Falling debris from demolition" | only if people could be under it | C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |
| "Lead or asbestos in older structures" | only if it is insulated and the site survey hasn't cleared it. Check before you disturb it | C-000322; C-000323; C-000324; C-000701 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-RH-044 Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |

**Row 29. Remove temporary power** *(from "Remove wire")*

| Line | When | Controls |
|---|---|---|
| "Electrical shock" | Definite | C-000628; C-000741 |
| "Unexpected energization" | Definite | C-000732; C-000734; C-000733; C-000242; C-000628; C-000741 |
| "Arc flash and arc blast" | Definite | C-000628; C-000741; C-000054; C-000047; O-24; O-25; O-32; O-33; O-34; O-35; O-26; O-27; O-28; O-29; O-30; O-31 |
| H-HW-032 Cut-free material falling, swinging or springing | Definite | C-000230; C-000231; C-000232; O-73 |
| "Cuts and lacerations" | Definite | O-67; C-000654; C-000653 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| "Hidden utilities in walls and floors" | only if pipe or wire could be in it or behind it | C-000301; C-000302; C-000304; C-000305 |
| H-BT-017 Fall from an elevated work position | only if you climb or work off the ground | C-000039; C-000042; C-000043; C-000044; O-66 |
| "Falling debris from demolition" | only if people could be under it | C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |
| "Lead or asbestos in older structures" | only if the site survey found it or nobody has checked. Check the survey before you disturb anything | C-000322; C-000323; C-000324 |

**Row 30. Remove decking** *(from "Remove metal decking")*

| Line | When | Controls |
|---|---|---|
| H-BT-013 Structural instability or collapse during erection, modification or removal | Definite | C-000742; C-000234; C-000235; C-000236 |
| H-DM-001 Floor or work surface giving way under equipment, debris or workers | Definite | C-000743; C-000742 |
| H-HW-032 Cut-free material falling, swinging or springing | Definite | C-000230; C-000231; C-000232; O-73 |
| "Falling debris from demolition" | Definite | C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |
| "Hidden utilities in walls and floors" | Definite | C-000747; C-000301; C-000302; C-000304; C-000305 |
| H-BT-002 Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges | Definite | C-000112; C-000654; C-000653; C-000006 |
| "Dust inhalation" | Definite | C-000318; C-000164 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| H-FP-001 Fall exposure at leading edge and open sides | Definite | C-000744; C-000039; C-000557; C-000621; C-000556; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | Definite | C-000047; C-000609 |
| "Struck-by from overhead steel" | Definite | C-000047; C-000231; C-000609 |
| "Overhead work exposure" | Definite | C-000047; C-000231; C-000609 |
| H-FP-003 Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | only if you open up a floor or roof | C-000744; C-000551; C-000552; C-000553; C-000554; C-000039; C-000042; C-000043; C-000044 |
| "Lead or asbestos in older structures" | only if the site survey found it or nobody has checked. Check the survey before you disturb anything | C-000322; C-000323; C-000324 |
| H-BT-019 Noise exposure | only if you use a power tool | C-000049; O-78 |

**Row 31. Remove trench box**

| Line | When | Controls |
|---|---|---|
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-RH-044 Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |
| "Pinch points from material handling" | Definite | C-000471 |

**Row 32. Remove bracing**

| Line | When | Controls |
|---|---|---|
| H-BT-013 Structural instability or collapse during erection, modification or removal | Definite | C-000742; C-000234; C-000235; C-000236; C-000031 |
| H-HW-032 Cut-free material falling, swinging or springing | Definite | C-000230; C-000231; C-000232 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| H-BT-017 Fall from an elevated work position | only if you could fall to a lower level | C-000039; C-000042; C-000043; C-000044 |
| H-BT-018 Dropped tools, equipment, hardware or materials striking personnel below | only if tools or material could fall on people below | C-000047; C-000046; C-000108; C-000609 |

**Row 33. Remove ride track** *(from "Remove steel")*

| Line | When | Controls |
|---|---|---|
| H-BT-013 Structural instability or collapse during erection, modification or removal | Definite | C-000742; C-000234; C-000235; C-000236; C-000031 |
| H-HW-032 Cut-free material falling, swinging or springing | Definite | C-000230; C-000231; C-000232; O-73 |
| H-BT-002 Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges | Definite | C-000112; C-000654; C-000653; C-000006 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| "Falling debris from demolition" | only if people could be under it | C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |
| H-BT-017 Fall from an elevated work position | only if you climb or work off the ground | C-000039; C-000042; C-000043; C-000044; O-66 |
| H-DM-001 Floor or work surface giving way under equipment, debris or workers | only if you are on a floor, roof or deck above ground | C-000743; C-000742 |
| "Lead or asbestos in older structures" | only if it has old paint or fireproofing and the site survey hasn't cleared it. Check before you disturb it | C-000322; C-000323; C-000324 |
| "Hidden utilities in walls and floors" | only if pipe or wire could be in it or behind it | C-000747; C-000301; C-000302; C-000304; C-000305 |
| "Overhead work exposure" | Definite | C-000047; C-000231; C-000609; C-000108 |
| H-RH-071 Load held or released unexpectedly by residual fasteners, connections, attachments or process lines during equipment removal | Definite | C-000501; C-000503; C-000502 |
| H-BT-014 Struck by, or caught between, a suspended or moving load | only if the load hangs from a hook, chain or sling | C-000033; C-000469; C-000035 |
| H-RH-044 Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines | only if it is lifted or hung and overhead power lines are near | C-000476; C-000477; C-000478; C-000479; C-000480; C-000516 |

**Row 34. Remove fireproofing** *(from "Remove insulation")*

| Line | When | Controls |
|---|---|---|
| H-PE-003 Insulation dust or fibers irritating eyes, skin or lungs | Definite | C-000701; C-000334 |
| "Cuts and lacerations" | Definite | C-000112; C-000654; C-000653 |
| "Dust inhalation" | Definite | C-000318; C-000164 |
| "Strains and sprains from improper lifting" | Definite | C-000697 |
| "Lead or asbestos in older structures" | only if the site survey found it or nobody has checked. Check the survey before you disturb anything | C-000322; C-000323; C-000324; C-000701 |
| H-BT-017 Fall from an elevated work position | only if you climb or work off the ground | C-000039; C-000042; C-000043; C-000044; O-66 |
| H-DF-019 Exposure to lead, asbestos or other hazardous materials disturbed by drilling, cutting or fastening into existing coatings or building materials | only if you disturb old fireproofing | C-000322; C-000323; C-000324 |
| "Ergonomic strain from overhead work" | only if you work overhead or in an awkward position | C-000763 |

**Row 35. Remove rock**

| Line | When | Controls |
|---|---|---|
| "Struck-by from shifting material" | Definite | C-000769; C-000471 |
| "Pinch points from material handling" | Definite | C-000471 |
| "Strains and sprains from improper lifting" | Definite | C-000697; C-000655 |
| "Struck-by from equipment" | only if a machine is moving or working nearby | C-000753; C-000469; O-5; O-6; O-7 |
| H-SW-004 Contact with overhead power lines from site equipment, raised bed, mast or tree limbs | only if overhead power lines are near the work or the route | C-000706; C-000478; C-000480 |
| "Rock face instability and rockfall" | only if you work below a rock face | C-000767 |
| H-HW-029 Flying particles, sparks and fragments | only if you break or cut it | C-000054; C-000055 |
| H-DF-017 Respirable crystalline silica exposure | only if you break or cut it | C-000314; C-000315; C-000318; C-000319; C-000396; C-000164 |

**Row 36. Any other plain "Remove" step that showed the old list** *(from "Remove scenery")*

| Line | When | Controls |
|---|---|---|
| "Cuts and lacerations" | Definite | O-67; C-000654; C-000653 |
| H-HW-032 Cut-free material falling, swinging or springing | only if it can fall, swing or drop when it comes free | C-000230; C-000231; C-000232; O-73 |
| "Strains and sprains from improper lifting" | only if it is heavy or awkward | C-000697 |
| H-BT-013 Structural instability or collapse during erection, modification or removal | only if it holds something up | C-000742; C-000234; C-000235; C-000236 |
| "Hidden utilities in walls and floors" | only if pipe or wire could be in it or behind it | C-000301; C-000302; C-000304; C-000305 |
| "Falling debris from demolition" | only if people could be under it | C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |
| H-BT-017 Fall from an elevated work position | only if you climb or work off the ground | C-000039; C-000042; C-000043; C-000044; O-66 |
| "Lead or asbestos in older structures" | only if the site survey found it or nobody has checked. Check the survey before you disturb anything | C-000322; C-000323; C-000324 |
| "Dust inhalation" | only if there is dust or dirt on it | C-000318; C-000164 |
| H-BT-019 Noise exposure | only if you use a power tool | C-000049; O-78 |
| "Unexpected energization" | only if it has power to it | C-000732; C-000734; C-000733; C-000242; C-000628; C-000741 |
| "Electrical shock" | only if it has power to it | C-000628; C-000741; C-000242 |

## 5. Steps that count as the same work

A "Do" word, up to three plain words, then a "To" word. Plurals and "-ing" count too. Row 36 has no words: it is for a plain "Remove" step that shows the old list and is in no other row.

| Row | Do | To | Not with this word before | Not with this word after |
|---|---|---|---|---|
| 1 | install, set, erect | pole | tent, scaffold, barricade, curtain | base, foundation, light |
| 2 | install, hang | siding | — | — |
| 3 | install, hang | gutter | — | — |
| 4 | install, hang | downspout | — | — |
| 5 | install, mount, set | antenna, satellite dish | — | — |
| 6 | install, set, hang, build, assemble | shelving, shelves, shelf, locker | — | angle |
| 7 | frame | house, home | steel, metal, door, window | — |
| 8 | frame | floor | steel, metal, door, window | — |
| 9 | frame | roof | steel, metal, door, window | — |
| 10 | frame | ceiling | steel, metal, door, window | — |
| 11 | grading (first word) | — | — | — |
| 12 | strip, scrape | topsoil | — | — |
| 13 | clean, wash | window, glass | up, broken | — |
| 14 | charge, recharge, recover, add | refrigerant, freon | — | — |
| 14 | charge, recharge | ac unit, ac system, hvac unit, hvac system, air conditioner | — | — |
| 15 | wire, terminate | transformer | — | — |
| 16 | clean, clean out | catch basin, storm drain, storm sewer | — | — |
| 17 | enter | storm drain, storm sewer | — | — |
| 18 | install, lay | storm drain, storm sewer, storm pipe, storm line | — | — |
| 19 | install, lay | shingle | — | — |
| 20 | repair | roof (last word), roofing (last word), roof leak | — | — |
| 21 | remove | rebar | — | — |
| 22 | remove | plywood, lumber | — | — |
| 23 | remove | plate | base, name | — |
| 24 | remove | pole | tent, scaffold, curtain | base, foundation |
| 25 | remove | gutter, downspout | — | — |
| 26 | remove | speaker, camera, projector | — | — |
| 27 | remove | sealant, caulk, caulking, wallpaper | — | — |
| 28 | remove | generator, transformer, water heater | — | oil |
| 29 | remove | temporary power | — | — |
| 30 | remove | decking, deck | — | form, formwork, screw, ledger |
| 31 | remove | trench box, trench shield | — | — |
| 32 | remove | bracing, brace | — | — |
| 33 | remove | ride track | — | — |
| 34 | remove | fireproofing | — | — |
| 35 | remove | rock, boulder | — | wool |

## 6. Lines that come off

| # | The word | Lines | On |
|---|---|---|---|
| T-1 | "remove" read as demolition | "Falling debris from demolition"; "Struck-by from collapsing material"; "Hidden utilities in walls and floors"; "Sharp edges and exposed rebar"; "Silica and dust exposure"; "Unstable structure during phased demo"; "Noise and vibration"; "Manual handling injuries from heavy debris"; "Lead or asbestos in older structures" | Plain "Remove" steps that show the whole list. The rows of §4 take its place |
| T-2 | "repair" read as machine maintenance | "Stored energy release (hydraulic, pneumatic, gravity, spring)"; "Fall if working on elevated equipment"; "Unexpected energization during maintenance"; "Pinch points from rotating or moving parts"; "Confined space conditions at maintenance location"; "Slip and trip in maintenance work areas"; "Chemical exposure from lubricants and process fluids"; "Ergonomic strain from awkward access positions"; "Fire from hot surfaces or ignition near flammable fluids" | "Repair roof", "Repair roofing" and "Repair roof leak", not "Repair AC unit on roof" |
| T-3 | "storm" in "storm drain", "storm sewer", "storm pipe", "storm line" and "storm water" read as weather | H-HW-021; "Cold stress and hypothermia"; "Dehydration from heat exposure"; H-RH-048; "Wind-blown materials and debris"; "Slippery surfaces from rain or ice"; "Reduced visibility from weather"; "Sun exposure and UV damage" | Steps that name one. "Enter storm drain in the rain" keeps its weather lines |
| T-4 | "sealant" in "Remove sealant" read as putting on a coating and as a pump seal | "Flammable vapor and fire hazard"; "Electrical shock from pump motor"; "Chemical exposure from coating materials"; "Respiratory exposure from fumes and vapors"; "Skin irritation and sensitization"; "Eye injury from splashing"; "Ventilation deficiency"; "Slip hazard from spilled coating"; "Confined space entry for interior coating"; "Stored pressure and process fluid release during disassembly"; "Chemical exposure from process fluid residue"; "Pinch from pump coupling and rotating shaft"; "Heat from pump motor and bearings"; "Chemical burns from acid or slurry residue"; "Ergonomic strain from heavy pump components" | "Remove sealant" |

The misread word is taken out and the step is read again. A line that still shows comes from something else in the step, and stays: "Remove rebar and demo slab" keeps the demolition lines of the slab, and "Remove sealant and apply epoxy coating" keeps the coating lines.

## 7. Lines that brought nothing

On every step that gets a row of §4, and on "Repair pump" and "Remove pump" (not a concrete pump), a line that brings no controls in v1.5.5-p1 brings the controls of `SIL-PKG-017-RECONCILED.md` §5, Part C for that line. "Repair pump" had six such lines: stored pressure, process fluid release, heat from the motor and bearings, strain from heavy parts, strain from awkward positions, and unexpected energization, the start-up one. All its other lines stay. Whether plain pump repair needs every process line is a question for the mining and process plant package.

## 8. Controls of the old library

| No. | Control of the old library |
|---|---|
| O-1 | Call 811 and verify all utilities located before any digging |
| O-2 | Hand dig or hydrovac within 24 inches of either outside edge of a marked utility, or a wider zone the state or site requires, to find its exact location. Supervise any machine digging in that zone. Stop if the clearance is uncertain. |
| O-3 | Protect floor holes and openings with secured and marked covers |
| O-4 | Use guardrails, covers, or barricades at open sides and holes |
| O-5 | Establish barricades and exclusion zones around equipment and work areas |
| O-6 | Use spotters when equipment is operating near workers |
| O-7 | Wear high-visibility clothing in all equipment and traffic areas |
| O-8 | Keep hands out of line of cut at all times |
| O-9 | Use all tool guards as designed — never remove or bypass |
| O-10 | Secure tools, materials, and loads to prevent falling or shifting |
| O-11 | Maintain clear and constant communication between operators and ground crew |
| O-12 | Keep workers out of equipment swing radius at all times |
| O-13 | Never assume equipment operator can see you — make eye contact before approaching |
| O-14 | Maintain active housekeeping throughout the work shift |
| O-15 | Keep all walkways and access routes clear of debris, cords, and materials |
| O-16 | Manage cords and hoses — route overhead or mark and protect on ground |
| O-17 | Clean spills promptly and mark wet areas |
| O-18 | Maintain adequate lighting in all work areas |
| O-19 | Wear proper slip-resistant footwear for conditions |
| O-20 | Provide water, rest, and shade — enforce regular hydration breaks |
| O-21 | Acclimatize new workers gradually to hot environments over 7-14 days |
| O-22 | Adjust work scheduling to avoid peak heat hours where possible |
| O-23 | Do not place any body part between a moving load and a fixed object |
| O-24 | Use only qualified and authorized electrical workers for energized work |
| O-25 | Use appropriate PPE including arc-rated clothing for electrical exposure |
| O-26 | De-energize equipment before work whenever possible |
| O-27 | Apply LOTO per site energy control procedure |
| O-28 | Verify absence of energy with calibrated tester before starting work |
| O-29 | Maintain required approach distances from energized conductors |
| O-30 | Inspect all cords and tools for damage before use |
| O-31 | Test before touch — assume all circuits are energized until verified |
| O-32 | Use face shield where flying debris or splash hazard exists |
| O-33 | Ensure tool guards are in place before operation |
| O-34 | Position body out of the direct line of fire |
| O-35 | Warn nearby workers before starting debris-producing operations |
| O-36 | Identify ALL energy sources before starting work — electrical, hydraulic, pneumatic, spring, gravity |
| O-37 | Release or control all forms of stored energy before work |
| O-38 | Apply LOTO per site energy control program |
| O-39 | Block, support, or restrain equipment and materials against gravity |
| O-40 | Verify zero energy state before beginning work |
| O-41 | Never assume equipment is de-energized — verify with instruments |
| O-42 | Maintain charged fire extinguisher in the work area at all times |
| O-43 | Evaluate space and classify before entry |
| O-44 | Test atmosphere for oxygen, combustible gases, and toxic substances before and continuously during entry |
| O-45 | Use full confined space entry permit when required |
| O-46 | Provide trained attendant at entry point at all times during entry |
| O-47 | Establish and document rescue plan before anyone enters |
| O-48 | Have rescue equipment immediately available at entry point |
| O-49 | Maintain continuous communication with entrant |
| O-50 | Blind and blank all inlets and outlets before entry into process equipment |
| O-51 | Force ventilate continuously during manned entry |
| O-52 | Never enter areas with potential H2S, ammonia, or toxic vapor without air monitoring |
| O-53 | Review SDS before handling any chemical or process material |
| O-54 | Provide adequate ventilation — forced air if in enclosed space |
| O-55 | Use correct respiratory protection as specified in SDS or site plan |
| O-56 | Wear chemical-resistant gloves appropriate for the chemical |
| O-57 | Wear eye and face protection for splash or mist exposure |
| O-58 | Control all ignition sources if working with flammable chemicals |
| O-59 | Have spill containment and cleanup materials immediately available |
| O-60 | Inspect excavation at start of each shift and after any rain or change in conditions |
| O-61 | Use sloping, shoring, benching, or trench shielding per competent person determination |
| O-62 | Keep spoil piles minimum 2 feet from the edge of excavation |
| O-63 | Provide safe access and egress every 25 linear feet of trench |
| O-64 | Do not enter any unprotected excavation 5 feet or deeper |
| O-65 | Competent person must classify soil and determine protection method |
| O-66 | Use aerial lift or scaffold for extended overhead or elevated work |
| O-67 | Wear proper cut-resistant gloves appropriate for the task |
| O-68 | Secure material before cutting to prevent movement |
| O-69 | Maintain sharp and properly seated blades |
| O-70 | Do not bypass or defeat safety devices on cutting tools |
| O-71 | Keep bystanders out of the cutting zone |
| O-72 | Control stored energy before adjustment or maintenance |
| O-73 | Keep hands and body clear of all pinch points and nip points |
| O-74 | Use tag lines, push sticks, or tools instead of hands where practical |
| O-75 | Maintain clear communication during load or equipment movement |
| O-76 | Never reach into operating or coasting equipment |
| O-77 | Ensure all guarding is in place before restarting equipment |
| O-78 | Limit duration of exposure to high noise where feasible |

## 9. Sources

Read January 1, 2027, most of them as stored copies through a tool that returns extracts: OSHA fact sheet FS-3836 (shipyard refrigeration, 2015); OSHA's list of radio frequency standards, which names 1926.54(l) and 1910.97; EPA's page on the venting prohibition; 40 CFR Part 82, Subpart B, Appendix C (fill limit); ASHRAE/UNEP operation and maintenance sheet 1; WorkSafeBC's advisory on refrigerants and oxygen; and a trade article on A2L refrigerants (ACHR News). **Not read:** ASHRAE 15 and 34, UL 60335-2-40, 49 CFR 173.304a, the full text of 1926.54, FCC exposure limits, and refrigerant, antenna, siding, gutter and pole manuals. No crew wording names a regulation.

## 10. Tests

`tests/sil-pkg018.js` reads the rows, words, take-offs and controls from this file and checks them on the finished app, every line picked alone. The suites of Packages 003 to 017 keep their expectations. Every call they make goes to the finished app through `tests/sil-layer17.js`, which works out the answer from v1.5.5-p1 and the tables of this file. The app has to match it exactly: lines, notes, controls and order. Results are in `SIL-ENGINE-v1.5.6.md` §3.

## 11. Not covered

- A wider check of 688 plain steps on v1.5.5-p1 found more gaps outside this scope: 169 more steps show nothing ("Install plywood", "Pour sidewalk", "Install ride"), 38 show one line ("Install doors"), 29 "Repair" steps show the machine maintenance list ("Repair door"), and 66 show a line that brings no controls ("Use grinder", "Mix concrete"). The Product Owner decides which of them to add.
- Old crane lines that bring nothing ("Power line contact", "Ground bearing failure under outriggers") still do on steps outside this package.
- Mining and process plant, and the items logged before this package.
