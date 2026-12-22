> **Repository Record (AD-008 §6):** Package 005 content, drafted by the Engineer for the Architect's review. **Not approved.** Nothing in the app is changed by this document. The Product Owner started the package on December 21, 2026 ("Fall protection", in reply to "Which area do you want for 005?"). That starts the work; it does not authorize a merge or a deployment.

# SIL-PKG-005: Fall Protection and Access

**Revision:** r3 draft (Architect reviews of `f8d7c1b` and `5012ba5`: CHANGES; every finding is answered in §12 and §13) · **Date:** December 21, 2026 · **Base:** v1.4.2-p2 (`main` at `5b3c8d9`)
**Regression scenarios:** `SIL-PKG-005-REGRESSION.md`

**Who authored this.** The Architect leads safety content (GOVERNANCE.md §1). In Packages 001 to 004 the Architect sent a candidate library and the Engineer reconciled it. This time the Engineer drafted the content from the live app's gaps and the OSHA text, so the Product Owner has nothing to paste. The Product Owner chose to keep this draft for the Architect to review ("Keep your draft", December 21, 2026). Every hazard, control and rule below is a proposal. The Architect may add, change or strike any of it.

## 1. Summary

- **Gap 1: steps that show nothing.** "Install guardrails", "Cover floor openings", "Install grating", "Work in elevator shaft", "Inspect harness and lanyard", "Work over water", "Tie off low while installing deck" and others return no hazards.
- **Gap 2: the wrong hazards.** "Remove guardrails", "Remove hole cover" and "Remove grating" bring up demolition lines such as lead, asbestos and silica. "Climb stairs" brings up ladder lines. "Install ride track" brings up drywall lines.
- **Gap 3: the right hazards with the wrong controls.** "Work from scaffold" brings up trench controls (call 811, classify the soil) because its collapse line contains the word "collapse", and shows no scaffold control. "Work from step ladder" brings up lockout controls and no stepladder control. "Work from scissor lift" does not show the company tie-off rule for lifts (C-000040, C-000041; policy P-000004).

| | Now (v1.4.2-p2) | With this package |
|---|---|---|
| Hazards in the app | 141 | 165 (24 new records: 12 keep a line the app already shows, 12 are new lines) |
| Controls in the app | 540 | 620 (80 new) |
| Company policies | 10 | 10 (none added or changed) |

## 2. Rules this draft follows

1. **Field level** (`AGENTS.md`). Only what a foreman would write on a step. Inspection programs, qualification programs and test procedures stay out.
2. **One JSA per crew location, only the work being done.** No handling for excluded work or for several locations in one JSA.
3. **Each rule is tied to the task.** §6 names the work that shows a record. Deck grating is not a ground-level drain grate, and ride track is not drywall track. This package sets no general rule for words with two meanings.
4. **Permitted methods only.** A control that is allowed only for certain work (a warning line, a climbing system, a boom lift transfer) is offered only when the step names that work.
5. **Fall height.** Already decided: company policy P-000003, 6 feet, or lower where the client, project or a regulation sets one. C-000039 carries it unchanged. This draft adds no other fall height.
6. **Keep the wording crews already see.** Where the app's current line says the hazard plainly, that line becomes the canonical record with the same words. JSAs already saved keep their text, and approved tests that look for those lines keep passing.

## 3. Hazards

Source "current app line" means the words are unchanged. Conditions in italics decide when a control is offered.

| ID | Hazard (what the crew sees) | Source | Controls offered, in order |
|---|---|---|---|
| H-FP-001 | Fall exposure at leading edge and open sides | Current app line | C-000039; C-000557; C-000559 *(if guardrails, covers, cable or nets are installed or removed)*; C-000566 *(if fall arrest gear is named, or a leading edge)*; C-000621 *(if fall arrest gear is named, or a leading edge or decking)*; C-000556 *(if decking or grating)*; C-000560 *(if material is landed at the edge)*; C-000620 *(if a warning line, monitor or controlled zone is named)*; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-FP-002 | Fall exposure at leading edge and roof perimeter | Current app line | C-000039; C-000557; C-000619 *(if steep roof)*; C-000562 *(if low-slope or flat roof)*; C-000555; C-000551; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| H-FP-003 | Fall through a floor, roof, skylight, grating or shaft opening, or a cover that moves or breaks | New | C-000551; C-000113; C-000552; C-000553; C-000554; C-000555 *(if roof, skylight, decking or grating)*; C-000556 *(if decking or grating)*; C-000618 *(if equipment is driven over or near a cover)*; C-000615 *(if a ladder or hatch goes through the opening)*; C-000039; C-000042; C-000043; C-000044; C-000609 |
| H-FP-004 | Fall while guardrails, covers, safety cable or nets are being installed, opened or removed | New | C-000559; C-000039; C-000558 *(if guardrail, handrail or safety cable)*; C-000560 *(if a rail is opened or removed, or material is landed)*; C-000554 *(if covers or grating)*; C-000563 *(if safety net)*; C-000561; C-000042; C-000043; C-000044; C-000047 |
| H-FP-005 | Fall arrest equipment failing from damage, a sharp edge, misuse or a wrong connection | New | C-000043; C-000564 *(if not inspection only)*; C-000565 *(if not inspection only)*; C-000042 *(if not inspection only)*; C-000561 *(if not inspection only)*; C-000566 *(if not inspection only, and an edge, roof, deck or steel is named)*; C-000568 *(if not inspection only)*; C-000569 *(if horizontal lifeline)*; C-000570 *(if not inspection only)*; C-000571; C-000245 *(if hot work)* |
| H-FP-006 | Worker left hanging in the harness after a fall | New | C-000044; C-000572; C-000573; C-000574 *(if rescue)* |
| H-FP-007 | Fall from ladder | Current app line | C-000575; C-000579; C-000580 *(if portable ladder)*; C-000578 *(if stepladder)*; C-000583 *(if a fixed ladder with a climbing system or SRL named)*; C-000582 *(if portable ladder)*; C-000039; C-000043 *(if fall arrest gear or a climbing system is named)*; C-000044 *(if fall arrest gear or a climbing system is named)* |
| H-FP-008 | Ladder shifting or kick-out | Current app line | C-000576; C-000577 *(if extension ladder)*; C-000627 *(if extension ladder to a landing, roof or other level)*; C-000578 *(if stepladder)*; C-000581; C-000575 |
| H-FP-009 | Improper access / egress | Current app line | C-000586; C-000587; C-000615 *(if a ladder or hatch goes through an opening)*; C-000616 *(if a ladder reaches a roof, landing or other level)*; C-000627 *(if extension ladder to a landing, roof or other level)*; C-000591 *(if scaffold, not inspection only)* |
| H-FP-010 | Fall on stairs, ramps or landings, or from stairs with missing rails or treads | New | C-000588; C-000589 *(if stairs are being installed or are unfinished)*; C-000557 *(if stairs are being installed)*; C-000617 *(if ramp or runway)*; C-000587 |
| H-FP-011 | Fall from scaffold platform | Current app line | C-000595 *(if not suspended, not inspection only)*; C-000594 *(if not inspection only)*; C-000591 *(if not inspection only)*; C-000597 *(if scaffold is built, changed, moved or taken down)*; C-000623 *(if scaffold is moved or changed)*; C-000600 *(if suspended scaffold)*; C-000586; C-000039; C-000042; C-000043; C-000044; C-000601 |
| H-FP-012 | Scaffold collapse from overload or improper erection | Current app line | C-000624 *(if inspection only)*; C-000591 *(if not inspection only)*; C-000596 *(if not inspection only)*; C-000623 *(if scaffold is moved or changed)*; C-000590 *(if scaffold is built, changed, moved or taken down)*; C-000592 *(if scaffold is built, changed or taken down, not suspended or rolling)*; C-000593 *(if scaffold is built, changed or taken down, not suspended or rolling)*; C-000600 *(if suspended scaffold)*; C-000601 |
| H-FP-013 | Struck-by from scaffold components | Current app line | C-000598; C-000047; C-000609; C-000002 |
| H-FP-014 | Rolling scaffold moving or tipping | New | C-000599; C-000623 *(if not inspection only)*; C-000591 *(if not inspection only)*; C-000597 *(if scaffold is changed or moved)*; C-000586; C-000596 *(if not inspection only)* |
| H-FP-015 | Fall from aerial lift platform | Current app line | C-000040; C-000041; C-000602; C-000622; C-000626 *(if over or near water)*; C-000604; C-000621 *(if boom lift)*; C-000043; C-000044; C-000039 |
| H-FP-016 | Tip-over on uneven or soft ground | Current app line | C-000605; C-000618 *(if a cover or floor opening is named)*; C-000606; C-000604; C-000601 |
| H-FP-017 | Crushing / caught-between at overhead obstructions | Current app line | C-000607; C-000604 |
| H-FP-018 | Struck-by from lift movement | Current app line | C-000608; C-000607; C-000047 |
| H-FP-019 | Contact with overhead power lines from a ladder, scaffold, lift or long material | New | C-000585; C-000478 *(if power lines are named)*; C-000584 *(if ladder)* |
| H-FP-020 | Fall from a truck bed, trailer or equipment while loading, securing, tarping or climbing | New | C-000610 *(if loading, strapping or tarping)*; C-000611; C-000612 *(if truck bed or trailer)* |
| H-FP-021 | Drowning after a fall into water while working over or near it | New | C-000549; C-000550 |
| H-FP-022 | Fall through a wall, window or door opening, or off an unguarded landing | New | C-000614 *(if a wall, window or door opening)*; C-000616 *(if a ladder or hatch reaches a landing or roof)*; C-000615 *(if a ladder or hatch goes through an opening)*; C-000039; C-000042; C-000043; C-000044; C-000609; C-000047 |
| H-FP-023 | Electric shock from energized parts while working from a ladder, scaffold or lift | New | C-000628 *(if electrical work, wiring or equipment is named)*; C-000584 *(if ladder)* |
| H-FP-024 | Fall while transferring between a lift platform and the structure | New | C-000603; C-000625; C-000630 *(if a halo, fall arrest bar or outside anchor is named)*; C-000629; C-000039; C-000042; C-000043; C-000044 |

### Controls added to approved records

| Record | Added |
|---|---|
| H-BT-017 (Fall from an elevated work position) | C-000613 *(if structural steel, ride track or a column is climbed, set, installed or connected)*; C-000557 *(if a roof, edge or perimeter is named)*; C-000619 *(if steep roof)*; C-000555 *(if a roof is named)*; C-000620 *(if a warning line, monitor or controlled zone is named)*; C-000574 *(if rescue)* |
| H-BT-018 (Dropped tools, equipment, hardware or materials striking personnel below) | C-000609 *(if an edge, opening, roof or scaffold is named)* |
| H-DF-026 (Failure of an anchor used for fall protection, suspended access or lifting) | C-000561 *(if fall arrest gear is used)* |
| H-DF-043 (Swing fall) | C-000621; C-000567 |
| H-DF-044 (Insufficient fall clearance) | C-000621; C-000567 |

### Wording changes to approved controls

| # | Control | Now | Proposed | Why |
|---|---|---|---|---|
| T-20 | C-000042 | When using personal fall protection on steel, connect to an approved anchorage rated for the system | When using personal fall protection, connect to an approved anchorage rated for the system | It already shows on scaffold, ladder and roof steps, where "on steel" is wrong |
| T-21 | C-000549 | Over or near water, everyone on the platform wears a Coast Guard-approved life jacket or buoyant work vest, checked for damage before and after each use. | Over or near water, wear a Coast Guard-approved life jacket or buoyant work vest, checked for damage before and after each use. | Lets the same control serve all work over water |
| T-22 | C-000550 | Over or near water, keep ring buoys with line and a lifesaving skiff ready for rescue before anyone is hoisted. | Over or near water, keep ring buoys with line within easy reach and a lifesaving skiff immediately available the whole time anyone is working there. | Same, and the skiff must stay available while crews are exposed, not only at the start (1926.106(c), (d)) |
| T-23 | C-000041 | Never tie off to the steel or an adjacent structure from a lift | While working from a lift platform, never tie off to the steel or an adjacent structure | The current words contradict a transfer onto the structure. The rule for work on the platform stays the same, and it now reads correctly on every record that offers it (H-BT-017 and H-FP-015) |
| T-24 | C-000040 | In boom and scissor lifts, wear compatible personal fall protection attached to the manufacturer-approved anchorage point | On a boom or scissor lift platform, wear compatible personal fall protection and stay 100% tied off to the manufacturer-approved anchor point | States the Product Owner's rule (December 21, 2026, below) in plain words. P-000004 already requires it |

**Product Owner rule for lifts.** Given in Claude Duet on December 21 and 22, 2026. The latest decision governs.

- On a lift platform (his term), 100% tied off to the manufacturer's approved anchor point. T-24 carries it.
- Any step that mentions leaving the platform for the structure shows the fall hazard and a fall during transfer (H-FP-024).
- **Latest decision, December 22, 2026, 00:01Z, quoted: "How about follow the manufacturers's rule for tie-off and transferring", corrected seconds later to "while transferring".** He gave it after he was shown that his own order (hook to an anchor outside, unhook inside, open the gate, transfer; December 21, 23:58Z) differs from JLG's, which keeps the platform lanyard on until the transfer is safe and complete. It replaces that order. C-000625 now points to the manufacturer's rule, and no hook and unhook order of our own is written in any control.

**Outside anchor ("Halo").** The Product Owner's second method, for a roof or structure with no anchor. He described a manufacturer-supplied accessory that bolts around the outside of the platform rim, with a ring on a cable or a trolley in a rail, used with the machine shut off. He asked for the control to be brief, so C-000630 is one line and this note keeps the rest. It is offered only when a step names a halo, fall arrest bar or outside anchor, because it is not allowed on every lift. "Halo" is his field name; it was not found in the manufacturer pages read. JLG calls its version an external fall arrest system and Genie calls its version a fall arrest bar.

**The 15-degree figure is not in the control.** He gave 15 degrees as the most an SRL may run off the outside anchor, from field knowledge. The JLG and Genie pages read (§9) state no angle, so C-000630 says to use it the way the manufacturer says.



H-RH-077 (drowning on a personnel lift) is unchanged and stays limited to personnel lifts, as the Product Owner decided on December 21, 2026. H-FP-021 covers other work over or near water. The approved Package 004 rule and its C-000508 and C-000511 pairings are unchanged.

## 4. New controls

**Basis codes:** R = OSHA construction rule. P = company policy. PO = Product Owner rule given for this package (§3). M = manufacturer instructions. BP = best practice. The basis is internal and never appears in the app. Every OSHA paragraph named here was read on osha.gov on December 21, 2026 (§9).

| ID | Control (what the crew sees) | Basis | Source | Offered with |
|---|---|---|---|---|
| C-000551 | Guard or cover every floor, roof and wall opening as soon as it is made or uncovered. | R | 1926.501(b)(4), (b)(14); 1926.754(e)(2) | H-FP-002, H-FP-003 |
| C-000552 | Use covers that hold at least twice the weight of the people, equipment and material that could be on them. | R | 1926.502(i)(2); 1926.754(e)(3)(i) | H-FP-003 |
| C-000553 | Secure every cover so it can't shift, and mark it HOLE or COVER. | R | 1926.502(i)(3), (i)(4); 1926.754(e)(3)(ii), (iii) | H-FP-003 |
| C-000554 | Tie off or guard the opening before you pull a cover or grating panel. Never leave the opening unguarded, even for a short break. | R, P | 1926.501(b)(4)(i); company policy P-000003 | H-FP-003, H-FP-004 |
| C-000555 | Don't step, sit or lean on a skylight, smoke dome, or loose decking or grating. | R, BP | 1926.501(b)(4)(i); 1926.754(e)(3)(iv) | H-FP-002, H-FP-003, H-BT-017 |
| C-000556 | Fasten or secure each deck or grating panel as it goes down, before anyone walks on it. | R, BP | 1926.754(e)(5)(i) (metal decking; read across to grating as best practice) | H-FP-001, H-FP-003 |
| C-000557 | Have guardrails, nets or personal fall arrest in place at the open edge before work starts there. | R, P | 1926.501(b)(1), (b)(2); company policy P-000003 | H-FP-001, H-FP-002, H-FP-010, H-BT-017 |
| C-000558 | Install the top rail and midrail at the required height, and make the rail strong enough to stop a falling person. | R | 1926.502(b)(1) to (b)(3) | H-FP-004 |
| C-000559 | Tie off before the first rail, cover, panel, cable, net or line goes in or comes out, and stay tied off until the protection is complete. | R, P | 1926.501(b)(1), (b)(4); company policy P-000003 | H-FP-001, H-FP-004 |
| C-000560 | Where a rail is opened to land material, tie off anyone working at the opening and close the rail as soon as the load is in. | R | 1926.501(b)(3); 1926.502(b)(10) | H-FP-001, H-FP-004 |
| C-000561 | Never tie off to a guardrail. Don't tie off to pipe, conduit or a ladder unless it is approved as an anchor. | R, BP | 1926.502(d)(23) (guardrails); Mfr; best practice (the rest) | H-FP-004, H-FP-005, H-DF-026 |
| C-000562 | On a low-slope roof, roofing crews can use a warning line only together with a safety monitor, guardrails, nets or tie-off, set up the way the site's fall protection plan says. | R, P | 1926.501(b)(10); 1926.502(f), (h); company policy P-000003 | H-FP-002 |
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
| C-000577 | Set an extension ladder 1 foot out for every 4 feet up, and tie off the top. | R, BP | 1926.1053(b)(5)(i), (b)(6), (b)(7); tying off the top every time is best practice | H-FP-008 |
| C-000578 | Open a stepladder all the way with the spreaders locked. Don't stand on the top or the top step. | R | 1926.1053(a)(8), (b)(4), (b)(13) | H-FP-007, H-FP-008 |
| C-000579 | Face the ladder, keep three points of contact, and raise tools with a line instead of carrying them. | R, BP | 1926.1053(b)(20) to (b)(22); three points of contact is best practice | H-FP-007 |
| C-000580 | Keep your belt buckle between the rails. Climb down and move the ladder instead of reaching. | R, BP | 1926.1053(b)(11); best practice | H-FP-007 |
| C-000581 | Block off or secure ladders set in doorways, walkways or traffic areas, and keep the top and bottom clear. | R | 1926.1053(b)(8), (b)(9) | H-FP-008 |
| C-000582 | Use a lift, scaffold or platform ladder instead of a portable ladder for long jobs, heavy work or work that takes both hands. | BP | best practice (current app line) | H-FP-007 |
| C-000583 | Where a fixed ladder has an installed climbing system or SRL, connect to it before you leave the ground. Never make your own anchor on the ladder. | R, M | 1926.1053(a)(18), (a)(19), (a)(22); Mfr | H-FP-007 |
| C-000584 | Use a ladder with non-conductive rails where you or the ladder could touch energized parts. The ladder won't protect you from a shock if you touch them. | R | 1926.1053(b)(12); 1926.416(a)(1) | H-FP-019, H-FP-023 |
| C-000585 | Look for overhead power lines before you set up, raise or move. Keep ladders, scaffold parts, lifts and long material the required distance away, and stop if you can't keep it. | R | 1926.451(f)(6); 1926.600(a)(6) (read for Package 004); 1926.416(a)(3) | H-FP-019 |
| C-000586 | Use the ladder, stairs or ramp provided. Never climb cross-braces, rails, formwork or stacked material. | R, BP | 1926.1051(a); 1926.451(e)(1), (e)(9)(iv); best practice (the rest) | H-FP-009, H-FP-011, H-FP-014 |
| C-000587 | Keep at least one way up and down clear at all times. | R | 1926.1051(a)(3), (a)(4) | H-FP-009, H-FP-010 |
| C-000588 | Keep stairs, ramps and landings clear of material, cords, mud and ice, and keep one hand on the rail. | R, BP | 1926.1052(a)(7); best practice (hand on the rail) | H-FP-010 |
| C-000589 | Keep people off pan or skeleton stairs until treads and landings are filled or temporary treads are in, and the rails are up. | R | 1926.1052(b)(1), (b)(2), (c)(1), (c)(12) | H-FP-010 |
| C-000590 | Erect, move, change or take down a scaffold only with a competent person directing trained workers. | R | 1926.451(f)(7) | H-FP-012 |
| C-000591 | Check that a competent person has inspected the scaffold this shift before you get on. Stay off if it is not released or tagged for use. | R, BP | 1926.451(f)(3); tags are site practice | H-FP-009, H-FP-011, H-FP-012, H-FP-014 |
| C-000592 | Set the scaffold plumb and level on base plates and mud sills over firm ground, never on blocks, bricks or loose material. | R | 1926.451(c)(2), (c)(2)(ii); 1926.452(w)(1) (plumb and level) | H-FP-012 |
| C-000593 | Brace the scaffold and tie it to the structure the way the competent person or manufacturer requires before building higher. | R, M | 1926.451(c)(1); Mfr | H-FP-012 |
| C-000594 | Fully plank the platform and secure the planks so they can't slide or tip. | R | 1926.451(b)(1), (b)(4), (b)(5) | H-FP-011 |
| C-000595 | Keep guardrails on every open side and end of the platform. If a rail is missing or has to come off, stay off that part until the competent person has other fall protection in place. | R, P, BP | 1926.451(g)(1)(vii), (g)(4)(i); company policy P-000003 (6 ft); rails first is best practice | H-FP-011 |
| C-000596 | Don't overload the platform, and don't stand on boxes, buckets or ladders to get higher. | R | 1926.451(f)(1), (f)(14), (f)(15) | H-FP-012, H-FP-014 |
| C-000597 | While building, moving, changing or taking down a scaffold, use the access and fall protection the competent person sets for each stage. | R, P | 1926.451(e)(9), (g)(2); company policy P-000003 | H-FP-011, H-FP-014 |
| C-000598 | Pass scaffold parts hand to hand or lower them on a line. Never throw or drop them. | BP | best practice; 1926.451(h) | H-FP-013 |
| C-000599 | Lock the wheels before anyone gets on. Get everyone off before moving it, push from the base, and check for holes, slopes and overhead obstructions. | R, BP | 1926.452(w)(2), (w)(3), (w)(5); no riding is stricter than (w)(6) | H-FP-014 |
| C-000600 | On a swing stage or suspended platform, keep the guardrails in place and also tie off to an anchor separate from the scaffold. Don't get on until the ropes and tiebacks have been checked this shift. | R | 1926.451(d)(10), (g)(1)(ii), (g)(3) | H-FP-011, H-FP-012 |
| C-000601 | Stop work at height in storms, high wind or lightning, and clear ice, mud and slick material before going back. | R, BP | 1926.451(f)(8), (f)(12); best practice (other work at height) | H-FP-001, H-FP-002, H-FP-011, H-FP-012, H-FP-016 |
| C-000602 | Keep both feet on the lift floor. Never climb or stand on the rails, or use a ladder or plank in the lift. | R, BP | 1926.453(b)(2)(iv); OSHA scissor lift eTool | H-FP-015 |
| C-000603 | Leave or board a lift platform at height only if the manufacturer allows it for that exact lift and the site has approved the landing and the tie-off method. If not, stop and use another way up. Use the gate, never the rails. | M, BP | Mfr (JLG); best practice | H-FP-024 |
| C-000604 | Check the lift and test the controls, including the ground controls, before use each day. | R, M | 1926.453(b)(2)(i), (ix); Mfr | H-FP-015, H-FP-016, H-FP-017 |
| C-000605 | Check the ground and travel path for holes, covers, drop-offs, slopes and soft spots. | BP, M | OSHA scissor lift eTool; Mfr | H-FP-016 |
| C-000606 | Stay within the lift's load, slope and wind limits. | R, M | 1926.453(b)(2)(vi); Mfr | H-FP-016 |
| C-000607 | Look up and all around before you raise, drive or swing. Keep your body inside the rails, and use a spotter where it is tight. | BP, M | Mfr; best practice | H-FP-017, H-FP-018 |
| C-000608 | Keep people away from the lift's base, swing area and travel path. | BP, M | Mfr; best practice | H-FP-018 |
| C-000609 | Use toe boards, screens, netting or a canopy where material could fall from an edge, opening or platform onto people. | R | 1926.501(c); 1926.451(h) | H-FP-001, H-FP-002, H-FP-003, H-FP-013, H-FP-022, H-BT-018 |
| C-000610 | Load, strap and tarp from the ground, a platform or a tarp station where you can, instead of standing on the load. | BP | best practice (OSHA letter March 10, 2004: Subpart M does not generally cover vehicles) | H-FP-020 |
| C-000611 | Climb on and off trucks and equipment facing them with three points of contact. Never jump down. | BP | best practice | H-FP-020 |
| C-000612 | Stay back from the edge of the bed, and get off and clear before the load is lifted. | BP | best practice | H-FP-020 |
| C-000613 | Reach the steel by ladder or lift where you can. If you have to climb it, stay tied off the whole way. | P, BP | company policy P-000003; best practice | H-BT-017 |
| C-000614 | Keep a guardrail across any wall, window or door opening with a drop outside. If it has to come out for the work, tie off first and put it back before you leave. | R, P | 1926.501(b)(14); company policy P-000003 | H-FP-022 |
| C-000615 | Where a ladder comes up through a guarded opening or hatch, use a gate or an offset entry, and close it behind you. | R | 1926.502(b)(13) | H-FP-003, H-FP-009, H-FP-022 |
| C-000616 | Step off a ladder only onto a guarded landing, or with an approved tie-off already connected before you leave the ladder. If you have neither, use another way up. | R, P | 1926.501(b)(1), (b)(15); company policy P-000003 | H-FP-009, H-FP-022 |
| C-000617 | Keep guardrails on every open side of a raised ramp or runway. | R | 1926.501(b)(6); 1926.502(b)(14) | H-FP-010 |
| C-000618 | Don't drive a lift or other equipment over a floor cover unless the cover is approved for that equipment fully loaded. If you can't confirm it, go around. | R, M | 1926.502(i)(1), (i)(2); Mfr | H-FP-003, H-FP-016 |
| C-000619 | On a steep roof, use guardrails with toe boards, nets or tie-off. A warning line or safety monitor doesn't count. | R | 1926.501(b)(11) | H-FP-002, H-BT-017 |
| C-000620 | Outside low-slope roofing work, a warning line, safety monitor or controlled access zone doesn't replace guardrails, nets or tie-off. | R, P | 1926.501(b)(1), (b)(2); company policy P-000003 | H-FP-001, H-BT-017 |
| C-000621 | Before you hook up, check that a fall couldn't reach the floor or steel below or swing you into something. If it could, use a different approved setup. | R, BP | 1926.502(d)(16)(iii); swing check is best practice | H-FP-001, H-FP-015, H-DF-043, H-DF-044 |
| C-000622 | Have someone on the ground who can lower the lift, and agree how you'll get help if it can't be lowered. | R, BP | 1926.453(b)(2)(ix) (ground controls); 1926.502(d)(20); best practice | H-FP-015 |
| C-000623 | After a scaffold is moved or changed, have the competent person check it again before anyone gets on. | R | 1926.451(f)(3), (f)(7) | H-FP-011, H-FP-012, H-FP-014 |
| C-000624 | Only the competent person inspects and releases the scaffold. Keep everyone else off until it is released, and repair or tag out anything damaged or missing. | R, BP | 1926.451(f)(3), (f)(4); tags are site practice | H-FP-012 |
| C-000625 | Follow the lift manufacturer's rule for tie-off while transferring, and stay 100% tied off the whole way across, going out and coming back. | PO, M, R | Product Owner rule, December 22, 2026; Mfr (JLG); 1926.501(b)(1); OSHA letter May 3, 2001 | H-FP-024 |
| C-000626 | On a lift over or near water where someone could drown, stay tied off to the platform. If the plan doesn't cover both the fall and the drowning risk, stop and get site safety to settle the setup first. | P, BP | company policy P-000004; best practice | H-FP-015 |
| C-000627 | Where an extension ladder takes you up to a landing or roof, run the rails at least 3 feet above it. If they can't reach, secure the top and provide an approved grab rail, or use another way up. | R | 1926.1053(b)(1) | H-FP-008, H-FP-009 |
| C-000628 | Treat wiring and electrical parts as live until a qualified electrical worker has turned them off, locked them out and tested them. | R, BP | 1926.416(a)(1), (a)(3); best practice | H-FP-023 |
| C-000629 | Keep the lift shut off while anyone on it is hooked to the structure, or anyone off it is hooked to the lift. | M, PO, BP | Mfr (JLG, Genie: no machine functions while a worker is outside the platform); Product Owner; best practice | H-FP-024 |
| C-000630 | Use a halo or fall arrest bar (outside anchor) only if the lift manufacturer approves it for that exact lift, and install and use it the way the manufacturer says. | PO, M | Product Owner rule, December 21, 2026; Mfr (JLG, Genie) | H-FP-024 |

## 5. Where this draft is stricter than OSHA

These are company policy or best practice. The records say so and never present them as OSHA rules.

| Control | OSHA minimum | This draft |
|---|---|---|
| C-000039 (existing) on scaffolds | Over 10 feet (1926.451(g)(1)) | 6 feet, company policy P-000003 |
| C-000039 (existing) in steel erection | Over 15 feet, with separate rules for connectors and decking zones (1926.760) | 6 feet, company policy P-000003, which has no steel erection exception |
| C-000040, C-000041 (existing) in scissor lifts | Guardrails (OSHA treats scissor lifts as scaffolds) | Tie off in the lift as well, company policy P-000004 |
| C-000599 | Riding a rolling scaffold is allowed under listed conditions (1926.452(w)(6)) | Everyone gets off before it moves |
| C-000595 | Guardrails or personal fall arrest on most scaffolds over 10 feet (1926.451(g)(1)(vii)) | Rails first. Other fall protection only where the competent person has put it in place |
| C-000620 | A leading edge crew may use a controlled access zone under a fall protection plan where the usual systems are infeasible or a greater hazard (1926.501(b)(2)(i)) | Guardrails, nets or tie-off, company policy P-000003 |
| C-000603 | The letter of May 3, 2001 does not mention manufacturer approval for a transfer | Manufacturer and site approval first, through the gate |
| C-000625 | Fall protection during the transfer: tied off to the lift, if it is designed for it, **or** to the structure (same letter) | 100% tied off the whole way, by the manufacturer's rule for that lift, Product Owner rule |
| C-000626 | OSHA treats unhooking over water with a life vest as de minimis (letter, March 20, 2010) | Stay tied off, company policy P-000004. The letter is not used as permission to unhook |
| C-000565 | Two snap hooks may connect if both are locking and designed for it (1926.502(d)(6)) | Never |
| C-000568 | Two people may share a vertical lifeline during elevator shaft construction under listed conditions (1926.502(d)(10)(ii)) | One person per vertical lifeline |
| C-000577 | Secure the ladder where it could be displaced (1926.1053(b)(6), (b)(7)) | Tie off the top every time |
| C-000610, C-000611, C-000612 | Subpart M does not generally cover work on trucks and trailers (OSHA letter, March 10, 2004, archived) | Best practice only |

## 6. When each record shows

"Shows" means Explicit unless marked Conditional.

1. **Openings (H-FP-003).** Shows for a floor, roof, deck or slab opening or hole, a hole cover or hole covers, a floor opening cover, a skylight, smoke dome, hatch, elevator or stair shaft, or deck, floor, walkway, platform or stair grating (or plain "grating"). Holes that are drilled, or named with bolts, anchors or screws, are not openings. Neither is a drain, storm, trench or tree grate at ground level. When a lift or other equipment is driven over a cover, C-000618 is offered, so an ordinary foot-traffic cover is not taken as enough.
2. **Open edges (H-FP-001).** Shows for a leading edge, open side, floor, slab, deck or platform edge, mezzanine, balcony, perimeter cable or metal decking. An excavation edge keeps the excavation lines instead.
3. **Roofs.** The approved split stays (disposition PD-2). Roofing work shows H-FP-002. Other work on a roof shows H-BT-017 with the roof controls, and no roofing lines.
   - C-000562 (warning line) is offered only for **roofing work** on a roof named **low-slope or flat**. It is never offered for a leading edge, a steep roof, or other work on a roof.
   - C-000619 is offered whenever a steep roof is named, for roofing work (H-FP-002) or any other work (H-BT-017). It brings no roofing or warning line suggestions with it.
   - C-000620 is offered when a step that is not low-slope roofing names a warning line, safety monitor or controlled access zone.
4. **Installing or removing protection (H-FP-004).** Shows when guardrails, handrails, stair rails, toe boards, safety cable, covers, grating, nets, lifelines or warning lines are installed, set, built, welded, bolted, opened, moved or removed. Painting or cleaning a rail does not count.
5. **Fall arrest gear (H-FP-005, H-FP-006, H-DF-043, H-DF-044).** Show when a harness, lanyard, SRL, lifeline, rope grab, beamer or tying off is named. If the step only inspects the gear, only H-FP-005 shows. H-FP-006 also shows for a rescue step. Rescue planning (C-000044) does not depend on these words: it is offered on every edge, opening, roof, scaffold and lift record.
6. **Ladders (H-FP-007, H-FP-008).** Show when a ladder is used, climbed, set up or moved. "Climb" by itself no longer means a ladder. A fixed ladder does not show H-FP-008. "Ladder rack", "ladder tray" and "cable ladder" are not ladders. The extension ladder controls (C-000577, C-000627) need the words "extension ladder", and the 3-foot rule also needs a landing, roof or other level to climb to. It carries OSHA's alternative for a ladder that is too short: top secured and a grab rail, or another way up. C-000583 needs a climbing system, safety cable, rail or SRL named with the fixed ladder.
7. **Access (H-FP-009).** Shows with a ladder or scaffold, as today.
8. **Stairs (H-FP-010).** Shows for stairs, stair towers, ramps and runways.
9. **Scaffolds.**
   - Any scaffold step shows H-FP-011 and H-FP-012.
   - **Inspection only** ("inspect scaffold", with no other work named): both still show, because the inspector is exposed. H-FP-012 offers C-000624 in place of the use controls (C-000591, C-000594, C-000595, C-000596), which tell a user to wait for the inspection.
   - H-FP-013 shows when the scaffold is built, changed, moved or taken down, or when the step doesn't make clear that the crew is only using or inspecting it.
   - A rolling, Baker or mobile scaffold also shows H-FP-014. Moving one counts as moving a scaffold, so the competent person, access and fall protection controls show too.
   - A suspended scaffold or swing stage takes C-000600 instead of the base and tie controls, and instead of C-000595, because OSHA requires guardrails **and** personal fall arrest on it.
   - H-BT-018 keeps C-000047 and adds C-000609 on every scaffold step, so people below stay protected while the scaffold is in use.
10. **Aerial and scissor lifts.** H-FP-015 to H-FP-018 show when a lift is used or driven. Any step that mentions leaving or boarding a lift platform or basket at height (exit, leave, step off, get off, climb out, transfer, return), or a halo, fall arrest bar or outside anchor on a lift, also shows H-FP-024 with C-000603 and C-000625, plus C-000629. **Showing the hazard is not permission to transfer:** C-000603 comes first and says to stop and use another way up unless the manufacturer and the site allow it. C-000630 is added only when the step names a halo, fall arrest bar or outside anchor.
   - This covers **every** lift platform: boom, scissor, or type not named. The Product Owner's rule names no lift type. OSHA's tie-off ban in 1926.453(b)(2)(iii) applies while working from an aerial lift, and its May 3, 2001 letter says that paragraph does not apply to scissor lifts, so neither blocks tying off to the structure for a transfer. P-000004 still holds because the worker is tied off to the platform while on it. C-000603 keeps out any lift whose manufacturer does not allow it. JLG's 1930ES and 1532E3 **scissor** lift manuals discourage transfers at height, but where one is necessary they allow it through the gate with two lanyards, one to the platform and one to the structure. Genie's transfer guidance was found for boom lifts only.
   - C-000040 and C-000041 stay on the step. T-23 keeps C-000041 true next to both methods: the worker hooks to the structure or the outside anchor to leave, not to work from the platform.
11. **Electrical, two separate records.**
   - Overhead lines (H-FP-019): Explicit when overhead or power lines are named with a ladder, scaffold, lift or long material. Conditional for other extension ladder, scaffold erection and boom lift steps.
   - Energized parts (H-FP-023): Explicit when wiring, light fixtures, panels or other electrical work is done from a ladder, scaffold or lift. Conditional for other ladder steps, where the app shows a contact line today; those steps get the ladder control only, not C-000628. The app's existing electrical lines (lockout, qualified workers, test before touch, arc-rated clothing) stay on the step whenever electrical work is named.
12. **Trucks and equipment (H-FP-020).** Shows for a truck bed, flatbed or trailer that is climbed, loaded, unloaded, strapped or tarped, and for climbing on or off equipment.
13. **Water (H-FP-021).** Shows for "over", "near", "beside", "above" or "on" water (with or without "the"), a named river, lake, pond, pool, canal, lagoon, reservoir, creek, ocean, marina, shoreline, waterfront, seawall or dock, or a pontoon, float, barge or work boat. Water that names a thing (water line, main, pipe, tank, heater, truck) does not count, and neither does a loading dock or its doors, plates and levelers. On a crane personnel lift, H-RH-077 shows instead. In a boom or scissor lift, C-000040 stays and C-000626 is added.
14. **Steel.** H-BT-017 also shows (Inferred) when structural steel, joists, columns, steel stairs or ride track are installed, set, erected, connected or climbed. "Install steel beams" shows no fall hazard today.
15. **Wall openings and landings (H-FP-022).** Shows for a wall, window, door or chute opening, and for windows, doors, louvers or curtain wall set, installed or removed on an upper floor. Conditional when no floor is named. Does not show for the ground or first floor, unless the step names a drop outside: a basement, areaway, pit, dock, slope, lower level or a height. Also shows when a ladder or hatch reaches a roof, landing or upper level.
16. **Work at height with nothing more specific.** H-BT-017 shows for "work at height", work over dangerous equipment, and rescue at height.

Records add to each other. A step that names a ladder, an opening and a harness shows all three.

**Ranking.** Class 3 (highest): H-FP-001 to H-FP-004, H-FP-006, H-FP-007, H-FP-011, H-FP-012, H-FP-015, H-FP-016, H-FP-017, H-FP-019 and H-FP-021 to H-FP-024. Class 2: the rest. First on the list: H-FP-004 when protection is installed or removed, H-FP-003 for an opening, H-FP-022 for a wall opening, H-FP-006 for a rescue, H-FP-024 for a lift transfer, H-FP-019 when power lines are named. Page size and Show More are unchanged.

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
| Ladder: Contact with electrical sources | H-FP-023, and H-FP-019 on an extension ladder or when overhead lines are named |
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
| Use guardrails, covers or barricades at open sides and holes | C-000557, C-000551, C-000595 |
| Protect floor holes with secured and marked covers | C-000553, C-000552 |
| Use aerial lift or scaffold for extended elevated work | C-000582 |
| Ensure ladder is at proper angle and secured top and bottom | C-000577, C-000576 |
| Slip and trip lines (housekeeping, walkways, footwear) from "Slip or trip on ladder rungs" | C-000579, C-000581, C-000588 |
| Pinch lines from "Pinch points during erection" (rotating equipment, guarding) | C-000002 on H-FP-013 |
| Electrical lines from "Contact with electrical sources" (lockout, arc-rated clothing, test before touch) | C-000585, C-000628, C-000584. The existing electrical lines still show when electrical work is named |
| Vehicle lines from "Struck-by" (backing, eye contact with operators, equipment swing radius) | Lifts: C-000608, C-000607. Not offered for scaffold parts |
| Crush lines from "Crushing" (cribbing, suspended loads) | C-000607 |
| Trench lines from "Scaffold collapse" (811, soil, spoil piles, trench access) | Dropped. They never applied to a scaffold |

### Words read the wrong way today

| Words | Read today as | Correction |
|---|---|---|
| Remove, take down or dismantle a guardrail, hole cover, grating, safety cable, net, lifeline, ladder or scaffold | Demolition | Not demolition, unless the step says demo, demolish, tear out or wreck, or calls the item existing, old or permanent |
| Climb stairs, climb a column or steel | Ladder | Ladder lines need a ladder |
| Windows ("Set windows on the second floor") | Weather ("windows" contains "wind", which brings up heat, cold, lightning and sun lines) | "Window" is not wind |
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
| 1926.501 | (b)(1) to (b)(4), (b)(6), (b)(8), (b)(10), (b)(11), (b)(14), (b)(15), (c) | Edges, openings, wall openings, ramps, hoist areas, low-slope and steep roofs, falling objects |
| 1926.502 | (b), (c), (d), (f), (g), (h), (i), (j), (k)(1) | Guardrails, nets, fall arrest, warning lines, monitors, covers |
| 1926.754(e) | (e)(1) to (e)(6) | Decking, deck openings, covers. (e)(3)(iv): installed skylights are not covers unless they meet the strength rule |
| 1926.760 | (a) to (e) | Steel erection heights, for §5 only |
| 1926.1051, 1926.1052 | 1051(a), (b); 1052(a)(6), (a)(7), (b), (c) | Access and stairs. The stair section does not mention ramps; ramps are best practice here |
| 1926.1053 | (a)(8), (a)(18), (a)(19), (a)(22), (b)(1) to (b)(22) | Ladders |
| 1926.451 | (b), (c), (d)(3), (d)(10), (e)(1), (f), (g), (h) | Scaffolds |
| 1926.452 | (o), (p), (w) | Suspended and mobile scaffolds |
| 1926.453 | (b)(2)(i) to (xii) | Aerial lifts. The section does not name scissor lifts |
| 1926.106 | (a) to (d) | Work over water |
| 1926.416 | (a)(1) to (a)(3) | Energized parts and lines near the work |
| OSHA scissor lift eTool | Main points | Scissor lifts follow the scaffold rules; rails, ground, load, wind |
| Letter, May 3, 2001 | Main points | Getting on and off an aerial lift at height. It allows the transfer with fall protection and does not mention manufacturer approval |
| Letter, March 20, 2010 | Main points | Tie-off in aerial lifts over water (§5) |
| Letter, March 10, 2004 (archived) | Main points | Trucks and trailers |
| JLG manuals, copies on manualslib.com: 1930ES and 1532E3 (scissor lifts), 600SC (boom lift) | Platform-to-structure transfer rule | Transfers discouraged; gate only, platform within 1 foot of the structure, 100% tie-off with two lanyards, platform lanyard stays on until the transfer is complete |
| JLG transfer guidance, jlg.com, May 6, 2021 | Transfer rule | Same rule as the manuals. It does not separate boom and scissor lifts |
| JLG external fall arrest pages (400S and E600J manual copies; JLG accessory sheet, boom lifts) | Accessory rules | One person; lanyard no longer than 6 feet; no machine functions while outside the platform. No angle limit stated. The separate JLG supplement 3128935 could not be read |
| Genie operator manual 233990, fall arrest guidance and fall arrest bar manual (boom lifts) | Exit rules | One person; an SRL is allowed with no more than 6 feet of free fall; don't operate the boom once the worker is out. No angle limit stated |
| SHIB 03-24-2004 | Recommendations | Suspension after a fall (guidance, not a rule) |

**Not verified:** MSHA fall protection and ladder rules (Part 56), 29 CFR 1910 Subpart D, ANSI Z359, ANSI A92, ANSI A14, and manufacturer manuals other than the JLG and Genie pages above. No control rests on them alone. They are listed as P5-U1 for the unresolved register if this draft is approved.

## 10. Architect answers

| Question in r1 | Answer (review of `f8d7c1b`) | Applied |
|---|---|---|
| Is a common step missing? | Yes: wall openings and landings, ramps, equipment over covers, steep roofs, clearance, lift rescue, moving a scaffold, transfers both ways, near-water steps, overhead lines from a lift | §3, §4, §6 |
| Drop the two scaffold erection lines on use and inspection steps? | Yes, but keep protecting people below | §6 rule 9 |
| Keep the extension ladder numbers? | Yes, but the landing extension applies only when the ladder reaches a landing | C-000577, C-000627 |
| Lifts over water | Keep P-000004 tie-off and send the setup to site safety when the plan does not cover both risks | C-000626 |

## 11. Not in this package

Rebar, formwork, drill rigs, pile driving and ride vehicle testing were listed to the Product Owner as other gaps. He picked fall protection, so they stay open. Boatswain's chairs and rope access are also not covered. The app build, tests and release follow only after this content is approved.

## 12. Architect review of `f8d7c1b` (CHANGES) and what changed in r2

| # | Finding | Change |
|---|---|---|
| 1 | Openings and access transitions | New H-FP-022 (wall openings, unguarded landings) with C-000614, C-000615 and C-000616. C-000617 for open ramps. C-000618 for equipment over a cover. C-000554 and C-000559 now protect the crew before the first panel or rail moves, and never leave an opening unguarded. F-57 to F-61, F-80 |
| 2 | Roofs and edges | C-000562 limited to low-slope roofing work and no longer offered at a leading edge. C-000619 for steep roofs. C-000620 says what a warning line, monitor or controlled zone does not replace. F-21 to F-23, F-62 to F-64 |
| 3 | Clearance, swing and rescue | C-000621 added beside C-000416, which stays. C-000044 on every edge, opening, scaffold and lift record. C-000622 for lifts. F-24, F-47, F-48, F-65 |
| 4 | Scaffolds | C-000595 is rails first, and §5 labels it. C-000597 covers moving and access. C-000623 after a move. C-000609 and C-000047 on every scaffold step. C-000600 names swing stages and suspended platforms. F-41, F-44, F-66, F-67 |
| 5 | Lift entry and exit | New H-FP-024 with C-000625 covers both directions, and C-000630 covers the manufacturer's outside anchor. T-23 fixes C-000041 on every record. The review asked not to copy the transfer rule to scissor lifts. **The Product Owner's rule (§3) covers every lift platform, so this draft does too**, and C-000603 keeps the manufacturer's limit. F-49, F-68 to F-70, F-77 to F-79 |
| 6 | Water | Near-water, pontoon and lagoon wording added. C-000626 keeps the tie-off and sends an incomplete plan to site safety. Package 004 pairings unchanged. F-71 to F-73 |
| 7 | Ladders and electrical | C-000577 split so the landing rule is C-000627. Neither is offered for a generic ladder. C-000583 needs an installed system. Overhead lines (H-FP-019) and energized parts (new H-FP-023, C-000628) are separate. C-000584 says the ladder won't protect against shock. F-31, F-34, F-35, F-74 to F-76 |
| 8 | Scope and scenarios | The general ambiguity rule and its PR #17 attribution are gone. "Hole covers" is named. F-8, F-22, F-26, F-43 and W-2 now match §6. New N-8 and N-9. Counts recalculated |

## 13. Architect review of `5012ba5` (CHANGES) and what changed in r3

The review closed findings 3, 4 and 8 of the first review and asked for four more fixes.

| # | Finding | Change |
|---|---|---|
| 1 | Lift transfer | C-000603 now comes first, covers the exact lift, landing and tie-off method, and says to stop and use another way up. C-000625 points to the manufacturer's rule for tie-off while transferring, the Product Owner's decision of December 22, 2026 (§3). The review asked for the approved model's sequence in the crew-facing control. It differs by lift, so the control sends the crew to it and does not spell out one order. C-000630 is offered only when an outside anchor is named, never as a default. The Product Owner's rule stays: 100% tied off, hazard shown both ways, any lift type. F-49, F-68 to F-70, F-77 to F-79, F-82 to F-84, W-11 |
| 2 | Ladder to an exposed landing | C-000616 needs a guarded landing or a tie-off already connected, or another way up. C-000627 adds the option for a ladder that can't reach 3 feet. F-58, F-59, F-85, W-14 |
| 3 | Other work on a steep roof | C-000619 also shows through H-BT-017. F-81 |
| 4 | Rescue at the water | T-22 keeps the ring buoy within reach and the skiff available the whole time. C-000626 says "over or near water where someone could drown". P-000004 and the Package 004 rule are unchanged. F-54, F-71 to F-73 |
