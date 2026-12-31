> **Repository Record (AD-008 §6):** Engineer pre-package baseline and working proposal for Package 017, the final library package. **Not approved safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. The tables in §3 to §6 are a proposal for the Architect to accept, correct or replace line by line.

# SIL Package 017 — Final Library Package: Engineer Baseline

**Prepared:** December 31, 2026 (UTC) · **App checked:** v1.5.4-p1 (`036586b`)

## 1. Scope and direction

The Product Owner wants the library complete in 2026. On December 31, 2026 he was asked, in Claude Duet, whether one final package was the right cut for calling the library complete: the everyday steps that show nothing, and overhead power lines on the plain step, with one round of wording fixes, leaving out mining and process plant extras. He answered "Add the 46 steps too" (11:18 UTC). So the scope is:

- **Part A:** the 16 everyday steps, of a list of 192, that show nothing.
- **Part B:** overhead power lines offered as a hazard on the plain step.
- **Part C:** the 46 everyday steps where a hazard picked by itself brings no controls.

This is a scope decision. It does not authorize a merge, a release or a deploy.

**His direction for the step (11:14 UTC):** "excavator near power lines isn't a step using the excavator is a step the power lines is a hazard", "step and hazard should be separate items not in the same sentence under step", and "We don't need to get into nuanced wording that nobody will use".

What that means for this package:

1. A step is plain work a foreman writes: a verb and a thing. The hazard is a separate line the app offers under it.
2. The package's own steps, examples and new tests are plain steps. It adds no wordings that put the hazard inside the step. The review rules in `AGENTS.md` are unchanged: a work condition a foreman states ("weld the steel curb with no ventilation"), an exposure next to the work, and a regression on a supported step stay in review and can block approval, and the suites that cover them still run.
3. One round of odd-wording fixes. After that, odd wordings are logged in `SIL-UNRESOLVED-REGISTER.md`. A plain step that misses a hazard, or a hazard that brings no controls, still gets fixed.
4. The rules in `AGENTS.md` still apply: field level, no regulation citations in crew wording, approved records first, and unclear wording keeps its hazards (decision of December 19, 2026).

**Out of scope:** mining and process plant extras, and the items already logged for later.

## 2. How the package behaves

**It adds.** On every step it reads, all of today's lines, notes and controls stay. It adds the lines in Parts A and B, and it gives controls to lines that bring none today (Part C). The only lines that come off are the ones in §6, each because the app misread a word or because the step has no such tool.

This is on purpose. Packages 015 and 016 replaced old lists, and most of their review rounds were about lines lost when words were combined. A package that only adds can't lose one.

**CF** means Confirm first: the app offers the line with a short note that says when it applies, and the foreman decides.

## 3. Part A — steps that show nothing

New records are in §7. Lines are listed most serious first. "Fall" is H-BT-017 and "Dropped" is H-BT-018, both CF: only if you work off the ground.

| # | Step, and the same step in other plain words | Lines to show | Controls for each line, picked alone |
|---|---|---|---|
| 1 | **Carve rockwork**; Shape rockwork; Install rockwork; Apply rockwork | H-DF-022 wet cement | C-000330, 331, 332, 333 |
| | | H-DF-017 silica (CF: only if you cut, grind or sand it, or spray it) | C-000314, 319, 396, 164 |
| | | H-HW-029 flying particles | C-000054, 055 |
| | | "Cuts and lacerations" (CF: only if you handle lath or wire) | C-000112, 654 |
| | | "Ergonomic strain from overhead work" | **C-000763** |
| | | Fall; Dropped | As today for each |
| 2 | **Frame walls**; Frame interior walls; Frame partitions; Frame soffit; Build walls; Install studs | "Struck-by from shifting material" (a wall or stud stack tipping) | C-000641, 655, 755 |
| | | H-DF-032 nail gun (CF: only if you use a nail gun) | C-000405, 371, 355, 351, 352, 224 |
| | | "Cuts and lacerations" | C-000654, old "Keep hands out of line of cut at all times", old "Use all tool guards as designed — never remove or bypass" |
| | | H-HW-029 flying particles; H-BT-019 noise; H-BT-027 trips from cords | C-000054, 055; C-000049; C-000074, 075 |
| | | H-BT-026 shock from tools | C-000071, 072, 073 |
| | | "Strains and sprains from improper lifting" | C-000697, 655 |
| | | H-FP-001 open edge (CF: only if you work near an open edge or floor opening) | C-000614, 039, 042, 043, 044, 609 |
| | | Fall | As today |
| 3 | **Install caulking**; Caulk joints; Caulk windows; Apply caulk; Seal joints | "Chemical exposure through skin or inhalation" | C-000702, 334, 335 |
| | | "Cuts and lacerations" (CF: only if you use a knife) | C-000112 |
| | | "Ergonomic strain from overhead work" | **C-000763** |
| | | Fall; Dropped | As today |
| 4 | **Install elevator**; Install elevator car; Install elevator doors; Install elevator equipment; Install escalator (no moving-car line on the escalator) | H-FP-022 fall through a door opening or off a landing | C-000614, 616, 039, 042, 043, 044 |
| | | H-FP-003 fall into the shaft | C-000551, 113, 039, 042, 043, 044 |
| | | **H-EL-001** moving car, counterweight or platform | **C-000765**, C-000732, 469 |
| | | H-BT-018 dropped tools and material (definite: others work below in a shaft) | C-000047, 231, 609, 046 |
| | | H-BT-014 suspended load (CF: only if you hoist it) | C-000545, 033, 469 |
| | | H-BT-001 pinch points; "Strains and sprains from improper lifting" | C-000002, 003; C-000697, 655 |
| | | "Electrical shock" (CF: only if you work on wiring or controls) | C-000628, 242 |
| 5 | **Install elevator rails**; Set elevator rails | As 4 | As 4 |
| 6 | **Install insulation**; Install wall insulation; Install batt insulation; Install ceiling insulation; Insulate walls | H-PE-003 insulation dust and fibers | C-000701, 334 |
| | | "Cuts and lacerations" (the knife) | C-000112 |
| | | "Ergonomic strain from overhead work" | **C-000763** |
| | | "Trips from debris and cords" | C-000653, 074, old "Keep all walkways and access routes clear of debris, cords, and materials" |
| | | Fall | As today |
| 7 | **Spray foam insulation**; Install spray foam; Apply spray foam | "Chemical exposure through skin or inhalation" | **C-000766**, C-000334, 335, 336, 331, 164 |
| | | "Flammable vapor and fire hazard" | **C-000766**, C-000118, 114 |
| | | H-BT-027 trips from hoses | C-000074, 075 |
| | | "Ergonomic strain from overhead work" | **C-000763** |
| | | Fall | As today |
| 8 | **Install ride control cabinet**; Install control cabinet; Set control cabinet; Mount control cabinet | "Crush hazard from dropped material" (the cabinet tipping) | C-000756, 697, 471 |
| | | "Pinch points from material handling"; "Strains and sprains from improper lifting" | C-000471, 756; C-000697, 655 |
| | | H-DF-013 hidden wires (CF: only if you drill the floor or wall) | C-000301, 302, 303, 304 |
| | | "Electrical shock" (CF: only if you work on wiring or controls) | C-000628, 242 |
| 9 | **Install scenic facade**; Install facade; Install scenic; Install scenery; Install theming | "Struck-by from shifting material" (a piece that isn't fastened yet) | C-000655, 696, 471 |
| | | H-BT-014 suspended load (CF: only if you hoist it) | C-000545, 033, 035, 469 |
| | | H-SE-002 wind (CF: only if you work outside) | C-000655 |
| | | H-BT-001 pinch points; "Cuts and lacerations"; "Strains and sprains from improper lifting" | C-000002, 003; C-000654; C-000697, 655 |
| | | Fall; Dropped | As today |
| 10 | **Install speakers**; Hang speakers; Mount speakers; Install audio equipment; Install cameras; Install projectors | H-BT-018 dropped speaker, tools or hardware | C-000047, 046, 108, 609 |
| | | H-DF-024 anchor pulling out (CF: only if it hangs from anchors) | C-000338, 339, 341 |
| | | "Electrical shock" (CF: only if you work on wiring) | C-000628, 242 |
| | | H-BT-001 pinch points; "Strains and sprains from improper lifting" | C-000002, 003; C-000697, 655 |
| | | Fall | As today |
| 11 | **Lay flooring**; Install flooring; Install vinyl flooring; Install wood flooring; Lay carpet; Install carpet | "Cuts and lacerations" (the knife) | C-000112, 654 |
| | | "Chemical exposure through skin or inhalation" (CF: only if you use adhesive) | C-000702, 334, 335, 336 |
| | | H-DF-018 dust (CF: only if you cut or sand it) | C-000320, 321, 318, 164 |
| | | H-DF-019 lead or asbestos (CF: only if you disturb old flooring) | C-000322, 323, 324 |
| | | "Musculoskeletal strain" (kneeling, carrying rolls and boxes) | **C-000763**, C-000697 |
| | | "Slip and trip from material in path" | C-000653, old "Keep all walkways and access routes clear of debris, cords, and materials" |
| 12 | **Set cabinets**; Install cabinets; Hang cabinets; Install casework; Install millwork; Install countertops | "Struck-by from shifting material" (a cabinet that isn't fastened yet) | C-000655, 471 |
| | | H-DF-013 hidden wires; H-DF-014 hidden pipes (CF: only if you drill or screw into the wall) | C-000301, 302, 303, 304; plus C-000305 on H-DF-014 |
| | | H-DF-017 silica (CF: only if you cut stone or concrete tops) | C-000314, 319, 396, 164 |
| | | "Pinch points from material handling"; "Cuts and lacerations"; "Strains and sprains from improper lifting" | C-000471; C-000654; C-000697, 655 |
| 13 | **Tension cables**; Tension cable; Tension wire rope | H-RH-023 cable or pulling device letting go under tension | C-000460, 473, 463, 231 |
| | | H-RH-060 anchor, clamp or structure giving way | C-000489, 490, 491, 406 |
| | | H-BT-013 (CF: only if the cable holds something up) | C-000723, 031, 236 |
| | | H-BT-002 broken wires; H-BT-001 pinch points | C-000543, 006; C-000002, 003 |
| | | Fall | As today |
| 14 | **Test animated figure**; Program animated figure; Test show action equipment | **H-SH-001** show equipment that moves | **C-000764**, C-000732, 733, 734 |
| | | "Unauthorized access during live system testing" | **C-000764** |
| | | "Electrical shock" (CF: only if a panel or cover is open) | C-000628, 242 |
| | | "Stored pressure release injury" (CF: only if it runs on air or hydraulics) | C-000695, 734 |
| 15 | **Test turntable**; Run turntable; Cycle turntable | As 14, plus H-FP-001 (CF: only if there is an open pit or edge) | As 14; C-000614, 113, 039, 042, 043, 044 |
| 16 | **Tile floor**; Lay tile; Install tile; Set tile; Install floor tile; Tile walls | H-DF-017 silica (CF: only if you cut or grind it) | C-000314, 315, 319, 396, 164 |
| | | H-DF-022 thinset and grout on skin and eyes | C-000330, 331, 332, 333 |
| | | H-DF-019 lead or asbestos (CF: only if you disturb old flooring) | C-000322, 323, 324 |
| | | H-BT-026 shock (CF: only if you use a wet saw) | C-000071, 072, 073 |
| | | "Cuts and lacerations"; H-DF-021 slips | C-000654; C-000065, 329 |
| | | "Musculoskeletal strain" | **C-000763**, C-000697 |
| 17 | **Move transformer** | The lines and controls Package 016 approved for moving equipment (`SIL-PKG-016-RECONCILED.md` §5, step 30), plus Part B | As approved there |

Row 17 is not one of the 192. The Product Owner used it as an example of a step on December 31, and the plain step shows nothing today. "Install drywall", "Install roof insulation", "Insulate pipe", "Install control panel" and "Install scenic panels" already show lines, and keep them.

**Not covered, proposed for the register:** "Install light poles", "Set poles", "Install siding", "Install gutters", "Install antenna", "Clean windows" and "Strip topsoil" also show nothing. They are not on the list of 192 and he did not name them.

## 4. Part B — overhead power lines on the plain step

One line per step, always **CF: only if overhead power lines are near the work or the route**. The step doesn't have to say anything about power lines. A step that shows one of the four overhead lines today keeps it unchanged, and gets no second one.

| What the step does | Line | Controls, picked alone | Plain steps that gain it |
|---|---|---|---|
| Runs a machine that raises a bucket, boom or forks, digs, or loads a truck | H-SW-004 | C-000706, 478, 480 | Operate excavator, mini excavator, trackhoe, backhoe, loader, wheel loader, track loader, skid steer, forklift; Operate equipment; Drive forklift; Dig trench; Dig footings; Dig foundation; Dig hole; Excavate, with any of those; Dig with excavator or backhoe; Backfill trench; Backfill foundation; Install trench box; Load truck; Load dump trucks; Load out demo debris; Unload truck; Unload truck, material or pipe with forklift; Tarp load; Set or lift pipe with excavator; Set manhole with excavator; Use hoe ram; Break concrete with hoe ram; Demo building; Demo structure with excavator; Move transformer |
| Pumps concrete, for the boom | H-SW-004 | C-000706, 478, 480 | Pump concrete; Set up concrete pump; Operate concrete pump |
| Sets or lands steel or a large piece, usually with a crane | H-RH-044 | C-000476, 477, 478, 479, 480, 516, 529 | Erect steel; Erect columns; Set beams; Set joists; Set trusses; Land deck bundles; Unload steel; Set precast panels; Set tilt up panels; Set equipment; Set HVAC unit; Install generator |
| Works from a ladder or scaffold, or handles long or tall material outside | H-FP-019 | C-000585, 478, 480, 584 *(ladder)* | Work from, climb, set up or move a ladder; Work from scaffold; Move rolling scaffold; Install roofing; Install metal roofing; Remove roofing; Install flashing; Install signs; Install solar panels; Paint building exterior; Install metal decking |

**Left out, for the Architect to confirm:** "Operate dozer", "Operate grader", "Operate roller", "Compact soil" and "Grade site". Nothing on those machines goes up. Hauling one there is "Move equipment", which offers the line today.

## 5. Part C — hazards that bring no controls

On v1.5.4-p1, 46 of the 192 steps offer at least one line that brings nothing when a foreman picks it alone. They come from **35 lines**. Each gets its controls once, for every step that shows it, **only where it brings nothing today**. Some of them also come off a step where they don't belong (§6).

| Line | Controls | Everyday steps |
|---|---|---|
| "Musculoskeletal strain" | **C-000763**, C-000697, 671 *(shoveling or placing concrete)* | Core drill slab; Cut concrete; Dig footings; Finish concrete; Grout base plates; Install brick; Lay block; Pour concrete slab; Pump concrete; Vibrate concrete |
| "Vibration exposure from jackhammer" | C-000380, 050, 381, 382, 051 | The same ten. It comes off all ten (§6), and keeps its controls where a breaker is named |
| "Ergonomic strain from overhead work" | **C-000763** | Finish concrete; Finish drywall; Hang ceiling grid; Hang drywall; Install drywall |
| "Ergonomic strain from awkward access positions"; "Ergonomic strain from plant maintenance work" | **C-000763**, C-000697 | Rebuild pump; Repair acid line; Install heat exchanger |
| "Ergonomic strain from heavy pump components"; "Heavy component handling strain"; "Strains and sprains from improper lifting"; "Poor body mechanics" | C-000697, 655 | Rebuild pump; Work on dragline |
| "Unstable or wet substrate" | C-000601, 555, 556, old "Wear proper slip-resistant footwear for conditions" | Install roofing; Remove roofing; Install flashing; Install roof insulation; Lay TPO |
| "Unauthorized access during live system testing"; "Simultaneous operations with show systems active" | **C-000764**, C-000732 | Hang lighting truss; Rig truss; Install animatronic figure; Install show set; Install theatrical lighting |
| "Skin irritation and sensitization" | C-000335, 334, 337 | Apply epoxy coating; Paint structural steel; Paint walls; Spray paint steel |
| "Ventilation deficiency"; "Inadequate ventilation during use" | C-000336, 334, 164 | The same four; Mix chemicals; Repair acid line |
| "Overhead work exposure" | C-000047, 231, 609, 108 | Install ride track; Paint structural steel; Weld beam connections |
| "Unexpected energization during maintenance" | C-000732, 734, 733, 242 | Rebuild pump; Repair acid line |
| "Stored pressure release injury" | C-000695, 734, 736 | Rebuild pump; Pump concrete |
| "Stored pressure and process fluid release during disassembly" | C-000695, 750, 331 | Rebuild pump |
| "Heat from pump motor and bearings" | C-000147, 148 | Rebuild pump |
| "Unexpected bucket or boom movement" | Old "Coordinate with dragline operator and apply LOTO before approaching bucket", old "Block and support bucket fully on stable ground before working on or under it", C-000733 | Work on dragline |
| "Hand injury" | C-000273, 274 *(drilling)*; C-000471, 654 *(anything else)* | Core drill slab; Work on dragline |
| "Puncture hazard" | C-000273, 281 | Core drill slab |
| "Hand and foot injury" | C-000363, 355, 351 | Shoot pins with powder actuated tool |
| "Blocked access and egress"; "Poor emergency access" | C-000587, old "Keep all walkways and access routes clear of debris, cords, and materials" | Clean up work area; Housekeeping |
| "Impalement from protruding objects" | C-000653, 654, 631 (as approved in Package 015) | Clean up work area; Housekeeping |
| "Lightning strike exposure" (H-RH-048) | C-000483, 601 | Work in heat |
| "Reduced visibility from weather"; "Poor visibility conditions" | C-000712; plus C-000711 *(traffic)* | Work in heat; Traffic control on road; Work near live traffic |
| "Asphyxiation from nitrogen or inert gas purging" | C-000133, 134, 174, 175, 270 | Install heat exchanger |
| "Rock face instability and rockfall" | **C-000767** | Blast rock |
| "Glare from reflective panels" | **C-000768** | Install solar panels |
| "Fatigue from prolonged vibration" | C-000020, 050, 381, 382 | None left after §6; where it shows on other steps |
| "Reduced communication in noisy areas" | Old "Communicate with hand signals or radios in high-noise areas" | Use table saw |

The old library holds other lines that bring nothing by themselves, such as "Power line contact". None of the 192 steps offers one empty, so they are logged only.

## 6. Lines that come off, with the reason

Everything here is for the Architect and the Product Owner to see before it is built. Nothing else comes off any step.

| # | Line | Comes off | Why | What the step shows for the real exposure |
|---|---|---|---|---|
| T-1 | "Vibration exposure from jackhammer" | Every concrete, block, brick, grout and footing step that names no jackhammer, breaker, chipping or hoe ram: the ten in §5 | There is no jackhammer in the step | "Cut concrete" and "Vibrate concrete" gain H-BT-020 (hand-arm vibration) with C-000020, 050, 051, 381. "Core drill slab" shows it today. "Jackhammer concrete" is not affected |
| T-2 | "Stored pressure and process fluid release during disassembly"; "Chemical exposure from process fluid residue"; "Chemical burns from acid or slurry residue"; "Heat from pump motor and bearings"; "Ergonomic strain from heavy pump components" | "Pump concrete"; "Set up concrete pump"; "Operate concrete pump"; "Pour concrete with pump truck" | The app reads "pump" as a process plant pump being taken apart | "Stored pressure release injury", hose whip, "Struck-by from concrete pump hose" and wet cement stay |
| T-3 | H-FP-002 roof edge; H-HW-021 heat on an open roof; "Slips on membrane or wet surface"; "Unstable or wet substrate" | "Install fireproofing" | The app finds "roofing" inside "firep**roofing**" | Gains H-DF-022 wet material (CF: only if it is a wet mix) with C-000330 to 333; "Dust inhalation" with C-000320, 396, 164; H-DF-019 (CF: only if you disturb old fireproofing) with C-000322, 323, 324; H-DF-021 slips with C-000065; H-BT-027 hoses with C-000074, 075; "Ergonomic strain from overhead work" with C-000763; Fall. Dropped stays |
| T-4 | "Lightning strike exposure"; "Reduced visibility from weather"; "Cold stress and hypothermia"; "Wind-blown materials and debris"; "Slippery surfaces from rain or ice"; "Sun exposure and UV damage" | "Install heat exchanger" | The app reads "heat" as weather | H-HW-021 heat stress stays |
| T-5 | "Glare from reflective panels" | "Install racking" | A rack has no panel on it yet, and it may be warehouse racking | The other seven lines stay |
| T-6 | "Fatigue from prolonged vibration" | "Use table saw" | The saw sits on its stand. Nobody holds it | H-BT-020 stays, as today |

## 7. New records proposed

Next numbers in the registries: C-000763. The hazard prefixes H-EL and H-SH are unused.

| ID | Hazard (what the crew sees) |
|---|---|
| H-EL-001 | Struck, crushed or caught by a moving elevator car, counterweight or platform |
| H-SH-001 | Struck by or caught in show equipment that moves, such as a figure, turntable or lift |

H-RT-001 to H-RT-004 are close, but each one names a ride vehicle, train or track.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000763 | Set the work at a comfortable height where you can, with a bench, a stand or a lift. Change position and trade off on long runs. Use knee pads and long-handled tools instead of kneeling, bending or reaching overhead the whole time. | Best practice |
| C-000764 | One person runs the test. Barricade everything the equipment can reach, get everyone out, call it out and wait for the all-clear before anything moves or fires. Stop if anyone walks in or you lose contact. Lock it out before anyone goes back in to work on it. | Best practice; follows approved C-000672 to C-000674 for rides |
| C-000765 | Know who controls the car, and lock it out unless the step needs it to move. When it moves, one trained person runs it slowly and calls out every move. Nobody works on or under a car, platform or counterweight that isn't fully roped until the safeties are set and a second support is in place. Keep everyone else out of the shaft and the pit. | OSHA guidance: Hazard Information Bulletin of June 22, 1995, for the safeties and the backup support. Best practice for the rest, from the CPWR report on elevator deaths |
| C-000766 | Keep everyone who isn't spraying out of the area until the foam maker's re-entry time has passed. Sprayers and helpers wear the respirator, gloves, suit and eye protection the SDS calls for, and wear protection to trim or sand foam too. Ventilate the way the maker says. Keep sparks, flames and hot work away from fresh foam and foam dust. | OSHA guidance: green jobs page on spray foam. EPA guidance on keeping others out. Manufacturer and SDS; best practice for ignition sources |
| C-000767 | Check the rock face and the top edge before anyone works near it, and again after a blast, rain or a freeze. Have loose rock taken down or supported first. Until then, barricade it and keep everyone out. | OSHA requirement (construction): 1926.651(j)(1), for excavation faces. MSHA requirement (mine): 30 CFR 56.3200. Best practice for when to check |
| C-000768 | Wear tinted safety glasses in bright sun. Turn the glass away from people where you can. Stop a lift or a machine if the glare keeps you from seeing. | Best practice |

Every other control above is approved text, unchanged.

**Read December 31, 2026, through a tool that returns extracts, mostly from stored copies:** 1926.600(a)(6), 1926.501(b)(4), (b)(14) and (b)(15), 1926.651(j), 1926.702(e) and (j), 30 CFR 56.3200, OSHA's Hazard Information Bulletin of June 22, 1995, OSHA's green jobs page on spray foam, EPA's spray foam safety tips, and CPWR's report on elevator deaths. 1926.600(a)(6) sets the 10-foot distance, the added distance over 50 kV and the person watching the clearance, which C-000706 already carries in field words. **Not read:** 30 CFR 56.3401, ASME A17.1 and the elevator safety handbook, foam, elevator, animatronic, turntable and concrete pump manuals, and any OSHA material on glare or kneeling.

## 8. Tests

- Every plain step in §3, §4 and §5, with every line picked alone. No line on any of the 192 steps may bring zero controls, and no step may show nothing.
- Every one of the 192 steps, and the step lists of Packages 004 to 016: nothing that shows today is missing, except §6.
- All 16 engine suites, plus a new `tests/sil-pkg017.js`.
- The browser suites were not run for the last packages, because the build machine had no working browser. If that is still so, the build pull request says it, and the Product Owner's iPad and iPhone check covers saved JSAs, signatures and offline use, as it did for v1.5.4-p1.

## 9. One pull request, if the Architect agrees

GOVERNANCE.md asks for the Architect's APPROVE and the Product Owner's authorization on the exact commit that merges. It does not ask for separate pull requests for a plan and its build. To save rounds, not gates, the Engineer proposes:

1. **This pull request carries the plan and the build.** After the Architect's draft, the Engineer adds the reconciled package, the app, the tests and the registries here, and asks for one full review of the final commit. Nothing merges before that.
2. **The release record stays in its own pull request**, as `CLOUDFLARE.md` describes, because it names the merged commit. It also carries the Product Owner's rollback and device-check plan.

If the Architect wants the plan merged before the build, say so in the draft and the Engineer will split them.

This branch also holds the closing record for v1.5.4-p1 (`BASELINE.md` and `SIL-UNRESOLVED-REGISTER.md`, commit `ccc3478`), so that it needs no pull request of its own. It records work already done and changes nothing in the app.

## 10. What the Engineer needs back

One comment on this pull request that starts with `Architect candidate: SIL-PKG-017`. It can be short:

1. **Parts A, B and C:** "accepted as proposed", then only the rows to change, with the lines and controls you want.
2. **§6:** yes or no on each of T-1 to T-6.
3. **§7:** your final wording and label for each new record, or the approved record to use instead.
4. **§4, left out:** whether dozers, graders and rollers should offer the power line too.
5. **§9:** whether one pull request for the plan and the build is acceptable.

The Engineer will save it word for word as `SIL-PKG-017.md`, check it against the app and the registries, and bring back anything that doesn't fit.
