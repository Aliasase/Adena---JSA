> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 012, Site Work and General Steps. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 012 — Site Work and General Steps: Engineer Baseline

**Prepared:** December 25, 2026 (UTC) · **App checked:** v1.4.9-p1 (`ccbc20b`)
**Scope:** On December 25, 2026 (00:28 UTC), after Package 011, the Product Owner picked "Site work" from the groups of everyday steps that show nothing. The group is "Site work and general (14 steps)". That is **Part A**. The mapping also found wrong lines, and lines that bring no controls, on the same everyday steps. That is **Part B**. **Update, December 25, 2026 (00:58 UTC):** asked whether to add both, he said "Only the empty steps". Part B is out of this package and is logged as P12-U2. **Update, 04:03 UTC:** he said "Add the tree steps now", so the tree steps (36 and the tree part of 45) are in, for the missing tree lines only; see `SIL-PKG-012-RECONCILED.md`. His pick does not authorize a merge, a build or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Daily equipment inspection lists, lighting levels, sign spacing, flagger certification, commercial driver rules, load securement tables and arborist climbing methods stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).
- Slings and straps never go on or around forks. In a lift, 100% tie-off to the manufacturer's approved anchor stays as built in Package 005.

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

## 2. What the app shows today on 47 ordinary steps

The 14 steps on the coverage list are marked with a star. The others are their everyday neighbors.

**Steps 1 to 29 all show nothing.**

| Group | Steps |
|---|---|
| Soil and hauling | 1 Compact soil \*; 2 Compact with roller; 3 Shovel material \*; 4 Haul dirt |
| Trucks and trailers | 5 Drive truck to site \*; 6 Back up truck; 7 Hook up trailer; 8 Strap load |
| Fueling | 9 Refuel equipment \*; 10 Fill gas cans |
| Mowing and clearing | 11 Mow grass \*; 12 Weed eat; 13 Clear trees \*; 14 Trim trees; 15 Clear brush; 16 Chip brush |
| Paving | 17 Pave road \*; 18 Lay asphalt |
| Walking the site | 19 Site walk \*; 20 Inspect work \* |
| Moving in | 21 Mobilize equipment \*; 22 Move equipment |
| Barricades and night work | 23 Set up barricades \*; 24 Work at night \*; 25 Set up light tower |
| Fences and signs | 26 Install fence \*; 27 Drive fence posts; 28 Install signs \* |
| Cleanup | 29 Load dumpster |

"Run jumping jack", "Spread gravel", "Haul equipment on trailer", "Install silt fence", "Set up cones", "Install barricades", "Job walk", "Inspect site", "Patch asphalt", "Grub site" and "Pick up trash" also show nothing.

**Steps 30 to 47 show something:**

| # | Step | Today |
|---|---|---|
| 30 | Run plate compactor | Five lines. Two bring no controls. Nothing on feet or the machine getting away |
| 31 | Dump truck hauling | Nine equipment lines. "Tip-over" brings no controls. Nothing on the raised bed and power lines |
| 32 | Unload equipment | Seven hand carrying lines. Three bring no controls. Nothing on a machine coming off a trailer |
| 33 | Load equipment on trailer | One line, the fall from the trailer. Nothing on the machine sliding or rolling off the ramps |
| 34 | Set up traffic control | Six traffic lines. "Poor visibility conditions" brings no controls |
| 35 | Clean up site | Seven housekeeping lines. Three bring no controls |
| 36 | Cut trees with chainsaw | Seven tool lines. Two bring no controls. The closest line to a falling tree is "Cut-free material falling, swinging or springing", and it says nothing about a retreat path. Nothing on kickback |
| 37 | Dig post holes | Wrong: the eleven trench lines, cave-in and hazardous atmosphere among them. "Auger post holes" shows its own nine lines |
| 38 | Grind stumps | Wrong: 19 metal grinding and hot work lines, "Grinding or cut-off wheel breaking apart" among them |
| 39 | Fuel equipment | Eight chemical lines. One brings no controls. "Refuel equipment" shows nothing |
| 40 | Refuel generator | Wrong: seven electrical lines, arc flash among them. The carbon monoxide line fits. Nothing on fuel catching fire |
| 41 | Refuel forklift | Nine driving lines. Nothing on fuel |
| 42 | Change propane tank on forklift | Wrong: ten confined space lines, because of "tank", with the nine driving lines. Nothing on a gas leak |
| 43 | Demobilize | Wrong: 14 demolition lines, because the word starts with "demo" |
| 44 | Put up caution tape | Wrong: six drywall lines, because of "tape", with noise |
| 45 | Remove trees | Wrong: nine demolition lines, "Lead or asbestos in older structures" among them. Same on "Remove stumps", "Remove brush", "Remove fence" and "Remove barricades" |
| 46 | Install temporary fence panels | Wrong: seven electrical lines, because of "panel", with cords |
| 47 | Final inspection | Wrong: nine machine maintenance lines. Same on "Safety inspection" |

When a step names a ladder, a lift, water, or traffic ("Install signs from ladder", "Mow grass near pond", "Pave parking lot"), those lines show, and nothing about the work itself. "Clear trees near power lines" and "Set up light tower at night" show nothing.

"Grade site", "Survey site", "Operate loader", "Auger post holes", "Hand dig", "Compact backfill" and "Saw cut asphalt" show the right trade lines and are not reopened. Weather steps ("Work in heat") are not in this package.

# Part A — Steps that show nothing (the Product Owner's pick)

## 3. Cause

The old library matches words. It knows "dump truck", "excavator", "traffic", "roadway", "dig", "chainsaw" and "fuel". It does not know "compact", "roller", "shovel", "truck", "trailer", "refuel", "mow", "tree", "pave", "asphalt", "walk", "mobilize", "barricade", "night", "fence" or "sign".

## 4. Gaps for the Architect to consider, most serious first

1. **Run over or backed over** by a truck, roller, paver or other machine: hauling, compacting, paving, backing, moving equipment, setting barricades. The old equipment and traffic lines fit and bring controls, but these steps don't bring them.
2. **A tree, limb or hung-up trunk falling or springing on someone, and chain saw kickback.** H-HW-032 is about a cut piece coming free. It brings a useful exclusion zone control among 23, most of them written for steel, floors and shop saws. No approved control covers a retreat path or how far to stay back.
3. **Pulled into a brush chipper.** No approved record. H-BT-010 is about drill bits and chucks.
4. **Machine rolling over:** a roller at an edge, a mower on a slope or beside a pond, a machine on trailer ramps. The line exists ("Tip-over") and brings no controls. C-000662 is written for drill rigs on ramps.
5. **Contact with overhead power lines:** a light tower mast, a raised dump bed, a post driver, tree limbs. H-FP-019 names ladders, scaffolds, lifts and long material. H-DR-003 is for drill masts.
6. **Fuel catching fire** while refueling or filling cans. The old line "Flammable liquid and vapor hazard" and C-000670 (shut off the engine, no ignition sources, extinguisher, clean up spills) look like they fit.
7. **Hit by public traffic** while setting cones, barricades or signs, or paving. The old traffic lines fit.
8. **Buried lines hit** by a driven fence post, sign post or stake. The strike line brings its controls since Package 009.
9. **Burns and fumes from hot asphalt.** No approved line names it. H-HW-008 is about heated steel.
10. **Not seeing and not being seen at night.** "Poor visibility conditions" exists and brings no controls. C-000484 is about cranes.
11. **Trailer rolling, dropping or pinching** while hitching, and **a load shifting or a strap or binder springing loose.**
12. **Thrown rocks and debris** from mowers and trimmers. H-HW-029 fits, but one of its controls talks about sparks and slag.
13. **Poisonous plants, snakes and stinging insects** when clearing, mowing and walking a site. No approved line. This one has an OSHA rule (§8).
14. **Slips, trips and uneven ground, heat, and strain** from shoveling, post setting and lifting. Records exist (§7).

# Part B — Wrong lines, and lines that bring no controls (left out by the Product Owner)

When this was sent to the Architect, Part B was still waiting on the Product Owner. He left it out on December 25, 2026 (00:58 UTC). It stays here for a later package.

## 5. Wrong lines

1. **Demolition on "Demobilize"** and on "Remove trees", "Remove stumps", "Remove brush", "Remove fence" and "Remove barricades". "Demo building" and "Remove wall" should keep them.
2. **Metal grinding and hot work on "Grind stumps".**
3. **Electrical lines on "Refuel generator" and "Install temporary fence panels".** "Install generator" and "Install electrical panel" should keep them.
4. **Confined space on "Change propane tank on forklift".** "Enter tank" should keep it.
5. **Drywall on "Put up caution tape" and "Tape off area".** "Tape drywall" should keep it. "Finish grade" also shows drywall lines.
6. **Machine maintenance on "Final inspection" and "Safety inspection".** "Inspect equipment" and "Inspect conveyor" should keep it.
7. **Trench lines on "Dig post holes".** The utility strike line and an open hole to step in still fit.

## 6. Lines that bring no controls when picked alone

| Line | Seen on |
|---|---|
| Tip-over | Steps 31, 41, 42 and every step that names a forklift, loader, dozer, excavator or skid steer |
| Poor visibility conditions | Step 34 and other traffic steps |
| Strains and sprains from improper lifting; Hand injury; Poor body mechanics | Step 32 and other steps that carry, push, pull, stage or unload. Package 011 gave them controls on pipe and electrical steps (C-000697, C-000376) |
| Blocked access and egress; Impalement from protruding objects; Poor emergency access | Step 35 |
| Fatigue from prolonged vibration; Reduced communication in noisy areas | Steps 30, 36 and other saw and compactor steps |
| Inadequate ventilation during use | Step 39 and other fuel and solvent steps |

"Uneven ground instability" on equipment steps brings only the housekeeping controls (cords, spills, footwear). Nothing on the ground giving way under a machine.

**Cause.** Same as Packages 009 to 011: the old library matches controls to words in the hazard line, and these lines have none of its words.

"Tip-over" and "Poor visibility conditions" matter most. A crew that picks "Tip-over" for a forklift is told nothing about seat belts, slopes or edges. P8-U2 and P9-U2 already carry the strain lines.

# Both parts

## 7. Approved records and old controls to reuse before adding new ones

| Exposure | Record |
|---|---|
| Struck by vehicles and equipment | Old lines "Struck-by from equipment", "Struck-by from vehicle", "Backing hazard", "Blind spots around equipment" and "Pedestrian interaction in equipment zones". They bring spotters, exclusion zones, high-visibility clothing, eye contact with the operator and staying out of the swing radius |
| Traffic | Old lines "Struck-by from vehicle", "Traffic control failure", "Pedestrian exposure in vehicle areas". Same controls. None says to face traffic, set up in order or follow the traffic control plan |
| Machine stability and route | C-000663 (soft ground, slopes, holes, overhead clearance), C-000605 (holes, drop-offs, slopes, soft spots), C-000662 (ramps). Each is worded for a rig or a lift |
| Overhead power lines | H-FP-019 with C-000585; H-DR-003 with C-000665; C-000530 (confirm the route before moving equipment near a line) |
| Fueling | "Flammable liquid and vapor hazard" with its old controls; C-000670; H-HW-041 with C-000180 for engines run indoors; H-DF-039 for battery equipment |
| Propane | H-HW-024 (fuel gas leak and ignition) and its controls |
| Loading trucks and trailers | H-FP-020 with its three controls; "Struck-by from shifting material"; "Pinch points from material handling" |
| Cuts and thrown material | H-HW-029, H-HW-032, H-BT-019, H-BT-020 |
| Rotating machinery and jams | C-000658 to C-000660 (keep clear, stay at the controls, shut down and isolate before clearing a jam). Worded for drill rigs. C-000698 |
| Buried utilities | "Underground utility strike" with the 811 and 24-inch hand dig controls, live since v1.4.7-p1 |
| Open holes | C-000666 (cover or guard an open hole). Worded for drilled holes |
| Driving stakes and posts | C-000656 (hands out of the hammer's strike path) |
| Strain | C-000671 (small shovel loads, trade off), C-000697 (cart, lift or help) |
| Ground, trips and heat | "Trip from grade stakes and uneven terrain"; H-HW-021; "Sun and UV exposure" |
| Dust | H-DF-017; "Dust inhalation" |
| Water | H-FP-021 with its two controls. Already shown when water is named |
| Work at height | H-FP-007, H-FP-008, H-FP-015, H-BT-017, H-BT-018. Already shown when a ladder or lift is named |

The Engineer found no approved control on seat belts, machine edges and slopes, a retreat path when felling, chippers, hot asphalt, setting out traffic control, hitching trailers, or plants and animals.

Next available control: **C-000704**. Policy register: P-000001 to P-000010. The hazard prefix H-SW is unused.

## 8. References read by the Engineer, December 25, 2026

Read through a tool that returns extracts, not the full page. Some copies were stored earlier. Check the exact text before relying on it.

### OSHA requirements (construction, 29 CFR 1926)

| Rule | What it says |
|---|---|
| 1926.601(b)(4) | Motor vehicles with an obstructed view to the rear back up only with a reverse alarm that can be heard over the surrounding noise, or an observer who signals it is safe. This section covers vehicles on an off-highway jobsite closed to public traffic. A March 2, 2010 OSHA letter says a camera that gives a full view can also meet it |
| 1926.602(a)(9)(ii) | Same rule for earthmoving and compacting equipment |
| 1926.602(a)(2) | Seat belts on earthmoving equipment. Not required on stand-up machines or on machines without rollover protection |
| 1926.1000(a) | Rollover protection scope. Compactors and rubber-tired skid steers are covered if made after July 15, 2019 |
| 1926.600(a)(3) | Set the parking brake when parked, and chock the wheels on an incline. Lower or block blades, buckets and dump bodies when not in use |
| 1926.600(a)(6) | Clearance from overhead power lines when working or moving equipment near them. Treat any overhead wire as energized until shown otherwise |
| 1926.600(a)(1) | Lights, reflectors or lit barricades on equipment left at night next to a highway or active work area |
| 1926.604(a)(1) | Site clearing: protect workers from irritant and toxic plants, and tell them the first aid available |
| 1926.21(b)(4) | Where harmful plants or animals are present, tell workers the hazards, how to avoid injury and the first aid |
| 1926.152(a)(1), (g)(8), (g)(10) | Approved containers for flammable liquids. No smoking or open flames where equipment is fueled. Engines off while fueling |
| 1926.302(c)(1) | Fuel-powered tools are stopped while refueled or serviced |
| 1926.200(g), 1926.201(a) | Traffic control signs and devices at points of hazard. Devices, flaggers and flagger garments follow Part 6 of the Manual on Uniform Traffic Control Devices |
| 1926.56(a) | Minimum lighting while work is in progress. **OSHA proposed on July 1, 2025 to remove this section.** The OSHA and Federal Register pages read show no final rule |

**High-visibility clothing.** An OSHA letter of August 5, 2009 says workers in highway and road work zones exposed to public traffic or construction vehicles need it, under the General Duty Clause. Flaggers are covered by 1926.201(a).

**No OSHA construction rule was found** that is written for chippers, felling or trimming trees, hot asphalt burns, hitching trailers, or a site walk. The Engineer has not read all of Part 1926. The logging rule, 29 CFR 1910.266, has a retreat path and a two tree length distance. It covers felling trees for logging. Whether it covers clearing a construction site is not settled here, so label those best practice unless the Architect verifies more.

### Florida law

- Chapter 556: notice through 811 at least two full business days before excavating. "Excavate" includes work meant to penetrate or disturb the ground surface. Section 556.108 lists no exemption for fence posts. It does list others, such as a single-family owner digging no deeper than 10 inches. Read as covering driven posts, which is the Engineer's reading and not a legal opinion.

### Incident data

- **Dump trucks:** 809 construction and extraction workers killed, 2011 to 2020. Backing over workers, raised beds touching power lines, and tip-overs are the main causes (NIOSH 2023-137).
- **Tree care:** 1,285 deaths, 1992 to 2007. 42 percent were struck by a tree or limb, 34 percent fell and 14 percent were electrocuted (CDC, 2009).
- **Mower, Bradenton, Florida, July 4, 2023:** a zero-turn mower tipped off a sloped bank into a pond and held the worker under water. The rollover bar was not in use (OSHA Region 4).
- **Rollers, Colorado, 2005:** two operators killed when rubber-tired rollers went down embankments. Neither was held by a seat belt. OSHA also counted 14 deaths from 2000 to 2006 with rollover protection in place and no seat belt worn (OSHA bulletin, September 29, 2008).
- **Trailer ramps:** a backhoe with wet, muddy tires slid off lowboy ramps and crushed its operator, who was not belted (fatality narrative published April 18, 2022). A compactor tipped off a trailer the same way in Alaska, June 9, 1997.
- **Light tower, New York, May 2012:** a mechanic taking towers down extended the mast into a 7,620-volt line and was killed (New York FACE 12NY018).
- **Fence posts, February 23, 2007:** a tractor-mounted post driver touched a 7,200-volt line on the eighth post. The worker on the ground was killed (OSHA accident 200374130).

### Industry and agency guidance

- **OSHA tree trimming activity sheet:** keep others two tree lengths away when felling and at least 20 feet outside the drop zone when trimming; plan and clear a retreat path first; stay 10 feet from power lines, and leave trees near lines to line-clearance tree trimmers. **OSHA logging eTool:** retreat at 45 degrees to the back and side, never straight back.
- **OSHA chipper QuickCard:** never reach into a running chipper; no loose clothing; chock the trailer; lock out before clearing a jam; eye, hearing, head and hand protection.
- **OSHA riding mower page:** stay within the manufacturer's slope limit, mow up and down, stay five feet back from drop-offs, keep a safe distance from water, belt on with the rollover bar up, no riders.
- **NIOSH 2023-137 on dump trucks:** spotter for backing, stay out of blind spots, dump on firm level ground well away from power lines, stay in the cab if the truck touches a line.
- **NIOSH 98-111 on gas cans:** fill them on the ground, never in a truck bed, with the nozzle touching the can.
- **Asphalt toolbox talk (elcosh.org, 1994, California):** paving asphalt runs about 250 to 325 degrees F; insulated gloves, long sleeves, long pants, face shield, stay upwind. An older source, not a paving guide.
- **NIOSH on snakes:** boots, long pants and leather gloves; keep hands out of brush and debris piles; get emergency care right away.

### Not read

The Manual on Uniform Traffic Control Devices, ANSI Z133 (tree care), ANSI/ISEA 107 (high-visibility clothing), ANSI B71 (mowers), Florida Department of Transportation standard plans, federal and Florida commercial vehicle and load securement rules, 29 CFR 1910.178 on changing propane cylinders, National Asphalt Pavement Association guides, and equipment manuals. No control should cite them.

## 9. Proposed boundary

**In:** compacting, shoveling, hauling, driving and backing on site, trailers, fueling, mowing, clearing, paving, site walks and inspections, moving equipment in and out, barricades, night work, light towers, fences, signs and cleanup, for the steps in §2.

**Out:** sign spacing and taper lengths, lighting levels, driver licensing and hours, load securement tables, arborist climbing and rigging, herbicides, burning brush, lane closure design, and the trench, crane, ladder, lift, drill rig, concrete and weather lines, which are not reopened. Landscaping (sod, seed, planting, irrigation) is logged for later.

**Ambiguous steps for the Architect to decide:**

- "Compact soil" does not say roller, plate or jumping jack. The Engineer proposes struck-by equipment, noise and foot crush as definite, and rollover as Confirm first ("only if a ride-on roller is used").
- "Clear trees" and "Trim trees" do not say saw or machine, and trimming may be from a ladder or lift. The Engineer proposes the falling tree or limb line as definite, and kickback, power lines and fall as Confirm first.
- "Clear brush" may be by hand or machine.
- "Pave road", "Set up barricades", "Install fence" and "Install signs" do not say whether there is public traffic. The Engineer proposes the traffic line as definite on "Pave road" and on road signs, and Confirm first on the rest.
- "Install signs" may mean driving posts, or hanging a sign on a wall. The Engineer proposes buried lines and fall as Confirm first, and definite when a post or a ladder is named.
- "Refuel equipment" does not say gas, diesel or propane.
- "Drive truck to site" is mostly on public roads. The Engineer proposes a short driving line (belt, phone, load secured) and backing on site.
- "Site walk" and "Inspect work" name no trade. The Engineer proposes a short set: moving equipment, uneven ground and trips, overhead work and open edges as Confirm first, and heat. No maintenance lines.
- "Work at night" names no trade. The Engineer proposes poor lighting, not being seen by drivers and operators, and trips.
- "Mobilize equipment" and "Move equipment" may mean driving it, hauling it or carrying it.
- "Load dumpster" may be by hand or machine.

## 10. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-012`:

1. **Part A:** the lines each of steps 1 to 29 should show, and the controls for each, in crew wording. Reuse the records and old controls in §7 where they fit.
2. **Part B, as its own section**, so it can be left out whole if the Product Owner does not add it: what steps 30 to 47 should show, controls for each line in §6, the wrong lines in §5 to remove, and the steps that must keep them.
3. A label on each control: OSHA requirement, manufacturer, best practice or company policy.
4. A decision on each ambiguous step in §9.
5. Pairs of ordinary steps to test, one that should show a line and one that should not.

This group covers more kinds of work than Package 011, but most steps share a few hazards. Please aim for about 3 to 5 new hazards and 10 to 13 new controls, and say so if it needs to be split.

The Engineer will save it word for word as `SIL-PKG-012.md`, check it against the live app and the registries, and send any problem back for review.
