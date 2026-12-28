> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 016, Heavy Equipment and Material Handling. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 016 — Heavy Equipment and Material Handling: Engineer Baseline

**Prepared:** December 28, 2026 (UTC) · **App checked:** v1.5.3-p1 (`45e78c1`)
**Scope:** On December 28, 2026 (22:27 UTC), after Package 015, the Product Owner answered "Start heavy equipment" to a post that suggested heavy equipment and material handling next, said "it would also fix the missing overhead power line hazard", and said "Starting it covers the planning only, and each merge and release still waits for your yes." His answer does not authorize a merge, a build or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Inspection programs, operator training and certification, load chart math and equipment classification stay out of crew wording. **Power lines and fall zones stay in, short and specific to the task.**
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).
- Slings, straps and chains never go on or around forks. Use a lifting lug or an approved attachment (C-000547).
- The HIGH RISK banner stays as it is (December 25, 2026).

Engineer's working approach, **not a Product Owner decision:** §11 lists the wording families to test from the start, because Package 015 spent several review rounds on them one at a time. After that, odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed.

## 2. What the app shows today

376 equipment, delivery, handling, pile and equipment repair wordings were run through the live app. **98 show nothing.** Then 91 kinds of steps were run with eight ways of saying that power lines are near.

"The machine list" is the nine old equipment lines, and "the hand list" is the seven old lifting lines (§3). "No controls" means the line brings none when a crew picks it alone.

### Part A — Steps that show nothing

| Group | Steps |
|---|---|
| Earthmoving | 1 Operate haul truck; 2 Operate scraper; 3 Operate water truck; 4 Spot trucks; 5 Stockpile material; 6 Load from stockpile; 7 Park equipment; 8 Change bucket; 9 Use hoe ram; 10 Use auger attachment |
| Forklifts and pallets | 11 Use pallet jack; 12 Move pallets; 13 Stack pallets; 14 Change forks |
| Trucks and deliveries | 15 Receive delivery; 16 Offload equipment; 17 Offload pipe; 18 Tarp load; 19 Tow trailer; 20 Use lift gate |
| Storing and moving material | 21 Stack material; 22 Store material; 23 Set up laydown area; 24 Move gang box; 25 Use material cart; 26 Use wheelbarrow; 27 Move drums; 28 Move plywood; 29 Uncrate equipment |
| Setting equipment | 30 Set equipment; 31 Use machinery skates; 32 Use duct lift; 33 Use buck hoist |
| Piles | 34 Drive piles; 35 Install piles; 36 Set up pile driver; 37 Splice piles; 38 Stage piles |
| Stuck equipment | 39 Tow equipment; 40 Recover stuck truck |

"Operate bobcat", "Operate off road truck", "Run equipment", "Stockpile dirt", "Build stockpile", "Direct trucks", "Spot equipment", "Flag equipment", "Change attachment", "Swap bucket", "Use grapple", "Warm up equipment", "Operate reach truck", "Operate pallet jack", "Use electric pallet jack", "Adjust forks", "Receive deliveries", "Accept delivery", "Load tools", "Release chains", "Drive flatbed", "Deliver material", "Stack lumber", "Stack pipe", "Organize material", "Organize laydown yard", "Work in laydown yard", "Move pallets by hand", "Use hand truck", "Use dolly", "Use gang box", "Move tool box", "Skate equipment into place", "Roll equipment into place", "Move furniture", "Move cabinets", "Handle drums", "Move glass", "Roll pipe", "Open crates", "Unpack material", "Break down pallets", "Use vacuum lifter", "Haul material by hand", "Drive pile", "Drive piling", "Install piling", "Install sheet piling", "Install helical piers", "Install timber piles", "Install H piles", "Set piles", "Operate pile driver", "Load test pile" and "Wash equipment" also show nothing.

### Part B — Steps that show something

| # | Step | Today |
|---|---|---|
| 41 | Operate excavator; Operate loader; Operate dozer; Operate skid steer; Operate telehandler; Drive forklift; Run forklift | The machine list, the same nine lines for every machine. **"Tip-over" brings no controls.** "Uneven ground instability" brings housekeeping controls. Nothing on a seat belt, riders or overhead power lines |
| 42 | Dump truck load; Operate dump truck; Load dump trucks | The machine list. Nothing on a raised bed, a power line or the tailgate. "Haul dirt" shows approved lines for the same work |
| 43 | Work around heavy equipment; Work around excavator | The machine list, the same as for the operator |
| 44 | Operate trackhoe | **Wrong:** seven drywall lines, stilts and joint compound among them, because the word starts with "track". Nothing on the machine |
| 45 | Operate track loader; Track excavator across site; Move drywall with telehandler | The machine list plus the same seven drywall lines |
| 46 | Operate grader; Operate motor grader | Five layout lines, for the person setting stakes. Nothing on tipping, backing or being caught |
| 47 | Push dirt with dozer | The machine list plus the hand list: hand lifting and pinch points on a dozer |
| 48 | Dig with excavator; Dig with backhoe | The machine list plus the eleven trench lines, which fit |
| 49 | Use hydraulic hammer | **Wrong:** a hand struck by a missed hammer blow. Nothing on the machine |
| 50 | Change bucket on excavator; Change attachments on skid steer | The machine list, for driving it. **Nothing on the bucket coming off** or on hands at the pins |
| 51 | Load excavator on trailer; Unload excavator from trailer | The machine list plus the fall from the trailer (and the hand list when unloading). C-000705 is approved for exactly this and does not come up |
| 52 | Load equipment on trailer | Only the fall from the trailer |
| 53 | Unload truck with forklift; Unload truck with telehandler; Unload material with forklift | The machine list plus the hand list, four lines with no controls. **"Dropped load from equipment" brings crane rigging controls** (slings, shackles, tag lines) for a load on forks. Nothing on the far side of the truck |
| 54 | Move material with forklift; Stage material with telehandler | The same 16 lines |
| 55 | Load floor with telehandler; Place material on upper floor with telehandler | The machine list only. **Nothing on the person at the open edge** |
| 56 | Lift material with forklift; Lift material with telehandler; Pick material with telehandler | 20 lines. The step may mean a load on the forks or one hung from a hook. The approved line H-RH-066 fits the hook |
| 57 | Operate order picker; Operate reach lift | **Wrong:** 20 and 9 crane and rigging lines, two-blocking among them. The word "pick" reads as a crane pick |
| 58 | Set pipe with excavator | The machine list plus the pipe lines. **Nothing on the hanging load.** "Lift pipe with excavator" shows H-RH-066 |
| 59 | Set manhole with excavator | The machine list plus ten confined space and opening lines. Nothing on the hanging load |
| 60 | Use truss boom on telehandler | **Wrong:** stage show lines, pyrotechnics among them. "Use jib on telehandler" shows only the machine list and nothing on the attachment |
| 61 | Use man basket on telehandler | The machine list plus the crane personnel platform lines |
| 62 | Use work platform on forklift | The machine list plus the aerial lift lines, tip-over twice |
| 63 | Drive forklift into trailer; Drive forklift up ramp | The machine list. Nothing on the trailer rolling away, the trailer floor or the ramp edge |
| 64 | Refuel excavator; Inspect forklift; Inspect loader; Charge forklift | The machine list, as if it were being driven. "Refuel excavator" shows nothing on fuel |
| 65 | Unload truck; Unload flatbed; Unload trailer | The fall from the bed, which fits, plus the hand list, three lines with no controls |
| 66 | Unload material; Move materials by hand; Carry lumber; Stage material | The hand list, three lines with no controls: **strains, hand injury and poor body mechanics** |
| 67 | Unload block; Stack block | **Wrong:** nine concrete lines on dry block, wet cement burns and jackhammer vibration among them |
| 68 | Unload drywall | The hand list plus the seven drywall lines |
| 69 | Unload panels; Move panels | **Wrong:** eight electrical lines, arc flash among them. The app reads "panel" as an electrical panel |
| 70 | Receive material; Lift material; Lift heavy material | **Wrong or unclear:** 9 to 11 crane rigging lines. Nothing on lifting by hand |
| 71 | Cut bands; Cut banding | Two lines from cutting and grinding. **Nothing on the load coming loose** or the band springing back |
| 72 | Remove straps from load | Two lines. "Release straps" and "Unstrap load" show five, which fit |
| 73 | Pile driving; Install helical piles | **Wrong:** eight solar field lines, glare from panels among them |
| 74 | Drive sheet pile; Install sheet pile; Vibrate sheet pile | The eleven trench lines. **Nothing on the pile, the hammer, the crane or the noise** |
| 75 | Install steel piles; Install concrete piles | Steel erection or wet concrete lines. Nothing on the pile or the hammer |
| 76 | Use vibratory hammer | **Wrong:** a hand struck by a missed hammer blow |
| 77 | Cut off piles | Two lines on the cut piece, which fit. Nothing on the method or on driving nearby |
| 78 | Repair loader; Repair telehandler; Repair backhoe; Repair dozer; Service loader | The machine list plus nine old maintenance lines, three with no controls (P14-U2). "Repair excavator", "Repair forklift" and "Repair skid steer" show the approved Package 014 lines |
| 79 | Repair hydraulic system | 15 lines, three with no controls, **stored pressure and start-up among them**. "Repair hydraulic hose" shows the approved lines |
| 80 | Replace bucket teeth; Change cutting edge | **Wrong:** ten dragline lines, or two cutting and grinding lines |
| 81 | Fix track on excavator | The machine, drywall and old maintenance lists together, 25 lines. "Change tracks" shows eight that fit |
| 82 | Free stuck equipment; Pull out stuck equipment | 11 rigging lines, or 31 lines with demolition among them. H-RH-023 is on both and fits: the line or hook letting go under tension |

"Haul dirt", "Operate roller", "Move equipment", "Strap down load", "Hook up trailer", "Back up truck", "Drive truck", "Shovel dirt", "Carry pipe", "Move cylinders", "Unload steel", "Offload steel", "Move steel with telehandler", "Set equipment with crane", "Lift pipe with excavator", "Drill piles", "Weld pile splice", "Demo with excavator" and "Break concrete with hoe ram" show lines approved in earlier packages. Those lines are not reopened, apart from Part C.

### Part C — Overhead power lines (P15-U3)

How many of the 91 kinds of steps show an overhead electrical contact line:

| Added words | Steps that show one |
|---|---|
| "near power lines", "under power lines", "near powerlines" | 36 of 91 |
| **"near overhead power lines"**, "near overhead lines", "next to energized power lines", "with power lines overhead" | **29 of 91** |
| "near electrical lines" | 23 of 91. The rest show electrical panel work: arc flash, improper grounding |

| # | Finding | Steps |
|---|---|---|
| 83 | **No line at all, however it is written** | Machines and trucks: excavator, backhoe, dozer, loader, skid steer, forklift, telehandler, dump truck load, load or unload a truck, tarp a load, grade, dig. Piles and poles: "Drive piles", "Install light poles", "Set poles". Concrete and block: "Pour concrete", "Lay block", "Tie rebar", "Set forms". Roof and exterior: "Install roofing", "Remove roofing", "Install siding", "Install gutters", "Install flashing", "Paint building exterior", "Pressure wash building", "Clean windows", "Install windows", "Install antenna", "Work on roof". Steel and demolition: "Bolt up steel", "Demo wall", "Demo building", "Demo structure with excavator" |
| 84 | Shows a shock line, but only for a motor or wiring | "Pump concrete", "Set up concrete pump", "Install solar panels", "Install conduit". Nothing on a pump boom reaching a line |
| 85 | **Saying "overhead" takes the line away.** Shows it "near power lines", loses it "near overhead power lines" | "Haul dirt", "Move equipment", "Operate roller", "Install fence", "Install silt fence", "Install signs", "Set up barricades" |
| 86 | **Saying "overhead" also takes every other line away.** "Haul dirt" shows eight lines, the power line among them. "Haul dirt near overhead power lines" shows two: dropped tools, and "Overhead load exposure" with no controls | The steps in 85 |
| 87 | Shows the line both ways | Cranes, steel setting, drill rigs, lifts, ladders, scaffold, tree work, "Raise dump truck bed", "Move pipe", "Carry pipe" |

**The same loss happens with other places.** On the 37 wordings that show Package 012 lines and were run here, "near trench", "near excavation" and "near water" also take every line away, and "near traffic", "with spotter" and "in the rain" take every line on 29 or 31 of them. "Haul dirt near trench" loses its tip-over line. "At night", "near building" and "in laydown yard" take nothing away on the 376 wordings.

## 3. Cause

- **The machine list** comes from "forklift", "telehandler", "skid steer", "excavator", "loader", "backhoe", "dozer", "dump truck", "lull" and "heavy equipment", in any step, whatever the machine is doing: driving, being fueled, inspected or repaired. "Haul truck", "trackhoe", "grader", "scraper", "pallet jack" and brand names are not in it.
- **The hand list** comes from "carry", "unload", "load material", "stage material", "move material", "push", "pull" and "drag". "Stack", "store", "receive", "deliver", "offload" and "set" are not in it.
- **"Track"** is a drywall framing word, and it also matches "trackhoe", "track loader" and "skytrack". **"Panel"** is an electrical word. **"Pick"** and **"lift"** are crane and rigging words. **"Pile driving"**, "helical pile" and "driven pile" are in the solar list. **"Hammer"** is a hand tool. **"Cut"** and "cutting edge" are hot work and grinding words.
- **Power lines:** the approved lines H-FP-019, H-RH-044, H-SW-004 and H-DR-003 are each tied to their own package's steps. No rule reads "power lines" on any other step.
- **The loss in 85 and 86:** Package 012 adds its lines only when the older lists show nothing (`SIL-PKG-012-RECONCILED.md` E-2), after the Product Owner's answer of December 25, 2026, "Only the empty steps". "Overhead", "trench", "excavation", "water", "traffic" and "rain" are words in older lists, so naming one switches the approved lines off.

## 4. Wrong controls and wrong hazards, most serious first

1. **Power lines missing on 55 of 91 kinds of steps, and on 7 more the word "overhead" erases every approved line** (Part C).
2. **Crane rigging controls on a forklift load.** "Dropped load from equipment" brings 15 controls, eight of them on hanging loads, slings, shackles, tag lines, riggers and load charts. It shows on 111 of the 376 wordings, and 102 of those have no hanging-load line. On a forklift, "use properly rated slings" can be read as a reason to rig to the forks, which C-000547 forbids.
3. **"Uneven ground instability"** brings cords, spills, walkways and footwear, on 111 steps. Nothing about the machine. C-000704 fits.
4. **"Caught-between equipment and fixed object" and "Crushing from equipment movement"** bring machine guarding, stored energy, push sticks and a steel connection control (C-000037) with the right ones.
5. **Driving lines on a parked machine** (steps 50, 64 and 78).
6. **Drywall, electrical panel, crane, solar, show, dragline, hand hammer and wet cement lines** on steps 44, 45, 49, 57, 60, 67 to 70, 73, 76 and 80.
7. **The hand list on a dozer** (step 47), and all seven lines when a machine does the lifting (steps 53 and 54). Some hand work stays there: dunnage, straps and guiding a load.

## 5. Lines that bring no controls when picked alone

Counted on the 376 wordings.

| Line | Steps with no control |
|---|---|
| **Tip-over** | 109 of 126 |
| Hand injury; Poor body mechanics | 59 of 61 each |
| **Strains and sprains from improper lifting** | 58 of 91 |
| **Unexpected energization during maintenance** | 11 of 29 |
| Ergonomic strain from awkward access positions | 11 of 21 |
| **Stored pressure release injury** | 3 of 19 |
| Overhead work hazard | 5 of 5 |

The steps that do bring controls are in Packages 008, 011 to 014. The other lines with none are single steps outside this package, or the wrong lines in §4.

## 6. Gaps for the Architect to consider, most serious first

1. **Machine, load or long material touching an overhead line.** The approved records fit (§8) and need to reach every step that names power lines, in every wording in Part C, without taking other lines away.
2. **Machine tipping, and the operator thrown out and crushed.** C-000704 fits earthmoving and hauling. **No approved control covers a forklift or telehandler with an ordinary load:** load low and against the carriage, no turning with it raised, seat belt on, stay in and hold on. C-000731 says it for steel only.
3. **People on foot run over, backed over or hit by the swing.** C-000469 and the old lines fit in part. C-000748 is approved for demolition only. Nothing tells the crew to stop the machine and get the operator's all-clear on other jobs, and nothing on riders.
4. **A load falling off forks, or off the far side of a truck.** C-000726 says to stay off the far side, for steel only. Nothing on standing under raised forks.
5. **Bucket or attachment coming off.** No approved record. H-LO-001 with C-000736 covers a raised part being worked on.
6. **Piles and hammers.** No approved record for a pile being hoisted into the leads, the hammer dropping, a clamp letting go, or a hammer hose. H-RH records fit the crane, and H-BT-019, H-BT-025 and C-000230 to C-000232 fit noise, hoses and the cut end.
7. **Stacks and stored material falling over.** H-SE-001 with C-000726 covers steel, C-000657 covers forms and lumber, C-000696 covers pipe. Nothing for pallets, block, bags, sheet goods or keeping stored material back from openings and floor edges.
8. **Landing material at an open floor edge.** H-FP-022 with C-000614 and H-FP-001 fit. Nothing joins them to a telehandler.
9. **Machine rolling off a trailer ramp.** C-000705 is approved and only needs connecting.
10. **Trailer or truck rolling away from a dock while a forklift is in it.** No approved control.
11. **Pulling out stuck equipment.** H-RH-023 fits. Nothing on where people stand or what to hook to.
12. **Bands and straps letting go.** C-000714 fits straps. C-000726 fits steel bands.
13. **Lifting, carrying and rolling loads by hand:** C-000697 and C-000655 fit and only need connecting. Nothing on carts, pallet jacks, drums or machinery skates running away or tipping.

## 7. References read by the Engineer, December 28, 2026

Read through a tool that returns extracts and summaries, not the full page. Most were stored copies. Check the exact text before relying on it.

### OSHA requirements (construction, 29 CFR 1926)

| Rule | What it says |
|---|---|
| 1926.600(a)(6) | Equipment covered by Subpart O, working or being moved near power lines: at least 10 feet for lines rated 50 kV or below, and 10 feet plus 0.4 inch for each kV over 50. In transit with no load and boom lowered: 4 feet under 50 kV, 10 feet from there to 345 kV, 16 feet up to 750 kV. A person is assigned to watch the clearance when the operator can't judge it by eye. Every overhead wire is treated as live until its owner or the utility says it is not **and** it is visibly grounded. The distances are worded for "the crane or load" under an opening that covers all equipment in the subpart |
| 1926.600(a)(3) | Blades, buckets and dump bodies are fully lowered or blocked when being repaired or not in use. Parking brake set, and wheels chocked on a slope |
| 1926.416(a)(1), (a)(3) | No one works close enough to any part of a power circuit to contact it unless it is off and grounded or guarded. The employer finds out before work starts |
| 1926.601(b)(4), 1926.602(a)(9) | No backing with a blocked rear view unless there is a working reverse alarm or an observer signals that it is safe |
| 1926.601(b)(10) to (b)(12) | Dump bodies have a fixed support that locks. Hoist levers have a latch. Tailgate handles keep the operator in the clear |
| 1926.602(a)(2) | Seat belts are provided on earthmoving equipment, except stand-up machines and machines without rollover protection |
| 1926.602(c)(1) | Rated capacity is posted and not exceeded. No riders without a safe place to ride. Lifting people on forks takes a platform firmly secured to the carriage or forks, a way for them to shut off power, and overhead protection where needed |
| 1926.603 | Everyone is kept clear when piling is hoisted into the leads. The hammer is blocked in the leads when anyone works under it. Stop blocks on the leads. Hoses are lashed to the hammer, with a safety chain or equal at each connection. One designated signal person. Driving stops while pile tops are cut, unless the cutting is at least twice the length of the longest pile away |
| 1926.250(a), (b) | Stacks are blocked, interlocked or secured. Floor load limits are kept. Aisles stay clear. Inside a building, material stays 6 feet from hoistways and floor openings and 10 feet from an exterior wall that is lower than the stack. Limits for brick (7 feet), block (step back above 6 feet), bags and lumber. Pipe and poles are racked or blocked |
| 1926.250(d) | Dock boards are strong enough and secured from slipping |
| 1926.651(e), (f) | No one is under loads handled by lifting or digging equipment, or beside a vehicle being loaded. A warning system, such as barricades, signals or stop logs, when the operator can't see the edge |
| 1926.1400(c) | Excavators, loaders and forklifts are outside the crane rules, even with rigging on an excavator. A forklift set up to hoist with a winch or hook is inside them. Dedicated pile drivers are inside them |

### OSHA requirements (general industry, for shops)

| Rule | What it says |
|---|---|
| 1910.178(k), (m) | Truck brakes set and wheels chocked before a forklift goes on. The trailer floor is checked. A semitrailer not hooked to a tractor may need jacks. No one stands or passes under raised forks, loaded or empty. Forks down, controls neutral and brake set when the operator leaves |
| 1910.178(n), (o) | Slow down and sound the horn where vision is blocked. Travel with the load trailing if it blocks the view. Load upgrade on slopes over 10 percent. Only stable loads within capacity, tilted back. Forks as far under the load as possible |

### MSHA requirements (surface mines, 30 CFR Part 56)

| Rule | What it says |
|---|---|
| 56.12071 | Equipment within 10 feet of energized high-voltage lines: the lines are de-energized or other precautions are taken |
| 56.14130(g) | Operators wear seat belts on the listed machines |
| 56.9300, 56.9301, 56.9304 | Berms or guardrails at drop-offs on roads. A berm, bumper block or similar at dump points. Dump back from the edge when the ground may not hold |
| 56.9305, 56.9318 | Spotters stay clear while trucks back or dump. No getting on or off moving equipment |
| 56.14200, 56.14207, 56.14209, 56.14211 | A warning before moving. Park with the brake set and chocked on a grade. A tow bar, or a safety chain or rope as well when the towed machine can't steer and brake. Raised parts are blocked |

### OSHA letters and guidance (not requirements by themselves)

- Letter, December 15, 2003: the rule says belts are provided. Not using one where it would reduce a hazard can be cited under 1926.28(a).
- Memo, October 9, 1996: forklift operators must use the belt or restraint a truck has (general duty clause).
- Letter, January 19, 2005: the safety chain rule for pile hammer hoses covers hydraulic hoses and power packs.
- Letter, September 25, 2001: people not doing electrical work near overhead lines fall under 1926.416(a)(1), with long tools and handles counted as contact.
- Bulletin on excavator quick couplers (July 22, 2005): 15 incidents since 1998 in which a bucket came off, eight deaths. Use the locking pin and test the connection every time.

### Best practice sources

- NIOSH 2011-128, skid steers: get on and off with the bucket flat on the ground, belt and bar on, load low, heavy end uphill, no riders, arm support in place before working near a raised arm.
- Purdue Extension PPP-98, stuck equipment: keep everyone back, dig it out first, hook to the frame or factory tow point, never a bumper or hitch ball, and never jerk a chain.

### Incident reports

- **Boom forklift and power line, Iowa, 2003:** the forks touched the line while a worker on the ground held hoses on the hanging pump. One killed (Iowa FACE).
- **Dump truck and power line, Kentucky, June 22, 2018:** the raised bed touched the line. The driver was killed stepping off while still holding the truck (Kentucky FACE 18KY024).
- **Drip edge and power line, Pennsylvania, October 28, 1990:** a carpenter handling a 12-foot metal strip on a scaffold touched a line 6 feet from the house. One killed (NIOSH FACE 90-10).
- **Truck unloading, Washington, March 23, 2023:** a telehandler lifting from one side pushed a 2,500-pound crate off the other side onto the driver. One killed (Washington FACE).
- **Telehandler rollover, Washington, May 14, 2004:** the operator wore no belt and was thrown out and crushed (Washington FACE).
- **Forklift rollover, North Carolina, 1996:** turning on a 3 percent grade with steel tubing. The operator tried to jump clear and was pinned (NIOSH FACE).
- **Backhoe on a trailer ramp, Washington, September 27, 2021:** muddy tires slipped off the ramp. The belt worked and was not worn. One killed (Washington FACE).
- **Sheet pile, New York, May 29, 2015:** a pile came out of a vibratory hammer and hit a worker directing traffic. One killed (New York FACE 15NY032).
- **Steel pile, New Jersey, August 29, 2006:** the hammer dropped onto the side of the pile, which fell on the foreman guiding it. One killed (New Jersey FACE).
- **Stuck grader, Oklahoma, January 8, 2003:** the tow rope was tied to a ripper tooth, which broke off and went through the cab. One killed (Oklahoma FACE).

### Not read

1926.604, 1926.605, 1926.1000 to .1003, 1926.251, 1926.453, 1926.1501, 1910.176, 1910.333(c)(3), 30 CFR Part 57 and the rest of Part 56, ANSI/ITSDF B56.1 and B56.6, ANSI A10.19 (piles), ASME B30, OSHA's powered industrial truck training rule beyond its reference, FMCSA cargo securement rules, and forklift, telehandler, excavator, coupler, pile hammer, hoist and lift gate manuals. No control should cite them.

## 8. Approved records to reuse before adding new ones

| Exposure | Record |
|---|---|
| **Machine, truck, raised bed or boom near a line** | **H-SW-004** with **C-000706**, and C-000530 when it is being moved; C-000478, C-000480 |
| **Ladder, lift, scaffold or long material near a line** | **H-FP-019** with **C-000585**, C-000478 |
| Hanging load near a line | H-RH-044 with C-000476 to C-000480, C-000516, C-000529 |
| Tip-over, soft ground, dumping | "Tip-over" with C-000704; C-000448 |
| Trailer ramps | C-000705; H-FP-020 with C-000610 to C-000612 |
| People around the machine | "Struck-by from equipment" and "Backing hazard" with C-000469; C-000748 is worded for demolition |
| Load on forks | C-000731 (steel only); C-000547 |
| Hanging load on a forklift, telehandler or excavator | H-RH-066 with C-000499, C-000500, C-000547; H-RH-029 |
| Load falling or shifting | H-SE-001 with C-000726 (steel); C-000714 (straps); C-000696 (pipe); C-000657 (forms, lumber) |
| Material landed at an edge | H-FP-001; H-FP-022 with C-000614; C-000609 |
| Raised part, parked machine | H-LO-001 with C-000736 |
| Repair: start-up and pressure | C-000732 to C-000734; C-000695 |
| Tow line under tension | H-RH-023 |
| Strain | C-000655, C-000697, C-000671 |
| Trailers and road travel | C-000713; H-SW-006 with C-000718 |
| Noise, dust | H-BT-019 with C-000049; H-DF-017 with C-000319 |

Next available control: **C-000752**. Policy register: P-000001 to P-000010. The hazard prefix H-HE is unused.

## 9. Proposed boundary

**In:** running, spotting, parking and working around earthmoving machines, trucks, forklifts and telehandlers; changing buckets and forks; loading and unloading trucks and trailers; receiving, stacking, storing and moving material by hand, cart or machine; setting equipment without a crane; driving, setting and cutting piles; pulling out stuck equipment; **overhead power lines on every step that names them, in any trade;** and the place words in Part C on steps this package or Package 012 covers.

**In, from earlier packages:** "Repair loader", "Repair telehandler", "Repair backhoe" and "Repair dozer" should read like "Repair excavator", and "Repair hydraulic system" like "Repair hydraulic hose" (P14-U2).

**Out, and why:**

- **"Repair pump"** waits for the mining and process plant package. Six of its 20 lines bring no controls, and it needs process fluid and isolation decisions that belong there.
- **"Repair roof"** waits too. Its old maintenance lines (start-up, rotating parts, confined space) come from the word "repair" and reach other repair steps. A wider fix needs a Product Owner scope decision, as the Architect said on December 26, 2026.
- Crane picks and rigging (Package 004), drill rigs (008), steel (013), blasting, dredges and barges, draglines, and conveyors.
- Operator certification, daily inspection checklists, load charts and rollover structure rules.
- Reaching beyond power lines into other trades: roofing, siding, concrete and paint steps get the power line line and nothing else from this package.

**Ambiguous steps for the Architect to decide:**

- **Which power line record?** The Engineer proposes H-SW-004 when a machine, truck or boom is named, H-RH-044 when a crane or hanging load is named, and H-FP-019 for work by hand, from a ladder, lift, scaffold or roof. One line per step.
- **"Near electrical lines", "near live wires"** may be overhead or in a wall. The Engineer proposes the overhead line on outdoor, machine, roof and exterior steps, and keeps the shock line as well.
- **"Dig trench near power lines"** has two: overhead for the machine and "Underground utility strike" for the dig. The Engineer proposes both.
- **Power line line when no line is named.** "Haul dirt", "Dump load" and "Move equipment" show it today with no line named. The Engineer proposes to keep those, to add it as Confirm first on "Raise dump truck bed", "Dump truck load", "Operate telehandler" and "Drive piles", and to show it only when named on the rest.
- **"Lift material with telehandler"** may be on forks or on a hook. The Engineer proposes the fork lines as definite and H-RH-066 as Confirm first.
- **"Lift material", "Lift heavy material" and "Receive material"** may be by hand. The Engineer proposes strain and dropped load as definite, and rigging as Confirm first.
- **"Move panels" and "Unload panels"** may be wall panels or electrical panels. The Engineer proposes handling lines as definite, and the shock line only when "electrical", "breaker" or "energized" is named.
- **"Set equipment"** may be by crane, forklift or skates. The Engineer proposes crush, tipping and strain as definite, and the machine or rigging lines only when named.
- **"Use man basket on telehandler" and "Use work platform on forklift"** are lifting people. The Engineer proposes the aerial lift fall lines with an approved, secured platform, and no crane platform lines.
- **"Drive piles"** may use a crane, an excavator or a rig. The Engineer proposes the pile and hammer lines as definite, and crane lines only when a crane is named.
- **"Cut bands"** is by hand on a load. The Engineer proposes the load shifting and the band springing back, and no grinding line.
- **"Work around excavator"** is for people on foot. The Engineer proposes struck-by, swing and backing, without the operator's lines.
- **The machine list's repeats** ("Blind spots", "Pedestrian interaction", "Crushing", "Struck-by" and "Backing"): the Engineer proposes to show fewer lines, as Package 012 did (E-3).

## 10. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-016`:

1. **Part A:** the lines each of steps 1 to 40 should show, and the controls for each, in crew wording. Group steps that should read the same. Reuse the records in §8 where they fit.
2. **Part B:** what steps 41 to 82 should show, the wrong lines and wrong controls in §4 to remove, and controls for each line in §5 that stays.
3. **Part C:** which power line record each kind of step gets, and a rule that naming a power line, or any place in Part C, **only adds lines and never takes one away**.
4. A label on each control: OSHA requirement (construction, or general industry for shops), MSHA requirement (mine), manufacturer, best practice or company policy.
5. A decision on each ambiguous step in §9.
6. Pairs of ordinary steps to test, one that should show a line and one that should not.

Most of this is approved lines and controls that don't reach the right steps, and old word lists that reach the wrong ones. Please aim for about 2 to 5 new hazards and 6 to 10 new controls, and say so if it needs to be split. If it does, the Engineer suggests power lines first.

The Engineer will save it word for word as `SIL-PKG-016.md`, check it against the live app and the registries, and send any problem back for review.

## 11. Wording families to test from the start

From the Package 015 build reviews. Each is a check that adding ordinary words never takes away a line or a control the plain step shows.

| Family | Example |
|---|---|
| Power lines beside any step, in all eight wordings of Part C | "Unload truck near overhead power lines" |
| A place or condition | "Haul dirt near trench"; "Stack block on second floor"; "Operate loader in the rain" |
| A machine plus a place | "Move pallets with forklift near open edge" |
| A machine or tool plus a second object | "Move pipe and lumber with telehandler" |
| Two tasks in one step | "Unload truck and stack material" |
| A word in front of the thing | "Move old equipment"; "Unload heavy pipe" |
| The same machine by another name | excavator, trackhoe, mini excavator; telehandler, lull; skid steer, bobcat |
| Words that only look alike | "Install drywall track" keeps the drywall lines; "Install electrical panel" keeps the electrical lines; "Pick with crane" keeps the crane lines; "Install solar racking" keeps the solar lines |
