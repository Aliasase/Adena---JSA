> **Repository Record (AD-008 §6):** Regression scenarios for Package 005, drafted by the Engineer for the Architect's review. **Not approved.** Nothing in the app is changed by this document.

# SIL-PKG-005: Regression Scenarios

69 steps a foreman would write, for one crew at one location (`AGENTS.md`). Records and controls are in `SIL-PKG-005.md`. "Must show" lists the hazards and controls the test checks for; other applicable suggestions may show too.

**Existing suites.** `sil-regression`, `sil-pkg003`, `sil-pkg004` and `sil-next-cycle` must keep passing. Only the two library counts in `sil-pkg003` change (141 hazards to 162, 540 controls to 603). If the build shows that any other approved check would have to change, the Engineer stops and brings it back for review instead of changing it.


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
| F-16 | Work at leading edge | H-FP-001 | C-000557, C-000566, C-000044 | Trench, vehicle and backing controls |
| F-17 | Install floor decking | H-FP-001, H-BT-018 | C-000556, C-000557 | — |
| F-18 | Work on mezzanine edge | H-FP-001 | C-000557 | — |
| F-19 | Install steel beams | H-BT-017 | C-000039, C-000613 | — |
| F-20 | Climb column to connect steel | H-BT-017 | C-000613, C-000039 | Ladder lines (no ladder named) |
| F-21 | Install roofing at edge | H-FP-002 | C-000557, C-000562, C-000555 | — |
| F-22 | Set up warning line on roof | H-BT-017 | C-000562, C-000557 | Torch, kettle and membrane lines (PD-2) |
| F-23 | Work on low slope roof | H-BT-017 | C-000557, C-000555 | Torch, kettle and membrane lines (PD-2) |
| F-24 | Tie off to horizontal lifeline | H-FP-005, H-FP-006, H-DF-026, H-DF-043, H-DF-044 | C-000569, C-000568, C-000572, C-000567 | — |
| F-25 | Install horizontal lifeline | H-FP-004, H-FP-005, H-DF-026 | C-000569, C-000559 | — |
| F-26 | Install vertical lifeline | H-FP-004, H-FP-005 | C-000568, C-000566 | — |
| F-27 | Use SRL while connecting steel | H-FP-005, H-FP-006, H-DF-043, H-DF-044 | C-000566, C-000567, C-000570 | — |
| F-28 | Inspect harness and lanyard | H-FP-005 | C-000043, C-000571 | H-FP-006, H-DF-043, H-DF-044 (inspection only) |
| F-29 | Put on harness | H-FP-005 | C-000564, C-000043 | — |
| F-30 | Rescue suspended worker | H-FP-006, H-BT-017 | C-000573, C-000574 | — |
| F-31 | Work from extension ladder | H-FP-007, H-FP-008 | C-000577, C-000579, C-000580 | Lockout, excavation and vehicle controls; the stepladder control |
| F-32 | Work from step ladder | H-FP-007, H-FP-008 | C-000578, C-000580 | Lockout controls; the extension ladder angle control |
| F-33 | Climb fixed ladder with ladder safety system | H-FP-007 | C-000583, C-000575 | H-FP-008; maintenance lines (stored energy, energization) |
| F-34 | Access excavation by ladder | H-FP-007, H-FP-008, H-FP-009 | C-000577, C-000587 | — (the excavation lines stay) |
| F-35 | Install light fixture from step ladder | H-FP-007, H-FP-019 | C-000584, C-000578 | — |
| F-36 | Climb stairs carrying material | H-FP-010 | C-000588 | Ladder lines; lockout controls |
| F-37 | Install steel stairs | H-FP-010, H-BT-017 | C-000589, C-000557, C-000039 | — |
| F-38 | Install stair tower | H-FP-010 | C-000589, C-000557 | — |
| F-39 | Build scaffold | H-FP-011, H-FP-012, H-FP-013 | C-000590, C-000592, C-000593, C-000597, C-000598 | Trench, vehicle and rotating-machinery controls |
| F-40 | Dismantle scaffold | H-FP-011, H-FP-012, H-FP-013 | C-000590, C-000597, C-000598 | Demolition lines; trench controls |
| F-41 | Work from scaffold | H-FP-011, H-FP-012, H-BT-018 | C-000591, C-000595, C-000596 | H-FP-013; trench, ladder-angle and vehicle controls; the erection controls (scaffold base, ties) |
| F-42 | Use rolling scaffold | H-FP-014, H-FP-011 | C-000599, C-000591 | Trench controls |
| F-43 | Inspect scaffold | H-FP-012 | C-000591 | H-FP-013 |
| F-44 | Work from suspended scaffold | H-FP-011, H-FP-012 | C-000600, C-000591 | C-000595 (guardrails *or* tie-off: a suspended scaffold needs both); the scaffold base and mud sill control |
| F-45 | Climb scaffold ladder to rockwork | H-FP-007, H-FP-009, H-FP-011 | C-000586, C-000579 | Lockout and trench controls |
| F-46 | Erect scaffold near overhead power lines | H-FP-019 | C-000585, C-000478 | — |
| F-47 | Work from scissor lift | H-FP-015, H-FP-016, H-FP-017, H-FP-018 | C-000040, C-000041, C-000602, C-000604 | Lockout, crib and backing controls |
| F-48 | Work from boom lift | H-FP-015, H-FP-016, H-FP-017, H-FP-018, H-FP-019 | C-000040, C-000041, C-000607, C-000585 | Lockout, crib and backing controls |
| F-49 | Exit boom lift at height onto steel | H-FP-015 | C-000603 | C-000041 (it would contradict the transfer control) |
| F-50 | Drive scissor lift | H-FP-016, H-FP-017, H-FP-018 | C-000605, C-000607, C-000608 | — |
| F-51 | Bolt up beam connections from boom lift | H-BT-017, H-FP-015, H-FP-017 | C-000040, C-000041 | — (R-14 keeps passing) |
| F-52 | Tarp truck load | H-FP-020 | C-000610, C-000611 | — |
| F-53 | Unload flatbed trailer | H-FP-020 | C-000612, C-000611 | — (manual handling lines stay) |
| F-54 | Work over water | H-FP-021 | C-000549, C-000550 | H-RH-077, C-000511 (personnel lifts only) |
| F-55 | Install handrail on dock over lagoon | H-FP-021, H-FP-004 | C-000549, C-000550 | — |
| F-56 | Work over dangerous equipment | H-BT-017 | C-000113 | — |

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

## D. Checks on the whole library

- W-1: every new control is plain field language with no regulation number.
- W-2: only C-000577 among the new controls contains a number, unless the Architect asks for it without numbers.
- W-3: C-000039 keeps its wording, including the 6-foot trigger (P-000003).
- W-4: a JSA saved with any current line in `SIL-PKG-005.md` §7 still finds the controls of the record that replaces it.
- W-5: no fall or access hazard offers a trench, soil or 811 control unless excavation is named in the step.
- W-6: no fall or access hazard offers a lockout control unless electrical or energy isolation work is named in the step.
- W-7: C-000561 never allows a guardrail as an anchor.
- W-8: on a suspended scaffold, C-000600 calls for guardrails and tie-off together, and C-000595 is not offered.
