> **Repository Record (AD-008 §6):** Package 007, Formwork, r2. Engineer reconciliation of the Architect candidate (`SIL-PKG-007.md`) with the app (v1.4.4-p1) and the registries. **Approved:** Architect review of `1c5c0cd`: APPROVE; merged by the PO as `9658587`, December 22, 2026 ("Merge PR 28 and build"). Implemented in build v1.4.5-p1 (`SIL-ENGINE-v1.4.5.md`). The text below is the approved r2, unchanged.

# SIL Package 007 — Formwork: Reconciled, r2

The Architect's hazards, controls, classifications and scope are kept. The Engineer's changes and the Architect's decisions on them (review of `b39b49a`, December 22, 2026: CHANGES) are in §1. The fixes made for that review are in §7. Totals: **5 new hazards, 13 new controls, no new policy, no change to the text of any approved control.**

## 1. Engineer changes and the Architect's decisions

| # | Change | Why | Architect |
|---|---|---|---|
| E-1 | C-000649 reads "Don't strip forms or shores until the person in charge confirms the concrete is strong enough under the plan or strength tests. Follow the approved stripping sequence." It is left off when the step says slab on grade | "Forms or shores that support concrete" can be read as decks only. 1926.703(e)(1) also covers wall, column and footing forms, and exempts only slabs on grade and slip forms | Accepted. The slab on grade exception covers those forms only, and the stripping sequence stays |
| E-2 | H-FW-003 reads "Cuts, punctures, eye injuries or trips from nails, splinters, stakes and form tie ends". It carries the eye protection: C-000054, and C-000055 when stripping. H-BT-029 is not used | H-BT-029 reads "Flying fragments, or a drift pin ejected when struck", and its other controls are about pins and striking tools | Accepted. C-000055 widened to any stripping where fragments can reach the face |
| E-3 | On H-BT-030, formwork steps offer C-000656 only | C-000079 and C-000377 are about holding and setting pins and anchors | Accepted for ordinary hammering. Powered tool controls stay when the tool is named |
| E-4 | C-000003 is not used | It reads "while plies are drawn together", which is steel wording. C-000376 covers hand placement | Accepted, with hand clearance added to C-000652 (§7, finding 1) |
| E-5 | C-000555 is not used. C-000556 stays | C-000555 opens with skylights and smoke domes. C-000556 says to secure each deck panel before anyone walks on it | Accepted, with the incomplete deck covered (§7, finding 2) |
| E-6 | On pour steps (28, 29), H-FW-001 offers C-000647. C-000648 is added only when a deck or elevated slab is named, and C-000645 is not offered | The braces are already set by then, and C-000647 checks them. C-000648 is about loading a deck, not filling a wall form | Accepted, with C-000647 reworded (§7, finding 3) |
| E-7 | Wall and column forms show H-BT-017, H-BT-018 and H-FP-009 with C-000586 as Confirm first | The candidate names the fall line. The app shows a dropped object line on column forms today, and the Product Owner's rule is to keep hazards when wording is unclear. C-000586 already says never climb formwork, which is what happened in the British Columbia fatality | Accepted. Definite at a stated height, absent at ground level, and each note states its own condition |
| E-8 | "Drive form stakes" also shows the old library line "Underground utility strike (gas, electric, water, communications)" as Confirm first | Stakes go into the ground. It reuses a line and controls the app already has | Accepted |
| E-9 | "Install blockouts" and "Apply form release" are added as steps 31 and 32 | The candidate covers both, and neither was numbered | Accepted |
| E-10 | "Place concrete in wall forms" keeps every pour line it has today, including jackhammer vibration | That line shows on every pour, and general pours are out of scope. Logged as P7-U2 | Refused. The line leaves this formwork pour (§7, finding 4) |

The Architect also decided two results of the candidate:

- **Oil forms** keeps the old "Flammable liquid and vapor hazard" line as Confirm first ("only if the form-release product is flammable; check its SDS"). It is definite when the step states a flammable product.
- **Install shoring / Remove shoring** show the deck lines and the trench lines, both as Confirm first, with separate notes. A step that names a trench or a deck gets only its own set. "Footing forms" alone leaves the trench lines as Confirm first, and a named excavation keeps them definite.

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-FW-001 | Forms or shores giving way under material or wet concrete | C-000647 *(if concrete is poured)*; C-000648 *(if a deck, elevated slab or shoring is named)* |
| H-FW-002 | Struck by or crushed by a form panel, shore or plywood that shifts, tips or comes loose | C-000651 *(if forms or shores are stripped or removed)*; C-000652; C-000657 *(if forms or lumber are stacked or stored)* |
| H-FW-003 | Cuts, punctures, eye injuries or trips from nails, splinters, stakes and form tie ends | C-000653 *(if forms are stripped, cleaned or stacked, or nails are pulled)*; C-000654; C-000054 *(if nails or stakes are driven or pulled, ties are broken, or forms are stripped)*; C-000055 *(if fragments can reach the face, including overhead stripping)* |
| H-FW-004 | Back or shoulder strain from lifting, carrying or positioning forms and lumber | C-000655 |
| H-FW-005 | Skin, eye or breathing exposure to form-release products | C-000334; C-000335; C-000331 *(if sprayed or splashed)*; C-000336 *(if sprayed or indoors)*; C-000337 |

## 3. New controls

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000645 | Set braces, ties and anchors as shown in the formwork plan. Secure upright forms before letting go. | OSHA requirement: 1926.703(a)(1). Securing before letting go: best practice |
| C-000646 | Set shores on solid bearing; seat and secure the tops and bases, and brace as planned. Don't use damaged shores. | OSHA requirement: 1926.703(b)(1) to (b)(6) |
| C-000647 | Before the pour, check forms and shoring and confirm braces and ties are in place. Follow the planned pour rate and sequence. Watch for movement, and check again immediately after. Stop the pour, clear the area and report any bulging, shifting or failing support. | OSHA requirement: 1926.703(a)(1) for forms braced and maintained to carry the load; (b)(3), (b)(4) for shoring checks. Pour rate and sequence, and stop, clear and report: best practice |
| C-000648 | Don't load a deck or new concrete until its load capacity is confirmed. Keep materials within the approved load and placement limits. | OSHA requirement: 1926.703(a)(1), 1926.701(a) |
| C-000649 | Don't strip forms or shores until the person in charge confirms the concrete is strong enough under the plan or strength tests. Follow the approved stripping sequence. | OSHA requirement: 1926.703(e)(1). Sequence: best practice |
| C-000650 | Install required reshores as forms and shores come out. Leave reshores until the concrete can safely carry the loads. | OSHA requirement: 1926.703(b)(10), (e)(2) |
| C-000651 | Support each piece before removing its last tie, brace or fastener. Lower it under control; never let it drop. | Best practice |
| C-000652 | Stay out of the path of moving or falling forms; keep others clear and never stand beneath pieces being stripped. Keep hands and feet out from between moving forms. | Best practice |
| C-000653 | Clear scrap and nail-studded lumber from work areas and walkways. Pull all nails from used lumber before stacking it. | OSHA requirement: 1926.25(a), 1926.250(b)(8)(i) |
| C-000654 | Wear gloves and protective footwear suited to sharp edges and protruding nails. | OSHA requirement, hazard-based: 1926.95(a). P-000001 still governs work with steel |
| C-000655 | Use a handling aid or get help with heavy or awkward pieces; agree on the carry and keep the route clear. Stop if wind makes a panel hard to control. | Best practice |
| C-000656 | Keep hands out of the hammer's strike path when driving stakes or nails. | Best practice |
| C-000657 | Stack forms and lumber on solid, level supports and secure them against sliding, tipping or wind. | OSHA requirement for stacked material and lumber: 1926.250(a)(1), (b)(8)(ii), (iii). Wind: best practice |

Added to an approved hazard: **H-BT-013** offers, on formwork steps, C-000645 *(if forms are set, braced, tied, plumbed or aligned)*, C-000646 *(if shoring or deck forms are set)*, C-000649 *(if forms or shores are stripped or removed, not slab on grade)*, C-000650 *(if reshores are named, or deck forms or deck shoring come out)* and C-000031 *(if bracing is named, forms are plumbed or aligned, or forms or shores come out)*. Its steel erection, demolition and rebar controls don't show on a step that is only formwork.

Two old library lines are reused with only the old controls that fit:

- **"Flammable liquid and vapor hazard"** on steps 26 and 32 offers "Control all ignition sources if working with flammable chemicals". H-FW-005 already covers the SDS, gloves, splash and ventilation.
- **"Underground utility strike (gas, electric, water, communications)"** on step 10 offers "Call 811 and verify all utilities located before any digging".

## 4. What each step shows

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition. **Falls (CF)** means H-BT-017 with C-000039, C-000042 and C-000044 (only if someone could fall to a lower level), H-BT-018 with C-000047 (only if people work below), and H-FP-009 with C-000586 (only if the crew works up on the forms). They are definite when the step states a height, and don't show when it puts the crew at ground level. **Deck edge** means H-FP-001 with C-000039, C-000557 and C-000556, and H-BT-018 with C-000047 and C-000609, both definite, plus **deck gaps**. **Deck gaps** means H-FP-003 with C-000551, C-000556 and C-000039 for open bays and gaps in the deck, Confirm first unless the step names an opening or gap.

Crane, rigging, scaffold, lift, ladder, saw, nail gun and trench lines stay as they are today wherever the step names that work.

| # | Step | Shows | Must not show |
|---|---|---|---|
| 1 | Set wall forms | H-BT-013, H-FW-002, H-FW-004, H-BT-001; falls (CF) | |
| 2 | Brace wall forms | H-BT-013 with C-000031, H-FW-002, H-BT-001; falls (CF) | |
| 3 | Plumb and align wall forms | H-BT-013 with C-000645 and C-000031, H-FW-002, H-BT-001; falls (CF) | |
| 4 | Install form ties | H-BT-013, H-BT-001, H-FW-003; falls (CF) | |
| 5 | Set wall forms with crane | Crane and rigging lines, including H-BT-015 with C-000472; H-BT-013, H-FW-002; falls (CF) | |
| 6 | Set column forms | Same as step 1 | Structural steel and leading edge lines |
| 7 | Set footing forms | H-BT-013, H-FW-003, H-FW-004, H-BT-001; trench lines (CF; definite if an excavation or trench is named) | Pump hose, wet cement, silica, jackhammer |
| 8 | Set edge forms | H-BT-013, H-FW-003, H-FW-004, H-BT-001; H-FP-001 (CF) | |
| 9 | Install slab edge forms | Same as step 8. H-FP-001 is definite when an elevated deck or floor is named | Pump hose, wet cement, silica, jackhammer |
| 10 | Drive form stakes | H-FW-003, H-BT-030 with C-000656; underground utility strike (CF) | |
| 11 | Install shoring | H-BT-013, H-FW-002, H-FW-004 (CF, deck); trench lines (CF, trench) | |
| 12 | Install shoring under deck | H-BT-013 with C-000646, H-FW-002, H-FW-004, H-BT-001 | Trench lines |
| 13 | Set shores under beam | Same as step 12 | Structural steel and leading edge lines |
| 14 | Install deck forms | H-BT-013 with C-000646, H-FW-002, H-FW-004, H-BT-001; deck edge; H-FW-001 (CF) | |
| 15 | Set stringers and joists | Same as step 14 | "Struck-by from overhead steel" |
| 16 | Lay plywood on deck forms | H-FW-001 with C-000648, H-FW-002, H-FW-004; deck edge | |
| 17 | Install reshores | H-BT-013 with C-000646 and C-000650, H-FW-002, H-FW-004 | Trench lines |
| 18 | Strip wall forms | H-BT-013 with C-000649, H-FW-002 with C-000651, H-FW-003, H-FW-004; falls (CF) | |
| 19 | Strip column forms | Same as step 18 | Structural steel and leading edge lines |
| 20 | Strip deck forms | H-BT-013 with C-000649 and C-000650, H-FW-002 with C-000651, H-FW-003 with C-000055, H-FW-004; H-FP-001 (CF), H-BT-018 (CF), deck gaps | |
| 21 | Remove forms | Same as step 18 | Demolition lines |
| 22 | Remove shoring | H-BT-013 with C-000649 and C-000650, H-FW-002, H-FW-004 (CF, deck); trench lines (CF, trench) | Demolition lines |
| 23 | Pull nails from form lumber | H-FW-003 | |
| 24 | Clean and stack forms | H-FW-002 with C-000657, H-FW-003, H-FW-004 | |
| 25 | Carry form panels | H-FW-004, H-FW-002, H-FW-003 | Electrical lines |
| 26 | Oil forms | H-FW-005; H-DF-021 with C-000065; flammable liquid and vapor (CF; definite if a flammable product is stated) | Old chemical lines that H-FW-005 replaces |
| 27 | Cut plywood for forms | Saw, dust, noise and eye lines, as today | |
| 28 | Watch forms during pour | H-FW-001 with C-000647, H-DF-022 | |
| 29 | Place concrete in wall forms | H-FW-001 with C-000647; pour lines, as today | Jackhammer vibration, unless a jackhammer is named |
| 30 | Strip forms from scaffold | Step 18, with the scaffold lines in place of the falls (CF) | |
| 31 | Install blockouts | H-BT-001, H-FW-003 | Electrical, wet cement, silica and jackhammer lines |
| 32 | Apply form release | Same as step 26 | |

The ordinary names count as the same work: forms, formwork, form panels, shores, shoring, reshores. So do set, install, build and erect, and strip, remove and pull.

H-RB-001 with C-000631 shows when the step also names rebar or dowels. Any other formwork step shows H-FP-003 when it names an opening.

**Fall height.** C-000039 (P-000003, 6 feet or lower where required) applies on forms and decks. No line suggests the forms, ties or shoring as an anchor.

## 5. Checks for the build

The 32 steps above, plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard | Does not |
|---|---|
| Install trench shoring (trench lines, definite) | Install shoring under deck (trench lines) |
| Demo old wall (demolition lines) | Remove wall forms (demolition lines) |
| Set steel column with crane (steel erection lines) | Set column forms (steel erection lines) |
| Pour footing (wet cement) | Set footing forms (wet cement) |
| Install electrical panel (electrical lines) | Carry form panels (electrical lines) |
| Apply lockout (lockout lines, as today) | Install blockouts (electrical lines) |
| Install slab edge forms on elevated deck (H-FP-001, definite) | Strip slab on grade forms (C-000649) |
| Install deck forms (H-FP-001; H-FP-003 as CF) | Clean and stack forms (H-FP-001, H-FP-003) |
| Oil forms with flammable release agent (flammable line, definite) | Oil forms (flammable line, definite; it shows as CF) |
| Set footing forms in excavation (trench lines, definite) | Set footing forms (trench lines, definite; they show as CF) |
| Jackhammer concrete (jackhammer vibration) | Place concrete in wall forms (jackhammer vibration) |

All existing suites must keep passing. If an approved check would have to change, the Engineer stops and brings it to the Architect first.

## 6. Still open

- **P7-U1:** ACI 347 and ANSI/ASSP A10.9 have not been read. Controls labeled best practice rest on field practice and the incident reports in `SIL-PKG-007-ENGINEER-BASELINE.md` §5.
- **P7-U2:** jackhammer vibration shows on every concrete pour. It comes from the old library. This package removes it from a formwork pour only (step 29). Other pours stay open.
- OSHA text was read through a tool that returns extracts. 1926.250(a)(1), (b)(8), 1926.95(a) and 1926.152(f) were added for this package. The Engineer has not read 1926.96, 1926.102 or 1926.59 for this package.
- Out: shoring and formwork design, slip and jump forms, trench shoring design, tilt-up and masonry bracing, post-tensioning, and concrete pours in general.

**Wording rounds.** The Engineer is working to one round of wording fixes, then logging odd phrasings. That is a working approach here, not a Product Owner decision for Package 007.

## 7. Architect review of `b39b49a` (CHANGES): what was done

| Finding | Done |
|---|---|
| 1. Hand clearance, and bracing while plumbing | "Keep hands and feet out from between moving forms" is added to C-000652 word for word. Step 3 shows C-000645 and C-000031 |
| 2. Incomplete deck | Steps 14, 15, 16 and 20 show H-FP-003 with C-000551, C-000556 and C-000039, Confirm first unless an opening or gap is named. Ground-level handling gets no fall line |
| 3. Pour rate, braces and ties; form release fire line | C-000647 now covers braces and ties, and "Follow the planned pour rate and sequence". Stop, clear and report stay. Steps 26 and 32 show the flammable line as Confirm first with its ignition control, and it is in the checks (§5). Basis read: 1926.152(f)(1) to (f)(3) |
| 4. Jackhammer vibration on step 29 | Removed there unless a jackhammer is named. P7-U2 stays open for other pours |
