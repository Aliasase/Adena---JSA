> **Repository Record (AD-008 §6):** Package 015, Demolition, r3. Engineer reconciliation of the Architect candidate (`SIL-PKG-015.md`) with the app (v1.5.2-p1) and the registries. **Approved:** Architect review of `91589ff`: APPROVE; merged by the PO as `492c745`, December 27, 2026. Implemented in build v1.5.3-p1 (`SIL-ENGINE-v1.5.3.md`). The text below is the approved r3.

# SIL Package 015 — Demolition: Reconciled, r3

r3 answers the Architect's review of `1ab418fbf0ab90d4f9191e006b93dd68c0b3e12a` (CHANGES, comment 8129939412), which accepted the rest of r2. §9 lists what changed for each finding, r1 and r2. The Architect's hazards, controls and step mapping are kept, apart from the Engineer's changes in §1. Totals: **4 new hazards, 10 new controls, no new policy, no change to the text of any existing control.**

**Scope.** On December 27, 2026 (19:23 UTC) the Product Owner answered "Start demolition". That covers planning. It does not authorize a merge, a build or a release.

**The rule.** Only the steps named in §5 change, with their ordinary equivalents: the same thing in the plural, with an ordinary describing word ("existing", "old", "interior", "wood"), or with a place. There is no general rule for the word "remove". A removal that §5 does not name keeps exactly what it shows today and is left for a later package (P15-U2). On the steps in §5:

- The lines in §5 show, most serious first.
- The nine and the fourteen (baseline §3) come off, and the lines in §5 take their place.
- Any other line the step shows today stays, unless §6 names it as removed.
- A tool, machine, access method or other work named in the step ("from ladder", "with crane", "torch cut", "near traffic") keeps the lines it brings today.
- An exposure the step names always shows, as definite. Nothing else in the step takes it off.
- **Every step that is actual demolition brings C-000112, the A4 glove control,** on its cuts line. §4 says which steps those are.

Every other step shows exactly what it shows in v1.5.2-p1, lines, notes and controls.

The app reads only the words of the step. It does not read the job description or the other steps.

## 1. Engineer changes for the Architect to accept or correct

| # | Change | Why |
|---|---|---|
| E-1 | The new controls are reworded for the crew (§3). Each keeps the Architect's instruction and numbers | Shorter sentences and field words |
| E-2 | The candidate's bundles become single lines the app already has (§4) | A crew picks one line at a time |
| E-3 | One structural line, H-BT-013, stands for structural collapse, as the candidate asks. It never brings trench controls. The old lines still bring the right controls on a saved JSA: the collapse and unstable structure lines as Collapse, and the two "collapsing material" lines as Collapse only where the step shows Collapse as definite, otherwise as Falling piece (§4) | A loose cabinet is not a structural collapse |
| E-4 | Debris landing on people uses "Falling debris from demolition", not H-BT-018, except where the step shows H-BT-018 today | It is the plainer name, it already shows, and H-BT-018 is worded for tools and materials |
| E-5 | General demolition dust uses "Dust inhalation", not H-DF-018. Concrete, block, brick, mortar and stucco use H-DF-017. Tile, plaster and insulation show Dust, with Silica as Confirm first on tile and plaster | H-DF-018 is worded for drilling, cutting and sanding. Tile, plaster and insulation do not establish silica by themselves |
| E-6 | The cuts line follows the material: "Sharp edges and exposed rebar" on concrete and masonry, H-BT-002 on metal, "Cuts and lacerations" on the rest. C-000631, on bar ends that could impale, comes only when the step names rebar, dowels or bar, and on the Impalement line | "Exposed rebar" does not belong on cabinets or carpet, and most concrete and block has no bar standing up |
| E-7 | C-000376 is not used on a cut or falling piece. The old control "Keep hands and body clear of all pinch points and nip points" is | C-000376 is about material being fastened |
| E-8 | Work that opens the ground (footing, foundation, tearing up, breaking out or removing pavement, a sidewalk or a curb) shows "Underground utility strike (gas, electric, water, communications)", not hidden utilities in walls and floors. Cutting only the surface shows it as Confirm first. It brings the live 811 and dig zone controls word for word, and C-000304 | The line is in the ground, not in a wall. The live dig zone control is Florida's 24 inches from either outside edge, or the wider zone the state or site requires (Package 008). It is not a national figure |
| E-9 | "Demo footing" and "Remove foundation" keep "Cave-in / trench collapse" and "Falls into open excavation" as Confirm first, only if you dig down to it, each with its own controls from today. The other trench lines come off. No trench control goes on Collapse | The candidate keeps them only when digging is named. A footing is usually below grade, and the Product Owner's rule keeps hazards when wording is ambiguous |
| E-10 | **Baseline correction.** "Install temporary shoring" does not change. Its trench lines already show as Confirm first with their own condition (Package 007), and so do the entry lines on tanks (Package 010). The baseline did not say so. Only "Install shoring for demolition" loses the trench lines | Found while checking the notes on each step |
| E-11 | "Shut off utilities", "Cap utilities", "Disconnect utilities" and "Verify utilities are disconnected" show start-up, shock, pressure and gas as Confirm first, by type of line. Today the last two show electrical lines as definite. Each service the step names makes its own lines definite. "Disconnect gas and electrical utilities" shows both | Candidate §6, item 8 |
| E-12 | C-000747 goes on the shock, pressure, gas and hidden or buried utilities lines only where the step is demolition or prepares for it. An ordinary cap or disconnect uses the isolation controls for that service. "Unexpected energization" is not added to a water or gas line | C-000747 is a before-demolition check. A water line does not start up |
| E-13 | "Cut and cap pipe" reads as step 47 and keeps the hot work lines and controls it shows today. It was not in the baseline | It shows cutting and hot work lines today and nothing on pressure |
| E-14 | Eleven ordinary removals read as the approved step for the same work: "Remove trash" as "Haul trash", "Remove brush" as "Clear brush", "Remove trees" as "Clear trees" (every tree line it shows today stays), "Remove barricades" and "Remove cones" as "Take down barricades", "Remove temporary fence" and "Remove fence" as "Take down fence", "Remove wheels" as "Replace wheels", "Remove hose" as "Replace hose", "Remove battery" as "Replace battery", "Remove filter" as "Change filter". The hose, battery and filter steps keep "Unexpected energization during maintenance", and the hose and filter steps keep "Pinch points from rotating or moving parts", with C-000732, C-000733, C-000734, C-000698 and the rest of their approved controls. They are Confirm first where the approved step shows them that way, and definite when the step names the equipment | No new content. Taking the nine off would otherwise leave them empty, or short of lines the same job already shows. These two lines are about isolating equipment before hands go in, not about starting it back up |
| E-15 | The ordinary removals listed in §5 show cuts, strain or a load coming loose as Confirm first only where that could happen with that item. "Remove water", "Remove plastic", "Remove caution tape", "Demobilize" and "Demobilize equipment" have no fitting line and show nothing once the wrong ones are off | The Architect's review. Nothing is made up to fill an empty step |
| E-16 | Eight removals the app can't place ("Remove platform", "Remove canopy", "Remove scenery" and the others named in §5) show the unclear set: cuts as definite, and the falling piece, weight, support, access, services, people below, dust, noise, and lead or asbestos as Confirm first | Candidate §6, item 1, and the Architect's review. Nothing in the nine is lost, it is only no longer stated as fact |
| E-17 | Windows and doors keep the fall through the opening as definite, as today, unless the step says the work is at ground level. Then it is Confirm first, only if there is a drop. A stated drop or upper floor always makes it definite | The step usually doesn't say, and the line is approved as definite in Package 005 |
| E-18 | On debris steps today's seven housekeeping lines stay, and three of them gain controls | The candidate says to keep legitimate lines and give each a control |
| E-19 | Cleanup of debris with no demolition word brings the ordinary cut-resistant glove control. "Demo debris" brings C-000112 | P-000002 covers demolition. "Load debris" may be general trash |
| E-20 | Label changes in §3: C-000742 also cites 1926.854(c) for wind and weather on a wall. C-000743 cites 1926.853 only for shoring weakened floors. C-000748 states the enclosed cab as the approved cab method, and leaves room for another method with its own assessment. C-000751 is guidance only | The rule text, and OSHA's letter of July 25, 2019 (an open cab with water does not meet Table 1), as read December 27, 2026 |
| E-21 | C-000742 gains "Stay off the top of a wall in high wind or bad weather" | 1926.854(c) is an ordinary field condition and no approved control says it for demolition |
| E-22 | "Reduced communication in noisy areas" shows wherever Noise is definite, with the old hand signal and radio control. "Vibration exposure from jackhammer", "Fatigue from prolonged vibration" and "Musculoskeletal strain" fold into H-BT-020 and the strain line | The candidate asks for no duplicate vibration lines. The communication line brings no control today |
| E-23 | "Demo", "Demolition" and "Selective demolition" with nothing named get their own set, GENERAL. What comes down, how high and what it is made of are Confirm first | Candidate §6, item 9. Raised by the Codex review of `ae5a5a5`: r1 first read them as a whole building, with collapse stated as fact |
| E-24 | Which steps are actual demolition for C-000112 is now a named list (§4). Running a jackhammer, chipping concrete, scraping a floor, preparing, shoring, and "Cut concrete with demo saw" are not on it by themselves. Light fixtures are. "Remove wire" is not, and neither is a fixture, equipment or furniture the step calls loose, portable or movable | The Architect's reviews: a tool, a prep step or part of a word is not demolition. Built-in fixtures are part of the building. PO Decision 003 §2 keeps ordinary component removal out |
| E-25 | "Remove chains" and "Remove straps" show "Struck-by from shifting material" as Confirm first, only if they are holding a load, with C-000714 | Candidate step 60 asks to keep attached load controls. The line and control are approved, and a strap that lets go of a load is the real exposure. Actual lifting and rigging keeps its Package 004 release controls. Slings and straps never go on or around forks |
| E-26 | More ordinary wordings from the same 510 are named under §5 ("Remove debris", "Remove insulation", "Remove trim", "Remove toilets", "Remove door frames" and others). "Demo pump" and "Demo ride" get only the old list put right: no equipment lines are added. Every wording the package does not name stays as it is today, "Hydro demolition" among them | With no general rule, a wording has to be named to change. Baseline §9 leaves dismantling rides, cranes, conveyors and pumps out, beyond the nine and the fourteen. Hydro demolition is its own high-pressure method |

**Checked:** every reused control and hazard number exists in the app with the meaning the candidate gives it. The candidate's C-000718 is about driving, so it is used only for backing and hauling. C-000669 is about drilling, so it is not used; the old 811 and hand dig controls are.

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-DM-001 | Floor or work surface giving way under equipment, debris or workers | C-000743; C-000742 |
| H-DM-002 | Cuts or punctures from broken or falling glass | C-000749; C-000112 *(demolition)*; C-000054; C-000055; C-000654 |
| H-DM-003 | Harmful or flammable contents left in a pipe, tank or equipment being removed | C-000750; C-000242; C-000243; C-000695 *(if it holds pressure)*; C-000331 *(if it could splash)* |
| H-DM-004 | Breathing in or touching mold on damaged material | C-000751 |

## 3. New controls

References stay out of crew wording. All are for construction work, 29 CFR 1926.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000742 | Don't start until the competent person clears the area and the removal order. Shore or brace weak parts before anyone goes in or cuts. Take exterior walls and floors down from the top. Take steel down tier by tier. Follow the approved order for everything else. Never undercut a wall or take out a support early. Stay off the top of a wall in high wind or bad weather. If anything shifts, cracks or comes loose, stop and get everyone clear. Leave every wall stable at the end of the shift. | OSHA requirement: 1926.850(a), (b), (j); 1926.854(b), (c), (d), (h); 1926.858(c), (d); 1926.859(g). Best practice for the stop and clear sentence and for the order of interior work |
| C-000743 | Confirm the floor can carry the machine, the people and the debris before you load it. Shore a weakened floor first. Clear debris as you go so it doesn't pile up past the approved load. Keep machines back from openings, with a curb or stop at the edge. | OSHA requirement: 1926.853 for shoring; 1926.854(a); 1926.856(a), (b); 1926.857(a). Best practice for clearing as you go |
| C-000744 | Guard or cover each opening as soon as you make it, and move the protection as the opening grows. Work from a sound surface. Never tie off to the piece you are taking out. Stop if the edge gets weak. | OSHA requirement: 1926.850(g), (i); 1926.501(b)(4). Best practice for the rest. P-000003 still applies |
| C-000745 | Close off the drop area and keep everyone out. When you drop debris through a floor hole without a chute, barricade the landing at least 42 inches high and 6 feet back from the edge of the opening above, with a warning sign on each level. Stop dropping before anyone goes in to clear it. | OSHA requirement: 1926.850(h); 1926.252(b); 1926.852(a). Best practice for agreeing on the stop |
| C-000746 | Use an approved chute that is secured in place. Use an enclosed chute for any drop of more than 20 feet outside the building, and wherever the chute is steep. Put a guardrail at the dump opening, cover the gaps around the chute, and use the stop for wheelbarrows and equipment. Keep the openings on lower floors closed when nobody is using them. Have one assigned, competent employee run the gate and control trucks backing in and loading. Keep people clear while debris is moving, and close off the bottom when work stops. | OSHA requirement: 1926.252(a); 1926.852(a) to (g). Manufacturer; best practice for securing it |
| C-000747 | Before demolition starts, confirm that the power, gas, water, steam and other lines feeding the area are shut off, capped or controlled outside the building, and that the utility company was told. Mark and protect any line that has to stay on. Stop if you find a line you can't identify or can't confirm is off. | OSHA requirement: 1926.850(c), (d). Best practice for marking and stopping |
| C-000748 | Keep everyone else out of the machine's swing, its travel path and the area where material can fall. Stop the machine and get the all-clear before anyone goes in. Use the cab protection and attachment approved for the work. When the machine breaks concrete, block or brick, run it from an enclosed cab, keep the cab closed, and wet the material down when anyone is working outside the cab. Any other method needs its own approved dust plan first. | OSHA requirement: 1926.859(a), (g) for keeping people out. 1926.1153(c)(1), Table 1 (xvii), and (c)(2)(iii) for the enclosed cab, and water or suppressant as necessary when employees outside it are in the task; the other method is an exposure assessment under (d). Manufacturer; best practice for the rest |
| C-000749 | Take out glass that could break and hurt someone before you take down what is around it. Keep others out from under it. Handle it with cut-resistant gloves and eye and face protection, and put broken glass in a solid container. | OSHA requirement: 1926.850(f); 1926.102(a)(1). Company policy P-000002 for demolition gloves. Best practice for handling |
| C-000750 | Find out what the tank, pipe or equipment held before you open or cut it. Isolate it and let the pressure off safely. If it could hold anything harmful or flammable, have it tested and cleaned out or purged under the approved plan first. Stop if nobody knows what was in it. This does not clear anyone to go inside. | OSHA requirement: 1926.850(e). Best practice for isolation and pressure |
| C-000751 | Stop and have suspected mold checked before you disturb it. Keep others out. Follow the approved cleanup plan, with the gloves, goggles, clothing and respirator it calls for. | OSHA guidance (Safety and Health Information Bulletin 03-10-10), not a requirement. Best practice |

## 4. What each line brings on these steps when picked alone

"Old" is a control from the old library. "Today's" means what the line brings in v1.5.2-p1. It is used only where that was run and is not empty. No line in this table comes up empty.

**Actual demolition** means the work itself takes a building or structure apart, or a demolition word is attached to the thing being taken down:

- **Yes:** steps 1 to 7, 9, 10, 12, 13, 23 to 30, 32, 34, 36 to 41, 44, 46 and 49. In 31, "Break concrete", "Bust up concrete" and "Tear up concrete". In 35, "Saw cut slab for demo". In 42 and 43, those with a demolition word, such as "Demo equipment" and "Demo tank". In 45, "Demo wiring", "Demo lights", "Remove light fixtures", "Remove plumbing fixtures" and "Remove toilets". Step 52, handling demo debris. "Remove fixtures", and the cladding and insulation wordings under §5.
- **No, unless the step says it is for demolition:** 8, 11, 14 to 22, "Chip concrete", 33, "Cut concrete with demo saw", the rest of 42, 43 and 45, 47, 48, 50, 51, 53 to 62, and the rest of the unclear set. "Break concrete for demo" and "Jackhammer concrete for demo" are yes.

**Before demolition** means the step gets a demolition area ready: 54 to 56, "before demo", "for demo". C-000747 comes on these and on actual demolition. C-000112 comes only on actual demolition.

**Gloves.** On actual demolition every cuts line leads with C-000112. On any other step the cuts line brings what policy already gives it: C-000004 with steel (P-000001), C-000112 with a knife or stainless steel lath (P-000002), and C-000276, no gloves, at an exposed rotating spindle. Old "Wear proper cut-resistant gloves appropriate for the task" comes only where none of those applies, and never in their place. On a step with both demolition and an exposed spindle, C-000112 is for handling the material and C-000276 is for the machine.

| Short name | Line | Controls |
|---|---|---|
| Collapse | H-BT-013 | C-000742; C-000234; C-000235; C-000236; C-000031 *(steel or bracing)* |
| Floor | H-DM-001 | §2 |
| Falling piece | H-HW-032 | C-000230; C-000231; C-000232; old "Keep hands and body clear of all pinch points and nip points" |
| Heavy piece | H-RH-071 | C-000501; C-000503; C-000502; C-000242 |
| Below | "Falling debris from demolition" | C-000746 *(chute)*; C-000745 *(debris is dropped, thrown or dumped down, or lands from a chute or opening)*; C-000047; C-000231; C-000609; C-000054; C-000055; C-000111 |
| Opening | H-FP-003 | C-000744; C-000551; C-000552; C-000553; C-000554; C-000039; C-000042; C-000043; C-000044 |
| Wall opening | H-FP-022 | C-000744; C-000614; C-000039; C-000042; C-000043; C-000044; C-000609; C-000047 |
| Edge | H-FP-001, H-FP-002, H-FP-010 or H-BT-017, whichever the step shows today | C-000744, then today's |
| Fall | H-BT-017 | C-000039; C-000042; C-000043; C-000044; old "Use aerial lift or scaffold for extended overhead or elevated work" |
| Hidden | "Hidden utilities in walls and floors" | C-000747 *(demolition or before it)*; C-000301; C-000302; C-000304; C-000305 |
| Buried | "Underground utility strike (gas, electric, water, communications)" | Old "Call 811 and verify all utilities located before any digging"; old "Hand dig or hydrovac within 24 inches of either outside edge of a marked utility, or a wider zone the state or site requires, to find its exact location. Supervise any machine digging in that zone. Stop if the clearance is uncertain."; C-000304; C-000305; C-000747 *(demolition or before it)*. C-000669 stays on its Package 008 steps only |
| Shock | "Electrical shock" | C-000747 *(demolition or before it)*; C-000628; C-000741; C-000732 and C-000733 *(shutting off or disconnecting power)*. On step 44, then today's |
| Arc | "Arc flash and arc blast" | Shutting off, disconnecting or verifying utilities, or a closed switch (15, 16, 47, 48): old "Use only qualified and authorized electrical workers for energized work"; old "Use appropriate PPE including arc-rated clothing for electrical exposure"; old "Position body out of the direct line of fire", as "Shut off power" brings today (Package 014). Exposed wiring or parts named, or steps 44 and 45: C-000628; C-000741; then today's (14 controls, run on "Demo wiring") |
| Start | Equipment: "Unexpected energization during maintenance". Electrical and utilities: "Unexpected energization" | C-000732; C-000734; C-000733; C-000242; C-000628 and C-000741 *(electrical)* |
| Stored | Equipment: "Stored energy release (hydraulic, pneumatic, gravity, spring)". Electrical and utilities: "Stored energy release" | C-000734; C-000732; C-000733; C-000242; C-000695 *(if pressure)*; C-000060 *(if hydraulic)*; C-000628 and C-000741 *(electrical)* |
| Raised | H-LO-001 | C-000736; C-000734; C-000242 |
| Pressure | "Stored pressure release injury" | C-000736 *(if Raised shows, first)*; C-000747 *(demolition or before it)*; C-000699 *(gas line, before C-000695)*; C-000695; C-000732; C-000242; C-000243; C-000060 *(if hydraulic)*; C-000070 *(if air)* |
| Gas | H-PE-002 | C-000747 *(demolition or before it)*; C-000699; C-000242; C-000695. The gas plan, C-000699, comes before any gas is released |
| Contents | H-DM-003 | §2 |
| Asbestos | "Lead or asbestos in older structures" | C-000322; C-000323; C-000324; C-000701 *(insulation)*; C-000169 *(only when the step cuts, welds, burns or grinds metal and names lead or lead paint)* |
| Insulation | H-PE-003 | C-000701; C-000334 |
| Mold | H-DM-004 | §2 |
| Silica | H-DF-017 | C-000748 *(only when a machine does the breaking)*; C-000315; C-000319; C-000318; C-000271; C-000164 |
| Dust | "Dust inhalation" | C-000318; C-000164; C-000321 *(power tool)* |
| Cuts | Concrete and masonry: "Sharp edges and exposed rebar". Metal: H-BT-002. The rest: "Cuts and lacerations" | C-000112 *(demolition)*; C-000654; C-000653; C-000006 *(metal)*; C-000631 *(only when rebar, dowels or bar is named)* |
| Nails | H-FW-003 | C-000653; C-000654; C-000054; C-000656 *(hammer)*; C-000112 *(demolition)* |
| Glass | H-DM-002 | §2 |
| Flying | H-HW-029 | C-000054; C-000055; C-000111; C-000331 *(wet cutting or slurry)*; C-000221 *(grinder or cut-off saw)*; old "Ensure tool guards are in place before operation" *(power tool)* |
| Noise | H-BT-019 | C-000049; old "Limit duration of exposure to high noise where feasible" |
| Vibration | H-BT-020 | C-000380; C-000050; C-000381; C-000382; C-000051 |
| Signals | "Reduced communication in noisy areas" | Old "Communicate with hand signals or radios in high-noise areas" |
| Strain | "Strains and sprains from improper lifting" | C-000697 |
| Trips | "Trips from debris and cords" | C-000653; C-000074; old "Keep all walkways and access routes clear of debris, cords, and materials" |
| Housekeeping, the rest | "Falls from elevated unprotected surfaces"; "Slips from wet or contaminated surfaces"; "Fire load from combustible storage" | Today's (7, 6 and 1 controls, run on "Haul debris") |
| Access | "Blocked access and egress"; "Poor emergency access" | C-000653; old "Keep all walkways and access routes clear of debris, cords, and materials" |
| Impalement | "Impalement from protruding objects" | C-000653; C-000654; C-000631 *(rebar)* |
| Shore | H-RH-069 | C-000742; C-000235; C-000236; C-000470 |
| Fitting | H-BT-001 | C-000376 |
| Shifting | "Struck-by from shifting material" | C-000470; C-000469; C-000697; C-000714 *(tied load)* |
| Gate | "Pinch from gate and flow control mechanisms" | C-000746; old "Keep hands and body clear of all pinch points and nip points"; old "Maintain clear communication during load or equipment movement"; old "Do not place any body part between a moving load and a fixed object" |
| Truck | H-FP-020 | C-000610; C-000611; C-000612 |
| Backing | "Struck-by from vehicle" | C-000469; C-000718; old "Use spotters when equipment is operating near workers" |
| Machine | The nine machine lines "Demo with excavator" shows today, Tip-over apart. Only when a machine does the demolition | C-000748, then today's |
| Machine nearby | "Struck-by from equipment" | C-000469; old "Establish barricades and exclusion zones around equipment and work areas"; old "Use spotters when equipment is operating near workers"; old "Never assume equipment operator can see you — make eye contact before approaching" |
| Tip-over | "Tip-over" | C-000704; C-000743 |
| Overhead | "Overhead work exposure"; "Struck-by from overhead steel" | C-000047; C-000231; C-000609 |

**A line kept from an older JSA.** On §5 steps:

| Old line | Brings |
|---|---|
| "Structural collapse from removal of load-bearing elements"; "Unstable structure during phased demo"; "Unstable structure during phased demolition" | As Collapse |
| "Struck-by from collapsing material"; "Struck-by from collapsing structure or material" | As Collapse where the step shows Collapse as definite. Otherwise as Falling piece, then Below where the step shows it |
| "Hidden utilities in walls and slabs" | As Hidden |
| "Lead or asbestos exposure in older structures" | As Asbestos |
| "Silica and dust exposure" | As Silica, then C-000321 |
| "Noise and vibration" | As Noise, then Vibration |
| "Vibration exposure from jackhammer"; "Fatigue from prolonged vibration" | As Vibration |
| "Manual handling injuries from heavy debris"; "Musculoskeletal strain" | As Strain |

A step that shows a real trench keeps today's trench controls on its trench lines.

## 5. What the steps show

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

| Condition | Note the crew sees |
|---|---|
| holds | only if it holds something up |
| weak | only if part of it is damaged, weak or already cut |
| suspended | only if you are on a floor, roof or deck above ground |
| piled | only if debris is piled on a floor above ground |
| opening | only if you open up a floor or roof |
| drop | only if there is a drop on the other side |
| climb | only if you climb or work off the ground |
| below | only if people could be under it |
| overhead | only if work is going on overhead |
| behind | only if pipe or wire could be in it or behind it |
| connected | only if it is still tied to power, gas or piping |
| electric | only if an electrical line is involved |
| piping | only if a water, steam or air line is involved |
| gas | only if a gas line is involved |
| surveyed | only if the site survey found it or nobody has checked. Check the survey before you disturb anything |
| insulated | only if it is insulated and the site survey hasn't cleared it. Check before you disturb it |
| painted | only if it has old paint or fireproofing and the site survey hasn't cleared it. Check before you disturb it |
| masonry | only if it has concrete, block, brick, mortar or other cement in it |
| mineral | only if you break, cut or grind it |
| dusty | only if there is dust or dirt on it |
| power | only if you use a power tool |
| hammer | only if you use a breaker or chipping hammer |
| glass | only if there is glass in it |
| nails | only if it has nails, screws or staples |
| machine | only if a machine is working nearby |
| dig | only if you dig down to it |
| ground | only if you go through into the ground under it |
| rebar | only if cut rebar is left sticking out |
| loose | only if it can fall, swing or drop when it comes free |
| load | only if it is holding a load |
| powered | only if it has a motor, pump or agitator |
| traffic | only if you work near public traffic |
| bed | only if you get on the truck or in the dumpster |
| raised | only if a part is raised or you work under it |
| press | only if it holds pressure |
| residue | only if something could be left in it |
| heavy | only if it is heavy or awkward |
| sharp | only if it has sharp edges |
| fasten | only if you drill or fasten into a wall or floor |

### Sets used below

| Set | Shows |
|---|---|
| WALL | Collapse; Falling piece; Hidden; Cuts; Flying; Dust; Strain; Asbestos (CF, surveyed); Silica (CF, masonry); Below (CF, below); Floor (CF, suspended); Fall (CF, climb); Noise (CF, power) |
| MASONRY WALL | Collapse; Falling piece; Hidden; Cuts; Flying; Silica; Strain; Asbestos (CF, surveyed); Below (CF, below); Floor (CF, suspended); Fall (CF, climb); Noise (CF, power); Vibration (CF, hammer) |
| CEILING | Below; Falling piece; Hidden; Cuts; Flying; Dust; Strain; Collapse (CF, holds); Asbestos (CF, surveyed); Fall (CF, climb); Noise (CF, power) |
| FINISH | Cuts; Flying; Dust; Strain; Trips; Asbestos (CF, surveyed); Silica (CF, masonry); Hidden (CF, behind); Nails (CF, nails); Noise (CF, power) |
| GENERAL | Cuts; Flying; Falling piece; Dust; Strain; Trips; Collapse (CF, holds); Below (CF, below); Hidden (CF, behind); Floor (CF, suspended); Opening (CF, opening); Fall (CF, climb); Asbestos (CF, surveyed); Silica (CF, masonry); Glass (CF, glass); Noise (CF, power); Machine nearby (CF, machine) |
| BUILDING | Collapse; Below; Falling piece; Hidden; Cuts; Flying; Dust; Strain; Trips; Floor (CF, suspended); Opening (CF, opening); Fall (CF, climb); Asbestos (CF, surveyed); Silica (CF, masonry); Glass (CF, glass); Noise (CF, power); Machine nearby (CF, machine) |
| SLAB | Hidden; Cuts; Flying; Silica; Strain; Trips; Impalement (CF, rebar); Falling piece (CF, suspended); Collapse (CF, holds); Floor (CF, suspended); Opening (CF, opening); Noise (CF, power); Vibration (CF, hammer) |
| PAVEMENT | Buried; Cuts; Flying; Strain; Trips; Silica (CF, mineral); Noise (CF, power); Vibration (CF, hammer); Machine nearby (CF, machine); Backing (CF, traffic). Cutting or sawing only the surface: Buried (CF, ground) |
| STEEL | Collapse; Falling piece; Cuts; Strain; Below (CF, below); Fall (CF, climb); Floor (CF, suspended); Asbestos (CF, painted); Hidden (CF, behind) |
| MACHINE | Machine; Tip-over; Hidden; Cuts; Flying; Dust; Noise; Signals; Collapse (CF, holds); Falling piece (CF, loose); Below (CF, below); Silica (CF, masonry); Floor (CF, suspended). Then the lines of the thing being taken down, as definite as they are without the machine |
| EQUIPMENT | Start; Stored; Heavy piece; Cuts; Strain; Shock (CF, connected); Pressure (CF, press); Contents (CF, residue); Raised (CF, raised); Hidden (CF, connected); Collapse (CF, holds); Fall (CF, climb); Below (CF, below); Asbestos (CF, insulated) |
| DEBRIS | Cuts; Strain; and today's seven lines; Dust (CF, dusty); Below (CF, overhead); Floor (CF, piled); Machine nearby (CF, machine) |
| SETUP | Trips; Collapse (CF, weak); Hidden (CF, connected); Opening (CF, suspended); Wall opening (CF, drop); Below (CF, overhead) |
| UNCLEAR | Cuts; Falling piece (CF, loose); Strain (CF, heavy); Collapse (CF, holds); Hidden (CF, behind); Below (CF, below); Fall (CF, climb); Asbestos (CF, surveyed); Dust (CF, dusty); Noise (CF, power) |
| ORDINARY | Its other lines from today, and the lines in the ordinary items table below. Nothing else |

**Ordinary items.** These items only, with their ordinary equivalents:

| Item removed | Shows, with its other lines from today |
|---|---|
| Screws, clips, shims, stakes, packaging | Cuts (CF, sharp) |
| Tools, pallets, crates, furniture | Cuts (CF, sharp); Strain (CF, heavy) |
| Stumps, dirt, mud, snow, tarp, covers | Strain (CF, heavy) |
| Chains, straps | Shifting (CF, load); Strain (CF, heavy) |
| Tape, fasteners, bolts, valve, flange, gasket, "Remove disconnected component" | Only its other lines from today |
| Water, plastic, caution tape; "Demobilize"; "Demobilize equipment" | Nothing |

### Part A — steps that show nothing today

| # | Step | Shows |
|---|---|---|
| 1, 2 | Take down wall; Knock out wall | WALL |
| 3 | Take down ceiling | CEILING |
| 4 | Gut interior | GENERAL, with Below and Hidden definite |
| 5 | Take out cabinets | Falling piece; Cuts; Strain; Hidden (CF, behind); Fall (CF, climb); Dust (CF, dusty); Asbestos (CF, surveyed); Nails (CF, nails) |
| 6 | Rip out carpet | Cuts; Strain; Trips; Nails (CF, nails); Dust (CF, dusty); Asbestos (CF, surveyed) |
| 7 | Rip up floor | FINISH, with Falling piece (CF, suspended); Collapse (CF, holds); Floor (CF, suspended); Opening (CF, opening) |
| 8 | Scrape floor | FINISH, without Hidden. Silica stays Confirm first unless concrete or mortar is named |
| 9 | Knock down building | BUILDING |
| 10 | Take down steel | STEEL |
| 11 | Disassemble equipment | EQUIPMENT |
| 12 | Tear up asphalt | PAVEMENT |
| 13 | Tear up sidewalk | PAVEMENT, with Silica definite |
| 14 | Take down sign | Falling piece; Cuts; Strain; Shock (CF, connected); Collapse (CF, holds); Fall (CF, climb); Below (CF, below) |
| 15 | Shut off utilities | Start (CF, electric); Shock (CF, electric); Pressure (CF, piping); Gas (CF, gas) |
| 16 | Cap utilities | As 15, with Hidden, Cuts and Strain |
| 17, 18 | Shore wall; Brace wall | Collapse; Shore; Fitting; Strain; Floor (CF, suspended); Hidden (CF, fasten); Fall (CF, climb); Below (CF, below) |
| 19 | Set up dust containment | Strain; Trips; Dust (CF, dusty); Asbestos (CF, surveyed); Fall (CF, climb) |
| 20 | Load scrap | Cuts; Strain; Shifting; Trips; Machine nearby (CF, machine); Truck (CF, bed); Below (CF, overhead); Glass (CF, glass) |
| 21 | Swap dumpster | Backing; Shifting; Trips; Cuts (CF, sharp); Strain (CF, heavy); Machine nearby (CF, machine) |
| 22 | De-nail lumber | Nails; Flying; Strain; Trips |

### Part B — steps that show something today

| # | Step | Shows |
|---|---|---|
| 23 | Demolition; Selective demolition | GENERAL |
| 23 | Demolish building | BUILDING |
| 23 | Demo wall; Tear out wall | WALL |
| 23 | Demo ceiling | CEILING |
| 23 | Demo floor | As 7 |
| 23 | Demo cabinets | As 5 |
| 23 | Demo tile | FINISH |
| 24 | Remove wall | WALL |
| 24 | Remove ceiling | CEILING |
| 24 | Remove flooring; Remove tile | FINISH |
| 24 | Remove cabinets | As 5 |
| 24 | Tear down building | BUILDING |
| 25 | Remove load bearing wall | WALL, with Below definite |
| 26 | Demo drywall; Remove drywall | WALL, with Collapse (CF, holds) |
| 26 | Remove ceiling grid | CEILING |
| 27 | Rip out drywall; Strip drywall | As 26 |
| 28, 29 | Remove windows; Remove storefront; Take out window | Wall opening; Glass; Falling piece; Cuts; Strain; Asbestos (CF, surveyed); Below (CF, below); Hidden (CF, behind); Fall (CF, climb) |
| 28, 29 | Remove doors; Take out door | As above, with Glass (CF, glass) |
| 30 | Demo concrete; Break out slab | SLAB |
| 30 | Demo block wall; Demo brick wall | MASONRY WALL |
| 31 | Break concrete; Bust up concrete; Tear up concrete; Chip concrete | SLAB |
| 32 | Knock down block wall; Knock out block | MASONRY WALL |
| 33 | Jackhammer concrete | SLAB, with Noise, Vibration and Signals definite |
| 33 | Run jackhammer | As above, with Silica (CF, masonry), Hidden (CF, behind) and Dust (CF, dusty) |
| 34 | Demo footing; Remove foundation | Buried; Cuts; Flying; Silica; Strain; Trips; Collapse (CF, holds); Noise (CF, power); Vibration (CF, hammer); Impalement (CF, rebar); Machine nearby (CF, machine); "Cave-in / trench collapse" and "Falls into open excavation" (CF, dig) |
| 35 | Saw cut slab for demo; Cut concrete with demo saw | Today's saw lines; Silica; Hidden; Cuts; Trips; Signals; Collapse (CF, holds); Floor (CF, suspended); Opening (CF, opening) |
| 36 | Demo with excavator; Demo with skid steer | MACHINE |
| 36 | Demolish building with excavator | MACHINE, with BUILDING |
| 37, 38 | Break concrete with hoe ram; Hammer concrete with excavator | MACHINE, with Silica definite |
| 39 | Demo mezzanine | Edge; Collapse; Floor; Falling piece; Below; Hidden; Cuts; Dust; Strain; Opening (CF, opening); Asbestos (CF, surveyed); Noise (CF, power) |
| 39 | Demo roof; Demo stairs | As above, with Floor (CF, weak) |
| 39 | Demo skylight | Opening; Glass; Falling piece; Below; Cuts; Strain; Fall (CF, climb); Asbestos (CF, surveyed) |
| 40 | Demo structural steel; Demo steel; Remove steel beams; Remove columns | STEEL, with today's steel lines |
| 41 | Dismantle steel structure | STEEL |
| 41 | Dismantle structure | BUILDING |
| 42 | Remove equipment; Dismantle equipment; Dismantle machine; Demo equipment; Remove HVAC unit | EQUIPMENT |
| 43 | Demo tank; Remove tank; Dismantle tank | Contents; Falling piece; Heavy piece; Cuts; Strain; Start (CF, powered); Stored (CF, powered); Pressure (CF, press); Shock (CF, connected); Fall (CF, climb); Below (CF, below); Asbestos (CF, painted); and today's entry lines, Confirm first as they are. A named motor, pump, mixer or agitator makes Start and Stored definite and keeps today's agitator line. A step that says someone goes in keeps its entry lines definite |
| 44 | Demo electrical; Demo panel | Today's electrical lines; Hidden; Falling piece; Cuts; Strain; Fall (CF, climb); Below (CF, below); Asbestos (CF, surveyed) |
| 45 | Demo wiring; Demo lights; Remove light fixtures; Remove wire | Shock; Start; Arc; Falling piece; Cuts; Strain; Hidden (CF, behind); Fall (CF, climb); Below (CF, below); Asbestos (CF, surveyed) |
| 46 | Demo plumbing; Demo pipe | Pressure; Hidden; Falling piece; Cuts; Strain; Gas (CF, gas); Contents (CF, residue); Fall (CF, climb); Below (CF, below); Asbestos (CF, insulated) |
| 47 | Cut and cap gas line | Gas; Pressure; Hidden; Cuts; Strain; and today's two lines |
| 47 | Cut and cap water line | Pressure; Hidden; Cuts; Strain; and today's two lines |
| 47 | Cut and cap utilities | As 16, with today's two lines |
| 48 | Disconnect utilities; Verify utilities are disconnected | As 15, with Stored (CF, electric) and Arc (CF, electric) |
| 49 | Cut opening in floor; Cut hole in floor | Opening; Falling piece; Hidden; Cuts; Flying; Dust; Collapse (CF, holds); Below (CF, below); Floor (CF, suspended); Asbestos (CF, surveyed); Silica (CF, masonry); Noise (CF, power) |
| 49 | Cut opening in wall; Cut hole in wall; Make opening in wall | Falling piece; Hidden; Cuts; Flying; Dust; Wall opening (CF, drop); Collapse (CF, holds); Below (CF, below); Asbestos (CF, surveyed); Silica (CF, masonry); Noise (CF, power) |
| 50 | Load debris; Haul debris; Clean up debris | DEBRIS |
| 50 | Throw debris into dumpster; Drop debris | DEBRIS, with Below definite |
| 51 | Drop debris through floor opening | Below; Opening; then DEBRIS |
| 52 | Haul demo debris; Load demo debris; Remove demo debris; Clean up after demo | DEBRIS, with Asbestos (CF, surveyed) |
| 53 | Install debris chute | Below; Opening; Wall opening; Falling piece; Cuts; Strain; Fitting; and today's seven housekeeping lines; Backing (CF, traffic) |
| 53 | Use debris chute | Below; Opening; Wall opening; Gate; Cuts; Strain; and today's seven housekeeping lines; Floor (CF, piled); Machine nearby (CF, machine); Dust (CF, dusty) |
| 54 | Set up demo area; Barricade demo area | SETUP, with Strain |
| 54 | Walk demo area; Inspect structure before demolition | SETUP |
| 55 | Shore wall before demo | As 17 |
| 56 | Install shoring for demolition | As 17 |
| 56 | Install temporary shoring | No change from today (E-10) |
| 57 | Remove asbestos; Remove lead paint | Asbestos; Cuts; Strain (CF, heavy); and on lead paint today's painting lines |
| 57 | Remove mold | Mold; Cuts; Strain (CF, heavy) |
| 58 | Remove trees; Remove brush | As "Clear trees"; as "Clear brush" (E-14) |
| 58 | Remove stumps | ORDINARY |
| 59 | Remove trash; Remove cones; Remove barricades; Remove temporary fence; Remove fence | As the approved step in E-14 |
| 59 | Remove snow; Remove water; Remove dirt; Remove tools; Remove tarp | ORDINARY |
| 60 | Remove wheels; Remove hose | As the approved step in E-14 |
| 60 | Remove screws; Remove clips; Remove shims; Remove chains; Remove straps; Remove stakes | ORDINARY |
| 61 | Remove caution tape | Nothing. The seven drywall lines come off too |
| 62 | Demobilize; Demobilize equipment | Nothing, unless the step names other work |

**Words that change a step, in this order.** An earlier rule wins over a later one.

1. **What the step names stays.** A named exposure, material, service or structural part is definite, and no other word in the step takes it off.
2. **What is being taken down sets the lines.** Collapse is definite when the thing coming down is a wall, building, column, beam, mezzanine, stairs, roof or steel frame, a load-bearing or structural part, or an elevated slab. Drywall, siding, roofing, windows, doors and finishes are not, and neither is cutting an opening: there it is Confirm first (holds). It is definite there at ground level too, and with or without a machine. "Load bearing", "structural" or "bearing" makes it definite on anything else.
3. **A machine changes the step only when it does the work** ("with", "using" or "by" an excavator, skid steer, hoe ram, loader, mini excavator or Brokk, or "excavator demo"). The step then shows MACHINE and the lines of the thing being taken down. "Beside", "near", "next to" or "around" a machine makes Machine nearby definite and brings nothing else from MACHINE.
4. **"On grade" and "ground level" say where the work is.** They take off Floor. On a slab, floor or pavement they also take off Collapse, Falling piece, Opening and Fall when those are Confirm first. They never take off Collapse on a wall or structure, Opening when the step cuts an opening, Falling piece or Below on a ceiling, or Fall when a ladder, lift or scaffold is named. On a window or door they make Wall opening Confirm first (drop).
5. **"Second floor", "upstairs", "elevated", "suspended", "roof" or "deck" says where the work is too.** It leaves Floor as Confirm first (suspended). Floor is definite only when a machine or piled debris is on that floor, or when the floor, deck or mezzanine itself is coming out. On a slab it also makes Collapse and Falling piece definite. On a window or door it makes Wall opening definite.

Then the material, tool and service words:

- "Concrete", "block", "brick", "CMU", "mortar", "stucco" or "masonry" makes Silica definite. Dust comes off only when that is the only material. "Demo drywall and block wall" shows both. Tile and plaster show Silica as Confirm first (masonry) and keep Dust. Steel, wood, carpet, drywall and insulation do not bring Silica.
- "Jackhammer", "breaker", "chipping hammer" or "demo hammer" makes Noise and Vibration definite. "Saw", "grinder" or "Sawzall" makes Noise definite and keeps its tool lines. Signals shows wherever Noise is definite.
- "Asbestos" or "lead" makes Asbestos definite. "Insulation" makes Insulation definite and Asbestos Confirm first (surveyed). "Mold" makes Mold definite.
- "Window", "glass", "glazing", "mirror" or "storefront" makes Glass definite.
- "Rebar", "dowels" or "exposed bar" makes Impalement definite.
- "Water", "steam" or "air" with a line or pipe makes Pressure definite. "Gas" makes Gas and Pressure definite. "Power", "electric" or "wiring" makes Shock and Start definite. Two named services show the lines of both. Only the Confirm first lines of services the step does not name come off.
- "Wet cutting", "water" on a saw, or "slurry" keeps H-DF-021, and C-000331 joins Flying. Hardened concrete never brings wet cement burns.
- "Throw", "drop" or "dump" with debris makes Below definite, with C-000745. "Chute" brings C-000746.
- "Truck" or "trailer" with debris or scrap makes Backing and Shifting definite, with C-000714 on a tied load. Truck stays Confirm first (bed). It is definite only when the step puts someone on the bed: "climb", "on the truck", "in the dumpster", "tarp the load".
- "Trench", "excavation" or "dig" keeps today's trench lines and controls, and none of them goes on Collapse.
- "Torch", "cut with torch" or "burn" keeps the hot work lines (Package 002). C-000169 joins Asbestos only when lead is named too.
- "Before demo" with shore, brace, cover, barricade, inspect, survey or shut off reads as that work, not as demolition.

**The same reading covers:**

| Reads as step | Other ways a crew writes it |
|---|---|
| 1 | "Remove studs", "Remove sheathing", "Demo wood framing", "Knock down wall", "Take out wall", "Tear down wall", "Demolish wall", "Demo interior walls", "Demo existing wall", "Strip walls", "Demo framing", "Remove framing", "Remove metal studs", "Demo metal studs" |
| 3 | "Tear out ceiling", "Remove ceiling tile", "Pull down ceiling" |
| 4 | "Interior demolition", "Strip out interior", "Demo bathroom", "Demo kitchen", "Demo office" |
| 5 | "Remove trim", "Remove baseboard", "Demo countertops", "Remove countertop", "Tear out cabinets", "Remove shelving", "Remove lockers" |
| 6 | "Remove carpet tile", "Remove carpet", "Demo carpet", "Pull up carpet" |
| 7 | "Tear out flooring" |
| 8 | "Remove thinset", "Remove epoxy floor" |
| 9, 23 | "Raze building", "Wreck building", "Deconstruct building", "Tear down structure", "Tear down shed", "Demolish structure", "Demo shed", "Disassemble structure", "Demo existing structure", "Demo bridge", "Demo chimney", "Demo silo", "Demo stack", "Demo cooling tower" |
| 23, as "Demolition" | "Demo", "Start demo", "Continue demo", "Finish demo", "Assist with demo", "Mechanical demolition" (with Machine nearby definite), "Demo canopy", "Demo stage", "Demo set", "Demo rockwork", "Demo pool" and "Demo trailer". These only |
| 10, 40 | "Disassemble steel", "Remove beam", "Remove joists", "Remove girders", "Remove trusses", "Cut and remove steel", "Demo columns", "Demo beams" |
| 12, 13 | "Remove asphalt", "Demo asphalt"; "Remove sidewalk", "Demo sidewalk", "Remove curb", "Demo curb" |
| 14 | "Remove sign" |
| 15, 16 | "Isolate utilities", "Shut off water", "Shut off gas"; "Cap lines" |
| 17 | "Shore ceiling" |
| 19 | "Install temporary walls" and "Install temporary protection" (without Asbestos), "Control dust" and "Spray water for dust" (Dust, and Slips on wet surfaces) |
| 20 | "Sort scrap" |
| 22 | "Remove nails" |
| 28 | "Remove door frames" (with Glass Confirm first), "Remove glass" |
| 24, 27 | "Tear out drywall", "Remove VCT", "Pull up tile", "Pull up flooring", "Demo flooring", "Demo sheetrock" |
| 30, 31 | "Break out concrete", "Remove concrete pad", "Demo pad", "Remove concrete", "Remove slab", "Remove concrete slab", "Demo slab", "Break up concrete", "Break up slab" |
| 32 | "Remove block wall", "Demo CMU wall", "Remove brick", "Demo masonry" |
| 33 | "Use jackhammer", "Operate jackhammer", "Use demo hammer" |
| 35 | "Use demo saw" (with Silica and Hidden Confirm first) |
| 39 | "Remove roof", "Remove shingles" and "Remove roofing" (with Collapse Confirm first, weak), "Remove roof decking" and "Remove metal decking" (with Floor definite), "Demo roof deck" (the same), "Remove stairs", "Remove mezzanine", "Remove skylight", each with its own roofing or deck lines from today |
| 42 | "Remove machine", "Remove rooftop unit" (with its roof line), "Demo HVAC", "Remove appliances", "Remove boiler", "Demo boiler", "Demo machine" |
| UNCLEAR, with C-000112 on Cuts, and every other line they show today | "Demo pump", "Demo ride". The nine and the fourteen come off. Nothing is added from EQUIPMENT |
| "Take down fence" (Package 012) | "Tear down fence", "Dismantle fence", "Demo fence" (with C-000112 on Cuts) |
| 45 | "Remove plumbing fixtures" and "Remove toilets" (Pressure, Confirm first, in place of Shock, Start and Arc) |
| 46 | "Demo piping" (with its process lines), "Demo conduit" (Shock definite, no Pressure, Gas or Contents), "Demo ductwork" (no Pressure, Gas or Contents) |
| 47 | "Cut and cap pipe" (with its hot work lines), "Cut and cap plumbing" |
| 49 | "Demo floor opening" |
| 50 | "Remove debris", "Haul off debris", "Sort debris", "Move debris", "Bag debris", "Sweep up debris", "Shovel debris", "Dump debris" |
| 52 | "Clean up demo debris" |
| 57 | "Asbestos abatement" |
| Insulation: Insulation; Cuts; Dust; Strain; Asbestos (CF, surveyed); Fall (CF, climb) | "Remove insulation", "Demo insulation" |
| Cladding: WALL, with Below definite and Collapse (CF, holds) | "Remove siding", "Demo siding", "Remove facade", "Remove stucco", "Demo stucco", "Remove exterior panels", "Remove plaster" |
| UNCLEAR | "Remove platform", "Remove panel", "Remove canopy", "Remove awning", "Remove scenery", "Remove rockwork", "Remove fixtures", "Remove racking". These only. "Remove panel" and "Remove racking" keep their other lines from today |
| Asbestos (CF, surveyed), with its other lines from today | "Remove paint", "Remove coating", "Remove caulk" and "Remove adhesive": old paint, caulk and adhesive can hold lead or asbestos |

## 6. What comes off, and what does not change

**Lines that come off, only on the steps in §5:**

| Line today | Comes off | Why, and what covers it |
|---|---|---|
| The nine and the fourteen | Every step in §5, and no other step | §5 names each exposure once, with controls that fit |
| Eight electrical panel lines | "Remove exterior panels" and "Remove siding panels" | It is cladding, not an electrical panel. They stay when wiring or power is named |
| Seven drywall finishing lines | 26, 27, 61 and "Finish demo" | Nobody is finishing drywall. They stay when hanging, taping or sanding is named |
| Nine bulk chute and hopper lines, and on "Install debris chute" the tenth, "Pinch from gate and flow control mechanisms" | 53 | Below, Opening and Wall opening cover a debris chute. The gate can still pinch, so that line stays on "Use debris chute". They stay when a hopper, bin, ore or process material is named |
| Trench lines | "Install shoring for demolition"; 34, apart from E-9 | It holds up a building. They stay when a trench or digging is named |
| "Struck-by from concrete pump hose"; "Fall into form or excavation" | 34, 38 | Nothing is being poured |
| H-DF-022, wet cement burns | 30 to 38 | The concrete is hard. H-DF-021 stays where it shows today. C-000331 joins Flying on wet cutting |
| "Eye injury from concrete splash or debris"; "Flying debris" | 30 to 35, 37, 38 | Flying says the same |
| "Dust inhalation" | Steps that show Silica as definite and name no other material | Silica says the same |
| "Vibration exposure from jackhammer"; "Musculoskeletal strain"; "Fatigue from prolonged vibration" | 30 to 38 | E-22 |
| H-BT-029 and H-BT-030, hand hammer lines | 38 | The hammer is on the excavator |
| "Burns from electrical contact"; "Fire from electrical fault"; "Improper grounding"; H-BT-027 | 48 | They are for wiring work. They stay when power or wiring is named |

**Controls that come off, only on the steps in §5:** trench controls on every building or steel collapse line, vehicle controls on collapse and falling debris, harness and housekeeping controls on falling debris, and eye protection controls on lifting.

**These do not change:**

- "Torch cut steel", "Torch cut beams", "Weld steel" (Package 002). "Core drill slab", "Drill concrete" (Package 003).
- "Rig and remove equipment", "Remove old equipment", "Lower equipment to ground" (Package 004). "Remove handrail", "Remove guardrail", "Cover floor openings", "Remove scaffold", "Dismantle scaffold" (Package 005).
- "Remove rebar caps" (Package 006). "Remove formwork", "Strip forms", "Remove shores", "Install temporary shoring" (Package 007).
- "Enter tank" and every step that names an entry (Package 010). "Remove pipe", "Remove conduit", "Remove ductwork", "Strip insulation from pipe" (Package 011).
- "Clear trees", "Clear brush", "Cut trees", "Take down fence", "Haul trash" (Package 012). "Remove temporary bracing" (Package 013).
- "Remove lath", "Remove bearing", "Remove conveyor", "Remove ride track", "Hydro demolition", "Demo crane", "Demo conveyor", and every other removal or demolition wording that §5 does not name.
- "Remove motor", "Remove guards", "Remove lockout", "Shut off power" (Package 014).
- "Saw cut slab", "Tear off roof", "Hang drywall", "Sand drywall", "Pour concrete", "Lay block", "Dig trench", "Clean process hopper", "Clear process chute" and "Set up temporary fence".
- "Inspect cutting torch" (P15-U2).
- The HIGH RISK banner, saved JSAs, signatures and the PDF.

## 7. Checks for the build

The 62 steps, the wordings under them, every line in §4 picked alone, every step named under "These do not change" against v1.5.2-p1 (lines, notes and controls), C-000112 on every demolition step, plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard or control | Does not |
|---|---|
| Demo wall, collapse alone (C-000742, C-000234) | Demo wall, collapse alone (any trench control) |
| Remove load bearing wall (Collapse, definite) | Remove cabinets (Collapse) |
| Take down ceiling (Below, definite) | Hang drywall (any change from today) |
| Demo block wall (Collapse, Silica, definite) | Break concrete slab on grade (Collapse) |
| Jackhammer concrete (Vibration, definite) | Load debris (Vibration) |
| Saw cut slab for demo (Silica, Hidden) | Saw cut slab for demo (H-DF-022) |
| Pour concrete (H-DF-022) | Pour concrete (any change from today) |
| Demo floor with excavator on second floor (Floor, definite) | Demo slab on grade with excavator (Floor) |
| Demo with excavator, struck-by equipment alone (C-000748) | Demo wall, collapse alone (spotters) |
| Demo with excavator, tip-over alone (C-000704, C-000743) | Demo with excavator (Tip-over with no control) |
| Break concrete with hoe ram (Machine) | Hammer concrete with excavator (H-BT-030) |
| Cut opening in floor (Opening, definite; alone brings C-000744) | Scrape floor (Opening) |
| Remove windows (Glass, definite) | Remove doors (Glass, definite; it shows as CF) |
| Drop debris through floor opening, below alone (C-000745) | Load scrap (Below, definite; it shows as CF) |
| Use debris chute, below alone (C-000746) | Use debris chute (confined space lines) |
| Clean process hopper (its hopper lines) | Clean process hopper (any change from today) |
| Demo tank, contents alone (C-000750) | Demo tank (entry lines, definite; they show as CF) |
| Demo wiring (Shock, definite; alone brings C-000628) | Remove cabinets (Shock) |
| Cut and cap gas line (Gas, definite) | Cut and cap water line (Gas) |
| Cut and cap water line, pressure alone (C-000695) | Cut and cap water line, pressure alone (C-000628) |
| Shore wall before demo (Shore; alone brings C-000742) | Shore wall before demo (any trench line) |
| Shore trench (its trench lines) | Shore trench (any change from today) |
| Remove asbestos, asbestos alone (C-000322, C-000323, C-000324) | Remove asbestos, asbestos alone (nothing) |
| Remove mold, mold alone (C-000751) | Remove mold (Asbestos) |
| Load demo debris, cuts alone (C-000112) | Load debris, cuts alone (C-000112) |
| Clean up after demo (DEBRIS) | Clean up after demo (Collapse) |
| Set up demo area (Opening, CF) | Set up demo area (Collapse, definite; it shows as CF) |
| Remove trees (H-SW-001) | Remove trees (any of the nine) |
| Demolish building (BUILDING) | Demobilize (any of the fourteen) |
| Remove screws (Cuts, CF) | Remove screws (Below, Collapse) |
| Remove steel beams (Collapse, definite; C-000112) | Remove caution tape (any drywall line) |
| Remove platform (Collapse, CF) | Remove platform (Collapse, definite) |
| Remove equipment (Start, definite) | Remove equipment (Collapse, definite; it shows as CF) |
| Remove light fixtures (Shock, definite) | Remove light fixtures (Collapse) |
| Demo pipe, pressure alone (C-000747, C-000695) | Remove pipe (any change from today) |
| Strip drywall (Falling piece) | Sand drywall (any change from today) |
| Demo (Collapse, CF; C-000112 on cuts) | Demo (Collapse, definite; it shows as CF) |
| Demo stairs (Collapse, definite) | Start demo (Silica, definite; it shows as CF) |
| Break concrete for demo, cuts alone (C-000112) | Run jackhammer, cuts alone (C-000112) |
| Demo wiring, cuts alone (C-000112) | Remove disconnected component (C-000112; any of the nine) |
| Demo wall, cuts alone (C-000112) | Demobilize (any line); Remove screws (C-000112) |
| Remove light fixtures, cuts alone (C-000112) | Remove wire, cuts alone (C-000112) |
| Remove steel tank, cuts alone (C-000004) | Remove steel tank, cuts alone (the old glove control in its place) |
| Demo concrete with exposed rebar (Impalement, definite; C-000631) | Demo block wall, cuts alone (C-000631) |
| Remove motor, Remove formwork, Remove scaffold, Remove pipe, Remove bearing (exactly as today) | Any of these (any line from §5) |
| Demo load-bearing wall on ground level (Collapse, definite) | Break slab on ground level with hoe ram (Collapse) |
| Cut opening in floor above ground (Opening, definite) | Demo slab on ground level (Opening) |
| Demo ceiling from floor level (Below and Falling piece, definite) | Demo ceiling from floor level (Floor, definite) |
| Demo block wall with excavator (Collapse, Silica and Machine, definite) | Demo wall beside excavator (Tip-over; C-000748). It shows Machine nearby, definite |
| Demo wall on second floor (Floor, CF) | Demo wall on second floor (Floor, definite) |
| Remove second floor window (Wall opening, definite) | Remove solid door at ground level (Wall opening and Glass, definite; both show as CF) |
| Break concrete with hoe ram, silica alone (C-000748) | Demo concrete by hand, silica alone (C-000748) |
| Break concrete (Silica, definite) | Scrape floor (Silica or Asbestos, definite; both show as CF) |
| Remove asbestos insulation (Asbestos, definite) | Remove insulation (Asbestos, definite; it shows as CF) |
| Demo drywall and block wall (Silica and Dust, definite) | Demo block wall (Dust) |
| Torch cut lead painted steel for demo, asbestos alone (C-000169) | Remove lead paint, asbestos alone (C-000169). It brings C-000322 to C-000324 |
| Disconnect gas and electrical utilities (Gas, Pressure and Shock, definite) | Shut off gas (Shock) |
| Disconnect utilities for demo, pressure alone (C-000747) | Cap utilities, pressure alone (C-000747) |
| Demo tank with powered agitator (Start, definite) | Demo tank (Start, definite; it shows as CF) |
| Enter tank to demo (its entry lines, definite) | Demo tank (C-000695 on Contents, unless pressure is named) |
| Demo footing (Cave-in and Falls into open excavation, CF, each alone with its own controls) | Demo footing, collapse alone (any trench control) |
| Tear up asphalt (Buried, definite; Silica, CF) | Saw cut asphalt (any change from today) |
| Use debris chute, gate alone (C-000746 and hands clear) | Install debris chute (Gate) |
| Install debris chute, falling piece alone (C-000230) | Load debris, below alone (C-000745) |
| Load debris on truck (Backing and Shifting, definite; Truck, CF) | Load debris on truck (Truck, definite) |
| Tarp load of debris in truck (Truck, definite) | Load scrap (Truck, definite; it shows as CF) |
| Remove trees (every tree line it shows today) | Remove trees (any of the fourteen) |
| Remove hose, Remove filter (both isolation lines, CF; energization alone brings C-000732, C-000733, C-000734) | Remove hose, Remove filter (either line, definite, with no equipment named) |
| Remove battery (Unexpected energization, definite, as "Replace battery") | Remove wheels (Unexpected energization) |
| Cut and cap gas line, pressure alone (C-000699, then C-000695) | Cut and cap water line, pressure alone (C-000699) |
| Verify utilities are disconnected, arc alone (qualified worker and arc-rated PPE) | Verify utilities are disconnected, arc alone (C-000628, C-000741) |
| Demo wiring, arc alone (C-000628, C-000741) | Shut off power (any change from today) |
| Demo pump (its pump lines from today; C-000112 on cuts) | Demo pump, Demo ride (Contents; Raised; any trench control) |
| Tear down fence (as "Take down fence") | Tear down fence (Collapse; Hidden) |

## 8. Still open

- **P15-U1:** 1926.851, 1926.855 and 1926.860 were read only as summaries. Not read: 1926.251, 1926.602, the rest of 1926.1101 and 1926.62, Subpart U, the EPA asbestos rule for demolition (40 CFR 61 Subpart M) and Florida's notice requirements, EPA lead renovation and refrigerant rules, ANSI/ASSP A10.6, and equipment, saw and chute manuals. No control cites them. The OSHA text was read through a tool that returns summaries, so check exact wording before relying on it.
- **P15-U2:** outside this package. "Remove racking" shows solar rack lines. "Inspect cutting torch" shows hot work lines, because the app reads "cutting torch" as cutting. Refrigerant in a removed HVAC unit has no line (see P11-U2). "Remove water", "Remove plastic", "Remove caution tape", "Demobilize" and "Demobilize equipment" show nothing once the wrong lines are off. Removals that §5 does not name, such as "Remove bearing", "Remove conveyor", "Remove ride track", "Remove grout" and "Remove silt fence", still show the nine. "Hydro demolition", "Demo crane", "Demo conveyor", "Demo handrail", "Demo scaffold", "Demo utilities" and other demolition wordings §5 does not name still show the fourteen, with the old glove control and not C-000112. Isolation, pressure and stored energy on pump and ride demolition belong to a package for that work. They need the package for that work, not a general rule here. A few other old lines that stay on these steps bring no control today and are left as they are: "Glare from reflective panels", "Unstable or wet substrate", "Improper grounding", "Skin irritation and sensitization", "Ventilation deficiency", "Puncture hazard", "Hand injury" and "Ergonomic strain from overhead work". "Grind stumps" still shows metal grinding lines (P12-U2).

## 9. The Architect's reviews, and what changed

### r1, answered in r2

Review of `30136167dce81b2d78f4d165f49bcc900279326d`, December 27, 2026 (20:23 UTC), comment 8129642830. Verdict: CHANGES. E-2, E-7, E-10, E-19, E-21 and E-23 were accepted as written.

| Finding | What r2 does |
|---|---|
| 1. Scope and A4 | No general removal rule: named steps and ordinary equivalents only (top rule, §5). Borrowed steps: see the r2 review below. Ordinary items get a line only where it could happen (E-15). The unclear set is Confirm first except cuts (E-16). Actual demolition is a named list (§4, E-24). P-000001, P-000002 and the spindle rule stay ahead of the old glove text (§4). C-000631 only with rebar (E-6) |
| 2. Structural, fall and equipment | Five ordered rules in §5 replace the "ground level", "second floor" and machine words. C-000742 no longer sends interior work through a whole-building order. Old "collapsing material" lines resolve to the falling piece where nothing structural is coming down (E-3). Windows and doors keep the definite line unless the step says ground level (E-17) |
| 3. Dust, material, operator | C-000748 states the enclosed, closed cab as the approved cab method. It comes only where a machine does the demolition, and on Silica only where a machine does the breaking. Asphalt gets Silica as Confirm first. Tile, plaster and insulation no longer establish silica or asbestos. The survey notes tell the crew to check before disturbing anything. C-000169 only with named lead and hot work or grinding. Mixed materials keep both dust lines |
| 4. Utilities and stored energy | Surface cutting is told apart from opening the ground (E-8). The live Package 008 dig wording is quoted whole and unchanged. Every named service keeps its lines (E-11). C-000747 only for demolition or getting ready for it (E-12). C-000699 comes before C-000695 on gas. C-000695 and C-000331 on Contents only with pressure or splash. A powered agitator keeps its energy lines (step 43) |
| 5. Debris and chute | C-000745 only for an actual drop or landing, C-000746 for the chute. "Use debris chute" keeps the gate pinch line. C-000746 adds the equipment stop, the assigned gate and truck person, and closed lower openings. Installing a chute shows the falling piece. A named truck keeps the bed fall as Confirm first (§5). Lines that relied on an empty "today's" now name their controls (§4) |

### r2, answered in r3

Review of `1ab418fbf0ab90d4f9191e006b93dd68c0b3e12a`, December 27, 2026 (20:38 UTC), comment 8129939412. Verdict: CHANGES. Findings 2, 3 and 5 of the first review are closed, 1 and 4 are closed in part. The wording of C-000742 to C-000751 is accepted. E-24, E-25 and E-26 are accepted, E-26 with the third correction.

| Correction | What r3 does |
|---|---|
| 1. Isolation lines on hose, filter and battery | They stay, with their approved controls, Confirm first or definite as the approved step shows them, and definite when equipment is named (E-14). r2 was wrong to take them off. The pair in §7 now checks that they show |
| 2. Gas and arc | C-000699 comes before C-000695 on Pressure too, for a gas line. Arc alone brings the Package 014 controls on a utility check or closed switch, and C-000628 and C-000741 only where wiring or parts are exposed (§4). Both have a pair in §7 |
| 3. Pump, ride, hydro demolition, fence | "Demo pump" and "Demo ride" get only the old list put right, the A4 glove control and their own lines from today. "Hydro demolition" is out of the package and logged. "Tear down fence" reads as "Take down fence". The general wording for "a thing this record doesn't name" is gone (E-26, §5) |
