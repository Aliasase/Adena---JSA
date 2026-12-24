> **Repository Record (AD-008 §6):** Package 010, Confined Space, r2. Engineer reconciliation of the Architect candidate (`SIL-PKG-010.md`) with the app (v1.4.7-p1) and the registries. **Approved:** Architect review of `0a421cf`: APPROVE; merged by the PO as `dcb3f67`, December 24, 2026 ("Merge PR 40 and build"). Implemented in build v1.4.8-p1 (`SIL-ENGINE-v1.4.8.md`). The text below is the approved r2, unchanged.

# SIL Package 010 — Confined Space: Reconciled, r2

The Architect's hazard, ten controls, relationships and scope are kept. The Engineer's changes and the Architect's decisions on them (review of `ad83230`, December 24, 2026: CHANGES) are in §1. The fixes made for that review are in §9. Totals: **1 new hazard, 10 new controls, no new policy, no change to the text of any existing control.**

**Scope.** The Product Owner picked "Confined space" on December 24, 2026 (01:28 UTC). Asked whether to add the wrong hazards and the missing hazards too, he said "Yes, add both" (01:35 UTC; PR #40, comment 8016271519). Both parts are in. Neither answer authorizes a merge, a build or a release.

## 1. Engineer changes and the Architect's decisions

| # | Change | Why | Architect |
|---|---|---|---|
| E-1 | The ten controls are reworded for the crew (§3). Each keeps the Architect's instruction. Controls that apply only to a permit entry start with "On a permit entry" or "Before a permit entry" | The app has no Confirm first note on a control, only on a hazard. The condition the candidate asks for has to be in the words. "Designated rescue service", "authorized" and "retrieval is unsafe or ineffective" are rule wording | Accepted with the wording in §9, findings 1 and 2 |
| E-2 | C-000684 says when a mechanical winch is required: a vertical space more than 5 feet deep. C-000685 adds "anyone feels sick or dizzy" | The first is 1926.1211(c)(2). The second is 1926.1208(d) and (e), which has entrants warn the attendant and get out at any sign of exposure | Accepted with the wording in §9, finding 1 |
| E-3 | No old control is taken off a line that shows it today. On a line that brings nothing today, the new control is used alone, without the old one that says the same thing (attendant, communication, ventilation, C-000133, C-000134) | The candidate asks for both and also for no duplicates. "Get out right away" and C-000134 side by side is one instruction twice. The full pairing is in §4 | Accepted |
| E-4 | C-000687 shows only with H-CS-001, and only on a manhole, sewer, storm drain, culvert, lift station, wet well or sump | The app can't know that an entry plan covers a system that can't be shut off. Those are the places where it happens. A tank, hopper or bin can be isolated, so C-000686 is the right instruction there | Accepted with the wording in §9, finding 2 |
| E-5 | "Explosion or fire from flammable residue" gets the same controls as "Flammable atmosphere / ignition risk" | Same fault, missed in the baseline. On steps 4, 5, 13 and 27 it brings only a fire extinguisher | Accepted |
| E-6 | "Definite" follows the words. A step that says enter, entry, inside, or work or a repair in the space is definite. A step that names the space but not going in ("Clean tank", "Remove sludge from tank", "Sandblast tank", "Pump water out of manhole") is Confirm first | The candidate asks for this on cleaning and pumping. The Engineer applied it the same way to steps 8 and 9, which can also be done from outside. "Before entry" is not going in | Accepted |
| E-7 | Entering a silo, sump, lift station, wet well or boiler is definite, like a manhole. Duct, box girder, crawl space, culvert and pits stay Confirm first, as the candidate has them | The note to 1926.1201(a) lists silos, lift stations, boilers and pump pits beside manholes. "Enter manhole" is definite and "Enter lift station" only possible would read as if the lift station were safer | Accepted |
| E-8 | On hopper, bin and silo entry, the lines for flowing material and material above are definite. Converging walls is definite on a hopper, and Confirm first on a bin or silo unless the step names a slope or narrowing. The candidate has all of them Confirm first where they aren't named | The two hopper lines are definite in the live app today, so Confirm first would weaken them. A hopper is built with sloping walls. A bin or silo may not be | Hopper and bin material flow accepted. Converging walls corrected (§9, finding 3) |
| E-9 | "Engulfment from bulk material" leaves manholes, vaults, sewers, sumps, lift stations, wet wells, culverts, ducts, crawl spaces, box girders and building pits, **unless the step names solids** (sand, sludge, grit, mud, soil or loose material). Then it shows as definite, with C-000689 | H-CS-001 is the exposure those places have by default. A solids job in one of them, such as shoveling sand out of a sump, still needs the solids line | Accepted |
| E-10 | Duplicate lines leave as listed in §5 | The candidate allows it where the line that stays carries the controls. Each pair was checked against §4: the line that stays, or the two lines together, bring every control the one that leaves brings today | Accepted |
| E-11 | On "Open manway", the vessel's own fall line stays and H-FP-003 is not added | "Fall from vessel entry point or manway" already covers the fall. It gets the approved opening controls (§4) | Accepted, with the opening controls added (§9, finding 4) |
| E-12 | On building pits, H-FP-003 is added as Confirm first | An open elevator or ride pit is a fall. It replaces the mining lines with the hazard a crew has there | Accepted |
| E-13 | On "Lockout tank before entry", "Unexpected energization" brings C-000242 and C-000686, and "Improper grounding" leaves | Same treatment as "Lockout ride before track access" in Package 009. The lockout line brings nothing by itself today | Accepted |
| E-14 | "Work in pit" with nothing else keeps the mining lines and shows the entry lines as Confirm first | It could be a mine pit. The Product Owner's rule is to keep hazards when wording is ambiguous | Accepted |

Checked with no change needed: the reused control numbers exist and keep their registry labels. The duties the candidate labels as full permit entry only (attendant, rescue, retrieval) are not claimed for every confined space. Trenches and tunnels keep their own lines. 1926.1208 was read for this check, as an extract.

## 2. New hazard

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-CS-001 | Engulfment by incoming water, sewage or other liquid | C-000686; C-000687 *(manhole, sewer, storm drain, culvert, lift station, wet well or sump)*; C-000685; C-000683; C-000684 |

Definite where the step names the flow ("Enter wet well with incoming sewage"), otherwise Confirm first (only if water, sewage or product could come in).

## 3. New controls

References stay out of crew wording. "Permit entry" means the duty is for permit-required spaces, not every confined space.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000683 | Before a permit entry, make sure the rescue team knows about the job and is ready. If someone goes down, call for rescue. Never go in after them unless you are trained, equipped and assigned to that rescue. | OSHA requirement, permit entry: 1926.1204(i), 1926.1211(a), (b) |
| C-000684 | On a permit entry, wear a full body or chest harness with the retrieval line hooked to the approved winch or fixed point outside before you go in. A mechanical winch is required where a vertical space is more than 5 feet deep. If a line would snag or wouldn't help, don't use one; have the entry rescue team set before anyone goes in. | OSHA requirement, permit entry: 1926.1211(c) |
| C-000685 | Get out right away if you are told to, the air alarm sounds, conditions turn unsafe, the blower stops, you lose contact with the attendant, or anyone feels sick or dizzy. Stay out until the space is checked and cleared. | OSHA requirement, permit entry: 1926.1208(e), 1926.1209(f); alternate procedures: 1926.1203(e)(2). Best practice beyond it: leaving on loss of the blower or contact alone |
| C-000686 | Before entry, shut off, isolate and lock out everything that feeds, empties or moves inside the space. Verify it can't start or let material or liquid in. If any of it can't be isolated, stay out unless the approved entry plan covers it. | OSHA requirement, permit entry: 1926.1204(c)(3), and (e)(1) where isolation isn't feasible |
| C-000687 | Where the flow can't be fully shut off, such as a live sewer, isolate what you can and stay out unless the approved entry plan and an early-warning system are in place. The system must watch the incoming flow the whole time and alert the people inside and the attendant in time to get out. Leave at the first warning. | OSHA requirement, permit entry: 1926.1204(e)(1)(iii) |
| C-000688 | Keep a ladder or other safe way in and out in place the whole time anyone is inside, with enough light to get out. Keep hoses, cords and material out of the opening and the way out. | OSHA requirement, permit entry: 1926.1204(d)(5), (d)(7); alternate procedures: 1926.1203(e)(2). Best practice: keeping the route clear |
| C-000689 | Stay off loose or hung-up material and out from under it. Clear it from outside where you can. Don't go where sloping or narrowing walls could trap you until that hazard is controlled. | Best practice. Controlling the physical hazard is an OSHA requirement on a permit entry: 1926.1204(c)(3) |
| C-000690 | Keep ignition sources out of the space, and use only lights and tools approved for the air in it. Don't go in until the air tests safe. | OSHA requirement, permit entry: 1926.1204(c)(4), (d)(5). Best practice: keeping out other ignition sources |
| C-000691 | Where the space needs ventilation, blow in clean air from a spot away from exhaust, aim it where people are working, and keep it running until everyone is out. Check the air before entry and while people work. | OSHA requirement: 1926.1203(e)(2) for alternate procedures, 1926.1204(c)(4) and (e) as needed on a permit entry. Best practice on other entries |
| C-000692 | On a permit entry, keep a trained attendant outside the whole time to count people in and out, stay in contact, keep others away and call for rescue. The attendant stays outside until relieved and does nothing that takes attention off the people inside. | OSHA requirement, permit entry: 1926.1204(f), 1926.1209 |

# Part A

## 4. What each line brings when picked alone

"Old" is a control from the old library, quoted in `SIL-PKG-010-ENGINEER-BASELINE.md` §5. Records the line already brings today stay unless a row says otherwise.

| Line | Controls when picked alone |
|---|---|
| Rescue difficulty | C-000683; C-000684; C-000692; C-000688; old "Establish and document rescue plan before anyone enters"; old "Have rescue equipment immediately available at entry point". On tank and vessel entry (steps 4, 5, 13), where it replaces the permit rescue line, all nine old entry controls plus C-000683, C-000684, C-000692 and C-000688 |
| Limited access and egress | C-000688; C-000684; C-000683 |
| Engulfment from bulk material | C-000686; C-000689; C-000683; C-000684 |
| Entrapment from converging walls | C-000689; C-000686; C-000688; C-000683; C-000684 |
| Engulfment from residual process material | C-000686; C-000689; C-000242; C-000243; C-000683; C-000684 |
| Stored pressure or thermal energy | C-000242; C-000243; C-000686 |
| Engulfment from material flow if chute or bin is not isolated | C-000686; C-000689; C-000242; C-000683; C-000684 |
| Stored material above that could release during entry | C-000686; C-000689; C-000242; C-000683; C-000684 |
| Poor access and egress in confined chute areas | C-000688; C-000684; C-000683 |
| Heat from process material | C-000243; the H-HW-021 controls |
| Flammable atmosphere / ignition risk | Old "Test atmosphere for oxygen, combustible gases, and toxic substances before and continuously during entry"; C-000690; C-000691; C-000685; C-000135 *(if hot work)*; old fire extinguisher line |
| Explosion or fire from flammable residue | Same as the row above |
| Toxic / hazardous atmosphere (H2S, CO, ammonia, methane) | Today's controls, plus C-000685; C-000691; C-000692; C-000683; C-000684; C-000270 |
| Oxygen deficiency or enrichment | Today's nine, plus C-000685; C-000691; C-000270 |
| Communication failure in confined space | Today's nine, plus C-000685; C-000692 |
| Rescue difficulty in permit-required confined space, where it still shows (step 27) | Today's nine, plus C-000683; C-000684; C-000692 |
| Oxygen deficiency or toxic atmosphere inside vessel, where it still shows (step 27) | Today's controls, plus C-000685; C-000691; C-000270 |
| Fall from vessel entry point or manway, on "Open manway" | Today's controls, plus C-000113, C-000551 and C-000554; C-000552 and C-000553 *(if a cover is used)*; C-000559 with C-000039 already there |
| Unexpected energization, on a tank or vessel lockout | C-000242; C-000686 |

These pairings apply on the steps in this package. The same old lines on other work are not changed.

# Part B

## 5. Lines that leave, and what stays in their place

| Where | Leaves | Stays |
|---|---|---|
| Tank or vessel entry (steps 4, 5, 13) | "Oxygen deficiency or toxic atmosphere inside vessel" | "Oxygen deficiency or enrichment" and "Toxic / hazardous atmosphere" |
| Same | "Rescue difficulty in permit-required confined space" | "Rescue difficulty", with the nine old entry controls the other line brings today |
| Same | "Engulfment from bulk material" | "Engulfment from residual process material" |
| Hopper, bin and silo entry | "Limited access and egress"; "Engulfment from bulk material" | "Poor access and egress in confined chute areas"; "Engulfment from material flow…" |
| Removing sludge or other contents from a tank, and removing a manhole cover | The nine demolition lines | Entry and opening lines. "Demolish tank" keeps the demolition lines |
| Blasting a tank or vessel | The nine mining lines | H-BT-019 (noise), H-HW-029 (flying particles), H-DF-017 (silica, Confirm first: only if the blast media or the coating contains silica) |
| Elevator, ride, escalator, sump, pump and valve pits | The nine mining lines | Entry lines (Confirm first), H-FP-003 (Confirm first) |
| Tripod at a manhole or other space | Seven housekeeping lines, and the pull lines H-RH-023 and H-RH-060 | "Rescue difficulty", H-FP-003. "Pull pipe with winch" keeps the pull lines |
| Tank or vessel lockout with no other electrical work | "Improper grounding" | "Electrical shock" |

"Work in gravel pit", "Work in pit" and work at a mine or quarry keep the mining lines.

## 6. What each step shows

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

**Entry lines:** "Oxygen deficiency or enrichment", "Toxic / hazardous atmosphere", "Flammable atmosphere / ignition risk", "Limited access and egress", "Rescue difficulty", "Communication failure in confined space", and H-HW-021. "Entrapment from converging walls" goes with them as CF (only if the walls or floor slope or narrow), and is definite where the step says so.

| # | Step | Shows | Must not show |
|---|---|---|---|
| 1 | Confined space entry | Entry lines; bulk material (CF, only if it holds loose material); H-CS-001 (CF) | |
| 2 | Enter manhole | Entry lines; H-CS-001 (CF) | Bulk material |
| 3 | Enter vault | Same as step 2 | Bulk material |
| 4 | Enter tank | Entry lines; vessel lines; H-CS-001 (CF) | Duplicates in §5 |
| 5 | Enter vessel | Same as step 4 | Duplicates in §5 |
| 6 | Clean tank | Entry lines (CF, only if someone goes inside); bulk material (CF); H-CS-001 (CF) | |
| 7 | Inspect inside of tank | Entry lines; bulk material (CF); H-CS-001 (CF) | |
| 8 | Remove sludge from tank | Same as step 6 | Demolition lines |
| 9 | Sandblast tank | Same as step 6, with H-BT-019, H-HW-029, and H-DF-017 (CF) | Mining lines |
| 10 | Paint inside tank | Same as step 7, with the painting lines as today | |
| 11 | Weld inside tank | Same as step 7, with the hot work lines as today | |
| 12 | Grind inside tank | Same as step 7, with the grinding lines as today | |
| 13 | Repair agitator in tank | Same as step 4, with the maintenance lines as today | Duplicates in §5 |
| 14 | Pull cable in manhole | Same as step 2, with the material handling lines as today | Bulk material |
| 15 | Pump water out of manhole | Entry lines (CF, only if someone goes inside); H-CS-001 (CF); H-FP-003 (CF, only if the cover is off); pump lines as today | Bulk material |
| 16 | Enter hopper | Hopper lines as today; entry lines; converging walls, definite | Duplicates in §5 |
| 17 | Shovel material out of hopper | Same as step 16, with entry lines CF (only if someone goes inside) | Duplicates in §5 |
| 18 | Enter silo | Entry lines; material flow, material above, poor access; converging walls (CF, only if the walls or floor slope or narrow) | Duplicates in §5 |
| 19 | Enter sump | Same as step 2 | Bulk material, mining lines |
| 20 | Enter lift station | Same as step 2 | Bulk material |
| 21 | Work in crawl space | Entry lines (CF, only if it is a confined space) | Bulk material |
| 22 | Work inside duct | Same as step 21 | Bulk material |
| 23 | Work inside box girder | Same as step 21 | Bulk material |
| 24 | Work in elevator pit | Entry lines (CF, only if it is a confined space); H-CS-001 (CF); H-FP-003 (CF, only if the pit edge is open) | Mining lines, bulk material |
| 25 | Install ride equipment in pit | Same as step 24 | Mining lines, bulk material |
| 26 | Remove manhole cover | H-FP-003; "Toxic / hazardous atmosphere"; the other entry lines (CF, only if someone goes inside) | Demolition lines, bulk material |
| 27 | Open manway | Vessel lines as today, with the opening and stored energy controls in §4. The permit rescue line and H-HW-021 are CF (only if someone goes inside) | |
| 28 | Test air before entry | Oxygen, toxic and flammable atmosphere lines (CF, only if it is for a confined space) | |
| 29 | Set up blower at manhole | Oxygen, toxic and flammable atmosphere lines; H-FP-003 (CF, only if the cover is off); the other entry lines (CF, only if someone goes inside) | Bulk material |
| 30 | Set up tripod and winch at manhole | "Rescue difficulty"; H-FP-003 (CF, as step 29); the other entry lines (CF, only if someone goes inside) | Housekeeping lines, pull lines, bulk material |
| 31 | Lockout tank before entry | Electrical lines as today; "Stored pressure or thermal energy"; entry lines (CF, only if someone goes inside) | "Improper grounding" |
| 32 | Blind lines before entry | "Stored pressure or thermal energy" with C-000242, C-000243 and C-000686; toxic atmosphere (CF, only if the line held a hazardous product) | |
| 33 | Attendant at confined space | "Rescue difficulty", "Communication failure", toxic atmosphere; the other entry lines (CF, only if someone goes inside) | |
| 34 | Close out confined space permit | "Communication failure" (count everyone out); H-FP-003 (CF, only if the opening is not closed yet); the other entry lines (CF, only if someone is still inside) | |
| 35 | Set tank | Entry lines (CF, only if someone goes inside), and today's lifting lines when a crane is named | |
| 36 | Install manhole | Same as step 35, with H-FP-003 (CF, only if the opening is uncovered) | Bulk material |

**The same reading covers:** "Hole watch" (as step 33, all CF, only if it is a confined space watch), "Work inside boiler" (as step 2, with H-CS-001 CF), "Work in wet well" (as step 20), "Enter culvert" and "Enter storm drain" (as step 21, with H-CS-001 CF), "Set precast vault" (as step 36), "Enter bin" (as step 16, with converging walls CF), and "Install vapor barrier in crawl space" (as step 21).

**Bulk material, where the table says it must not show:** that holds for the step as written. The same space with solids named, such as "Shovel sand out of sump", shows it as definite (E-9).

**No entry lines on work that is plainly outside:** "Paint outside tank", "Replace tank nameplate", "Install duct", "Work in boiler room", "Cut vapor barrier outside". These read as ordinary work.

## 7. Checks for the build

The 36 steps, the wordings under the §6 table, every line in §4 picked alone, plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard or control | Does not |
|---|---|
| Enter manhole (entry lines, definite) | Install manhole cover (entry lines, definite; H-FP-003 shows) |
| Enter silo (material flow, definite) | Set tank (entry lines, definite; they show as CF) |
| Work inside duct (entry lines, CF) | Install duct (entry lines) |
| Work in gravel pit (mining lines) | Work in elevator pit (mining lines) |
| Blast rock in quarry (mining lines) | Sandblast tank (mining lines) |
| Demolish concrete wall (demolition lines) | Remove sludge from tank (demolition lines) |
| Remove manhole cover (H-FP-003) | Replace tank nameplate (H-FP-003, entry lines) |
| Test air before entry (atmosphere lines) | Test air compressor (atmosphere lines) |
| Pull pipe with winch (pull lines) | Set up tripod and winch at manhole (pull lines) |
| Enter wet well with incoming sewage, liquid line alone (H-CS-001 definite, C-000686 and C-000687) | Enter dry hopper with loose material (H-CS-001, C-000687) |
| Enter hopper (converging walls, definite) | Enter silo (converging walls, definite; it shows as CF) |
| Enter silo with sloped floor (converging walls, definite) | Enter tank (converging walls, definite; it shows as CF) |
| Open manway, fall line alone (C-000113, C-000551, C-000554) | Enter silo ("Fall from vessel entry point or manway") |
| Open manway, stored energy alone (C-000242, C-000243) | Enter manhole ("Stored pressure or thermal energy") |
| Blind lines before entry, stored energy alone (C-000242, C-000243, C-000686) | Blind lines before entry ("Rescue difficulty", "Limited access and egress") |
| Enter dry hopper with loose material (material flow) | Enter wet well with incoming sewage (bulk material) |
| Shovel sand out of sump (bulk material, definite, C-000689) | Enter lift station (bulk material) |
| Enter tank with agitator (agitator line, C-000686) | Paint outside tank (agitator line, entry lines) |
| Attendant at confined space ("Rescue difficulty", definite) | Close out confined space permit ("Rescue difficulty", definite; it shows as CF) |
| Work in crawl space (entry lines, CF) | Cut vapor barrier outside (entry lines) |
| Enter manhole, rescue alone (C-000683, C-000684) | Enter manhole, access alone (the two old rescue lines) |
| Enter tank, rescue alone (the nine old entry controls and C-000683) | Enter manhole, rescue alone (old "Force ventilate continuously during manned entry") |
| Weld inside tank, flammable atmosphere alone (C-000135) | Enter manhole, flammable atmosphere alone (C-000135) |
| Dig trench (excavation lines) | Dig trench (entry lines) |

On the 36 steps, every line in §4 must bring its controls when picked alone. Old lines from other trades that bring none (P8-U2, P9-U2, P10-U2) are not part of this package. All existing suites must keep passing. If an approved check would have to change, the Engineer stops and brings it to the Architect first. Saved and signed JSAs are not changed.

## 8. Still open

- **P10-U1:** 1910.146, ANSI/ASSP Z117.1, NFPA 350, API 2015, MSHA rules other than 30 CFR 56.16002, and owner procedures have not been read. No control cites them, and Subpart AA is not claimed on a mine site or on general industry work.
- **P10-U2:** gaps seen while mapping and left out: "Sandblast steel", lifting lines on "Set tank", tanks on trucks, strain from heavy manhole covers, and other trades' lines that bring no control by themselves.

**Wording rounds.** The Engineer is working to one round of wording fixes, then logging odd phrasings. That is a working approach here, not a Product Owner decision for Package 010.

## 9. Architect review of `ad83230` (CHANGES): what was done

| Finding | Done |
|---|---|
| 1. C-000684 and C-000685 | C-000684 names a full body or chest harness and the approved winch or fixed point. The 5 foot depth is for a vertical space, not any drop. An unsuitable line isn't used, and the entry rescue team is set instead. C-000685 adds being told to get out and conditions turning unsafe |
| 2. C-000686, C-000687 and H-CS-001 | Isolation stays the default. C-000686 says to stay out if something can't be isolated, unless the approved entry plan covers it. C-000687 says to isolate what can be isolated, and that the early-warning system watches the flow the whole time and alerts the people inside and the attendant. The liquid line is tested alone on the wet well and against the hopper (§7) |
| 3. Silo | Converging walls is Confirm first on a silo unless the step names a slope or narrowing. The Engineer applied the same to a bin. A hopper stays definite. Material flow and material above stay definite on all three. Two pairs added |
| 4. Open manway and Blind lines | The fall line on "Open manway" brings C-000113, C-000551, C-000554 and C-000559, with C-000552 and C-000553 if a cover is used. C-000242 and C-000243 stay on the stored energy line. Standalone checks added for both steps, and "Blind lines before entry" shows no line that says someone goes in |
