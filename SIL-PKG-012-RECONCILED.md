> **Repository Record (AD-008 §6):** Package 012, Site Work and General Steps, r6. Engineer reconciliation of the Architect candidate (`SIL-PKG-012.md`) with the app (v1.4.9-p1) and the registries. **Approved:** Architect review of `2b2f1e2`: APPROVE; merged by the PO as `e39614d`, December 25, 2026. Implemented in build v1.5.0-p1 (`SIL-ENGINE-v1.5.0.md`). The text below is the approved r6, unchanged.

# SIL Package 012 — Site Work and General Steps: Reconciled, r6

The Architect's hazards, controls and step mapping are kept, apart from the Engineer's changes in §1. Totals: **6 new hazards, 18 new controls, no new policy, no change to the text of any existing control.**

**Scope.** The Product Owner picked "Site work" on December 25, 2026 (00:28 UTC). Asked whether to add the wrong hazards and the missing controls too, he answered "Only the empty steps" (00:58 UTC; PR #48, comment 8051520560). Told that tree steps like "Cut trees" and "Trim trees with chainsaw" would still miss the falling tree hazard, he answered **"Add the tree steps now"** (December 25, 2026, 04:03 UTC). **This package is Part A and the tree steps.** The rest of Part B is logged for later (P12-U2) and is not part of this review. None of these answers authorizes a merge, a build or a release.

**The one rule.** A step gets the new lines only if v1.4.9-p1 shows nothing for it as written. **If the app shows any line today, it shows the same lines and controls after this package. The tree steps are the one exception:** they keep every line and control they show today, and gain up to three tree lines (E-20, §5). The Architect set this in the edited candidate and in finding 1 of the review of r1 (`2f71c78`, VERDICT: CHANGES, comment 8051880893).

**r3 (`f36a714`) answered that review.** The Architect reviewed r3 on December 25, 2026 (04:03 UTC, VERDICT: CHANGES, comment 8055393933): findings 1 and 4 closed, E-3, E-4, E-8, E-10, E-14, E-17 and E-19 accepted, and three small corrections. **r4 (`46f26a0`)** added the tree steps (E-20), before that review was read.

**r5 (`79efdbe`) made the three corrections:** equipment and ramps on "Mobilize equipment" and "Move equipment" (E-14, §4, §5, C-000718), "Refuel lift" (§5), and gloves by material (E-18, §4, §5). The Architect closed all three on December 25, 2026 (04:45 UTC, VERDICT: CHANGES, comment 8056245161), accepted E-14, E-18 and the scope of E-20, and asked for two tree corrections.

**r6 makes the two tree corrections:** the tree power line hazard shows on lift and ladder steps too (E-20, §5), and a pole saw gets its own control, C-000721 (E-21, §3, §4, §5).

## 1. Engineer changes for the Architect to accept or correct

| # | Change | Why |
|---|---|---|
| E-1 | The new controls are reworded for the crew (§3). Each keeps the Architect's instruction unless a row below says otherwise | Shorter sentences and field words |
| E-2 | The candidate's rule is applied to the wording, not only to the step: "Haul dirt" shows nothing today and gets lines, "Haul dirt with dump truck" shows some and does not change (§6). The tree steps are the exception (E-20). A line reused here brings the controls in §4 on this package's steps only. It keeps today's controls everywhere else, "Tip-over" on a forklift step included | The Product Owner's scope answer, and the edited candidate |
| E-3 | The group codes (EQ, HAND, WALK and so on) become single lines, and lines that say the same thing are dropped. "Blind spots around equipment", "Pedestrian interaction in equipment zones", "Crushing from equipment movement", "Uneven ground instability", "Poor body mechanics" and "Traffic control failure" are not shown. The caught-between line stays, as its own line, on the steps where equipment moves. "Struck-by from equipment" picked alone also brings the control for staying out of the gap. "Sun and UV exposure" is not added: a step that names the sun shows a heat line today and does not change | Keeps each step to the lines a crew would pick. The full groups would put more than 15 lines on "Pave road" |
| E-4 | The propane control moves to C-000719. On "Refuel equipment" and "Refuel lift", where the fuel isn't named, Propane is Confirm first beside the liquid fuel lines. A step that names propane or LP shows Propane in place of the liquid fuel lines. A step that names gas, gasoline, diesel or cans shows no Propane line. The cold burn is covered inside the control, and "Skin and chemical burns" is not added | The Architect's finding 3. "Change propane tank on forklift" is step 42, in Part B, and does not change. The burn line brings chemical plant controls |
| E-5 | C-000717 is now the control for feet, blades and the moving plate, on compactors, mowers and trimmers | The candidate asks for this under ROT but gives it no number. C-000698 is about shafts, belts and couplings |
| E-6 | The driving part of candidate C-000711 becomes its own control, C-000718, under a new hazard, **H-SW-006** (vehicle crash) | "Drive truck to site" is one of the 14 steps. Every vehicle line in the app is about being hit on foot. The candidate also says a driver must not get the pedestrian controls |
| E-7 | The dumping part of candidate C-000714 moves. Dumping on firm, level ground with everyone clear is in C-000704, and lowering the bed is in C-000706. "Never get under a raised bed without approved support" is left out | On "Strap load" the dumping words would not fit. Working under a raised bed is repair work, not one of these steps |
| E-8 | C-000704 leaves the rollover bar and the belt to the manufacturer's instructions | The Architect's finding 4. The OSHA mower page says no belt with the bar folded down, and 1926.602(a)(2) exempts stand-up machines and machines without rollover protection |
| E-9 | "Strains and sprains from improper lifting" brings C-000655 here, and C-000671 on shoveling, instead of C-000697 | C-000697 talks about wire pulls and overhead loads. C-000655 covers awkward pieces and wind, which fits signs, panels and barricades |
| E-10 | Dust and silica are two lines, both Confirm first. "Dust inhalation" brings C-000320, C-000396 and C-000164. H-DF-017 brings C-000319, C-000396 and C-000164, and is definite when the step names silica | The Architect's finding 5. Today "Dust inhalation" also brings grinder and saw controls, which don't fit these steps |
| E-11 | Carbon monoxide is left off "Refuel equipment" and "Set up light tower" | The engine is off for fueling. The tower runs outdoors. |
| E-12 | H-SW-004 is **definite** on "Set up light tower". The candidate has Confirm first | The mast goes up every time, and the New York death was on that job. When a step is unclear the Product Owner keeps the line |
| E-13 | Hot asphalt is definite on "Lay asphalt" and "Roll asphalt". It stays Confirm first on "Pave road" and "Patch asphalt" | Same rule. Asphalt is laid and rolled hot. A patch is often cold mix |
| E-14 | Struck-by equipment is Confirm first on "Site walk", "Inspect work", "Set up barricades" and "Work at night", and definite when the step names equipment. On "Mobilize equipment" and "Move equipment", struck-by equipment, tip-over, backing, caught-between, trips, strain, load and climbing are Confirm first, each with its own condition | The Architect's correction. The step may mean driving it, hauling it or moving it by hand. C-000705 (ramps) shows only when the step names a trailer, loading or ramps |
| E-15 | H-SW-004 is left off "Compact with roller" and "Install signs" with no post named | A roller has no mast, and a sign on a wall has no long post |
| E-16 | C-000530 is added on moving equipment, beside C-000706 | It covers the route. The candidate asks to keep it on travel |
| E-17 | A few lines are left off single steps: strain on "Compact with roller"; fuel on "Set up light tower"; water and edges on "Mow grass" | "Refuel equipment" is a step of its own. C-000704 covers edges and water for a riding mower, and a step that names the pond shows its own line today. The other lines r1 left off are back, as Confirm first where the method decides (finding 2) |
| E-18 | Metal cuts (H-BT-002) is Confirm first on "Install fence", "Drive fence posts", "Install signs" and "Load dumpster", and definite when the step names a metal. **The gloves follow the material:** C-000004 on steel, chain link and T-posts, C-000286 on aluminum and sheet metal, and task-suited gloves when the metal isn't named. Wood, plastic, vinyl and silt fence show "Cuts and lacerations" and no metal line. Both lines bring C-000654 (gloves and footwear) | The Architect's correction. C-000004 says "when working with steel". C-000286 is the control Package 011 uses for sharp sheet metal |
| E-19 | C-000720 is new, for the light tower | The Architect's finding 2: stable support before the mast goes up. C-000704 is about driving and dumping, and the approved rig control (C-000664) says "rig" |
| E-20 | Tree steps that already show some lines gain H-SW-001, H-SW-002 and H-SW-004, and nothing else (§5). Nothing they show today is removed or changed, the demolition lines on "Remove trees" included | The Product Owner's answer "Add the tree steps now". The saw and power line lines go with the falling tree line, because they are the other two ways this work kills people and the steps name the saw, the lift or the machine |
| E-21 | C-000721 is new, for a pole saw. It takes the place of C-000708 when the step names a pole saw or pole pruner | The Architect's review of r5, finding 2. C-000708 says not to cut above shoulder height, which is what a pole saw is for. The STIHL pole pruner manual says both hands, never stand under the limb, and keep the machine itself below shoulder height |

**Checked:** every reused control number exists and says what the candidate says it does. The OSHA chain saw, chipper and riding mower pages support C-000708, C-000709 and C-000704. An OSHA forklift page says only trained and authorized people should change propane cylinders, warns of frostbite and of gas collecting in low, closed-in places. The other forklift page (pre-operation), cited again in the review, would not open for the Engineer, so the protective equipment in C-000719 rests on the Architect's reading. The STIHL pole pruner manual asks for 50 feet from live lines and any branch touching them, so C-000721 points to the manufacturer's distance. 1926.600(a)(6) gives 10 feet for lines up to 50 kV and more above that, and a person to watch the clearance when the operator can't judge it.

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-SW-001 | Tree, limb or hung-up trunk falling or springing into the work area | C-000707; C-000047 |
| H-SW-002 | Chainsaw kickback or contact with moving chain | C-000721 *(on a pole saw)*; C-000708 *(otherwise)*; C-000054; C-000055; C-000049 |
| H-SW-003 | Pulled into brush chipper or struck by moving feed material | C-000709; C-000054; C-000055; C-000049 |
| H-SW-004 | Contact with overhead power lines from site equipment, raised bed, mast or tree limbs | C-000706; C-000530 *(if equipment is moved)* |
| H-SW-005 | Contact with harmful plants, snakes or stinging insects | C-000715 |
| H-SW-006 | Vehicle crash while driving to, from or around the site | C-000718 |

## 3. New controls

References stay out of crew wording. **No OSHA construction rule written for felling trees, chippers, hot asphalt burns, hitching trailers or site walks was found, and none is claimed.** The Engineer has not read all of Part 1926.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000704 | Check the ground, slopes and edges before you drive, park or dump. Stay on firm ground, back from drop-offs, soft edges and water, and within the machine's slope limit. Dump only on firm, level ground with everyone clear. Use the rollover bar and seat belt as the manufacturer requires. Go slow, and stop if the ground gives. | OSHA requirement for seat belts on earthmoving equipment: 1926.602(a)(2). Manufacturer; best practice for the rest |
| C-000705 | Follow the machine's loading instructions. Park on firm, level ground, secure the truck and trailer, and use ramps rated for the machine. Clean mud off the ramps, tires and tracks. Drive straight on and off, slowly, with a spotter and everyone else clear. Stop if a ramp moves or a tire slips. | Manufacturer; best practice |
| C-000706 | Look up before you raise a bed, mast, post driver or limb, and before you drive under a line. Treat every line as live. Stay at least 10 feet away, farther where required, and use a spotter if you can't judge it. Stop if you can't confirm the distance or keep it. Lower the bed or mast before you move. Leave trees near lines to a line-clearance tree crew. If a machine touches a line, stay in it unless you are in immediate danger, such as a fire. If you must get out, jump clear so you never touch the machine and the ground at the same time. Keep everyone back and call 911. | OSHA requirement for equipment near lines: 1926.600(a)(6). Best practice for trees and for what to do after contact |
| C-000707 | Before you cut, look for lean, dead limbs and hung-up trees, plan where it will fall, and clear a path to back away at an angle. Keep everyone else at least two tree lengths away when felling, and out of the drop zone when trimming. Never work under a hung-up tree or limb. | Best practice (OSHA tree and logging guidance) |
| C-000708 | Keep both hands on the saw and solid footing. Don't cut with the tip of the bar or above shoulder height. Set the chain brake or shut it off before you walk. Wear chaps, a hard hat, gloves, boots, and eye, face and hearing protection. | Manufacturer; best practice |
| C-000709 | Never reach or kick into the feed. Feed from the side, let go and step back. No loose clothing. Keep the guards and feed controls working, and chock the chipper. Stay clear of the discharge. Shut it down, isolate it and wait until everything stops before you clear a jam. | Manufacturer; best practice (OSHA chipper guidance) |
| C-000710 | Keep skin off hot asphalt, the screed and the truck bed. Wear heat-resistant gloves, long sleeves, long pants and boots, and a face shield where it can splash. Stay upwind of the fumes and keep the paver's fume controls on. Stay out of the way when the truck dumps. | Best practice; safety data sheet |
| C-000711 | Follow the traffic control plan. Get the protection in place before you step into the road, face traffic as you work, and know your way out. Wear high-visibility clothing. | OSHA requirement for traffic control devices and flaggers: 1926.200(g), 1926.201(a). High-visibility clothing in road work: General Duty Clause (OSHA letter, August 5, 2009). Best practice for the rest |
| C-000712 | Light the work, the walkways and the equipment paths, and aim the lights away from drivers and operators. Wear reflective clothing around traffic or equipment. Stop if you can't see or can't be seen. | OSHA requirement for lighting: 1926.26, 1926.56 (OSHA proposed on July 1, 2025 to remove both; no final rule found). Best practice for the rest |
| C-000713 | Set the brake, chock the trailer and support the tongue before you hook up or unhook. Stay out from between the truck and trailer while the truck backs, and keep hands and feet out from under the tongue. Latch and pin the coupler and connect the safety chains before you pull. | Manufacturer; best practice |
| C-000714 | Tie the load down with straps, chains and binders rated for it, and check them before you travel. Stay out of line with a strap or binder when you tighten or release it, and watch for a load that will move when it comes loose. | Best practice; manufacturer |
| C-000715 | Look before you reach or step into brush, tall grass and piles. Wear boots, long pants, long sleeves and gloves. Leave snakes and nests alone. Know the site's first aid and emergency steps for a bite, a sting or a rash. | OSHA requirement to protect and instruct: 1926.604(a)(1), 1926.21(b)(4). Best practice for the rest |
| C-000716 | Use an approved fuel can. Set it on the ground to fill it, never in the truck bed, and keep the nozzle touching the can. Fuel outdoors or where there is good air, close the can, and wipe up spills before you start the engine. | OSHA requirement for approved containers: 1926.152(a)(1). Best practice for the rest |
| C-000717 | Keep the guards in place, and keep hands and feet away from the blade, string or moving plate. Wear protective footwear. Pick up rocks and debris first, and keep people back from where it throws. Shut it off and wait until everything stops before you walk away. Isolate it before you reach in to clear or adjust it. | Manufacturer; best practice |
| C-000718 | Buckle up, put the phone away and drive the posted speed. Secure the load and tools before you go. On site, follow the traffic route and get a spotter to back up near people or where you can't see. | OSHA requirement for a reverse alarm or an observer when the rear view is blocked, on site: 1926.601(b)(4). Best practice for the rest |
| C-000719 | Only trained, authorized people change a propane cylinder. Park, lower the forks if it has them, set the brake and shut it off. Use the designated area with good air, away from ignition sources and low or closed-in spots. Follow the cylinder change instructions, and close the valve first. Wear cold-resistant gloves, long sleeves, safety glasses and a face shield. Check that the new cylinder is the right one, latched and not leaking. Don't restart with a leak: clear the area and report it. | Manufacturer; best practice (OSHA forklift guidance) |
| C-000720 | Set the tower on firm, level ground and put the outriggers down before you raise the mast. Keep everyone clear while it goes up or down. Lower it when the wind goes past what the manufacturer allows. | Manufacturer; best practice |
| C-000721 | Use the pole saw the way the manufacturer says. Keep both hands on the handles, solid footing, and the motor end below your shoulders. Never stand under the limb, and keep everyone out of the drop path. Keep the distance from power lines that the manufacturer requires. Stop the chain before you walk. Wear a hard hat, gloves, boots, and eye, face and hearing protection. | Manufacturer; best practice |

## 4. What each line brings on these steps when picked alone

"Old" is a control from the old library. **The seven vehicle controls** are the ones the old lines bring today: barricades and exclusion zones, spotters near workers, operator and ground crew communication, swing radius, high-visibility clothing, eye contact with the operator, and securing loads.

| Short name | Line | Controls |
|---|---|---|
| Equipment | "Struck-by from equipment" | Seven vehicle controls; old "Do not place any body part between a moving load and a fixed object" |
| Backing | "Backing hazard" | Seven vehicle controls |
| Between | "Caught-between equipment and fixed object" | C-000713 *(if a trailer is hitched)*; old "Do not place any body part between a moving load and a fixed object"; seven vehicle controls |
| Traffic | "Struck-by from vehicle" | C-000711; seven vehicle controls |
| Tip | "Tip-over" | C-000720 *(on a light tower)*; C-000704 *(otherwise)*; C-000705 *(if a trailer, loading or ramps are named)* |
| Load | "Struck-by from shifting material" | C-000714 *(if a load is strapped, or goes on a trailer; not for loose dirt or a dumpster)*; C-000047 *(on a dumpster)*; old "Secure tools, materials, and loads to prevent falling or shifting"; old "Establish barricades and exclusion zones around equipment and work areas" |
| Release | "Struck-by from sudden release" | C-000714; old "Position body out of the direct line of fire" |
| Pinch | "Pinch points from material handling" | C-000713 *(if a trailer is hitched)*; old "Keep hands and body clear of all pinch points and nip points"; old "Use tag lines, push sticks, or tools instead of hands where practical"; old "Maintain clear communication during load or equipment movement" |
| Strain | "Strains and sprains from improper lifting" | C-000671 *(if shoveling)*; C-000655 *(otherwise)* |
| Feet | "Hand and foot injury" | C-000717 |
| Flying | H-HW-029 | C-000054; C-000055; C-000717 *(if mowing or trimming)*; old "Position body out of the direct line of fire" |
| Metal cuts | H-BT-002 | C-000004 *(if steel, chain link or T-posts are named)*; C-000286 *(if aluminum or sheet metal is named)*; C-000654; C-000006; old "Wear proper cut-resistant gloves appropriate for the task" |
| Cuts | "Cuts and lacerations" | C-000654; old "Wear proper cut-resistant gloves appropriate for the task"; old "Keep hands out of line of cut at all times"; C-000054 *(if clearing brush)* |
| Noise | H-BT-019 | Today's |
| Vibration | H-BT-020 | C-000050; C-000051; C-000381; C-000382 |
| Trips | "Trip from grade stakes and uneven terrain" | Old "Keep all walkways and access routes clear of debris, cords, and materials"; old "Wear proper slip-resistant footwear for conditions"; old "Maintain adequate lighting in all work areas" |
| Dust | "Dust inhalation" | C-000320; C-000396; C-000164 |
| Silica | H-DF-017 | C-000319; C-000396; C-000164 |
| Heat | H-HW-021 | Today's |
| Night | "Poor visibility conditions" | C-000712 |
| Fuel | "Flammable liquid and vapor hazard" | C-000670; C-000716 |
| Propane | H-HW-024 | C-000719; C-000198; old "Maintain charged fire extinguisher in the work area at all times" |
| Spill | "Spill and slip hazard" | C-000716; old "Clean spills promptly and mark wet areas"; old "Have spill containment and cleanup materials immediately available" |
| Fuel contact | "Chemical exposure through skin or inhalation" | Old "Wear chemical-resistant gloves appropriate for the chemical"; old "Wear eye and face protection for splash or mist exposure"; C-000670; C-000716; C-000334 |
| Asphalt burn | H-HW-008 | C-000710; C-000147 |
| Asphalt fumes | "Respiratory exposure from fumes and vapors" | C-000710; C-000334; C-000164 |
| Buried lines | "Underground utility strike (gas, electric, water, communications)" | Today's two (811, and hand dig within 24 inches) |
| Open hole | "Falls into open excavation" | Old "Protect floor holes and openings with secured and marked covers"; old "Use guardrails, covers, or barricades at open sides and holes" |
| Hammer | H-BT-030 | C-000656 |
| Truck fall | H-FP-020 | C-000610; C-000611; C-000612 |
| Fall | H-BT-017 | Today's; C-000582 |
| Edge | H-FP-001 | Today's |
| Overhead | H-BT-018 | C-000047; old "Secure tools, materials, and loads to prevent falling or shifting" |
| Shock | "Electrical shock" | C-000628; old "Inspect all cords and tools for damage before use" |

## 5. What the steps show

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

| # | Step | Shows |
|---|---|---|
| 1 | Compact soil | Equipment; Feet; Noise; Trips; Tip (CF, only if you use a ride-on roller); Vibration (CF, only if you use a plate or jumping jack); Dust (CF, only if it is dry and dusty); Silica (CF, only if the material could contain silica) |
| 2 | Compact with roller | Equipment; Between; Backing; Tip; Noise; Trips (CF, only if you work on foot); Dust and Silica (CF, as step 1) |
| 3 | Shovel material | Strain; Trips; Dust and Silica (CF, as step 1); Heat (CF, only if it is hot out) |
| 4 | Haul dirt | Equipment; Backing; Tip; Load; H-SW-004 (CF, only if you raise the bed); Traffic (CF, only if you work near public traffic); Dust and Silica (CF, as step 1) |
| 5 | Drive truck to site | H-SW-006; Backing (CF, only if you back up on site) |
| 6 | Back up truck | Backing; Between |
| 7 | Hook up trailer | Backing; Between; Pinch; Strain |
| 8 | Strap load | Load; Release; Pinch; Strain (CF, only if you lift chains or straps by hand); Truck fall (CF, only if you climb on the load or trailer) |
| 9 | Refuel equipment | Fuel; Spill; Fuel contact; Propane (CF, only if it runs on propane) |
| 10 | Fill gas cans | Fuel; Spill; Fuel contact |
| 11 | Mow grass | Feet; Flying; Noise; Trips; Tip (CF, only if you use a riding mower); H-SW-005 (CF, only if there is tall grass or brush); Heat (CF, as step 3) |
| 12 | Weed eat | Feet; Flying; Noise; Vibration; Trips; H-SW-005 (CF, as step 11); Heat (CF, as step 3) |
| 13 | Clear trees | H-SW-001; H-SW-005; Flying; Noise; Strain; Trips; H-SW-002 (CF, only if you use a chainsaw); H-SW-004 (CF, only if a power line is close); Equipment (CF, only if you use a machine); Fall (CF, only if you leave the ground); Heat (CF, as step 3) |
| 14 | Trim trees | H-SW-001; Flying; Trips; Noise (CF, only if you use power tools); H-SW-002, H-SW-004, Equipment and Fall (CF, as step 13); Strain (CF, only if you drag limbs by hand); H-SW-005 (CF, as step 11); Heat (CF, as step 3) |
| 15 | Clear brush | H-SW-005; Cuts; Strain; Trips; H-SW-001 (CF, only if limbs are bent or hung up); H-SW-002 (CF, as step 13); Flying (CF, only if you use a power cutter); Equipment (CF, as step 13); Heat (CF, as step 3) |
| 16 | Chip brush | H-SW-003; Flying; Noise; Strain; Trips; H-SW-005 (CF, as step 11); Heat (CF, as step 3) |
| 17 | Pave road | Traffic; Equipment; Between; Backing; Noise; Strain; Trips; Asphalt burn and Asphalt fumes (CF, only if you use hot asphalt); H-SW-004 (CF, as step 4); Heat (CF, as step 3) |
| 18 | Lay asphalt | Asphalt burn; Asphalt fumes; Equipment; Between; Backing; Noise; Strain; Trips; Traffic (CF, as step 4); H-SW-004 (CF, as step 4); Heat (CF, as step 3) |
| 19 | Site walk | Trips; Equipment (CF, only if equipment is working nearby); Traffic (CF, only if you walk near moving vehicles); Overhead (CF, only if people are working above you); Edge (CF, only if you go near an open edge or hole); H-SW-005 (CF, as step 11); Heat (CF, as step 3) |
| 20 | Inspect work | Same as step 19 |
| 21 | Mobilize equipment | Equipment (CF, only if a machine is moving or working nearby); Between and Backing (CF, only if you drive it or haul it); Tip (CF, as Backing); H-SW-004 (CF, only if it passes under a power line); Load (CF, only if you haul it on a trailer); Strain (CF, only if you move it by hand); Trips (CF, only if you work on foot); Truck fall (CF, only if you climb on the truck or trailer); H-SW-006 (CF, only if you drive on public roads) |
| 22 | Move equipment | Equipment (CF, only if a machine is moving or working nearby); Between and Backing (CF, only if you drive it or haul it); Tip (CF, as Backing); H-SW-004 (CF, only if it passes under a power line); Load (CF, only if you haul it on a trailer); Strain (CF, only if you move it by hand); Trips (CF, only if you work on foot) |
| 23 | Set up barricades | Strain; Pinch; Trips; Equipment (CF, as step 19); Traffic (CF, as step 4) |
| 24 | Work at night | Night; Trips; Equipment (CF, as step 19); Traffic (CF, as step 4) |
| 25 | Set up light tower | H-SW-004; Tip; Strain; Pinch; Trips; Night (CF, only if it is dark while you set up); Shock (CF, only if you plug in or wire it) |
| 26 | Install fence | Cuts; Metal cuts (CF, only if you handle metal); Strain; Pinch; Trips; Buried lines (CF, only if posts or stakes go in the ground); Open hole (CF, only if you leave post holes open); H-SW-004 (CF, only if you use a post driver or long posts near a line); Equipment (CF, as step 13); Traffic (CF, as step 4); Heat (CF, as step 3) |
| 27 | Drive fence posts | Buried lines; Cuts; Metal cuts (CF, as step 26); Noise; Strain; Pinch; Trips; Hammer (CF, only if you drive them by hand); H-SW-004 (CF, only if a power line is close); Equipment (CF, as step 13); Heat (CF, as step 3) |
| 28 | Install signs | Cuts; Metal cuts (CF, as step 26); Strain; Trips; Buried lines (CF, only if posts go in the ground); Fall (CF, only if you work off the floor); Traffic (CF, as step 4) |
| 29 | Load dumpster | Cuts; Load; Strain; Pinch; Trips; Metal cuts (CF, as step 26); Equipment (CF, as step 13); Truck fall (CF, only if you climb on it) |

**A word in the step makes its line definite:**

- "Roller" or "riding mower" for Tip. "Trailer", "haul" or "drive" makes Equipment, Tip, Between and Backing definite on steps 21 and 22, and "trailer" or "haul" makes Load definite there.
- "Plate" or "jumping jack" for Vibration.
- "Power line" for H-SW-004, "night" for Night, and "road" or "highway" for Traffic.
- "Post" or "stake" for Buried lines, "equipment" for Equipment on steps 19, 23 and 24, and "silica" for Silica.
- "Steel", "chain link", "T-post", "aluminum", "sheet metal" or "metal" for Metal cuts, in place of Cuts. "Wood", "plastic", "vinyl" or "silt" shows Cuts and no Metal cuts line.
- "Propane" or "LP" for Propane, in place of Fuel, Spill and Fuel contact. "Gas", "gasoline", "diesel" or "can" shows no Propane line.
- "At ground level" shows no Fall line.

**A tool, machine or place in the step often brings lines today. Those steps do not change** (§6), apart from the tree steps below.

**The same reading covers:**

| Reads as step | Other ways a crew writes it |
|---|---|
| 1 | "Compact fill", "Run jumping jack" (Vibration definite, no Tip) |
| 2 | "Run roller", "Roll asphalt" (with step 18) |
| 3 | "Shovel dirt", "Rake gravel", "Spread gravel" (Equipment as CF, only if you use a machine) |
| 4 | "Haul fill", "Haul gravel" |
| 5 | "Drive to site", "Travel to site" |
| 7 | "Unhook trailer" |
| 8 | "Tie down load", "Haul equipment on trailer" (with steps 4 and 21) |
| 9 | "Refuel lift" (same as step 9, Propane as CF) |
| 9 | "Refuel mower" (no Propane line) |
| 12 | "String trim weeds" |
| 13 | "Fell trees", "Take down trees", "Tree removal", "Clear fallen trees" |
| 14 | "Prune trees", "Tree trimming", "Trim limbs", "Trim branches" |
| 15 | "Clear and grub", "Grub site", "Clear lot" (Equipment definite) |
| 18 | "Patch asphalt" (Asphalt burn and Asphalt fumes as CF, only if you use hot mix; no H-SW-004) |
| 19 | "Job walk", "Safety walk", "Site visit" |
| 20 | "Inspect site", "Inspect work area" |
| 21 | "Mobilize to site" |
| 23 | "Install barricades", "Set up cones", "Set jersey barriers" (Load definite) |
| 25 | "Set up light plant", "Move light tower" |
| 26 | "Install chain link fence" (Metal cuts definite) |
| 26 | "Install wood fence", "Install vinyl fence" (no Metal cuts line) |
| 26 | "Install silt fence" (Buried lines definite, no Metal cuts line) |
| 27 | "Install sign posts", "Drive T-posts", "Set fence posts" (Open hole CF) |
| 28 | "Hang sign", "Install road signs" (Traffic definite) |
| 29 | "Pick up trash", "Take out trash" (no Equipment, Load or Truck fall) |

### Tree steps that already show some lines

They keep today's lines and controls, and gain:

| Line | On | Shows as |
|---|---|---|
| H-SW-001 | Every tree step | Definite |
| H-SW-002 | Every tree step | Definite when the step names a chainsaw or pole saw. Otherwise CF, only if you use a chainsaw |
| H-SW-004 | Every tree step. On "Trim trees from bucket truck" it shows beside today's lift power line hazard, which does not change: that one is about the lift, and this one is about the limb | Definite when the step names a power line. Otherwise CF, only if a power line is close |

**A tree step** is cutting, cutting down, cutting up, trimming, pruning, clearing, removing or pushing over trees, tree limbs or branches. Checked in v1.4.9-p1, these show some lines today and no falling tree line: "Cut trees", "Cut down trees", "Cut trees with chainsaw", "Cut tree limbs", "Cut trees near power lines", "Cut up fallen tree", "Trim trees with chainsaw", "Trim trees with pole saw", "Prune trees with chainsaw", "Trim trees from bucket truck", "Trim trees from ladder", "Trim trees from lift", "Clear trees with chainsaw", "Clear trees with excavator", "Clear trees with skid steer", "Clear trees with dozer", "Clear trees near power lines with excavator", "Trim trees from bucket truck near power lines", "Push over trees with dozer", "Remove trees", "Remove trees with chainsaw", "Remove trees with excavator", "Remove tree limbs", "Remove fallen tree".

**Not tree steps:** steel column trees ("Erect column trees", "Weld column trees", "Cut column tree splice"), pipe and circuit branches ("Cut branch pipe", "Cut branch line"), stumps, brush, and "Plant trees". They do not change.

## 6. What does not change

**Apart from the tree steps in §5, every step that shows any line in v1.4.9-p1 shows exactly the same lines, notes and controls after this package.** That covers:

- **Steps 30 to 47 of the baseline:** plate compactors, dump truck hauling, loading and unloading equipment, traffic control setup, site cleanup, post holes, stump grinding, "Fuel equipment", refueling a generator or a forklift, propane tanks, "Demobilize", caution tape, "Remove" stumps, brush, fence or barricades, temporary fence panels, and "Final inspection" or "Safety inspection".
- **The 29 steps with a tool, machine or place that the app already knows.** Checked in v1.4.9-p1: "Compact soil with plate compactor", "Haul dirt with dump truck", "Refuel excavator", "Refuel chainsaw", "Mow grass near pond", "Clear brush with chainsaw", "Clear brush with skid steer", "Pave road with hot mix", "Lay hot asphalt", "Cold patch asphalt", "Site walk near open edge", "Move equipment with forklift", "Set up barricades in traffic", "Install fence near trench", "Install silt fence with trencher", "Install signs from ladder", "Install steel fence", "Install steel signs", "Load dumpster with loader".
- "Grade site", "Survey site", "Operate loader", "Auger post holes", "Hand dig", "Compact backfill", "Saw cut asphalt" and every other trade.

The wrong lines and missing lines on these steps are logged as P12-U2.

## 7. Checks for the build

The 29 steps, the wordings under them, every line in §4 picked alone, every step named in §6 against v1.4.9-p1 (lines, notes and controls), plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard or control | Does not |
|---|---|
| Compact with roller (Tip, definite) | Run jumping jack (Tip) |
| Run jumping jack (Vibration, definite) | Compact with roller (Vibration) |
| Compact soil, feet alone (C-000717) | Compact soil, feet alone (C-000698) |
| Shovel material, strain alone (C-000671) | Set up barricades, strain alone (C-000671) |
| Haul dirt (H-SW-004, CF) | Compact with roller (H-SW-004) |
| Drive truck to site (H-SW-006) | Back up truck (H-SW-006) |
| Hook up trailer, pinch alone (C-000713) | Strap load, pinch alone (C-000713) |
| Strap load, sudden release alone (C-000714) | Hook up trailer (Release) |
| Fill gas cans (Fuel; alone brings C-000716) | Move empty gas cans (Fuel) |
| Refuel equipment (Fuel; Propane as CF) | Refuel equipment with diesel (Propane); Refuel equipment (arc flash, Equipment) |
| Refuel equipment, fuel contact alone (C-000670, C-000716) | Refuel equipment, fuel contact alone (the H2S and air monitoring controls) |
| Refuel lift (Fuel; Propane as CF) | Refuel lift with diesel, and Refuel mower (Propane) |
| Refuel lift with propane (Propane; alone brings C-000719) | Refuel lift with propane (Fuel, Spill) |
| Mow grass with riding mower (Tip, definite) | Weed eat (Tip) |
| Mow grass (the mowing lines) | Mow grass near pond (the mowing lines; H-FP-021 only, unchanged) |
| Mow grass, flying alone (C-000717) | Mow grass, flying alone (the sparks and fire extinguisher controls) |
| Trim trees with chainsaw (H-SW-001 and H-SW-002, definite, with today's five lines) | Trim trees (H-SW-002, definite; it shows as CF) |
| Clear trees with excavator (H-SW-001, definite, with today's nine lines) | Clear brush with skid steer (H-SW-001; unchanged) |
| Trim trees from bucket truck near power lines (H-SW-001 and H-SW-004, definite, with today's five lift lines and their controls) | Trim trees from bucket truck (H-SW-004, definite; it shows as CF) |
| Trim trees from bucket truck, tree power line alone (C-000706) | Trim trees from bucket truck, today's lift power line alone (any change from today) |
| Trim trees with pole saw, saw line alone (C-000721) | Trim trees with pole saw, saw line alone (C-000708) |
| Trim trees with chainsaw, saw line alone (C-000708) | Trim trees with chainsaw, saw line alone (C-000721) |
| Remove trees (H-SW-001, with today's lines) | Remove fence (H-SW-001; unchanged) |
| Clear trees near power lines (H-SW-004, definite) | Clear trees (H-SW-004, definite; it shows as CF) |
| Chip brush (H-SW-003) | Clear brush by hand (H-SW-003) |
| Clear brush (H-SW-005, definite) | Pave road (H-SW-005) |
| Lay asphalt (Asphalt burn, definite) | Patch asphalt (Asphalt burn, definite; it shows as CF) |
| Pave road (Traffic, definite) | Install fence (Traffic, definite; it shows as CF) |
| Site walk near equipment (Equipment, definite) | Site walk (Equipment, definite; it shows as CF, and no machine maintenance lines) |
| Work at night (Night; alone brings C-000712) | Set up barricades (Night) |
| Set up light tower (H-SW-004, definite) | Set up light tower (arc flash) |
| Mobilize equipment on trailer, tip alone (C-000704, C-000705) | Mobilize equipment, tip alone (C-000705) |
| Move equipment on trailer (Equipment, definite) | Move equipment, and Mobilize equipment (Equipment, definite; it shows as CF) |
| Move equipment on trailer (Tip and Load, definite) | Move equipment (Tip and Load, definite; they show as CF) |
| Move equipment, equipment alone (stay out of the gap) | Operate loader, equipment alone (any change from today) |
| Haul dirt, load alone (secure the load) | Haul dirt, load alone (C-000714) |
| Load dumpster, load alone (C-000047) | Pick up trash (Load) |
| Set up light tower, tip alone (C-000720) | Set up light tower, tip alone (C-000704) |
| Compact soil, dust alone (C-000320, C-000396) | Compact soil, dust alone (the grinder and saw controls) |
| Shovel silica sand (Silica, definite) | Shovel material (Silica, definite; it shows as CF) |
| Load dumpster, cuts alone (C-000654) | Load dumpster, cuts alone (C-000004) |
| Drive fence posts (Buried lines, definite) | Hang sign on wall (Buried lines, definite) |
| Drive T-posts by hand (Hammer, definite) | Drive fence posts (Hammer, definite; it shows as CF) |
| Install signs (Fall, CF) | Install signs at ground level (Fall); from ladder (Fall; unchanged) |
| Install road signs (Traffic, definite) | Hang safety signs in shop (Traffic, definite) |
| Install chain link fence, metal cuts alone (C-000004) | Install aluminum signs, metal cuts alone (C-000004) |
| Install aluminum signs, metal cuts alone (C-000286) | Install metal signs, metal cuts alone (C-000004, C-000286; task-suited gloves only) |
| Install plastic signs, and Install wood fence (Cuts) | Install plastic signs, and Install wood fence (Metal cuts) |
| Load dumpster with steel, metal cuts alone (C-000004) | Load dumpster with wood (Metal cuts) |
| Install steel fence, and Install steel signs (today's five lines) | Install steel fence, and Install steel signs (any change from today) |
| Install chain link fence (Metal cuts, definite) | Install fence (Metal cuts, definite; it shows as CF, and no electrical lines) |
| Compact with roller, tip alone (C-000704) | Operate loader, tip alone (any control; none, as today) |
| Cut trees (H-SW-001, definite; H-SW-002, CF) | Cut branch pipe, and Erect column trees (H-SW-001; unchanged) |
| Cut trees with chainsaw, tree line alone (C-000707) | Cut trees with chainsaw, today's lines alone (any change from today) |

## 8. Still open

- **P12-U1:** the Manual on Uniform Traffic Control Devices, ANSI Z133, ANSI/ISEA 107, ANSI B71, Florida Department of Transportation standard plans, load securement and commercial vehicle rules, 1910.178 on propane cylinders, asphalt industry guides and equipment manuals have not been read. No control cites them. Part 1926 has not been read in full.
- **P12-U2:** left out by the Product Owner on December 25, 2026. It holds the rest of Part B (wrong lines on nine steps, "Remove trees" included, and eleven lines that bring no controls) and the steps in §6 that name a tool, machine or place. The baseline (§2, §5, §6) has the detail.
- **What a crew will see.** "Remove trees" shows the falling tree line beside today's demolition lines. "Mow grass near pond" shows only the water line, "Clear brush with chainsaw" shows no kickback line, and "Lay hot asphalt" shows hot work and roofing lines instead of the paving lines.
- Landscaping (sod, seed, planting, irrigation), herbicides, burning brush, and asphalt milling and striping are left for later.
