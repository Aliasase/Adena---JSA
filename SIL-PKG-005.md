> **Repository Record (AD-008 §6):** Package 005 content, drafted by the Engineer for the Architect's review. **Not approved.** Nothing in the app is changed by this document. The Product Owner started the package on December 21, 2026 ("Fall protection", in reply to "Which area do you want for 005?"). That starts the work; it does not authorize a merge or a deployment.

# SIL-PKG-005: Fall Protection and Access

**Revision:** r1 draft · **Date:** December 21, 2026 · **Base:** v1.4.2-p2 (`main` at `5b3c8d9`)
**Regression scenarios:** `SIL-PKG-005-REGRESSION.md`

**Who authored this.** The Architect leads safety content (GOVERNANCE.md §1). In Packages 001 to 004 the Architect sent a candidate library and the Engineer reconciled it. This time the Engineer drafted the content from the live app's gaps and the OSHA text, so the Product Owner has nothing to paste. Every hazard, control and rule below is a proposal. The Architect may add, change or strike any of it.

## 1. Summary

- **Gap 1: steps that show nothing.** "Install guardrails", "Cover floor openings", "Install grating", "Work in elevator shaft", "Inspect harness and lanyard", "Work over water" and others return no hazards.
- **Gap 2: the wrong hazards.** "Remove guardrails", "Remove hole cover" and "Remove grating" bring up demolition lines such as lead, asbestos and silica. "Climb stairs" brings up ladder lines. "Install ride track" brings up drywall lines.
- **Gap 3: the right hazards with the wrong controls.** "Work from scaffold" brings up trench controls (call 811, classify the soil) because its collapse line contains the word "collapse", and shows no scaffold control. "Work from step ladder" brings up lockout controls and no stepladder control. "Work from scissor lift" does not show the company tie-off rule for lifts (C-000040, C-000041; policy P-000004).

| | Now (v1.4.2-p2) | With this package |
|---|---|---|
| Hazards in the app | 141 | 162 (21 new records: 12 keep a line the app already shows, 9 are new lines) |
| Controls in the app | 540 | 603 (63 new) |
| Company policies | 10 | 10 (none added or changed) |

## 2. Rules this draft follows

1. **Field level** (`AGENTS.md`). Only what a foreman would write on a step. Inspection programs, qualification programs and test procedures stay out.
2. **One JSA per crew location, only the work being done.** No handling for excluded work or for several locations in one JSA.
3. **When wording is unclear, keep the hazards and controls** (PO-012 addendum).
4. **Simple rules over phrase matching** (PO decision, December 21, 2026, PR #17). Each rule in §6 is a short word list. Where a word can mean two things, the hazard shows.
5. **Fall height.** Already decided: company policy P-000003, 6 feet, or lower where the client, project or a regulation sets one. C-000039 carries it unchanged. This draft adds no other fall height.
6. **Keep the wording crews already see.** Where the app's current line says the hazard plainly, that line becomes the canonical record with the same words. JSAs already saved keep their text, and approved tests that look for those lines keep passing.

## 3. Hazards

Source "current app line" means the words are unchanged. Conditions in italics decide when a control is offered.

| ID | Hazard (what the crew sees) | Source | Controls offered, in order |
|---|---|---|---|
| H-FP-001 | Fall exposure at leading edge and open sides | Current app line | C-000039; C-000557; C-000559 *(if guardrails, covers, cable or nets are installed or removed)*; C-000566 *(if fall arrest gear is named, or a leading edge)*; C-000556 *(if decking or grating)*; C-000560 *(if material is landed at the edge)*; C-000562 *(if a warning line, monitor or controlled zone is named, or a leading edge)*; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-FP-002 | Fall exposure at leading edge and roof perimeter | Current app line | C-000039; C-000557; C-000555; C-000562; C-000551; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-FP-003 | Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | New | C-000551; C-000113; C-000552; C-000553; C-000554; C-000555 *(if roof, skylight, decking or grating)*; C-000556 *(if decking or grating)*; C-000039; C-000042; C-000043; C-000044; C-000609 |
| H-FP-004 | Fall while guardrails, covers, safety cable or nets are being installed, opened or removed | New | C-000559; C-000039; C-000558 *(if guardrail, handrail or safety cable)*; C-000560 *(if a rail is opened or removed, or material is landed)*; C-000554 *(if covers or grating)*; C-000563 *(if safety net)*; C-000561; C-000042; C-000043; C-000044; C-000047 |
| H-FP-005 | Fall arrest equipment failing from damage, a sharp edge, misuse or a wrong connection | New | C-000043; C-000564 *(if not inspection only)*; C-000565 *(if not inspection only)*; C-000042 *(if not inspection only)*; C-000561 *(if not inspection only)*; C-000566 *(if not inspection only)*; C-000568 *(if not inspection only)*; C-000569 *(if horizontal lifeline)*; C-000570 *(if not inspection only)*; C-000571; C-000245 *(if hot work)* |
| H-FP-006 | Worker left hanging in the harness after a fall | New | C-000044; C-000572; C-000573; C-000574 *(if rescue)* |
| H-FP-007 | Fall from ladder | Current app line | C-000575; C-000579; C-000580 *(if portable ladder)*; C-000578 *(if stepladder)*; C-000583 *(if fixed ladder)*; C-000582 *(if portable ladder)*; C-000039; C-000043 *(if fall arrest gear is named, or a fixed ladder)*; C-000044 *(if fall arrest gear is named, or a fixed ladder)* |
| H-FP-008 | Ladder shifting or kick-out | Current app line | C-000576; C-000577 *(if extension ladder, or the type is not named)*; C-000578 *(if stepladder)*; C-000581; C-000575 |
| H-FP-009 | Improper access / egress | Current app line | C-000586; C-000587; C-000577 *(if extension ladder)*; C-000591 *(if scaffold)* |
| H-FP-010 | Fall on stairs, ramps or landings, or from stairs with missing rails or treads | New | C-000588; C-000589 *(if stairs are being installed or are unfinished)*; C-000557 *(if stairs are being installed)*; C-000587 |
| H-FP-011 | Fall from scaffold platform | Current app line | C-000595 *(if not a suspended scaffold)*; C-000594; C-000591; C-000597 *(if scaffold is built, changed or taken down)*; C-000600 *(if suspended scaffold)*; C-000586; C-000039; C-000042; C-000043; C-000044; C-000601 |
| H-FP-012 | Scaffold collapse from overload or improper erection | Current app line | C-000591; C-000596; C-000590 *(if scaffold is built, changed, moved or taken down)*; C-000592 *(if scaffold is built, changed or taken down, not a suspended scaffold)*; C-000593 *(if scaffold is built, changed or taken down, not a suspended scaffold)*; C-000600 *(if suspended scaffold)*; C-000601 |
| H-FP-013 | Struck-by from scaffold components | Current app line | C-000598; C-000047; C-000609; C-000002 |
| H-FP-014 | Rolling scaffold moving or tipping | New | C-000599; C-000591; C-000596 |
| H-FP-015 | Fall from aerial lift platform | Current app line | C-000040; C-000041 *(if not leaving the lift at height)*; C-000602; C-000603 *(if leaving the lift at height)*; C-000604; C-000043; C-000044; C-000039 |
| H-FP-016 | Tip-over on uneven or soft ground | Current app line | C-000605; C-000606; C-000604; C-000601 |
| H-FP-017 | Crushing / caught-between at overhead obstructions | Current app line | C-000607; C-000604 |
| H-FP-018 | Struck-by from lift movement | Current app line | C-000608; C-000607; C-000047 |
| H-FP-019 | Contact with power lines or energized parts from a ladder, scaffold or lift | New | C-000585; C-000584 *(if ladder)*; C-000478 *(if power lines are named)* |
| H-FP-020 | Fall from a truck bed, trailer or equipment while loading, securing, tarping or climbing | New | C-000610 *(if loading, strapping or tarping)*; C-000611; C-000612 *(if truck bed or trailer)* |
| H-FP-021 | Drowning after a fall into water while working over or near it | New | C-000549; C-000550 |

### Controls added to approved records

| Record | Added |
|---|---|
| H-BT-017 (Fall from an elevated work position) | C-000613 *(if structural steel, ride track or a column is climbed, set, installed or connected)*; C-000557 *(if a roof, edge or perimeter is named)*; C-000555 *(if a roof is named)*; C-000562 *(if a warning line, monitor or controlled zone is named)*; C-000574 *(if rescue)* |
| H-BT-018 (Dropped tools, equipment, hardware or materials striking personnel below) | C-000609 *(if an edge, opening, roof or scaffold is named)* |
| H-DF-026 (Failure of an anchor used for fall protection, suspended access or lifting) | C-000561 *(if fall arrest gear is used)* |
| H-DF-043 (Swing fall) | C-000567 |
| H-DF-044 (Insufficient fall clearance) | C-000567 |

### Wording changes to approved controls

| # | Control | Now | Proposed | Why |
|---|---|---|---|---|
| T-20 | C-000042 | When using personal fall protection on steel, connect to an approved anchorage rated for the system | When using personal fall protection, connect to an approved anchorage rated for the system | It already shows on scaffold, ladder and roof steps, where "on steel" is wrong |
| T-21 | C-000549 | Over or near water, everyone on the platform wears a Coast Guard-approved life jacket or buoyant work vest, checked for damage before and after each use. | Over or near water, wear a Coast Guard-approved life jacket or buoyant work vest, checked for damage before and after each use. | Lets the same control serve all work over water |
| T-22 | C-000550 | Over or near water, keep ring buoys with line and a lifesaving skiff ready for rescue before anyone is hoisted. | Over or near water, keep ring buoys with line and a lifesaving skiff ready for rescue before work starts. | Same |

H-RH-077 (drowning on a personnel lift) is unchanged and stays limited to personnel lifts, as the Product Owner decided on December 21, 2026. H-FP-021 covers other work over water.

## 4. New controls

**Basis codes:** R = OSHA construction rule. P = company policy. M = manufacturer instructions. BP = best practice. The basis is internal and never appears in the app. Every OSHA paragraph named here was read on osha.gov on December 21, 2026 (§9).

| ID | Control (what the crew sees) | Basis | Source | Offered with |
|---|---|---|---|---|
| C-000551 | Guard or cover every floor, roof and wall opening as soon as it is made or uncovered. | R | 1926.501(b)(4), (b)(14); 1926.754(e)(2) | H-FP-002, H-FP-003 |
| C-000552 | Use covers that hold at least twice the weight of the people, equipment and material that could be on them. | R | 1926.502(i)(2); 1926.754(e)(3)(i) | H-FP-003 |
| C-000553 | Secure every cover so it can't shift, and mark it HOLE or COVER. | R | 1926.502(i)(3), (i)(4); 1926.754(e)(3)(ii), (iii) | H-FP-003 |
| C-000554 | Tie off or guard the opening before you pull a cover or grating panel, and put the cover back or guard the opening before you walk away. | R, P | 1926.501(b)(4)(i); company policy P-000003 | H-FP-003, H-FP-004 |
| C-000555 | Don't step, sit or lean on a skylight, smoke dome, or loose decking or grating. | R, BP | 1926.501(b)(4)(i); 1926.754(e)(3)(iv) | H-FP-002, H-FP-003, H-BT-017 |
| C-000556 | Fasten or secure each deck or grating panel as it goes down, before anyone walks on it. | R, BP | 1926.754(e)(5)(i) (metal decking; read across to grating as best practice) | H-FP-001, H-FP-003 |
| C-000557 | Have guardrails, nets or personal fall arrest in place at the open edge before work starts there. | R, P | 1926.501(b)(1), (b)(2); company policy P-000003 | H-FP-001, H-FP-002, H-FP-010, H-BT-017 |
| C-000558 | Install the top rail and midrail at the required height, and make the rail strong enough to stop a falling person. | R | 1926.502(b)(1) to (b)(3) | H-FP-004 |
| C-000559 | Stay tied off while you install, open or remove guardrails, covers, safety cable or nets, until the protection is complete. | R, P | 1926.501(b)(1), (b)(4); company policy P-000003 | H-FP-001, H-FP-004 |
| C-000560 | Where a rail is opened to land material, tie off anyone working at the opening and close the rail as soon as the load is in. | R | 1926.501(b)(3); 1926.502(b)(10) | H-FP-001, H-FP-004 |
| C-000561 | Never tie off to a guardrail. Don't tie off to pipe, conduit or a ladder unless it is approved as an anchor. | R, BP | 1926.502(d)(23) (guardrails); Mfr; best practice (the rest) | H-FP-004, H-FP-005, H-DF-026 |
| C-000562 | Use a warning line, safety monitor or controlled access zone only where the site's fall protection plan allows it, and set it up the way the plan says. | R, P | 1926.501(b)(10); 1926.502(f), (g), (h); company policy P-000003 | H-FP-001, H-FP-002, H-BT-017 |
| C-000563 | Rely on a safety net only after it is installed, tested, checked and clear of debris. | R | 1926.502(c)(4), (c)(5), (c)(6) | H-FP-004 |
| C-000564 | Wear the harness snug with the D-ring between your shoulder blades, and check that every connector is closed and locked. | R, M | 1926.502(d)(5), (d)(17); Mfr | H-FP-005 |
| C-000565 | Use lanyards, SRLs and connectors made to work together and with the anchor. Never hook two snap hooks to each other. | R, M | 1926.502(d)(5), (d)(6); Mfr | H-FP-005 |
| C-000566 | Keep lifelines and lanyards off sharp edges, and use one rated for leading edge work where it could go over an edge. | R, M | 1926.502(d)(11); Mfr | H-FP-001, H-FP-005 |
| C-000567 | Anchor above you or as high as you can, and work close to straight under the anchor. | R, BP | 1926.502(d)(16)(iii); Mfr | H-DF-043, H-DF-044 |
| C-000568 | Keep to the number of people the anchor or lifeline is approved for. Only one person ties off to a vertical lifeline. | R, M | 1926.502(d)(8), (d)(10)(i), (d)(15) | H-FP-005 |
| C-000569 | Use a horizontal lifeline only when a qualified person oversees its design, installation and use. | R | 1926.502(d)(8) | H-FP-005 |
| C-000570 | Stay hooked up when you move past an anchor: connect the second lanyard before you unhook the first. | P, BP | company policy P-000003; best practice | H-FP-005 |
| C-000571 | Take a harness, lanyard, SRL or lifeline out of service if it is damaged or has stopped a fall. | R | 1926.502(d)(19), (d)(21) | H-FP-005 |
| C-000572 | Before work starts, know who will do the rescue, what equipment they will use and how to call for help. Keep the equipment at the work area. | R, BP | 1926.502(d)(20); best practice | H-FP-006 |
| C-000573 | Get a hanging worker down right away. Keep them moving their legs and talking, and have them checked by medical even if they feel fine. | BP | OSHA SHIB 03-24-2004 (guidance, not a rule) | H-FP-006 |
| C-000574 | Rescuers stay protected from falling too. | R, P | 1926.501(b)(1); company policy P-000003 | H-FP-006, H-BT-017 |
| C-000575 | Check the ladder before you use it. Tag a damaged ladder and take it out of service. | R | 1926.1053(b)(15), (b)(16) | H-FP-007, H-FP-008 |
| C-000576 | Set the ladder on firm, level ground and secure it so it can't move. | R | 1926.1053(b)(6), (b)(7) | H-FP-008 |
| C-000577 | Set an extension ladder 1 foot out for every 4 feet up, run the rails at least 3 feet above the landing, and tie off the top. | R, BP | 1926.1053(b)(1), (b)(5)(i); tying off the top at every landing is best practice | H-FP-008, H-FP-009 |
| C-000578 | Open a stepladder all the way with the spreaders locked. Don't stand on the top or the top step. | R | 1926.1053(a)(8), (b)(4), (b)(13) | H-FP-007, H-FP-008 |
| C-000579 | Face the ladder, keep three points of contact, and raise tools with a line instead of carrying them. | R, BP | 1926.1053(b)(20) to (b)(22); three points of contact is best practice | H-FP-007 |
| C-000580 | Keep your belt buckle between the rails. Climb down and move the ladder instead of reaching. | R, BP | 1926.1053(b)(11); best practice | H-FP-007 |
| C-000581 | Block off or secure ladders set in doorways, walkways or traffic areas, and keep the top and bottom clear. | R | 1926.1053(b)(8), (b)(9) | H-FP-008 |
| C-000582 | Use a lift, scaffold or platform ladder instead of a portable ladder for long jobs, heavy work or work that takes both hands. | BP | best practice (current app line) | H-FP-007 |
| C-000583 | On a fixed ladder with a climbing safety device or SRL, connect before you leave the ground. | R, M | 1926.1053(a)(18), (a)(19), (a)(22); Mfr | H-FP-007 |
| C-000584 | Use a ladder with non-conductive rails where you or the ladder could touch energized parts. | R | 1926.1053(b)(12) | H-FP-019 |
| C-000585 | Keep ladders, scaffold parts, lifts and long material the required distance from overhead power lines. Stop if you can't keep that distance. | R | 1926.451(f)(6); 1926.600(a)(6) (read for Package 004) | H-FP-019 |
| C-000586 | Use the ladder, stairs or ramp provided. Never climb cross-braces, rails, formwork or stacked material. | R, BP | 1926.1051(a); 1926.451(e)(1); best practice (the rest) | H-FP-009, H-FP-011 |
| C-000587 | Keep at least one way up and down clear at all times. | R | 1926.1051(a)(3), (a)(4) | H-FP-009, H-FP-010 |
| C-000588 | Keep stairs, ramps and landings clear of material, cords, mud and ice, and keep one hand on the rail. | R, BP | 1926.1052(a)(7); best practice (hand on the rail) | H-FP-010 |
| C-000589 | Keep people off pan or skeleton stairs until treads and landings are filled or temporary treads are in, and the rails are up. | R | 1926.1052(b)(1), (b)(2), (c)(1), (c)(12) | H-FP-010 |
| C-000590 | Erect, move, change or take down a scaffold only with a competent person directing trained workers. | R | 1926.451(f)(7) | H-FP-012 |
| C-000591 | Check that a competent person has inspected the scaffold this shift before you get on. Stay off if it is not released or tagged for use. | R, BP | 1926.451(f)(3); tags are site practice | H-FP-009, H-FP-011, H-FP-012, H-FP-014 |
| C-000592 | Set the scaffold plumb and level on base plates and mud sills over firm ground, never on blocks, bricks or loose material. | R | 1926.451(c)(2), (c)(2)(ii); 1926.452(w)(1) (plumb and level) | H-FP-012 |
| C-000593 | Brace the scaffold and tie it to the structure the way the competent person or manufacturer requires before building higher. | R, M | 1926.451(c)(1); Mfr | H-FP-012 |
| C-000594 | Fully plank the platform and secure the planks so they can't slide or tip. | R | 1926.451(b)(1), (b)(4), (b)(5) | H-FP-011 |
| C-000595 | Have guardrails on every open side and end of the platform before using it, or tie off. | R, P | 1926.451(g)(1), (g)(4)(i); company policy P-000003 (6 ft) | H-FP-011 |
| C-000596 | Don't overload the platform, and don't stand on boxes, buckets or ladders to get higher. | R | 1926.451(f)(1), (f)(14), (f)(15) | H-FP-012, H-FP-014 |
| C-000597 | While building or taking down a scaffold, use the fall protection the competent person sets for each stage. | R, P | 1926.451(g)(2); company policy P-000003 | H-FP-011 |
| C-000598 | Pass scaffold parts hand to hand or lower them on a line. Never throw or drop them. | BP | best practice; 1926.451(h) | H-FP-013 |
| C-000599 | Lock the wheels before anyone gets on. Get everyone off before moving it, push from the base, and check for holes, slopes and overhead obstructions. | R, BP | 1926.452(w)(2), (w)(3), (w)(5); no riding is stricter than (w)(6) | H-FP-014 |
| C-000600 | On a suspended scaffold, keep the guardrails in place and also tie off to an anchor separate from the scaffold. Don't get on until the ropes and tiebacks have been checked this shift. | R | 1926.451(d)(10), (g)(1)(i), (g)(1)(ii), (g)(3) | H-FP-011, H-FP-012 |
| C-000601 | Stop work at height in storms, high wind or lightning, and clear ice, mud and slick material before going back. | R, BP | 1926.451(f)(8), (f)(12); best practice (other work at height) | H-FP-001, H-FP-002, H-FP-011, H-FP-012, H-FP-016 |
| C-000602 | Keep both feet on the lift floor. Never climb or stand on the rails, or use a ladder or plank in the lift. | R, BP | 1926.453(b)(2)(iv); OSHA scissor lift eTool | H-FP-015 |
| C-000603 | Leave the lift at height only where the manufacturer and the site allow it. Hook up to an approved anchor on the structure before you unhook from the lift. | R, M | OSHA letter May 3, 2001; 1926.501(b)(1); Mfr | H-FP-015 |
| C-000604 | Check the lift and test the controls, including the ground controls, before use each day. | R, M | 1926.453(b)(2)(i), (ix); Mfr | H-FP-015, H-FP-016, H-FP-017 |
| C-000605 | Check the ground and travel path for holes, drop-offs, slopes, soft spots and covers that won't hold the lift. | BP, M | OSHA scissor lift eTool; Mfr | H-FP-016 |
| C-000606 | Stay within the lift's load, slope and wind limits. | R, M | 1926.453(b)(2)(vi); Mfr | H-FP-016 |
| C-000607 | Look up and all around before you raise, drive or swing. Keep your body inside the rails, and use a spotter where it is tight. | BP, M | Mfr; best practice | H-FP-017, H-FP-018 |
| C-000608 | Keep people away from the lift's base, swing area and travel path. | BP, M | Mfr; best practice | H-FP-018 |
| C-000609 | Use toe boards, screens, netting or a canopy where material could fall from an edge, opening or platform onto people. | R | 1926.501(c); 1926.451(h) | H-FP-001, H-FP-002, H-FP-003, H-FP-013, H-BT-018 |
| C-000610 | Load, strap and tarp from the ground, a platform or a tarp station where you can, instead of standing on the load. | BP | best practice (OSHA letter March 10, 2004: Subpart M does not generally cover vehicles) | H-FP-020 |
| C-000611 | Climb on and off trucks and equipment facing them with three points of contact. Never jump down. | BP | best practice | H-FP-020 |
| C-000612 | Stay back from the edge of the bed, and get off and clear before the load is lifted. | BP | best practice | H-FP-020 |
| C-000613 | Reach the steel by ladder or lift where you can. If you have to climb it, stay tied off the whole way. | P, BP | company policy P-000003; best practice | H-BT-017 |

## 5. Where this draft is stricter than OSHA

These are company policy or best practice. The records say so and never present them as OSHA rules.

| Control | OSHA minimum | This draft |
|---|---|---|
| C-000039 (existing) on scaffolds | Over 10 feet (1926.451(g)(1)) | 6 feet, company policy P-000003 |
| C-000039 (existing) in steel erection | Over 15 feet, with separate rules for connectors and decking zones (1926.760) | 6 feet, company policy P-000003, which has no steel erection exception |
| C-000040, C-000041 (existing) in scissor lifts | Guardrails (OSHA treats scissor lifts as scaffolds) | Tie off in the lift as well, company policy P-000004 |
| C-000599 | Riding a rolling scaffold is allowed under listed conditions (1926.452(w)(6)) | Everyone gets off before it moves |
| C-000565 | Two snap hooks may connect if both are locking and designed for it (1926.502(d)(6)) | Never |
| C-000568 | Two people may share a vertical lifeline during elevator shaft construction under listed conditions (1926.502(d)(10)(ii)) | One person per vertical lifeline |
| C-000577 | Side rails 3 feet above the landing, or secured at the top with a grab rail where the ladder is too short | 3 feet above the landing **and** tied off at the top |
| C-000610, C-000611, C-000612 | Subpart M does not generally cover work on trucks and trailers (OSHA letter, March 10, 2004, archived) | Best practice only |

## 6. When each record shows

"Shows" means Explicit unless marked Conditional.

1. **Openings (H-FP-003).** Shows for a floor, roof, deck or slab opening or hole, a hole cover or floor opening cover, a skylight, smoke dome, hatch, elevator or stair shaft, or grating. Holes that are drilled, or named with bolts, anchors or screws, are not openings.
2. **Open edges (H-FP-001).** Shows for a leading edge, open side, floor, slab, deck or platform edge, mezzanine, balcony, perimeter cable or metal decking. An excavation edge keeps the excavation lines instead.
3. **Roofs.** The approved split stays (disposition PD-2). Roofing work shows H-FP-002. Other work on a roof shows H-BT-017 with the roof controls, and no roofing lines.
4. **Installing or removing protection (H-FP-004).** Shows when guardrails, handrails, stair rails, toe boards, safety cable, covers, grating, nets or lifelines are installed, set, built, welded, bolted, opened, moved or removed. Painting or cleaning a rail does not count.
5. **Fall arrest gear (H-FP-005, H-FP-006, H-DF-043, H-DF-044).** Show when a harness, lanyard, SRL, lifeline, rope grab, beamer or tying off is named. If the step only inspects the gear, only H-FP-005 shows. H-FP-006 also shows for a rescue step.
6. **Ladders (H-FP-007, H-FP-008).** Show when a ladder is used, climbed, set up or moved. "Climb" by itself no longer means a ladder. A fixed ladder does not show H-FP-008. "Ladder rack", "ladder tray" and "cable ladder" are not ladders.
7. **Access (H-FP-009).** Shows with a ladder or scaffold, as today.
8. **Stairs (H-FP-010).** Shows for stairs, stair towers and ramps.
9. **Scaffolds.**
   - Any scaffold step shows H-FP-011 and H-FP-012.
   - H-FP-013 shows when the scaffold is built, changed, moved or taken down, or when the step doesn't make clear that the crew is only using or inspecting it.
   - A rolling, baker or mobile scaffold also shows H-FP-014.
   - A suspended scaffold or swing stage takes C-000600 instead of the base and tie controls, and instead of C-000595, because it needs guardrails **and** tie-off.
10. **Aerial and scissor lifts.** H-FP-015 to H-FP-018 show when a lift is used or driven. Leaving the lift at height swaps C-000041 for C-000603, because "never tie off to the structure from a lift" would contradict the transfer.
11. **Electrical contact (H-FP-019).** Explicit when power lines, wiring, light fixtures or electrical equipment are named. Conditional for other ladder, scaffold erection and boom lift steps, where the app shows a contact line today.
12. **Trucks and equipment (H-FP-020).** Shows for a truck bed, flatbed or trailer that is climbed, loaded, unloaded, strapped or tarped, and for climbing on or off equipment.
13. **Water (H-FP-021).** Shows for "over water", "over / near / beside the water", or a named river, lake, pond, pool, canal, lagoon, reservoir, creek, ocean, marina, shoreline, waterfront, seawall, dock or barge. The bare word "water" does not count, so a water line or a pressure washer does not show it. On a personnel lift, H-RH-077 shows instead.
14. **Steel.** H-BT-017 also shows (Inferred) when structural steel, joists, columns, steel stairs or ride track are installed, set, erected, connected or climbed. "Install steel beams" shows no fall hazard today.
15. **Work at height with nothing more specific.** H-BT-017 shows for "work at height", work over dangerous equipment, and rescue at height.

Records add to each other. A step that names a ladder, an opening and a harness shows all three.

**Ranking.** Class 3 (highest): H-FP-001 to H-FP-004, H-FP-006, H-FP-007, H-FP-011, H-FP-012, H-FP-015, H-FP-016, H-FP-017, H-FP-019 and H-FP-021. Class 2: the rest. First on the list: H-FP-004 when protection is installed or removed, H-FP-003 for an opening, H-FP-006 for a rescue, H-FP-019 when power lines are named. Page size and Show More are unchanged.

## 7. Current app lines and what happens to them

A line is replaced only when the record that covers it shows on the same step. Otherwise it stays.

### Hazard lines

| Current line | Becomes |
|---|---|
| Steel: Fall exposure at leading edge and open sides | H-FP-001, same words |
| Roofing: Fall exposure at leading edge and roof perimeter | H-FP-002, same words |
| Ladder: Fall from ladder | H-FP-007, same words |
| Ladder: Overreaching and loss of balance; Slip or trip on ladder rungs | H-FP-007 |
| Ladder: Ladder shifting or kick-out | H-FP-008, same words |
| Ladder: Unstable ladder setup | H-FP-008 |
| Ladder: Improper access / egress | H-FP-009, same words |
| Ladder: Contact with electrical sources | H-FP-019 |
| Scaffold: Fall from scaffold platform | H-FP-011, same words |
| Scaffold: Unstable platform or plank | H-FP-011 |
| Scaffold: Scaffold collapse from overload or improper erection | H-FP-012, same words |
| Scaffold: Overloading platform; Inadequate tie-in to structure | H-FP-012 |
| Scaffold: Struck-by from scaffold components | H-FP-013, same words. **No longer shown when the crew only uses or inspects the scaffold**; H-BT-018 still covers dropped objects |
| Scaffold: Pinch points during erection and dismantling | H-FP-013 (with C-000002). **No longer shown when the crew only uses or inspects the scaffold** |
| Scaffold: Improper access / egress to scaffold | H-FP-009 |
| Lift: Fall from aerial lift platform | H-FP-015, same words |
| Lift: Tip-over on uneven or soft ground | H-FP-016, same words |
| Lift: Overloading platform | H-FP-016 |
| Lift: Crushing / caught-between at overhead obstructions | H-FP-017, same words |
| Lift: Struck-by from lift movement | H-FP-018, same words |
| Lift: Equipment movement / unexpected travel | H-FP-018 |
| Lift: Electrical contact from boom | H-FP-019 |

### Control lines

Today these fall and access hazards pull controls from the old library by matching words. Under this package they use only the controls in §3. Any **other** hazard on the step keeps its own old-library controls.

| Current control lines on fall and access steps | Disposition |
|---|---|
| Maintain 100% tie-off at 6 feet; approved anchorage; inspect harness and lanyard; review rescue plan | Kept: C-000039, C-000042, C-000043, C-000044 |
| Use guardrails, covers or barricades at open sides and holes | C-000557, C-000551 |
| Protect floor holes with secured and marked covers | C-000553, C-000552 |
| Use aerial lift or scaffold for extended elevated work | C-000582 |
| Ensure ladder is at proper angle and secured top and bottom | C-000577, C-000576 |
| Slip and trip lines (housekeeping, walkways, footwear) from "Slip or trip on ladder rungs" | C-000579, C-000581, C-000588 |
| Pinch lines from "Pinch points during erection" (rotating equipment, guarding) | C-000002 on H-FP-013 |
| Electrical lines from "Contact with electrical sources" (lockout, arc-rated clothing, test before touch) | C-000585, C-000584. Lockout still shows when electrical work is named |
| Vehicle lines from "Struck-by" (backing, eye contact with operators, equipment swing radius) | Lifts: C-000608, C-000607. Not offered for scaffold parts |
| Crush lines from "Crushing" (cribbing, suspended loads) | C-000607 |
| Trench lines from "Scaffold collapse" (811, soil, spoil piles, trench access) | Dropped. They never applied to a scaffold |

### Words read the wrong way today

| Words | Read today as | Correction |
|---|---|---|
| Remove, take down or dismantle a guardrail, hole cover, grating, safety cable, net, lifeline, ladder or scaffold | Demolition | Not demolition, unless the step says demo, demolish, tear out or wreck, or calls the item existing, old or permanent |
| Climb stairs, climb a column or steel | Ladder | Ladder lines need a ladder |
| Fixed ladder | Maintenance work ("fixed" is read as "fix", which brings up stored energy, energization and confined space lines) | A fixed ladder is not repair work unless a repair is named |

## 8. Ride track correction

"Install ride track" returns drywall lines (stilts, metal stud edges, joint compound) because "track" is a drywall word in the old library.

- Track named with ride, coaster, roller coaster, attraction, brake run or launch is ride steel. The drywall lines don't show.
- Ride track is read as structural steel for the fall, bolting and lifting records. "Install ride track" then shows H-BT-017 instead of nothing.
- "Metal stud track", "deflection track", "top track" and a plain "Install track" keep today's drywall lines.

## 9. Reference check

Read on www.osha.gov on December 21, 2026 through a page reader that returns quotes in short segments. This is the Engineer's check of the source, not Architect validation.

| Source | Read | Used for |
|---|---|---|
| 1926.501 | (b)(1) to (b)(4), (b)(8), (b)(10), (b)(14), (c) | Edges, openings, hoist areas, roofs, falling objects |
| 1926.502 | (b), (c), (d), (f), (g), (h), (i), (j), (k)(1) | Guardrails, nets, fall arrest, warning lines, monitors, covers |
| 1926.754(e) | (e)(1) to (e)(6) | Decking, deck openings, covers. (e)(3)(iv): installed skylights are not covers unless they meet the strength rule |
| 1926.760 | (a) to (e) | Steel erection heights, for §5 only |
| 1926.1051, 1926.1052 | 1051(a), (b); 1052(a)(6), (a)(7), (b), (c) | Access and stairs. The stair section does not mention ramps; ramps are best practice here |
| 1926.1053 | (a)(8), (a)(18), (a)(19), (a)(22), (b)(1) to (b)(22) | Ladders |
| 1926.451 | (b), (c), (d)(3), (d)(10), (e)(1), (f), (g), (h) | Scaffolds |
| 1926.452 | (o), (p), (w) | Suspended and mobile scaffolds |
| 1926.453 | (b)(2)(i) to (xii) | Aerial lifts. The section does not name scissor lifts |
| 1926.106 | (a) to (d) | Work over water |
| OSHA scissor lift eTool | Main points | Scissor lifts follow the scaffold rules; rails, ground, load, wind |
| Letter, May 3, 2001 | Main points | Leaving an aerial lift at height |
| Letter, March 20, 2010 | Main points | Tie-off in aerial lifts over water (question 4 below) |
| Letter, March 10, 2004 (archived) | Main points | Trucks and trailers |
| SHIB 03-24-2004 | Recommendations | Suspension after a fall (guidance, not a rule) |

**Not verified:** MSHA fall protection and ladder rules (Part 56), 29 CFR 1910 Subpart D, ANSI Z359, ANSI A92, ANSI A14, and manufacturer manuals. No control rests on them alone. They are listed as P5-U1 for the unresolved register if this draft is approved.

## 10. Questions for the Architect

1. **Coverage.** Is any common fall or access step missing from §6 or from the regression scenarios?
2. **Scaffold use.** Do you accept dropping the two erection lines (struck by parts, pinch points) when the crew only uses or inspects the scaffold?
3. **Ladder numbers.** C-000577 is the only new control with numbers (1 out for 4 up; 3 feet above the landing). Both are verified. Keep them, or word the control without numbers?
4. **Lifts over water.** Company policy P-000004 requires tie-off in every lift. OSHA's March 20, 2010 letter treats unhooking over water as a de minimis violation when the worker wears a life vest, because being tied off can raise the drowning risk. This draft leaves the policy alone and shows both sets of controls. Changing it would need the Product Owner.

## 11. Not in this package

Rebar, formwork, drill rigs, pile driving and ride vehicle testing were listed to the Product Owner as other gaps. He picked fall protection, so they stay open. The app build, tests and release follow only after this content is approved.
