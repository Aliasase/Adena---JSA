> **Repository Record (AD-008 §6):** Package 014, Lockout and Maintenance, r2. Engineer reconciliation of the Architect candidate (`SIL-PKG-014.md`) with the app (v1.5.1-p1) and the registries. **Approved:** Architect review of `04c5a3a`: APPROVE; merged by the PO as `e29b7fb`, December 26, 2026. Implemented in build v1.5.2-p1 (`SIL-ENGINE-v1.5.2.md`). The text below is the approved r2 with the corrections B-1 to B-5, which the Architect asked for in the build review.

# SIL Package 014 — Lockout and Maintenance: Reconciled, r2

The Architect's hazards, controls and step mapping are kept, apart from the Engineer's changes in §1. Totals: **4 new hazards, 10 new controls, no new policy, no change to the text of any existing control.**

**r2 answers the Architect's review of r1** (`340a12d`, December 26, 2026, 08:14 UTC, VERDICT: CHANGES, comment 8088434460). E-2, E-4, E-6, E-8 to E-15, E-18 and E-19 were accepted. The six findings are answered in E-20 to E-25, and the rows they touch in §1 to §8 are corrected.

**Scope.** On December 26, 2026 (01:51 UTC) the Product Owner answered "Start lockout". That covers lockout and everyday maintenance steps that show nothing, show wrong hazards, or bring up hazards with no controls. It does not authorize a merge, a build or a release.

**Corrections from the build review** (Architect review of `6e12c64`, December 26, 2026, VERDICT: CHANGES, comment 8095863468). They are marked where they apply.

- **B-1, hydraulic systems (§5, steps 8 and 11).** "Test run hydraulic system" and "Test hydraulic system" read as step 11. "Test hydraulic system for zero energy" reads as step 8. A pressure test, a leak test, a pump and a ride stay as they are.
- **B-2, proving a circuit dead (§4).** On a zero energy check that names a circuit, wiring or a panel, Start and Stored also bring C-000628 and C-000741. A plain zero energy check and a mechanical try-out do not.
- **B-3, a parked machine (§6).** The operating lines come off every service step in §5 on a forklift or a crane, not only 40, 45 and 61. They stay when operation, traffic or a machine nearby is named, when the forklift does the lifting, and on a test run. "Tip-over" on a kept line brings C-000736.
- **B-4, the general spray line (§4, E-12), from the second build review** (of `c741feb`, December 26, 2026, comment 8096715077). Where a hydraulic step in §5 still shows "Eye injury from pressure spray", that line brings the controls §4 lists for Spray. A pressure test, a leak test, a pump and a ride stay as they are.
- **B-5, work beside the job (§6), from the third build review** (of `89e7f5d`, December 26, 2026, comment 8099442591). What is beside the job never adds a line that brings no control. An older crane or overhead line is not added when its Package 004 line already shows, and otherwise brings Package 004 controls. "Overhead load exposure" brings C-000033, C-000457 and C-000469.

**The rule.** Only the steps in §5 change. On those steps:

- The lines in §5 show, most serious first.
- Any other line the step shows today stays, unless §6 names it as removed.
- A tool, machine, access method or other work named in the step ("from ladder", "with crane", "weld", "near traffic") keeps the lines it brings today.
- An exposure the step names always shows, as definite.

Every other step shows exactly what it shows in v1.5.1-p1, lines, notes and controls.

The app reads only the words of the step. It does not read the job description or the other steps.

## 1. Engineer changes for the Architect to accept or correct

| # | Change | Why |
|---|---|---|
| E-1 | The new controls are reworded for the crew (§3). Each keeps the Architect's instruction | Shorter sentences and field words |
| E-2 | The bundles become single lines, and lines that say the same thing on a step are dropped. The app has two names for start-up and two for stored energy. Lockout and electrical steps use "Unexpected energization" and "Stored energy release", which they show today. Service steps use "Unexpected energization during maintenance" and "Stored energy release (hydraulic, pneumatic, gravity, spring)". No step gains both | "Lock out equipment" and "Lockout equipment" then show the same lines |
| E-3 | On the steps in §5 and their other wordings, "Unexpected energization during maintenance" brings C-000732, C-000734, C-000733 and C-000242. **r2:** only there. r1 fixed it on every step in the app | It brings no control on those steps today. The steps outside this package that still have the gap are in P14-U2 |
| E-4 | Three old controls leave the start-up line on §5 steps: "Apply LOTO per site energy control program", "Block, support, or restrain equipment and materials against gravity" and "Verify zero energy state before beginning work" | C-000732, C-000734 and C-000733 say them |
| E-5 | On lockout steps, arc flash shows as Confirm first, only if you throw a breaker or disconnect. It also shows that way when power goes back on. Burns, electrical fire and grounding come off a lockout with nothing electrical named | The candidate takes the electrical set off a plain lockout. Throwing the disconnect is part of locking out, and OSHA's letter of February 29, 2008 says arc flash can be a risk there. **r2:** turning a closed breaker or disconnect on or off no longer brings C-000628 or C-000741 (E-22) |
| E-6 | Bare "Replace belt" shows the drive belt lines, plus three conveyor lines as Confirm first, only if it is a conveyor belt | The candidate defaults to a drive belt. Crews at a plant or mine write the same two words for a conveyor. The Product Owner's rule keeps hazards when wording is ambiguous |
| E-7 | On a conveyor step the 12 conveyor lines stay as they are. Two of them gain controls (§4) instead of the step gaining the start-up, moving parts and stored energy lines. **r2:** each of the two brings all four lockout controls (E-23) | The conveyor lines already name the same three hazards |
| E-8 | "Lock out pump", "Lock out generator" and "Lock out hydraulic system" are read as lockouts. They were not in the baseline | They are ordinary lockout steps. Today "Lock out pump" has four lines with no controls, "Lock out hydraulic system" has one and shows no start-up line, and "Lock out generator" shows electrical lines and exhaust only |
| E-9 | "Repair wiring", "Repair outlet" and "Repair electrical panel" read as step 62, electrical. They were not in the baseline | "Repair wiring" shows nine machine maintenance lines today and no shock line |
| E-10 | On oil, grease and fluid steps, "Skin and chemical burns", "Respiratory exposure from vapor or mist" and "Incompatible chemical reaction" fold into "Chemical exposure through skin or inhalation" | Its controls (SDS, gloves, ventilation, storage) cover them, and one fluid is not being mixed with another. **r2:** they stay when the step names an acid, a solvent or another chemical of its own |
| E-11 | H-LO-001 is the one raised-equipment line. H-RH-069 joins it only where the machine sits on blocks, cribbing or stands. On these steps H-RH-069 leaves out C-000472 | The candidate says not to show two lines for one hazard. C-000472 is about slackening rigging |
| E-12 | Spray from a hydraulic line uses H-BT-024. "Eye injury from pressure spray" comes off the steps where H-BT-024 shows | It is the same exposure, and H-BT-024 also has the eye flush control |
| E-13 | Brake dust uses "Dust inhalation" with C-000318, C-000324 and C-000164, not H-DF-019 | H-DF-019 is worded for drilling and cutting into building materials. C-000318 says not to blow dust |
| E-14 | A light ballast shows what "Replace light fixture" shows today, plus stored charge | It is the same job, approved in Package 011 |
| E-15 | "Inspect equipment" shows slips and trips as definite and the rest as Confirm first. "Ergonomic strain from awkward access positions" comes off | The candidate asks for a walk-around, not a repair lockout. **r2:** the strain line stays when the step names a tight or awkward spot |
| E-16 | Label changes in §3: C-000733 cites 1910.333(b)(2)(iv)(A) for trying the controls. C-000741 is an OSHA requirement for the test itself, and a check of the tester before and after only above 600 volts. 1926.702(j) is limited to concrete and masonry equipment | The rule text, as read December 26, 2026. **r2:** C-000741 now has the worker check the tester, then test the circuit (E-22) |
| E-17 | Gloves on the Cuts line follow what the step names: C-000004 for steel, C-000286 for other sharp metal, and the old task glove control when it names neither. C-000006 shows only when plate, pipe or steel is named. **r2:** corrected (E-24) | r1 put the steel glove line on every guard and blade |
| E-18 | "Trips from hoses and cords" comes off lockout steps, and is Confirm first on compressor and air line steps | The candidate keeps it only where hoses really are underfoot |
| E-19 | The battery overheating line (H-DF-039) stays on every battery step that shows it today and is added to battery changes. It is definite when the step names a lithium or damaged battery, and Confirm first on other vehicle and equipment batteries. C-000385 comes off there | The candidate takes it off a forklift battery. Forklifts and lifts run on lithium packs too, the step may not say which, and C-000388 is the only control on what to do when a battery smokes or swells. C-000385 speaks of the tool manufacturer. Raised by the Codex review. **r2:** C-000739 now says to use only an approved charger |
| E-20 | **Finding 1, scope.** The start-up fix stays inside §5. "Repair roof", "Repair pump" and every other step outside this package keep today's lines and controls. Ordinary machines a crew would name are now listed as other wordings of step 43, so the boundary can be read | The Architect's correction |
| E-21 | **Finding 2, raised parts and pressure.** C-000734 and C-000736 say to lower or secure a raised part before any pressure is let off. C-000736 leads Pressure, Sudden, Whip, Inject and Spray wherever the step shows Raised, Confirm first included. C-000740 leads on a cooling system. On restart and test run steps those lines bring C-000735 and do not tell the crew to bleed anything. A step that names a pressure test keeps today's lines and controls | The Architect's correction |
| E-22 | **Finding 3, electrical.** For throwing a switch, Arc brings qualified people, arc-rated clothing and line of fire. C-000628 and C-000741 join only where parts could be exposed. "Generator" no longer makes Shock definite. An electrical test makes it definite. C-000741 separates checking the tester from testing the circuit | The Architect's correction |
| E-23 | **Finding 4, conveyors.** Conveyor start and Conveyor tension each bring C-000732, C-000733, C-000734 and C-000242, then today's conveyor controls | The Architect's correction |
| E-24 | **Finding 5, gloves.** The material split in E-17, with pairs for steel, other metal and nothing named | The Architect's correction |
| E-25 | **Finding 6, mine sites.** C-000732 gains one sentence on signing the warning notice at the switch. It names mine sites, so it doesn't read as a rule for every job | The Architect's correction |

**Checked:** every reused control and hazard number exists in the app with the meaning the candidate gives it. C-000675 is worded for a ride vehicle, so it is not added here; C-000736 covers rolling equipment.

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-LO-001 | Raised equipment or parts dropping, rolling or shifting while being worked on | C-000736; C-000734; C-000060 *(if hydraulic)*; C-000242 |
| H-LO-002 | Tire bursting, or wheel or rim parts being thrown by air pressure | C-000737 |
| H-LO-003 | Battery acid or electrolyte splashing or leaking | C-000738; C-000331; C-000334 |
| H-LO-004 | Fire, explosion or burns from battery gas or a short across the battery terminals | C-000739; C-000386 |

## 3. New controls

References stay out of crew wording. 1910.147 does not cover construction. "Shop" below means general industry work.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000732 | Tell the crew, shut it down, and isolate every energy source. Put your own lock and tag on each isolation point, or on the approved group lockbox. A stop button or emergency stop is not isolation. Follow the site's lockout procedure. On a mine site, also sign the required warning notice at the switch when you lock out electrically powered equipment. | **Shop:** OSHA requirement, 1910.147(d), (f)(3). **Construction:** OSHA requirement to make circuits inoperative and tag them, 1926.417; to lock and tag out concrete and masonry equipment, 1926.702(j); to lock out or make inoperable and tag conveyors, 1926.555(a)(7). A lock on everything else is best practice and site procedure. **Mine:** MSHA requirement, 30 CFR 56.12016, 56.14105. The warning notice sentence is from 56.12016 and applies only to electrically powered equipment on mine sites |
| C-000733 | Clear people from the machine and check that all the energy is controlled. Where it is safe, try the normal start control to make sure it can't start, then put the controls back to off or neutral. A start switch that does nothing doesn't prove the wiring is dead. | **Shop:** OSHA requirement to verify, 1910.147(d)(6); 1910.333(b)(2)(iv)(A) for electrical work. **Construction and mine:** best practice, site procedure |
| C-000734 | Wait for everything to stop moving. Lower any raised part, or pin or block it so it can't drop, before you let any pressure off. Then release or restrain springs, belt tension and trapped pressure, and block anything else that could move. Check that it is safe and stays that way. Stop if energy can build back up. | **Shop:** OSHA requirement, 1910.147(d)(5), (d)(6). **Construction:** OSHA requirement for raised equipment, 1926.600(a)(3)(i); best practice for the rest. **Mine:** MSHA requirement to block against motion, 30 CFR 56.14105 |
| C-000735 | Put the guards back, pick up tools and get everyone clear of the machine. Each worker takes off their own lock and tag. If someone is gone, stop and follow the approved removal procedure. Tell everyone affected before it is restarted. If it needs more hands-on work after a test, shut it down, lock it out and check it again before you reach in. | **Shop:** OSHA requirement, 1910.147(e), (f)(1); 1910.333(b)(2)(v). **Mine:** MSHA requirement on who removes locks, 30 CFR 56.12016. **Construction:** best practice, site procedure |
| C-000736 | Park on firm, level ground, set the brake, chock it where it could roll, and lower the attachments. If a part has to stay up, put in the manufacturer's support, rated stands or solid cribbing before anyone goes under it or between parts. Lower or support the part before you let off hydraulic or air pressure or open a line. Never trust a jack or hydraulics alone. | **Construction:** OSHA requirement, 1926.600(a)(3), 1926.305(c), (d). **Mine:** MSHA requirement, 30 CFR 56.14105. **Shop:** manufacturer; best practice |
| C-000737 | Leave tire and rim repairs to trained tire service workers. Stay out of the path of the tire and rim. Air it up from a distance with approved equipment, in the cage or restraint it calls for. Let all the air out before you take a rim apart, and never loosen rim parts under pressure. If a tire or rim is damaged or suspect, stop and get tire service help. | **Construction:** OSHA requirement for a rack, cage or equal protection on split and locking ring rims, 1926.600(a)(2). **Shop:** OSHA requirement for large vehicle rim wheels, 1910.177, which leaves out cars, light trucks and construction employers. Manufacturer; best practice for the rest |
| C-000738 | Wear acid-resistant gloves and an apron, goggles and a face shield when you handle lead-acid batteries or open electrolyte. Have an eyewash and body rinse ready, and keep spill cleanup supplies close. Follow the battery's instructions and SDS. | **Construction:** OSHA requirement, 1926.441(a)(5) to (a)(7). **Shop:** OSHA requirement for forklift batteries, 1910.178(g). Manufacturer; best practice for the rest |
| C-000739 | Turn the equipment and the charger off before you connect or take out a battery. Keep the machine from moving, and use approved lifting help for a heavy battery. Follow the battery and charger instructions, keep tools off the terminals, and check that connections are tight before power goes back on. Use only a charger the battery or equipment manufacturer approves. Charge in the designated area with good air, away from sparks and flames, with vent caps in place where it has them. Never charge a damaged battery. | **Construction:** OSHA requirement for charging, 1926.441(a)(1), (a)(2), (b). **Shop:** OSHA requirement for forklift batteries, 1910.178(g). Manufacturer; best practice for the rest |
| C-000740 | Let the engine and cooling system cool before you open the coolant cap or a hose. Never open it hot or under pressure. Wear splash protection and gloves suited to the fluid, and catch what spills. | Manufacturer; best practice |
| C-000741 | Have a qualified electrical worker check that a properly rated tester works, then use it to prove the exposed parts are dead. Test the circuit for voltage, backfeed and stored charge. Until then, treat the parts as live and use the required electrical protection. Never work on exposed live parts under an ordinary lockout JSA. | **Shop:** OSHA requirement for the test, 1910.333(b)(2)(iv)(B), 1910.334(c); the tester check before and after applies above 600 volts and is best practice below. **Construction:** OSHA requirement to de-energize or guard, 1926.416(a); best practice for the test method |

## 4. What each line brings on these steps when picked alone

"Old" is a control from the old library. "Today's" means what the line brings in v1.5.1-p1. No line in this table comes up empty. "Electrical" steps are 34, 35, 57, 60 and "Troubleshoot electrical", and any repair, service or troubleshooting step in §5 that names wiring, an outlet, a circuit, a panel, a breaker, a disconnect or electrical equipment. "Restart" steps are 9, 10, 11, 37 and "Remove locks and tags".

**Raised parts first.** On Pressure, Sudden, Whip, Inject and Spray, C-000736 leads whenever the step shows Raised, definite or Confirm first. On a cooling system C-000740 leads. On restart steps, Pressure brings only what its row says for them.

| Short name | Line | Controls |
|---|---|---|
| Start | Lockout and electrical steps: "Unexpected energization". Service steps: "Unexpected energization during maintenance" | C-000732; C-000734; C-000733; C-000242; C-000698 *(not on electrical steps)*; C-000628 and C-000741 *(electrical steps)*; C-000060 *(if hydraulic)*; C-000736 *(if a part is raised)*; old "Identify ALL energy sources before starting work…" *(lockout steps)*. **On restart steps: C-000735; C-000698 and nothing else** |
| Moving | "Pinch points from rotating or moving parts" | C-000698; C-000732; C-000734; C-000733; C-000242; old "Never reach into operating or coasting equipment". **On restart steps: C-000735; C-000698; and the old control** |
| Stored | Lockout and electrical steps: "Stored energy release". Service steps: "Stored energy release (hydraulic, pneumatic, gravity, spring)" | C-000734; C-000732; C-000733; C-000242; old "Identify ALL energy sources before starting work…"; C-000695 and C-000243 *(if pressure)*; C-000060 *(if hydraulic)*; C-000736 *(if a part is raised)*; C-000628 and C-000741 *(electrical steps)* |
| Pressure | "Stored pressure release injury" | C-000740 *(cooling system)*; C-000736 *(if Raised shows)*; C-000734; C-000695; C-000243; C-000242; C-000060 *(if hydraulic)*; C-000070 *(if air)*. **On restart steps: C-000735; C-000698; old "Position body out of the direct line of fire" and nothing else** |
| Sudden | "Struck-by from sudden release" | As Pressure. No vehicle controls |
| Whip | H-BT-025 | C-000736 *(if Raised shows)*; C-000695; C-000060 *(if hydraulic)*; C-000070 and C-000068 *(if air)*; C-000074 |
| Inject | H-BT-023 | C-000736 *(if Raised shows)*; C-000058; C-000059; C-000060; C-000061; C-000062; C-000695 |
| Spray | H-BT-024 | C-000736 *(if Raised shows)*; C-000060; C-000695; C-000063; C-000065; C-000066; C-000331 |
| Raised | H-LO-001 | §2. On step 11: C-000736; C-000735 and nothing else |
| Cribbing | H-RH-069 | C-000736; C-000470; C-000471 |
| Heavy part | H-RH-071 | C-000501; C-000503; C-000502; C-000242 |
| Crush | "Crush hazard from dropped material"; "Struck-by from shifting material" | C-000696; old "Keep body parts out of all crush zones" |
| Fitting | H-BT-001 | C-000376; C-000002; C-000003 |
| Cuts | H-BT-002 | Steel named: C-000004; C-000006. Aluminum, sheet metal or other sharp metal named: C-000286. Neither named, or a blade of another material: old "Wear proper cut-resistant gloves appropriate for the task". C-000006 also shows when plate or pipe is named. No cutting tool controls. At an exposed turning spindle C-000276 takes the place of every glove control. Gloves for handling the blade or part away from the spindle stay |
| Strain | "Strains and sprains from improper lifting" | C-000697 |
| Awkward | "Ergonomic strain from awkward access positions" | C-000697 |
| Tool start | H-HW-030 | C-000224; C-000225 |
| Shock | "Electrical shock" | C-000628; C-000741. On restart steps: C-000735 first. On electrical steps, also today's |
| Arc | "Arc flash and arc blast" | Note "switch": old "Use only qualified and authorized electrical workers for energized work"; old "Use appropriate PPE including arc-rated clothing for electrical exposure"; old "Position body out of the direct line of fire". Definite, or note "live": C-000628 and C-000741, then the same three. On electrical steps, also today's |
| Burns; Electrical fire | "Burns from electrical contact"; "Fire from electrical fault" | Electrical steps only: today's, with C-000741 first |
| Ground | "Improper grounding" | C-000700. Electrical steps only |
| Fall | "Fall if working on elevated equipment" | C-000611; C-000039; C-000042; C-000043; C-000044. No vehicle controls |
| Drop | H-BT-018 | C-000047; C-000108 |
| Chemical | Oil and fluid steps: "Chemical exposure through skin or inhalation". Service steps: "Chemical exposure from lubricants and process fluids" | C-000334; C-000335; C-000336; C-000337; C-000331 |
| Splash | "Eye injury from splash" | C-000740 *(cooling system)*; C-000331; C-000334 |
| Spill | "Spill and slip hazard" | C-000065; old "Clean spills promptly and mark wet areas"; old "Wear proper slip-resistant footwear for conditions" |
| Slip | H-DF-021 | C-000065; old "Wear proper slip-resistant footwear for conditions" |
| Walkway | "Slip and trip in maintenance work areas" | Today's |
| Ventilation | "Inadequate ventilation during use" | C-000336; C-000334 |
| Flammable | "Flammable liquid and vapor hazard" | Old "Control all ignition sources if working with flammable chemicals"; C-000336; C-000337; C-000065; old "Maintain charged fire extinguisher in the work area at all times" |
| Hot fluids fire | "Fire from hot surfaces or ignition near flammable fluids" | C-000147; C-000065; old "Control all ignition sources if working with flammable chemicals"; old "Maintain charged fire extinguisher in the work area at all times" |
| Hot | H-HW-008 | C-000740 *(cooling system)*; C-000147 |
| Dust | "Dust inhalation" | C-000318; C-000164; C-000324 *(brakes)* |
| Confined | "Confined space conditions at maintenance location" | Today's |
| Exhaust | H-HW-041 | C-000180; C-000174; C-000181 |
| Tire | H-LO-002 | §2 |
| Acid; Battery fire | H-LO-003; H-LO-004 | §2 |
| Overheating | H-DF-039 | C-000384 to C-000388. On vehicle and equipment batteries: C-000388; C-000387; C-000384; C-000739; C-000386 |
| Conveyor start | "Conveyor starting without warning" | C-000732; C-000733; C-000734; C-000242; then today's |
| Conveyor tension | "Struck-by from belt snap or stored tension release" | C-000732; C-000734; C-000733; C-000242; then today's, without the five vehicle controls |
| Conveyor fall | "Fall from elevated conveyor gallery or structure" | Today's |
| Hose trips | H-BT-027 | Today's |

**A line kept from an older JSA.** On §5 steps "Tip-over" brings C-000736, with or without traffic nearby *(B-3)*. On "Lock out pump" the three old pump lines that bring nothing today get controls: "Stored pressure and process fluid release during disassembly" (as Pressure), "Heat from pump motor and bearings" (C-000147) and "Ergonomic strain from heavy pump components" (C-000697).

## 5. What the steps show

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

| Condition | Note the crew sees |
|---|---|
| reach | only if someone has to reach in or adjust it |
| service | only if someone will work on it |
| still | only if anyone could still be working on it |
| energy | only if it can hold energy after it is off |
| live | only if you could touch wiring not yet proven dead |
| exposed | only if electrical parts are exposed |
| switch | only if you throw a breaker or disconnect |
| charge | only if it can hold an electrical charge |
| power | only if power is connected |
| press | only if it holds pressure |
| hydraulic | only if you open or check a hydraulic line |
| hose | only if you disconnect a hose |
| raised | only if a part is raised or you work under it |
| blocks | only if it sits on blocks, cribbing or stands |
| heavy | only if the part is heavy or needs support |
| climb | only if you climb on it or work off the ground |
| inside | only if you have to get inside it |
| fluid | only if you handle oil, fuel, coolant or a cleaner |
| wet | only if you use water or a cleaner |
| burn | only if the fluid can burn |
| hot | only if it has been running |
| closed | only if you are in a closed-in space |
| dusty | only if there is dust or dirt on it |
| conveyor | only if it is a conveyor belt |
| rim | only if you take the tire off the rim, air it up, or it looks damaged |
| lead | only if it is a lead-acid battery |
| big | only if it is a vehicle or equipment battery |
| lithium | only if it is a lithium battery or it is damaged |
| engine | only if an engine runs indoors |
| fixed | only if it is a stationary saw |
| underfoot | only if hoses or cords cross where people walk |

### Part A — steps that show nothing today

| # | Step | Shows |
|---|---|---|
| 1, 2, 3, 5 | Lock out equipment; Lock out tag out; Apply locks and tags; Isolate power | Start; Moving; Stored; Shock (CF, live); Arc (CF, switch); Pressure (CF, press); Raised (CF, raised) |
| 4 | Shut down equipment | Moving; Start (CF, service); Stored (CF, energy); Shock (CF, live); Arc (CF, switch); Pressure (CF, press); Raised (CF, raised) |
| 6 | Release stored energy | Stored; Start; Moving; Pressure (CF, press); Raised (CF, raised); Shock (CF, charge) |
| 7 | Bleed off pressure | Pressure; Start; Whip (CF, hose); Inject (CF, hydraulic); Raised (CF, raised) |
| 8 | Test for zero energy | Start; Stored; Shock and Arc (CF, live); Moving (CF, reach); Pressure (CF, press); Raised (CF, raised) |
| 9, 10 | Re-energize equipment; Restore power | Moving; Start (CF, still); Shock (CF, exposed); Arc (CF, switch); Pressure (CF, press) |
| 11 | Test run equipment | As 9, with Raised (CF, raised) and Exhaust (CF, engine) |
| 12, 13, 14 | Replace drive belt; Change fan belt; Tension belts | Start; Moving; Stored; Fitting; Strain; Shock (CF, live) |
| 15, 16, 17 | Replace chain; Replace sprocket; Replace shaft | As 12, with Cuts, and Heavy part (CF, heavy) |
| 18 | Install guards | Start; Moving; Fitting; Cuts; Stored (CF, energy); Strain (CF, heavy) |
| 19 | Clean equipment | Start and Moving (CF, reach); Stored (CF, energy); Chemical (CF, fluid); Slip (CF, wet); Strain (CF, heavy) |
| 20, 21 | Clean mixer; Clear jam | Start; Moving; Stored; Fitting; Strain; Shock (CF, live); Pressure (CF, press); Raised (CF, raised); Confined (CF, inside) |
| 22 | Work on equipment | Start; Moving; Fitting; Strain; Stored (CF, energy); Shock (CF, live); Pressure (CF, press); Raised (CF, raised); Fall (CF, climb); Chemical (CF, fluid) |
| 23 | Lubricate equipment | Start; Moving; Chemical; Slip; Stored (CF, energy); Raised (CF, raised); Fall (CF, climb) |
| 24 | Change coolant | Hot; Pressure; Splash; Chemical; Start; Slip; Moving (CF, reach); Raised (CF, raised) |
| 25 | Replace hose | Pressure and Whip (CF, press); Start and Moving (CF, reach); Inject and Spray (CF, hydraulic); Chemical and Slip (CF, fluid); Raised (CF, raised); Strain (CF, heavy) |
| 26 | Replace brakes | Raised; Start; Moving; Stored; Fitting; Strain; Dust (CF, dusty); Chemical (CF, fluid) |
| 27 | Change blade | Tool start; Cuts; Start; Moving; Stored (CF, energy); Raised (CF, raised) |
| 28 | Jack up equipment | Raised; Fitting; Strain; Start (CF, service); Cribbing (CF, blocks); Pressure (CF, press) |
| 29 | Crib equipment | Raised; Cribbing; Fitting; Strain; Start (CF, service) |
| 30 | Work under equipment | Raised; Start; Moving; Stored; Fitting; Strain; Cribbing (CF, blocks); Pressure (CF, press) |
| 31 | Change tire | Raised; Fitting; Strain; Tire (CF, rim); Cribbing (CF, blocks) |
| 32 | Air up tires | Tire; Raised (CF, raised) |
| 33 | Change battery | Battery fire; Start; Fitting; Strain; Acid (CF, lead); Overheating (CF, lithium) |
| 34, 35 | Replace fuse; Replace contactor | Shock; Start; Arc; Fitting; Stored (CF, charge); Ground (CF, power) |

### Part B — steps that show something today

| # | Step | Shows |
|---|---|---|
| 36 | Lockout equipment; LOTO equipment; Apply lockout; Verify lockout; Try out equipment after lockout | As 1 |
| 36, 37 | Clear lockout; Remove lockout; Remove LOTO | As 9 |
| 38 | Remove locks and tags | As 9 |
| 38 | Remove guards | Start; Moving; Stored; Fitting; Cuts; Shock (CF, live) |
| 39 | Lock out conveyor; Replace conveyor belt; Unjam conveyor | Today's 12 lines. Conveyor start and Conveyor tension bring the controls in §4 |
| 39 | Replace belt | As 12, with Conveyor start, Conveyor tension and Conveyor fall (CF, conveyor) |
| 40 | Lock out crane; Lock out forklift | As 1 |
| 40 | Replace forklift battery | As 33 |
| 41 | Lock out valve | Pressure; Sudden; Start; Stored; Whip (CF, hose); Chemical (CF, fluid); and today's noise line |
| 42 | Lock out compressor; Lock out air line | As 1, with Pressure and Whip definite, and Hose trips (CF, underfoot) |
| 42 | Replace compressor | Start; Moving; Stored; Pressure; Whip; Heavy part; Fitting; Strain; Shock (CF, live); Hose trips (CF, underfoot) |
| 43 | Repair equipment; Service equipment; Perform maintenance; Preventive maintenance; Repair motor; Repair fan; Repair HVAC unit | Start; Moving; Stored; Fitting; Awkward; Walkway; Chemical; Hot fluids fire; Shock (CF, live); Pressure (CF, press); Raised (CF, raised); Fall (CF, climb); Confined (CF, inside) |
| 43 | Repair overhead door | As 43, with Raised and Drop definite |
| 44 | Inspect equipment | Walkway; Start and Moving (CF, reach); Stored (CF, energy); Raised (CF, raised); Fall (CF, climb); Confined (CF, inside); Chemical and Hot fluids fire (CF, fluid) |
| 45 | Repair forklift; Repair excavator; Repair skid steer; Repair crane; Service crane | As 43, with Inject (CF, hydraulic) |
| 46 | Replace bearings; Replace coupling; Replace fan | Today's six lines; Stored; Shock (CF, live); Heavy part (CF, heavy) |
| 47 | Remove motor | Heavy part; Start; Moving; Stored; Fitting; Strain; Shock (CF, live) |
| 48 | Pull motor | As 47, with Crush |
| 49 | Change filter; Change air filters; Change HVAC filters | Strain; Start and Moving (CF, reach); Pressure (CF, press); Dust (CF, dusty); Chemical (CF, fluid); Fall (CF, climb) |
| 50 | Change oil filter; Change fuel filter | As 51 "Change oil", with Pressure (CF, press), and Flammable definite when fuel is named |
| 51 | Change oil | Start; Chemical; Splash; Spill; Hot (CF, hot); Moving (CF, reach); Raised (CF, raised); Flammable (CF, burn); Ventilation (CF, closed) |
| 51 | Check oil | As "Change oil", with Start (CF, reach) |
| 51 | Grease bearings; Grease equipment | As "Change oil", with Moving definite, and Stored (CF, energy) |
| 52 | Change hydraulic hose; Replace hydraulic hose; Bleed hydraulic system; Relieve hydraulic pressure | Pressure; Inject; Sudden; Start; Whip; Spray; Slip; Raised (CF, raised); Chemical (CF, fluid); and today's noise line |
| 53 | Block equipment; Block up equipment | As 29 |
| 54 | Raise equipment on jacks; Raise dump bed | Raised; Stored; Fitting; Start (CF, service); Cribbing (CF, blocks); Pressure (CF, press) |
| 55 | Clear blockage | As 21 |
| 55 | Clean concrete mixer | Start; Moving; Stored; Strain; Confined (CF, inside); and seven of today's nine concrete lines (§6) |
| 56 | Change saw blade | Tool start; Cuts; Start and Moving (CF, fixed) |
| 56 | Lock out saw | Start; Moving; Stored; Cuts; Tool start; Shock (CF, live) |
| 57 | Replace ballast | Shock; Start; Arc; Fitting; Strain; H-BT-017; H-BT-018, all with what they bring on "Replace light fixture" today; Stored (CF, charge) |
| 58 | Replace hoses | As 25 |
| 59 | Replace tracks | Raised; Start; Moving; Stored; Fitting; Strain; Cribbing (CF, blocks); Pressure (CF, press) |
| 60 | Repair welder | As 43, with Shock definite; Exhaust (CF, engine) |
| 61 | Charge battery | Overheating; Battery fire (CF, big); Acid (CF, lead) |
| 62 | Troubleshoot equipment | As 43, with Arc (CF, live) |
| 62 | Troubleshoot electrical | Shock; Start; Arc; Stored; Burns; Electrical fire; Ground; Walkway; Moving (CF, reach); Fall (CF, climb) |

**Words that change a step:**

- "Hydraulic" makes Pressure and Inject definite. "Air" or "pneumatic" with a line, hose, tool or compressor makes Pressure and Whip definite. "Pressure" makes Pressure definite. Water alone never brings Inject or Spray.
- "Raised", "under", "on jacks", "on stands", "bucket up" or "boom up" makes Raised definite. "On blocks", "on cribbing" or "on stands" makes Cribbing definite.
- "Wiring", "outlet", "circuit", "panel", "breaker", "disconnect" or "electrical equipment", as the thing being repaired, serviced or troubleshot, makes Shock definite and keeps the electrical lines the step shows today. A zero energy check that names voltage or a circuit makes Shock and Arc definite.
- "Generator" on a repair, service or lockout step adds Burns and Electrical fire (CF, live) and Ground (CF, power), makes Shock (CF, live), and Arc (CF, live) where the step has no Arc of its own. Exhaust stays. On an oil, filter, coolant, belt, hose or battery step it adds only Shock (CF, live) and keeps Exhaust.
- "Pressure test", "hydrotest" or "leak test" is not read as a step in §5. It keeps today's lines and controls.
- "From ladder", "from lift" or "from scaffold" keeps that access method's lines, and takes the place of Fall.
- "With crane", "with hoist" or "with chain fall" keeps the lifting lines the step shows today.
- "Near traffic", "beside moving trucks", "while operating" or another machine working nearby keeps the equipment and traffic lines the step shows today.
- "Forklift", "truck", "vehicle", "lift", "equipment" or "machine" with a battery makes Battery fire definite, and Overheating Confirm first (lithium). "Lithium" makes Overheating definite and takes Acid off. "Damaged", "swollen", "hot", "leaking" or "smoking" makes Overheating definite. "Lead-acid" makes Acid definite. "Drill battery" or "tool battery" shows Overheating, definite, and neither Battery fire nor Acid.
- "Mount", "dismount", "inflate", "air up", "split rim" or "repair" with a tire or rim makes Tire definite.
- "Fuel", "gas", "diesel" or "solvent" makes Flammable definite.
- "Conveyor" keeps the conveyor lines. "Drive belt", "fan belt" or "V-belt" never shows them.

**The same reading covers:**

| Reads as step | Other ways a crew writes it |
|---|---|
| 1 | "Lock and tag out", "Lock out and tag out", "Lock out tag out equipment", "Lock out machine", "Lock out motor", "Lock out fan", "Lock out generator" (see "Generator" above), "Lock out hydraulic system" (E-8), "Hang tags", "Hang locks and tags", "Isolate equipment", "Isolate energy", "Shut down and lock out equipment", "LOTO", "Lockout tagout", "Perform lockout", "Install lockout", "De-energize equipment", "Shut off power", "Turn off power" |
| 4 | "Shut down machine", "Unplug equipment" |
| 7 | "Release air pressure", "Bleed air lines" (both with air named) |
| 8 | "Verify zero energy", "Check for zero energy", "Test circuit for zero energy", "Try out" |
| 9, 11 | "Turn power on", "Energize equipment", "Return equipment to service", "Remove tags", "Release lockout"; as 11, "Test equipment", "Test machine", "Check rotation" |
| 12 | "Change belts", "Replace V-belts", "Adjust belt", "Replace belts on fan", "Replace belts" (as "Replace belt") |
| 15 | "Adjust chain" (without Cuts), "Replace gears" |
| 18, 38 | "Reinstall guards", "Replace guards", "Install aluminum guards"; "Remove machine guard" |
| 19, 21 | "Clean machine"; "Clear jammed material", "Clean out mixer" |
| 22 | "Work on machine", "Replace worn parts", "Replace alternator", "Replace starter", "Calibrate equipment" |
| 23, 51 | "Lubricate bearings"; "Change engine oil", "Change generator oil", "Add oil" and "Check fluids" (as "Check oil"), "Grease fittings", "Grease machine" |
| 27 | "Change steel blade", "Change diamond blade" |
| 28, 30 | "Chock wheels" (Raised only); "Work under bucket", "Work under raised bed" |
| 31, 32 | "Replace wheels"; "Inflate tires", "Mount tire", "Repair tire" |
| 33 | "Replace battery" |
| 41 | "Lock out pump", with its pump lines (§4) |
| 43 | "Repair machine", "Equipment maintenance", "Maintenance on equipment", "Service HVAC unit", "Repair generator", "Service generator", "Repair air handler", "Repair hoist", "Repair lift", "Service truck", "Repair power tools", "Repair electric motor", "Rebuild motor", "Rebuild gearbox", "Repair chiller", "Repair roof top unit", "Repair ventilation fan", "Repair ice machine", "Repair gate operator", "Repair crane hoist", "Service lift", "Service vehicle", "Replace parts"; "Repair air compressor" and "Service compressor" (Pressure and Whip definite); "Repair hydraulic press" (Pressure and Inject definite); "Repair roll up door" (as the overhead door), "Repair saw" (with Tool start) |
| 45 | "Service forklift", "Service excavator" |
| 52 | "Hydraulic repair", "Repair hydraulic leak", "Repair hydraulic hose", "Change hydraulic filter" |
| 62 | "Repair wiring", "Repair outlet", "Repair electrical panel", "Repair electrical equipment", "Service electrical equipment" (E-9) |

"Lock out circuit" shows nothing today. It shows what "Lock out panel" shows.

## 6. What comes off, and what does not change

**Lines that come off, only on the steps in §5:**

| Line today | Comes off | Why, and what covers it |
|---|---|---|
| Arc, burns, electrical fire, grounding, "Unexpected energization", "Stored energy release" and "Trips from hoses and cords" | Oil, filter, coolant, belt, hose and battery steps that name a generator | It is mechanical work. Shock stays as Confirm first |
| Nine demolition lines | 37, 38 | Nothing is being demolished |
| Nine concrete lines | 53, and "Clear blockage" | The word is "block", not masonry. They stay when concrete, grout or a concrete pump is named |
| "Vibration exposure from jackhammer"; "Musculoskeletal strain" | "Clean concrete mixer" | No jackhammer. Strain covers the other |
| Ten process filter lines | 49, 50 | They stay when a press, drum, disc, pan, belt or process filter is named |
| Nine rigging lines | 54 | Raised covers it. They stay when a crane, hoist or rigging is named |
| Four process pipe lines: process fluid, toxic vapor, hot piping and flammable process fluid | "Bleed air lines" | It is air. They stay when a process line is named |
| Nine crane or nine vehicle operating lines | 40, 45, and 61 when a forklift is named; every other service step on a forklift or a crane *(B-3)* | Nobody is operating it. They stay when operation, traffic or a machine nearby is named |
| Burns, electrical fire, grounding | 36, 37, "Troubleshoot equipment" | E-5. They stay on electrical steps |
| "Unexpected energization" and "Stored energy release" | "Troubleshoot equipment" | The two service lines say the same (E-2) |
| "Trips from hoses and cords" | 36, 37, 62 | E-18. It stays when hoses or cords are named |
| Six machine maintenance lines: start-up during maintenance, stored energy (hydraulic…), confined space, lubricants, awkward positions and hot fluids fire | "Troubleshoot electrical" | It is wiring work. The electrical lines cover it |
| "Skin and chemical burns"; "Respiratory exposure from vapor or mist"; "Incompatible chemical reaction" | 50, 51 | E-10. They stay when an acid, a solvent or another chemical is named |
| "Eye injury from pressure spray" | 52 | E-12 |
| Noise, vibration, flying particles, fatigue and reduced communication | 56, and "Repair saw" | The saw is not running |
| Drilling lines | Charging or changing a drill's battery | Nobody is drilling |
| Eight solar, seven drywall and seven housekeeping lines | 57, 59, 58 | Wrong trade. They stay when solar panels, metal studs or drywall track, or cleanup is named |
| 17 welding lines | 60 | Nobody is welding. They stay when welding is named |
| "Pinch points from material handling"; "Hand injury"; "Poor body mechanics" | 48 | Fitting and Strain cover them |
| "Overhead load exposure" | "Repair overhead door" | Raised and Drop cover it |
| "Ergonomic strain from awkward access positions" | 44 | E-15. It stays when a tight or awkward spot is named |

**Controls that come off, only on the steps in §5:** the vehicle controls on Fall and Sudden; the electrical controls on the service stored energy line, unless the step is electrical; the H2S and ammonia control on oil, grease and fluid lines; the dropped tool and tool guard controls on Arc for steps that are not electrical; and C-000385 on vehicle and equipment batteries (E-19).

**These do not change:**

- "Replace motor", "Install motor", "Align motor", "Start up equipment", "Restart equipment", "Bump motor", "Replace breaker", "Lock out panel", "Lock out breaker", "De-energize panel", "Test for voltage", "Lock out disconnect", "Lock out electrical equipment", "Turn off breaker", "Energize panel", "Restore power to panel", "Replace light fixture", "Replace valve" and "Replace HVAC unit" (Package 011).
- "Lock out ride", "Lockout ride before track access", "Repair ride" and "Ride maintenance" (Package 009), and any lockout that names a tank, vessel or other space (Package 010).
- "Pressure test pipe", "Hydrotest pipe", "Pressure test equipment", "Pressure test hydraulic system" and "Leak test hydraulic hose".
- "Change grinding wheel" and "Change drill bit" (Packages 002 and 003).
- "Repair pump", "Rebuild pump", "Repair conveyor", "Replace conveyor idlers", "Change bucket teeth", "Change crusher liners" and "Clean filter press" (mining and process plant package).
- "Repair" with a roof, wall, pipe, concrete, drywall, road, fence, weld or structure, and "Maintenance of traffic".
- Operating, driving, fueling and inspecting a named machine ("Operate forklift", "Inspect crane", "Inspect forklift"), and every "Demo" step.

## 7. Checks for the build

The 62 steps, the wordings under them, every line in §4 picked alone, every step named under "These do not change" against v1.5.1-p1 (lines, notes and controls), plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard or control | Does not |
|---|---|
| Lock out equipment (Start, Moving, Stored, definite) | Lock out equipment (Shock, definite; it shows as CF) |
| Lock out equipment, start alone (C-000732, C-000733) | Lock out equipment, start alone (C-000735) |
| Lockout equipment (the same lines as Lock out equipment) | Lockout equipment ("Improper grounding") |
| Lock out panel (today's electrical lines) | Lock out panel (any change from today) |
| Test for zero energy, start alone (C-000733) | Try out equipment after lockout, start alone (C-000741) |
| Repair electrical panel, shock alone (C-000741) | Repair electrical panel (Confined, Chemical) |
| Remove lockout, moving alone (C-000735) | Remove lockout, moving alone (C-000732) |
| Remove lockout (Moving) | Remove lockout (any demolition line) |
| Remove wall (its demolition lines) | Remove guards (any demolition line) |
| Remove guards, moving alone (C-000732) | Remove guards, moving alone (C-000735) |
| Test run equipment, moving alone (C-000735) | Replace drive belt, moving alone (C-000735) |
| Restore power (Arc, CF) | Restore power (Start, definite; it shows as CF) |
| Lock out equipment, arc alone (qualified workers, arc-rated clothing) | Lock out equipment, arc alone (C-000628, C-000741) |
| Troubleshoot equipment, arc alone (C-000628, C-000741) | Restore power, arc alone (C-000741) |
| Restore power, pressure alone (C-000735) | Restore power, pressure alone (C-000695, C-000734) |
| Test run equipment, raised alone (C-000736) | Test run equipment, pressure alone (C-000695) |
| Pressure test pipe (C-000693, C-000694) | Pressure test pipe (any change from today) |
| Change generator oil (Shock, CF) | Change generator oil (Shock, definite; "Improper grounding") |
| Repair electrical equipment (Shock, definite) | Repair generator (Shock, definite; it shows as CF) |
| Test circuit for zero energy (Shock, definite) | Test for zero energy (Shock, definite; it shows as CF) |
| Replace fan belt (Stored, definite) | Replace fan belt (any conveyor line) |
| Replace belt (Conveyor start, CF) | Replace conveyor belt (any change in its 12 lines) |
| Lock out conveyor, conveyor start alone (C-000732, C-000733, C-000734, C-000242) | Lock out conveyor, belt tension alone (spotters) |
| Lock out conveyor, belt tension alone (C-000732, C-000734, C-000733, C-000242) | Repair conveyor (any change from today) |
| Change HVAC filters (Start, CF) | Change HVAC filters ("Caught-in from rotating drum or disc filter") |
| Clean filter press (its filter lines) | Clean filter press (any change from today) |
| Replace ballast (Shock, definite) | Replace ballast ("Fall from elevated racking structure") |
| Install solar ballast (its solar lines) | Install solar ballast (Shock added) |
| Repair forklift (Raised, CF) | Repair forklift ("Struck-by from equipment") |
| Repair forklift near moving traffic (today's equipment and traffic lines) | Operate forklift (any change from today) |
| Repair equipment, start alone (C-000732, C-000734, C-000733) | Repair equipment, start alone (nothing) |
| Repair equipment, fall alone (C-000611, C-000039) | Repair equipment, fall alone (spotters) |
| Repair equipment, stored alone (C-000734) | Repair equipment, stored alone (arc-rated clothing) |
| Repair chiller, start alone (C-000732, C-000733) | Repair roof (any change from today) |
| Repair motor from ladder (today's ladder lines) | Repair motor from ladder (Fall) |
| Block up equipment (Raised, Cribbing) | Block up equipment (any concrete line) |
| Lay block (its concrete lines) | Lay block (Raised) |
| Raise dump bed, raised alone (C-000736) | Raise dump bed (H-RH-002) |
| Raise beam with crane (today's lifting lines) | Raise beam with crane (H-LO-001) |
| Work under raised bucket (Raised, definite) | Inspect equipment (Raised, definite; it shows as CF) |
| Change hydraulic hose, pressure alone (C-000736 first, C-000734, C-000695, C-000060) | Change hydraulic hose, sudden release alone (spotters) |
| Bleed hydraulic system, sudden release alone (C-000736 first) | Bleed hydraulic system, sudden release alone (C-000735) |
| Change hydraulic hose under raised bed (Raised, definite) | Replace garden hose (Inject) |
| Replace hydraulic hose (Inject, definite) | Replace hose (Inject, definite; it shows as CF) |
| Bleed air lines, pressure alone (C-000070) | Bleed air lines, pressure alone (C-000060) |
| Bleed hydraulic system, pressure alone (C-000060) | Bleed hydraulic system, pressure alone (C-000070) |
| Change coolant, pressure alone (C-000740 first) | Change oil, hot alone (C-000740) |
| Change oil, chemical alone (C-000334, C-000335) | Change oil, chemical alone (the H2S and ammonia control) |
| Change fuel filter (Flammable, definite) | Change oil filter (Flammable, definite; it shows as CF) |
| Grease bearings (Moving, definite) | Check oil (Moving, definite; it shows as CF) |
| Change saw blade, tool start alone (C-000224) | Change saw blade (noise, vibration, flying particles) |
| Cut plywood with table saw (today's lines) | Cut plywood with table saw (any change from today) |
| Change saw blade, cuts alone (the task glove control) | Change saw blade, cuts alone (C-000004, C-000286; "Maintain sharp and properly seated blades") |
| Change steel blade, cuts alone (C-000004) | Change diamond blade, cuts alone (C-000004) |
| Install aluminum guards, cuts alone (C-000286) | Install guards, cuts alone (C-000004, C-000286) |
| Change tire (Tire, CF) | Change tire (Tire, definite) |
| Air up tires, tire alone (C-000737) | Walk around equipment (Tire) |
| Mount split rim tire (Tire, definite) | Chock wheels (Tire) |
| Charge forklift battery (Battery fire, definite) | Charge forklift battery (Overheating, definite; it shows as CF) |
| Charge lithium forklift battery (Overheating, definite) | Charge lithium forklift battery (Acid) |
| Charge lithium forklift battery, overheating alone (C-000388, C-000387) | Charge lithium forklift battery, overheating alone (C-000385) |
| Replace damaged battery (Overheating, definite) | Change battery (Overheating, definite; it shows as CF) |
| Charge drill battery (Overheating, definite) | Charge drill battery (Battery fire, Acid) |
| Change battery (Acid, CF) | Change lithium forklift battery (Acid) |
| Repair welder (Shock, definite) | Repair welder (H-HW-009, H-HW-012) |
| Weld steel (today's lines) | Weld steel (any change from today) |
| Replace tracks (Raised, definite) | Replace tracks (any drywall line) |
| Install drywall track (today's lines) | Install drywall track (any change from today) |
| Troubleshoot equipment (Shock, CF) | Troubleshoot equipment ("Improper grounding") |
| Troubleshoot electrical (Ground, definite; alone brings C-000700) | Troubleshoot electrical (Confined) |
| Lock out pump, heat alone (C-000147) | Repair pump (any change from today) |
| Lockout ride before track access (today's lines) | Lockout ride before track access (C-000732) |
| Lock out tank mixer (today's lines) | Lock out tank mixer (any change from today) |
| Pull motor with crane (its lifting lines) | Pull motor (H-RH-002) |

## 8. Still open

- **P14-U1:** 1926.302, 1910.147 App A, MSHA rules other than 30 CFR 56.12016 and 56.14105 (tire repairs in 56.14104 among them), Part 57, NFPA 70E, ANSI/ASSP Z244.1, ANSI B20.1, equipment, jack, tire and battery manuals, and site lockout procedures have not been read. No control cites them. The OSHA and MSHA text was read through a tool that returns summaries, so check exact wording before relying on it.
- **P14-U2:** outside this package. "Unexpected energization during maintenance" still brings no control on "Repair roof", "Repair plumbing leak", "Repair air leak", "Repair pump", "Repair conveyor", "Repair ride", "Ride maintenance" and other repair steps not listed in §5. A wider fix needs its own scope decision from the Product Owner. "Repair pump" and "Repair conveyor" keep their other lines that bring no controls. "Change cutting edges" shows cutting lines and "Replace cylinder" shows a gas cylinder line. "Repair wiring" was read as electrical work here, but new wiring stays with Package 011.
