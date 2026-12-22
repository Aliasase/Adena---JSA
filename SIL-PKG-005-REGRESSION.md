> **Repository Record (AD-008 §6):** Regression scenarios for Package 005, r3. **Approved:** Architect review of `03fd343`: APPROVE; merged by the PO as `840d8a6`, December 22, 2026. Implemented as `tests/sil-pkg005.js` and `tests/sil-pkg005-cases.js` (build v1.4.3-p1). The scenarios below are unchanged.

# SIL-PKG-005: Regression Scenarios

100 steps a foreman would write, for one crew at one location (`AGENTS.md`). Records and controls are in `SIL-PKG-005.md`. "Must show" lists the hazards and controls the test checks for; other applicable suggestions may show too.

**Existing suites.** `sil-regression`, `sil-pkg003`, `sil-pkg004` and `sil-next-cycle` must keep passing. Only the two library counts in `sil-pkg003` change (141 hazards to 165, 540 controls to 620). If the build shows that any other approved check would have to change, the Engineer stops and brings it back for review instead of changing it.


## A. Fall protection and access

| # | Step | Must show: hazards | Must show: controls | Must not show |
|---|---|---|---|---|
| F-1 | Install guardrails | H-FP-004 | C-000559, C-000558 | — |
| F-2 | Install guardrails at leading edge | H-FP-004, H-FP-001 | C-000559, C-000558, C-000557 | — |
| F-3 | Install temporary handrail on second floor | H-FP-004 | C-000559, C-000558 | — |
| F-4 | Install perimeter safety cable | H-FP-004, H-FP-001 | C-000559, C-000558 | — |
| F-5 | Remove guardrails to land material | H-FP-004 | C-000560, C-000559 | Demolition lines (lead or asbestos, silica, hidden utilities) |
| F-6 | Install safety netting | H-FP-004 | C-000563, C-000559 | — |
| F-7 | Cover floor openings | H-FP-003, H-FP-004 | C-000551, C-000552, C-000553, C-000559 | — |
| F-8 | Install hole covers | H-FP-003, H-FP-004 | C-000552, C-000553 | — |
| F-9 | Remove hole cover | H-FP-003, H-FP-004 | C-000554 | Demolition lines |
| F-10 | Work near floor opening | H-FP-003 | C-000551, C-000113 | — |
| F-11 | Work near skylights on roof | H-FP-003, H-BT-017 | C-000555, C-000551 | Torch, kettle and membrane lines (PD-2) |
| F-12 | Install grating | H-FP-003, H-FP-004 | C-000556, C-000554 | — |
| F-13 | Remove grating | H-FP-003, H-FP-004 | C-000554 | Demolition lines |
| F-14 | Work in elevator shaft | H-FP-003 | C-000551, C-000113 | — |
| F-15 | Cut floor opening for stairs | H-FP-003, H-HW-032 | C-000551, C-000553 | — |
| F-16 | Work at leading edge | H-FP-001 | C-000557, C-000566, C-000621, C-000044 | C-000562, C-000620; trench, vehicle and backing controls |
| F-17 | Install floor decking | H-FP-001, H-BT-018 | C-000556, C-000557, C-000044 | C-000562 |
| F-18 | Work on mezzanine edge | H-FP-001 | C-000557 | — |
| F-19 | Install steel beams | H-BT-017 | C-000039, C-000613 | — |
| F-20 | Climb column to connect steel | H-BT-017 | C-000613, C-000039 | Ladder lines (no ladder named) |
| F-21 | Install roofing at edge | H-FP-002 | C-000557, C-000555 | C-000562 (the slope is not named) |
| F-22 | Set up warning line on roof | H-FP-004, H-BT-017 | C-000559, C-000557, C-000620 | C-000562 (no low-slope roofing work is named); torch, kettle and membrane lines (PD-2) |
| F-23 | Work on low slope roof | H-BT-017 | C-000557, C-000555 | C-000562 (no roofing work is named); torch, kettle and membrane lines (PD-2) |
| F-24 | Tie off to horizontal lifeline | H-FP-005, H-FP-006, H-DF-026, H-DF-043, H-DF-044 | C-000569, C-000568, C-000572, C-000567, C-000621, C-000416 | — |
| F-25 | Install horizontal lifeline | H-FP-004, H-FP-005, H-DF-026 | C-000569, C-000559 | — |
| F-26 | Install vertical lifeline | H-FP-004, H-FP-005 | C-000568, C-000559 | C-000566 (no edge is named) |
| F-27 | Use SRL while connecting steel | H-FP-005, H-FP-006, H-DF-043, H-DF-044 | C-000566, C-000567, C-000621, C-000570 | — |
| F-28 | Inspect harness and lanyard | H-FP-005 | C-000043, C-000571 | H-FP-006, H-DF-043, H-DF-044 (inspection only) |
| F-29 | Put on harness | H-FP-005 | C-000564, C-000043 | — |
| F-30 | Rescue suspended worker | H-FP-006, H-BT-017 | C-000573, C-000574 | — |
| F-31 | Work from extension ladder | H-FP-007, H-FP-008 | C-000577, C-000579, C-000580 | C-000627 (no landing is named); lockout, excavation and vehicle controls; the stepladder control |
| F-32 | Work from step ladder | H-FP-007, H-FP-008 | C-000578, C-000580 | Lockout controls; the extension ladder angle control |
| F-33 | Climb fixed ladder with ladder safety system | H-FP-007 | C-000583, C-000575 | H-FP-008; maintenance lines (stored energy, energization) |
| F-34 | Access excavation by ladder | H-FP-007, H-FP-008, H-FP-009 | C-000576, C-000587 | C-000577 (no extension ladder is named). The excavation lines stay |
| F-35 | Install light fixture from step ladder | H-FP-007, H-FP-023 | C-000628, C-000584, C-000578 | H-FP-019 (no overhead line is named) |
| F-36 | Climb stairs carrying material | H-FP-010 | C-000588 | Ladder lines; lockout controls |
| F-37 | Install steel stairs | H-FP-010, H-BT-017 | C-000589, C-000557, C-000039 | — |
| F-38 | Install stair tower | H-FP-010 | C-000589, C-000557 | — |
| F-39 | Build scaffold | H-FP-011, H-FP-012, H-FP-013 | C-000590, C-000592, C-000593, C-000597, C-000586, C-000598 | Trench, vehicle and rotating-machinery controls |
| F-40 | Dismantle scaffold | H-FP-011, H-FP-012, H-FP-013 | C-000590, C-000597, C-000598 | Demolition lines; trench controls |
| F-41 | Work from scaffold | H-FP-011, H-FP-012, H-BT-018 | C-000591, C-000595, C-000596, C-000044, C-000047, C-000609 | H-FP-013; trench, ladder-angle and vehicle controls; the erection controls (scaffold base, ties) |
| F-42 | Use rolling scaffold | H-FP-014, H-FP-011 | C-000599, C-000591 | Trench controls |
| F-43 | Inspect scaffold | H-FP-011, H-FP-012 | C-000624, C-000039 | H-FP-013; the use controls C-000591, C-000594, C-000595, C-000596 |
| F-44 | Work from suspended scaffold | H-FP-011, H-FP-012 | C-000600, C-000591 | C-000595 (written for supported scaffolds); the scaffold base and mud sill control |
| F-45 | Climb scaffold ladder to rockwork | H-FP-007, H-FP-009, H-FP-011 | C-000586, C-000579 | Lockout and trench controls |
| F-46 | Erect scaffold near overhead power lines | H-FP-019 | C-000585, C-000478 | — |
| F-47 | Work from scissor lift | H-FP-015, H-FP-016, H-FP-017, H-FP-018 | C-000040, C-000041, C-000044, C-000602, C-000604, C-000622 | H-FP-024 (nobody leaves the platform); lockout, crib and backing controls |
| F-48 | Work from boom lift | H-FP-015, H-FP-016, H-FP-017, H-FP-018, H-FP-019 | C-000040, C-000041, C-000044, C-000622, C-000607, C-000585 | H-FP-024 (nobody leaves the platform); lockout, crib and backing controls |
| F-49 | Exit boom lift at height onto steel | H-FP-024, H-FP-015 | C-000625, C-000603, C-000629, C-000040, C-000041 | C-000630 (no outside anchor is named); the old C-000041 wording (T-23) |
| F-50 | Drive scissor lift | H-FP-016, H-FP-017, H-FP-018 | C-000605, C-000607, C-000608 | — |
| F-51 | Bolt up beam connections from boom lift | H-BT-017, H-FP-015, H-FP-017 | C-000040, C-000041 | H-FP-024 (nobody leaves the platform). R-14 keeps passing |
| F-52 | Tarp truck load | H-FP-020 | C-000610, C-000611 | — |
| F-53 | Unload flatbed trailer | H-FP-020 | C-000612, C-000611 | — (manual handling lines stay) |
| F-54 | Work over water | H-FP-021 | C-000549, C-000550 | H-RH-077, C-000511 (personnel lifts only) |
| F-55 | Install handrail on dock over lagoon | H-FP-021, H-FP-004 | C-000549, C-000550 | — |
| F-56 | Work over dangerous equipment | H-BT-017 | C-000113 | — |
| F-57 | Set windows on the second floor | H-FP-022 | C-000614, C-000039 | Weather lines ("windows" read as "wind") |
| F-58 | Climb the ladder through the roof hatch | H-FP-003, H-FP-007, H-FP-009, H-FP-022 | C-000615, C-000616, C-000551 | C-000577 (no extension ladder is named) |
| F-59 | Climb extension ladder to roof | H-FP-007, H-FP-008, H-FP-022 | C-000577, C-000627, C-000616 | — |
| F-60 | Push material up a temporary ramp | H-FP-010 | C-000617, C-000588 | — |
| F-61 | Drive the scissor lift across a covered floor opening | H-FP-003, H-FP-016 | C-000618, C-000605 | — |
| F-62 | Install shingles on a steep roof | H-FP-002 | C-000619, C-000557 | C-000562 |
| F-63 | Install TPO membrane on low-slope roof | H-FP-002 | C-000562, C-000557 | The steep roof control |
| F-64 | Service an HVAC unit at the roof edge | H-BT-017 | C-000557, C-000039 | C-000562; roofing lines (PD-2) |
| F-65 | Tie off low while installing deck | H-FP-001, H-FP-005, H-FP-006, H-DF-043, H-DF-044 | C-000416, C-000621, C-000567, C-000044, C-000572 | — |
| F-66 | Work from scaffold over a walkway | H-FP-011, H-BT-018 | C-000047, C-000609 | H-FP-013 |
| F-67 | Move the Baker scaffold to the next bay | H-FP-011, H-FP-012, H-FP-014 | C-000599, C-000590, C-000597, C-000623, C-000586 | The base plate and mud sill control; trench controls |
| F-68 | Transfer from boom lift onto steel, then bolt up | H-FP-024, H-FP-015, H-BT-017 | C-000625, C-000603, C-000040, C-000041, C-000613 | C-000630 (no outside anchor is named); the old C-000041 wording (T-23) |
| F-69 | Return from steel to the boom lift | H-FP-024, H-FP-015 | C-000625, C-000603, C-000040, C-000041 | C-000630 (no outside anchor is named); the old C-000041 wording (T-23) |
| F-70 | Step off scissor lift onto mezzanine | H-FP-024, H-FP-015 | C-000625, C-000603, C-000040, C-000041 | C-000630 (no outside anchor is named); the old C-000041 wording (T-23) |
| F-71 | Set up scaffold near water | H-FP-021, H-FP-011, H-FP-012 | C-000549, C-000550, C-000592 | — |
| F-72 | Paint from a pontoon | H-FP-021 | C-000549, C-000550 | — (the coating lines stay) |
| F-73 | Work from a boom lift over the lagoon | H-FP-021, H-FP-015 | C-000549, C-000550, C-000040, C-000626 | H-RH-077, C-000508, C-000511 (crane personnel platforms only) |
| F-74 | Drive scissor lift under overhead power lines | H-FP-019, H-FP-017 | C-000585, C-000478 | — |
| F-75 | Climb fixed ladder | H-FP-007 | C-000575, C-000579 | C-000583 (no climbing system is named); maintenance lines |
| F-76 | Pull wire from scissor lift | H-FP-023, H-FP-015 | C-000628, C-000040 | — (the electrical work lines stay) |
| F-77 | Leave lift platform to connect steel | H-FP-024, H-FP-015, H-BT-017 | C-000625, C-000603, C-000040 | C-000630 |
| F-78 | Climb out of lift basket onto roof | H-FP-024, H-FP-015 | C-000625, C-000603, C-000040 | C-000630; ladder lines (no ladder named) |
| F-79 | Transfer from lift to roof using halo | H-FP-024, H-FP-015 | C-000625, C-000630, C-000603, C-000629, C-000040, C-000041 | The old C-000041 wording (T-23) |
| F-80 | Install first-floor windows above the basement areaway | H-FP-022 | C-000614, C-000039 | Weather lines |
| F-81 | Service a vent on a steep roof | H-BT-017 | C-000619, C-000557, C-000039 | C-000562; roofing lines (PD-2) |
| F-82 | Transfer from boom lift to steel with two lanyards | H-FP-024, H-FP-015, H-FP-005 | C-000603, C-000625, C-000040 | C-000630; any hook and unhook order of our own (C-000625 points to the manufacturer's rule) |
| F-83 | Return from roof to lift platform using fall arrest bar | H-FP-024, H-FP-015 | C-000603, C-000625, C-000630, C-000629 | — |
| F-84 | Get off scissor lift at height | H-FP-024, H-FP-015 | C-000603, C-000625 | C-000630. No approved method is named, so C-000603 (stop and use another way up) comes first |
| F-85 | Climb ladder to exposed roof edge | H-FP-007, H-FP-009, H-FP-022, H-BT-017 | C-000616, C-000557, C-000039 | Any wording that lets the worker step off before protection is in place |

## B. Ride track

| # | Step | Must show: hazards | Must show: controls | Must not show |
|---|---|---|---|---|
| T-1 | Install ride track | H-BT-017 | C-000039, C-000613 | Drywall lines (stilts, metal stud edges, joint compound, sanding dust) |
| T-2 | Install ride track from boom lift | H-FP-015, H-FP-017 | C-000040, C-000041 | Drywall lines |
| T-3 | Set coaster track sections with crane | H-BT-014, H-BT-017 | C-000033, C-000039 | Drywall lines |
| T-4 | Bolt ride track | H-BT-001, H-BT-003 | C-000002 | Drywall lines |
| T-5 | Install metal stud track | As today | — | — (the drywall lines stay exactly as today) |
| T-6 | Install track | As today | — | — (nothing says which track, so the drywall lines stay) |

## C. Steps that must not change or must not trigger

| # | Step | Must show: hazards | Must show: controls | Must not show |
|---|---|---|---|---|
| N-1 | Drill anchor holes in slab | H-DF-024 | — | H-FP-003 (drilled holes are not openings) |
| N-2 | Paint handrail from aerial lift | H-FP-015 | C-000040 | H-FP-004 (the rail is not being installed) |
| N-3 | Install cable tray on ladder rack | As today, less the ladder lines | — | H-FP-007, H-FP-008 (no ladder is used) |
| N-4 | Pressure test water line | As today | — | H-FP-021 (a water line is not a body of water) |
| N-5 | Demolish existing guardrail and concrete curb | As today | — | — (demolition is named, so the demolition lines stay) |
| N-6 | Excavation edge work | As today | — | H-FP-001 (the excavation lines cover it and stay) |
| N-7 | Set steel beams over the river with crane | H-BT-014, H-FP-021 | C-000549 | H-RH-077 (CL-5 keeps passing) |
| N-8 | Install drain grate in parking lot | As today | — | H-FP-003 (a ground-level grate is not deck grating) |
| N-9 | Install windows on first floor | As today, less the weather lines | — | H-FP-022 (no drop is named); weather lines |

## D. Checks on the whole library

- W-1: every new control is plain field language with no regulation number.
- W-2: among the new controls, only C-000577 and C-000627 state a dimension and only C-000552 states a load rule (twice the weight). All three are verified on osha.gov.
- W-3: C-000039 keeps its wording, including the 6-foot trigger (P-000003).
- W-4: a JSA saved with any current line in `SIL-PKG-005.md` §7 still finds the controls of the record that replaces it.
- W-5: no fall or access hazard offers a trench, soil or 811 control unless excavation is named in the step.
- W-6: no fall or access hazard offers a lockout control unless electrical or energy isolation work is named in the step.
- W-7: C-000561 never allows a guardrail as an anchor.
- W-8: on a suspended scaffold, C-000600 calls for guardrails and tie-off together, and C-000595 is not offered.
- W-9: C-000044 is offered with H-FP-001, H-FP-002, H-FP-003, H-FP-004, H-FP-006, H-FP-011, H-FP-015 and H-FP-022, without the words "harness" or "rescue".
- W-10: C-000562 is offered only when the step names roofing work on a low-slope or flat roof.
- W-11: C-000625 is offered whenever a step mentions leaving or boarding a lift platform at height, for any lift type, and never when it doesn't. C-000603 always shows with it and comes first. C-000625 points to the manufacturer's rule and 100% tie-off, and states no hook and unhook order of our own. C-000630 is offered only when a halo, fall arrest bar or outside anchor is named.
- W-14: C-000616 never lets a worker step off a ladder before protection is in place.
- W-12: C-000577, C-000627 and C-000583 are never offered for a ladder whose type or system is not named.
- W-13: on a crane personnel lift near water, H-RH-077 and its C-000508 and C-000511 pairings are unchanged.
