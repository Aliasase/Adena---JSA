> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 015, Demolition. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 015 — Demolition: Engineer Baseline

**Prepared:** December 27, 2026 (UTC) · **App checked:** v1.5.2-p1 (`0f69b6a`)
**Scope:** On December 27, 2026 (19:23 UTC), after Package 014, the Product Owner answered "Start demolition" to a post that suggested demolition next, said it could also clear up the wrong demolition hazards on "Remove trees", and said "A yes starts the planning only, and the merge, build and release each get their own yes." His pick does not authorize a merge, a build or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. The written engineering survey, demolition engineering, abatement programs, exposure monitoring, blood testing and crane ball limits stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).
- PO Decision 003 §1 and P-000002: ANSI A4 cut-resistant gloves for **all** demolition.
- PO Decision 003 §2: demolition is read from demo, demolish, demolition, tear out, gut, wreck, selective demolition and dismantle structure. **"Ordinary equipment or component removal shall not automatically establish demolition."**
- The HIGH RISK banner stays as it is (December 25, 2026).
- Slings and straps never go on or around forks. Use a lifting lug or an approved attachment.

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. If wording findings keep coming after that round, the choice goes back to him early.

## 2. What the app shows today

510 demolition, removal, debris and preparation wordings were run through the live app.

### Part A — Steps that show nothing

| Group | Steps |
|---|---|
| Taking down walls and ceilings | 1 Take down wall; 2 Knock out wall; 3 Take down ceiling |
| Interiors and floors | 4 Gut interior; 5 Take out cabinets; 6 Rip out carpet; 7 Rip up floor; 8 Scrape floor |
| Whole structures and steel | 9 Knock down building; 10 Take down steel; 11 Disassemble equipment |
| Outside | 12 Tear up asphalt; 13 Tear up sidewalk; 14 Take down sign |
| Utilities | 15 Shut off utilities; 16 Cap utilities |
| Supporting it | 17 Shore wall; 18 Brace wall |
| Dust and debris | 19 Set up dust containment; 20 Load scrap; 21 Swap dumpster; 22 De-nail lumber |

"Knock down wall", "Take out wall", "Wreck building", "Raze building", "Deconstruct building", "Disassemble structure", "Disassemble steel", "Strip walls", "Isolate utilities", "Cap lines", "Shut off water", "Shut off gas", "Scan wall", "Shore ceiling", "Install temporary walls", "Install temporary protection", "Control dust", "Spray water for dust", "Sort scrap" and "Asbestos abatement" also show nothing.

### Part B — Steps that show something

"No controls" means the line brings none when a crew picks it alone. "The nine" and "the fourteen" are the two old demolition lists in §3.

| # | Step | Today |
|---|---|---|
| 23 | Demolition; Demo wall; Demo ceiling; Demo floor; Demo cabinets; Demo tile; Demolish building; Selective demolition; Tear out wall | The fourteen. Four of its lines say the same thing as another line in it. Six bring no controls. The same list for one cabinet and for a whole building |
| 24 | Remove wall; Remove ceiling; Remove flooring; Remove tile; Remove cabinets; Tear down building | The nine. Three bring no controls |
| 25 | Remove load bearing wall | The nine. **The only lines on the structure coming down bring vehicle controls or none** |
| 26 | Demo drywall; Remove drywall; Remove ceiling grid | The fourteen or the nine, plus seven drywall finishing lines (stilts, joint compound sanding) |
| 27 | Rip out drywall; Strip drywall | Only the seven drywall finishing lines |
| 28 | Remove windows; Remove doors; Remove storefront | The nine, plus the fall through the opening, which fits. Nothing on broken glass |
| 29 | Take out window; Take out door | The fall through the opening only |
| 30 | Demo concrete; Break out slab; Demo block wall; Demo brick wall | 23 lines, eight with no controls, wet cement burns among them |
| 31 | Break concrete; Bust up concrete; Tear up concrete; Chip concrete | Nine concrete lines. Nothing on rebar, or on lines buried in or under the slab |
| 32 | Knock down block wall; Knock out block | The same nine concrete lines. **Nothing on the wall falling** |
| 33 | Jackhammer concrete; Run jackhammer | 13 lines, four with no controls. Nothing on hitting a live line |
| 34 | Demo footing; Remove foundation | 36 and 20 lines, a concrete pump hose among them |
| 35 | Saw cut slab for demo; Cut concrete with demo saw | 29 lines, ten with no controls |
| 36 | Demo with excavator; Demolish building with excavator; Demo with skid steer | The fourteen plus nine machine lines. "Tip-over" brings no controls. Nothing on the floor failing under the machine |
| 37 | Break concrete with hoe ram | The nine concrete lines. **Nothing on the machine** |
| 38 | Hammer concrete with excavator | The machine lines, but also **wrong:** a hand struck by a hammer, a concrete pump hose |
| 39 | Demo roof; Demo stairs; Demo mezzanine; Demo skylight | A fall line that fits, plus the fourteen |
| 40 | Demo structural steel; Demo steel; Remove steel beams; Remove columns | Steel and collapse lines that fit, plus the fourteen or the nine |
| 41 | Dismantle steel structure; Dismantle structure | The nine or the fourteen. Nothing on a fall or a cut piece swinging |
| 42 | Remove equipment; Dismantle equipment; Dismantle machine; Demo equipment; Remove HVAC unit | The nine or the fourteen. **Nothing on power, stored energy or the piece coming free**. "Remove old equipment" shows only the last of these |
| 43 | Demo tank; Remove tank; Dismantle tank | The demolition list plus the entry lines |
| 44 | Demo electrical; Demo panel | Electrical lines that fit, plus the fourteen |
| 45 | Demo wiring; Demo lights; Remove light fixtures; Remove wire | The fourteen or the nine. **Nothing on shock** |
| 46 | Demo plumbing; Demo pipe | The fourteen, all with controls (Package 011). Nothing on pressure left in the line (P11-U3) |
| 47 | Cut and cap gas line; Cut and cap water line; Cut and cap utilities | Two lines on the cut piece. **Nothing on gas, pressure or a live line** |
| 48 | Disconnect utilities; Verify utilities are disconnected | Eight electrical lines, two with no controls on the second step. Nothing on gas, water or steam |
| 49 | Cut opening in wall; Cut opening in floor; Cut hole in floor; Cut hole in wall; Make opening in wall | One to three lines, on the fall and the cut piece. Nothing on hidden lines, dust, or cutting something that holds the building up |
| 50 | Load debris; Haul debris; Clean up debris; Throw debris into dumpster; Drop debris | Seven housekeeping lines, three with no controls. **Nothing on debris landing on somebody,** cuts or lifting. The line on nails and rebar is one of the three |
| 51 | Drop debris through floor opening | The same seven, plus the fall through the opening |
| 52 | Haul demo debris; Load demo debris; Remove demo debris; Clean up after demo | **Wrong:** the fourteen on top of the seven. The cleanup reads as the wrecking |
| 53 | Install debris chute; Use debris chute | 17 lines, ten of them for a bulk material chute or hopper: engulfment, confined space, process chemicals. Two of the ten could fit, being struck by material falling through it and falling into it |
| 54 | Set up demo area; Barricade demo area; Walk demo area; Inspect structure before demolition | **Wrong:** the fourteen, as if the wrecking were under way |
| 55 | Shore wall before demo | The fourteen. Nothing on the shore itself |
| 56 | Install shoring for demolition; Install temporary shoring | **Wrong:** trench lines, cave-in and soil type among them |
| 57 | Remove asbestos; Remove lead paint; Remove mold | The nine, with eight painting lines on lead paint. **The lead and asbestos line brings no controls, even here** |
| 58 | Remove trees; Remove stumps; Remove brush | **Wrong:** the nine. "Remove trees" also shows the approved tree lines, which fit |
| 59 | Remove trash; Remove snow; Remove water; Remove dirt; Remove tools; Remove tarp; Remove cones; Remove barricades; Remove temporary fence | **Wrong:** the nine |
| 60 | Remove screws; Remove clips; Remove shims; Remove wheels; Remove hose; Remove chains; Remove straps; Remove stakes | **Wrong:** the nine |
| 61 | Remove caution tape | **Wrong:** the nine plus the seven drywall lines |
| 62 | Demobilize; Demobilize equipment | **Wrong:** the fourteen, because the word starts with "demo" |

"Torch cut steel", "Torch cut beams", "Remove pipe", "Remove conduit", "Remove ductwork", "Remove motor", "Remove guards", "Remove lockout", "Remove formwork", "Remove scaffold", "Remove temporary bracing", "Remove handrail", "Cover floor openings", "Clear trees" and "Core drill slab" show lines approved in earlier packages. They are not reopened.

## 3. Cause

Two old library lists cover demolition.

- **The nine** come from "demo", "demolition", "remove", "tear out", "break out", "dismantle", "strip out" and "tear down". **"Remove" and "dismantle" stand alone in that list, so any removal reads as demolition.** That conflicts with PO Decision 003 §2.
- **The fourteen** are the nine plus five lines from a second list that knows "demo", "demolition", "tear out" and "dismantle structure". Four of the five repeat a line already in the nine.

| Kept in the nine | Repeated in the fourteen |
|---|---|
| Struck-by from collapsing material | Struck-by from collapsing structure or material |
| Hidden utilities in walls and floors | Hidden utilities in walls and slabs |
| Unstable structure during phased demo | Unstable structure during phased demolition |
| Lead or asbestos in older structures | Lead or asbestos exposure in older structures |

"Demo" matches the start of a word, so "demobilize" is read. "Take down", "take out", "knock out", "knock down", "rip out", "rip up", "tear up", "gut", "raze" and "disassemble" are not known to either list.

## 4. Wrong controls and wrong hazards

1. **Trench controls on a building collapse.** "Structural collapse from removal of load-bearing elements" brings sloping, spoil piles, 811 and soil classification on every step that shows it, and nothing about the building. **This is the most serious finding.** C-000234 to C-000236 fit and are approved.
2. **A4 gloves do not reach demolition.** P-000002 covers all demolition. C-000112 comes up on 4 of the 125 wordings that show the fourteen or its collapse line ("Demo structural steel", "Demo piping", "Demo columns" and "Demo beams"). "Sharp edges and exposed rebar" brings "Wear proper cut-resistant gloves appropriate for the task".
3. **Vehicle controls on collapsing material.** Both struck-by lines bring spotters, swing radius and eye contact with the operator, with no machine in the step.
4. **Fall protection and housekeeping on falling debris.** "Falling debris from demolition" brings 19 controls: harness inspection, rescue plan, cords and spills among them.
5. **Eye protection and housekeeping on lifting.** "Manual handling injuries from heavy debris" brings 12 controls, and none is about lifting. C-000697 fits.
6. **The nine on removals that are not demolition** (steps 58 to 61). **"Demobilize"** (step 62).
7. **The fourteen on setup, inspection and cleanup** (steps 52 and 54).
8. **Trench lines on building shoring** (step 56).
9. **Bulk chute and hopper lines on a debris chute** (step 53).
10. **Drywall finishing lines on drywall demolition** (steps 26 and 27). "Hang drywall" and "Sand drywall" should keep them.
11. **Wet cement burns on breaking hard concrete** (steps 30 to 33). The Engineer proposes the line comes off unless the step is wet cutting or wet coring. The eye injury line stays, for the flying pieces.

## 5. Lines that bring no controls when picked alone

Counted on the 510 wordings.

| Line | Steps with no control |
|---|---|
| **Hidden utilities in walls and floors** | 315 of 320 |
| **Unstable structure during phased demo** | 315 of 320 |
| **Lead or asbestos in older structures** | 315 of 328 |
| The three repeated lines: hidden utilities in walls and slabs; phased demolition; lead or asbestos exposure | 120 of 125 each |
| Vibration exposure from jackhammer; Musculoskeletal strain | 44 of 44 each |
| Blocked access and egress; Impalement from protruding objects; Poor emergency access | 30 of 30 each, on debris |
| Overhead work exposure | 13 of 13, on steel |
| Fatigue from prolonged vibration; Reduced communication in noisy areas | 10 of 10 each |
| Tip-over | 5 of 5 |

The few that do bring controls are the pipe, duct and conduit steps fixed in Package 011.

## 6. Gaps for the Architect to consider, most serious first

1. **The building, or part of it, comes down on the crew.** H-BT-013 with C-000234 to C-000236 fits in part. No approved control says to work from the top down, not to undercut a wall, not to leave a wall standing without support at the end of the shift, or to stay out from beside and under it.
2. **The floor gives way** under piled debris or a machine. **No approved hazard.** C-000648 is about formwork decks.
3. **Falling through what was just opened up.** H-FP-003 and H-FP-022 with C-000551 to C-000553, C-000559 and C-000614 fit. Nothing says the opening gets bigger, or the edge weaker, as the work goes on.
4. **Debris dropped or thrown onto someone below.** C-000047 and C-000231 fit in part. **No approved control covers a closed-off drop area, clearing people before the debris below is picked up, or a debris chute.**
5. **Cutting into a line that is still live:** power, gas, water, steam. C-000301, C-000302, C-000304, C-000305, C-000628, C-000695 and C-000699 fit in part. Nothing tells the crew to confirm that services are shut off or capped **before the wrecking starts**.
6. **Lead and asbestos.** C-000322 to C-000324 and C-000169 fit and only need connecting.
7. **Working near the machine that is doing the demolition.** The old equipment lines fit. Nothing on debris striking the operator, the machine near an edge or opening, or keeping hand crews out while it works.
8. **Silica dust** from breaking, cutting and cleanup. H-DF-017 with C-000315 and C-000318 to C-000319 fits.
9. **Nails, rebar and glass.** H-FW-003 with C-000653 and C-000654 is worded for forms. C-000631 covers rebar ends. Nothing on glass.
10. **A tank, pipe or machine with something left in it.** H-HW-034 with C-000238 fits when it is cut hot. Nothing for a cold cut.
11. **A cut or unbolted piece swinging or dropping.** H-HW-032 with C-000230 to C-000232 fits.
12. **Heavy lifting, vibration and noise.** C-000697, H-BT-020 and H-BT-019 fit.

## 7. References read by the Engineer, December 27, 2026

Read through a tool that returns extracts and summaries, not the full page. Some copies were stored earlier. Check the exact text before relying on it.

### OSHA requirements (construction, 29 CFR 1926)

| Rule | What it says |
|---|---|
| 1926.850(a), (b) | A competent person surveys the structure before demolition starts, with written evidence kept. Walls or floors of a building damaged by fire, flood or explosion are shored or braced before anyone goes in |
| 1926.850(c), (d) | Electric, gas, water, steam, sewer and other lines are shut off, capped or otherwise controlled **outside the building line** before demolition starts, and the utility company is told first. Any that must stay on are moved as needed and protected |
| 1926.850(e) | Find out whether hazardous chemicals, gases, explosives or flammables were in any pipe, tank or equipment. If present or suspected, test and purge first |
| 1926.850(f), (g), (i) | Remove glass that could hurt someone. Guard wall openings to about 42 inches. Cover floor openings that are not used as drops, and secure the covers |
| 1926.850(h), 1926.252(b) | Dropping debris through a floor hole with no chute: barricade the landing area at least 42 inches high and at least 6 feet back from the opening above, with signs at each level. No one removes debris below until handling stops above |
| 1926.850(j) | Exterior walls and floors come down from the top. Each story is cleared before the one below is started |
| 1926.252(a) | Debris dropped more than 20 feet outside the exterior walls goes through an enclosed chute |
| 1926.252(c) | Scrap is cleared from the work area as the work goes on |
| 1926.852 | No dropping outside the walls unless the area is protected. Chutes steeper than 45 degrees are enclosed, with a gate at the bottom run by a competent employee. Guardrail about 42 inches at dump openings. The discharge area is closed off when it is not in use |
| 1926.853, 1926.856(a), 1926.857(a) | Floors weakened by the work are shored. No machine on a floor that can't carry it. Stored debris stays within the floor's allowable load |
| 1926.856(b) | A curb or stop-log keeps machines from running over the edge of a floor opening |
| 1926.854(b), (d), (e) | No wall section more than one story high stands alone without lateral bracing unless it was built to and is still safe. **All walls are left stable at the end of each shift.** No load-supporting member is cut until every story above it is down. Floor openings within 10 feet of a wall being demolished are planked solid unless the area below is kept clear |
| 1926.854(c) | No one works on top of a wall when the weather makes it dangerous |
| 1926.858 | Steel comes down column length by column length and tier by tier. No member is overstressed |
| 1926.859(a), (g) | Keep people out of areas that balling or clamming could affect. A competent person keeps inspecting for weakened floors, walls and loose material, and no one works there until it is corrected |
| 1926.1153 Table 1 | Jackhammers and chipping tools: water at the point of impact, or a shroud and dust collector. Respirator (APF 10) indoors at any length, and outdoors over 4 hours. Machines doing demolition: enclosed cab, with water or dust suppressant when others are nearby |
| 1926.1101(b), (g)(8)(i), (k) | Thermal insulation and surfacing material in buildings built by 1980 is presumed to contain asbestos, and vinyl and asphalt flooring installed by 1980 is treated the same, until shown otherwise. It is identified before work starts there |
| 1926.62(d)(2) | Manual demolition of drywall and similar work, and manual scraping, where lead paint is present: respirators, protective clothing and washing before the exposure assessment is done. Torch cutting lead paint is assumed to be far higher |
| 1926.354 | Before hot work, test an unknown coating for flammability. Strip a toxic coating at least 4 inches back in an enclosed space, or use an air line respirator |
| 1926.501(b)(4) and letter of September 5, 2006 | A hole is protected as soon as it is made |

### OSHA guidance (not requirements)

OSHA Technical Manual, Section V, Chapter 1: stop the demolition while debris is removed, and clear the cleanup crew before it starts again. Only the people needed are in the area. Keep a ground worker in contact with the people above.

### Incident reports

- **Masonry wall, manufacturing plant, inspection opened February 17, 1998:** a loader was clearing debris at the foot of an unbraced wall more than 20 feet high. The wall came down on a scissor lift with two workers in it. One killed (OSHA accident 700450).
- **Parking garage, Boston, March 26, 2022:** a partly demolished floor collapsed under an excavator, which fell 80 feet. It was the operator's first day. The demolition plan did not allow heavy machines on that floor. One killed (OSHA news release, September 27, 2022).
- **Steel structure, Washington, June 2015:** it fell the opposite way from the plan on a laborer who was cutting a cross brace from a stepladder. One killed (Washington FACE).
- **Parapet wall, Minnesota, 1994 report:** crews were lifting out roof sections when a 4-foot brick parapet fell on a worker below. One killed (Minnesota FACE).
- **Roof opening, Massachusetts, 1992 report:** the crew was cutting out roof planks and the opening kept growing. A laborer standing 5 to 6 feet from it fell 26 feet through it. One killed (Massachusetts FACE).
- **Skylight, New Jersey, March 11, 1995:** a demolition laborer walking back from a break fell 23 feet through a skylight. One killed (New Jersey FACE).

### Not read

1926.851, 1926.855 and 1926.860 were read only as summaries and are not relied on. Not read at all: 1926.251, 1926.602, the rest of 1926.1101 and 1926.62, Subpart U (blasting), the EPA asbestos rule for demolition (40 CFR 61 Subpart M) and Florida's notice requirements, EPA lead renovation rules, refrigerant recovery rules, ANSI/ASSP A10.6, mold guidance, and equipment, saw and chute manuals. No control should cite them.

## 8. Approved records to reuse before adding new ones

| Exposure | Record |
|---|---|
| Structure coming down | H-BT-013 with C-000234, C-000235, C-000236; C-000031; C-000646 for shores |
| Cut or unbolted piece | H-HW-032 with C-000230 to C-000232; H-RH-071 with C-000501, C-000503 |
| Openings and edges | H-FP-003 with C-000551 to C-000554; H-FP-022 with C-000614; H-FP-004 with C-000559 |
| Objects falling on people | H-BT-018 with C-000047; C-000609 |
| Hidden lines | "Hidden utilities in walls and floors" with C-000301, C-000302, C-000304, C-000305 |
| Live lines | "Electrical shock" with C-000628; "Stored pressure release injury" with C-000695; C-000699 for gas; C-000686 and Package 014 for lockout |
| Lead, asbestos, coatings | "Lead or asbestos in older structures" with C-000322 to C-000324, C-000701; C-000169 when it is cut hot |
| Silica and dust | H-DF-017 with C-000315, C-000318, C-000319; H-DF-018 with C-000321 |
| Cuts, nails, rebar | H-BT-002 with **C-000112**; C-000653, C-000654; C-000631 |
| Flying pieces | H-HW-029 and "Flying debris" with C-000054, C-000055 |
| Contents of a tank or vessel | H-HW-034 with C-000238 |
| Loading a truck | H-FP-020 with C-000610, C-000612; C-000714 |
| Noise, vibration, strain | H-BT-019 with C-000049; H-BT-020; C-000697 |
| Trees and brush | H-SW-001, H-SW-002, H-SW-004, H-SW-005 |

Next available control: **C-000742**. Policy register: P-000001 to P-000010. The hazard prefix H-DM is unused.

## 9. Proposed boundary

**In:** taking down or out walls, ceilings, floors, roofs, stairs, finishes, doors, windows, concrete, masonry and steel, by hand or machine; cutting openings; shoring and bracing for demolition; making sure services are off; demolition of equipment, tanks, wiring and piping as far as the wrong or missing lines in §2; debris, scrap, chutes and dumpsters; setting up, checking and cleaning up the area; and taking the nine off removals that are not demolition.

**Out:** asbestos, lead and mold abatement itself, beyond giving the line its controls; blasting; crane and ball work; underground tanks and excavation; rigging and lifting equipment out (Package 004); entry into tanks (Package 010); dismantling a ride, crane, conveyor or pump beyond the nine and the fourteen; new controls for site cleanup with no demolition; post holes, stump grinding, refueling a generator, propane tanks, temporary fence installation and "Final inspection" (P12-U2). "Inspect cutting torch" shows hot work lines because the app reads "cutting torch" as cutting. That is a hot work reading, not demolition, and the Engineer proposes to log it.

**Ambiguous steps for the Architect to decide:**

- **"Remove …"** may be demolition or ordinary removal. Under PO Decision 003 §2, the Engineer proposes the demolition lines only when the thing is part of a building or structure (wall, ceiling, floor, roof, stairs, slab, masonry, siding, doors, windows, built-in fixtures, structural steel) or a demolition word is in the step. When it isn't clear, as with "Remove platform" or "Remove panel", they stay.
- **"Remove wall" and "Take out wall"** don't say whether the wall holds anything up. The Engineer proposes the collapse line as definite for walls, columns, beams, slabs and roofs, and none for cabinets, carpet, tile, ceiling tile and trim.
- **Lead or asbestos.** The step never says how old the building is. The Engineer proposes definite where finishes, insulation, flooring, roofing or painted steel are disturbed, so that it always asks for the survey result.
- **"Demo equipment", "Remove equipment" and "Remove HVAC unit"** are not about the building. The Engineer proposes power and stored energy, the piece coming free, cuts and strain, with hidden utilities and collapse as Confirm first.
- **"Break concrete" and "Jackhammer concrete"** may be demolition or a repair. The Engineer proposes hidden or buried lines as definite, and collapse only when a wall, column, beam or raised slab is named.
- **"Load debris" and "Clean up debris"** may have nothing to do with demolition. The Engineer proposes cuts and nails, lifting and dust as definite, and being struck from above as Confirm first.
- **"Set up demo area" and "Inspect structure before demolition"** happen before the wrecking. The Engineer proposes falls through openings, weak structure and live lines only.
- **"Shut off utilities"** may be the utility company's work or a plumber's valve. The Engineer proposes shock, pressure and gas as Confirm first by type of line.
- **"Demo" alone, or "Start demo"** says nothing about what comes down. The Engineer proposes the whole list.
- **The four repeated pairs in §3:** the Engineer proposes to show one line of each pair.

## 10. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-015`:

1. **Part A:** the lines each of steps 1 to 22 should show, and the controls for each, in crew wording. Reuse the records in §8 where they fit.
2. **Part B:** what steps 23 to 62 should show, the wrong lines and wrong controls in §4 to remove with the steps that must keep them, and controls for each line in §5 that stays.
3. A label on each control: OSHA requirement, manufacturer, best practice or company policy.
4. A decision on each ambiguous step in §9.
5. Pairs of ordinary steps to test, one that should show a line and one that should not.

Most of this is approved lines and controls that don't reach the right steps, and one word that reaches too many. Please aim for about 2 to 4 new hazards and 6 to 10 new controls, and say so if it needs to be split.

The Engineer will save it word for word as `SIL-PKG-015.md`, check it against the live app and the registries, and send any problem back for review.
