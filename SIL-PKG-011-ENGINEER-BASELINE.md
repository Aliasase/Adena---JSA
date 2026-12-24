> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 011, Pipe, Duct, Electrical and Mechanical. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 011 — Pipe, Duct, Electrical and Mechanical: Engineer Baseline

**Prepared:** December 24, 2026 (UTC) · **App checked:** v1.4.8-p1 (`c8573e3`)
**Scope:** On December 24, 2026 (12:24 UTC), after Package 010, the Product Owner picked "Pipe and electrical" from four groups of everyday steps that show nothing. The question described the group as "Pipe, duct, electrical and mechanical (9 steps)", with "Pressure test pipe" and "Install conduit" as the examples. That is **Part A**. The mapping also found wrong lines, and lines that bring no controls, on steps of the same trades. That is **Part B**. **Update, December 24, 2026 (12:36 UTC):** asked whether to add both, he said "Yes, add both". Part B is in scope; see `SIL-PKG-011-RECONCILED.md`. His pick does not authorize a merge, a build or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Test pressures and hold times, pressure charts, arc flash studies, approach distance tables, electrician licensing, tester calibration and lockout program paperwork stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).
- In a lift, 100% tie-off to the manufacturer's approved anchor stays as built in Package 005. Slings and straps never go on or around forks.

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

## 2. What the app shows today on 40 ordinary steps

The nine steps on the coverage list are marked with a star. The others are their everyday neighbors.

| # | Step | Today |
|---|---|---|
| 1 | Install pipe | Nothing |
| 2 | Install pipe hangers | Nothing |
| 3 | Fit up pipe * | Nothing |
| 4 | Thread pipe | Nothing |
| 5 | Glue PVC pipe | Nothing |
| 6 | Install sprinkler pipe * | Nothing |
| 7 | Tie into existing pipe | Nothing |
| 8 | Drain pipe | Nothing |
| 9 | Pressure test pipe * | Nothing |
| 10 | Hydro test * | Nothing |
| 11 | Air test pipe | Nothing |
| 12 | Test gas line | Nothing |
| 13 | Insulate pipe * | Nothing |
| 14 | Install ductwork * | Nothing |
| 15 | Install air handler | Nothing |
| 16 | Install conduit * | Nothing |
| 17 | Install cable tray | Nothing |
| 18 | Install light fixtures * | Nothing |
| 19 | Install outlets | Nothing |
| 20 | Terminate wire | Nothing |
| 21 | Megger test cable | Nothing |
| 22 | Install transformer | Nothing |
| 23 | Install switchgear | Nothing |
| 24 | Install motor | Nothing |
| 25 | Replace motor | Nothing |
| 26 | Align coupling | Nothing |
| 27 | Replace bearing * | Nothing |
| 28 | Replace gearbox | Nothing |
| 29 | Start up equipment | Nothing |
| 30 | Pull wire | Seven material handling lines. Three bring no controls. Nothing on live wires or on the pull itself |
| 31 | Terminate panel | Eight electrical lines. Two bring no controls |
| 32 | Install valve | Four pressure lines, including hose whip. One brings no controls |
| 33 | Replace valve | Same as step 32. Nothing on what is in the line |
| 34 | Break flange | Nine process piping lines. One brings no controls |
| 35 | Replace pump | Eleven pump and pressure lines. Four bring no controls. Acid and process fluid show whatever the pump moves |
| 36 | Install pipe supports | Nine process piping lines, acid release and toxic vapor among them, on a step that opens no pipe |
| 37 | Install pipe insulation | Same as step 36, while "Insulate pipe" shows nothing |
| 38 | Remove pipe insulation | Nine demolition and nine process piping lines. Four bring no controls, "Lead or asbestos in older structures" among them |
| 39 | Seal duct | Wrong: seven pump lines, because of "seal" |
| 40 | Replace hydraulic cylinder | Hydraulic lines. Wrong: compressed gas cylinder rupture, because of "cylinder" |

29 of the 40 show nothing. When a step names a ladder or a lift ("Install conduit from ladder", "Install pipe from scissor lift"), the Package 005 ladder or lift lines show, and nothing about the pipe or conduit work.

"Weld pipe", "Cut pipe", "Solder copper pipe", "Core drill for conduit", "Trench for conduit" and "Repair conveyor" show the right trade lines and are not reopened. "Cut pipe" and "Cut sheet metal duct" show the hot work lines because no cutting method is named. That is the approved rule for an unnamed method, not a fault.

# Part A — Steps that show nothing (the Product Owner's pick)

## 3. Cause

The old library matches words. It knows "process pipe", "flange", "valve", "pump", "panel", "voltage" and "conveyor". It does not know "pipe", "duct", "conduit", "wire", "light fixture", "transformer", "motor", "bearing" or "pressure test".

## 4. Gaps for the Architect to consider, most serious first

1. **Pressure test: a cap, plug, fitting or pipe coming off under pressure.** Four pipefitters in Michigan and one in Oregon (§8). All four Michigan deaths were air tests, with the worker at the end cap. No approved hazard covers it. H-BT-036 is about the joint being made up wrong, and its only control with no condition is about records.
2. **Air still trapped after the test.** In one Michigan death a section past a closed valve had not been bled. In another the line had been under pressure for two days. The control has to say bleed it to zero and prove it before loosening anything, and never loosen a coupling, cap or bolt to let the pressure out.
3. **Shock from a circuit thought to be off.** Light fixtures, outlets, splices and terminations, and wire pulled into a live panel or box. The old electrical lines and controls fit; these steps don't bring them.
4. **What is left in an existing pipe** when it is tied into, drained or opened: pressure, heat, gas, chemicals, sewage. C-000242 and C-000243 look like they fit.
5. **Gas line test or purge:** gas collecting where something can light it. No approved line for it outside hot work.
6. **Equipment starting while hands are in it:** motors, bearings, gearboxes, couplings and first start-up. The approved lines are for conveyors, drills and rides.
7. **Fall and dropped material** on overhead pipe, duct, conduit, cable tray and lights. The records exist (§7).
8. **Heavy pieces shifting, tipping or crushing:** pipe rolling, duct sections, air handlers, transformers, switchgear, motors, gearboxes.
9. **Cuts** from pipe ends, threads and duct edges. H-BT-002 exists.
10. **Strain** from long wire pulls and from overhead or awkward lifting. The approved strain lines are worded for bolting tools, rebar and forms.
11. **Glue and primer vapor** (PVC) and **insulation fibers and dust.**

# Part B — Wrong lines, and lines that bring no controls (added by the Product Owner)

When this was sent to the Architect, Part B was still waiting on the Product Owner. He added it on December 24, 2026 (12:36 UTC).

## 5. Wrong lines

1. **Pump lines from the word "seal":** "Seal duct" and "Seal pipe" show pump motor shock and acid residue. So do "Seal windows" and "Seal concrete", which belong to other trades.
2. **Acid and toxic vapor on dry work:** "Install pipe supports", "Install pipe insulation", "Install pipe rack" and "Install pipe fittings" read as opening a live process line. This is the same kind of fault as P3-U17, which was fixed for pipe spools only. "Break flange", "Tie into existing pipe" and work that names acid, steam or a process line should keep those lines.
3. **Compressed gas cylinder rupture** on "Replace hydraulic cylinder".
4. **Rechargeable battery fire** on "Charge refrigerant". Nothing shows on the refrigerant.
5. **Demolition lines** on "Remove pipe insulation" and "Remove conduit" ("Unstable structure during phased demo", "Sharp edges and exposed rebar"). "Demo pipe" should keep them. The asbestos line should stay on old insulation.

## 6. Lines that bring no useful controls when picked alone

| Line | Seen on | Controls when picked alone |
|---|---|---|
| Stored pressure release injury | Steps 32 to 38 and 40 | None |
| Stored pressure and process fluid release during disassembly | Steps 35, 39 | None |
| Heat from pump motor and bearings | Steps 35, 39 | None |
| Ergonomic strain from heavy pump components | Steps 35, 39 | None |
| Unexpected energization | Step 31 and every step that names a panel, breaker, disconnect, generator or lockout | None |
| Improper grounding | Same as the line above | None |
| Strains and sprains from improper lifting; Hand injury; Poor body mechanics | Step 30 and other steps that pull, carry, push or unload | None |
| Lead or asbestos in older structures | Step 38 | None. H-DF-019 with C-000323 and C-000324 looks like it fits |
| Hidden utilities in walls and floors; Unstable structure during phased demo | Step 38 | None. They belong to demolition |
| Hose whip from pressurized hose or coupling separation (H-BT-025) | Steps 32, 33, 35 | Only the housekeeping controls (trips, spills, lighting). None of its own approved controls, because no hose type is named |
| Struck-by from sudden release | Steps 32, 33, 35, 40 | Only the vehicle and equipment traffic controls (spotters, high-visibility clothing, backing). Nothing on relieving pressure |

**Cause.** Same as Packages 009 and 010: the old library matches controls to words in the hazard line. "Stored pressure" is not one of its words; "stored energy" is.

The first two lines, "Unexpected energization" and the asbestos line matter most. A crew that picks "Stored pressure release injury" on a valve or flange is told nothing about bleeding the line. P9-U2 and P8-U2 already carry the grounding and strain lines.

# Both parts

## 7. Approved records and old controls to reuse before adding new ones

| Exposure | Record |
|---|---|
| Isolation and leftover pressure | C-000242 ("Follow the approved isolation and energy-control procedure, and verify the safe state before work"), C-000243 (residual pressure, temperature and chemicals before opening), C-000060, C-000110, C-000390 |
| Area below or around | C-000047, C-000231 (written for cut pieces and their drop area) |
| Shock | Old electrical controls: "De-energize equipment before work whenever possible", "Apply LOTO per site energy control procedure", "Verify absence of energy with calibrated tester before starting work", "Test before touch — assume all circuits are energized until verified", "Use only qualified and authorized electrical workers for energized work". C-000628 (treat wiring as live until a qualified electrical worker has turned it off, locked it out and tested it) and C-000584 go with H-FP-023 on ladders, scaffolds and lifts |
| Powered tools and cords | H-BT-026 with C-000071 to C-000073; H-BT-027 with C-000074 |
| Hidden wires and lines when drilling for hangers and boxes | H-DF-013, H-DF-014 with C-000301 to C-000305. Already shown when drilling is named |
| Hangers and anchors | H-DF-024 and its controls. Already shown when anchors are named |
| Work at height | H-BT-017, H-FP-007, H-FP-008, H-FP-015, H-FP-023; C-000582 (use a lift, scaffold or platform ladder for long jobs, heavy work or work that takes both hands) |
| Dropped pipe, tools and hardware | H-BT-018 with C-000046, C-000047, C-000108 |
| Cuts | H-BT-002 with C-000004 and C-000006; C-000286 (gloves for sharp sheet metal, never at an exposed rotating spindle) |
| Pinch at fit-up | H-BT-001 with C-000002 and C-000003 |
| Setting heavy equipment with a crane, forklift or chain fall | The Package 004 rigging lines. They show when the crane or hoist is named, and on "Set rooftop unit" |
| Strain | C-000655 and C-000639 (handling aid or help, clear route), C-000671. Each is worded for its own trade |
| Pulling with a tugger or winch | H-RH-023 with C-000460, C-000463 and C-000473; H-RH-060 |
| Adhesives | H-DF-023 with C-000335 and C-000336. Worded for anchor adhesives |
| Asbestos or lead in old materials | H-DF-019 with C-000322, C-000323, C-000324 |

The Engineer found no approved control on standing clear of a cap or plug under test, on bleeding a test down to zero, on testing with water instead of air, or on trapped air behind a closed valve.

Next available control: **C-000693**. Policy register: P-000001 to P-000010. The hazard prefix H-PE is unused.

## 8. References read by the Engineer, December 24, 2026

Read through a tool that returns extracts, not the full page. Some copies were stored earlier. Check the exact text before relying on it.

### OSHA requirements (construction, 29 CFR 1926)

| Rule | What it says |
|---|---|
| 1926.416(a)(1) | No work close enough to an electric circuit to touch it unless it is de-energized and grounded, or effectively guarded |
| 1926.416(a)(3) | Before work starts, find out by asking, looking or testing whether any part of an energized circuit could be contacted. Post warnings and tell the crew |
| 1926.416(b) | Keep energized work space from being used as a passage when live parts are exposed. Keep walkways clear of cords |
| 1926.417 | Tag controls that are turned off for the work. Make de-energized equipment or circuits inoperative and tag every point where they could be energized |
| 1926.404(b)(1) | GFCI protection or an assured grounding program for 120-volt, 15- and 20-amp temporary receptacles on construction sites |
| 1926.250(b)(9) | Pipe, poles, bar and other round stock is stacked and blocked against spreading or tilting unless racked |
| 1926.300(b)(2), 1926.307 | Exposed belts, gears, shafts, pulleys, sprockets, chains and other moving parts are guarded |
| 1926.1101(b), (k)(1) | Pipe, boiler, tank and duct insulation in buildings built no later than 1980 is presumed to contain asbestos unless shown otherwise |

**No OSHA construction rule on pressure testing pipe was found.** The Engineer searched but did not read all of Part 1926. Label pressure test controls best practice or manufacturer, not an OSHA requirement, unless the Architect verifies one.

**Lockout.** An OSHA letter of November 16, 2000 says 29 CFR 1910.147 does not cover construction, and that construction work follows the lockout and tagging rules in Part 1926, such as 1926.417. Maintenance work in an operating plant may fall under 1910.147. The Engineer did not settle that, and crew wording doesn't need it.

### Incident data

- **Pressure tests, Michigan.** Four pipefitters, one of them an apprentice, killed by end caps on grooved pipe, all with air in the line:
  - October 29, 2002: 6-inch cap, 100 psi. He was taking the cap off from a scissor lift (NIOSH/Michigan FACE 02MI090).
  - December 13, 2006: 8-inch cap, 80 psi. A section past a closed valve had not been bled (06MI201).
  - September 15, 2023: 6-inch cap, 150 psi. He loosened the coupling bolts to let the pressure out, a method used all that week (23MI139).
  - March 27, 2024: cap on a line at 100 psi, pressurized two days earlier. One coupling nut was partly loose (24MI035).
- **Pressure test, Oregon, March 6, 2018:** a 12-inch PVC fire line moved during a hydrostatic test and killed a pipefitter. Bolts at a buried joint had not been tightened (18OR030). Water tests kill too.
- **Kentucky, 2025:** an electrician trainee took the wire nuts off a live 277-volt lighting whip without testing it, and a maintenance worker touched a live wire replacing an emergency light. Both died (KIPRC hazard alert).
- **Maryland, July 29, 1987:** an electrician holding a grounded fish tape touched a live 480-volt conductor. The control circuit was off, and the motor circuit had been missed. His voltmeter was not used (NIOSH FACE 87-63).
- **Electrical deaths at work, 2011 to 2024:** 1,654. Overhead power lines are the largest single cause at 42.8 percent (Electrical Safety Foundation International).

### Industry guidance

- **Michigan State University hazard alert** on grooved end caps: never loosen hardware to check for or relieve pressure; test with water instead of air whenever feasible; use a test cap with a valve; keep people out of the test area, including branch lines and sections behind closed valves; raise pressure gradually; bleed the line promptly after each test.
- **Victaulic field handbook I-W100:** confirm the piping is completely depressurized and drained right before installing, removing or adjusting a product, including sections isolated by closed valves. The end cap pages were not read.
- **Mechanical Contractors Association of America, *Guide to Pressure Testing Safety* (2013):** barricade the test area, raise pressure gradually, vent the air when filling with water, never repair a leak under pressure.
- **CPWR electrical task analysis** (conduit, wire pulling, termination): two-person lifts and mechanical feeders for long pulls, platform ladders or lifts instead of long ladder work, barricades and lockout near live equipment, pulling grips rated for the pull.

### Not read

ANSI/ASSP A10.35 (pressure testing of steel and copper piping), NFPA 70 and 70E, NFPA 13, NFPA 54, ASME B31, the plumbing and mechanical codes, SMACNA duct standards, EPA refrigerant rules, and manufacturer manuals other than the part of I-W100 above. No control should cite them.

## 9. Proposed boundary

**In:** installing, connecting, testing, insulating and replacing pipe, duct, conduit, wire, lights, electrical gear, motors, bearings and similar equipment, for the steps in §2.

**Out:** test pressures and durations, arc flash and approach distance tables, energized work permits, licensing, and the welding, soldering, cutting, drilling, trench, crane, ladder, lift, conveyor and confined space lines, which are not reopened. Refrigerant work is logged for later unless the Architect sees a small fix.

**Ambiguous steps for the Architect to decide:**

- "Install pipe", "Install ductwork", "Install conduit" and "Install light fixtures" name no height. The Engineer proposes the fall and dropped object lines as Confirm first ("only if you work off the floor"), and as definite when a ladder, lift, scaffold, ceiling or rack is named.
- "Install conduit", "Install cable tray", "Install outlets" and "Terminate wire" may be new and dead, or tied to a live panel. The Engineer proposes shock as definite on terminations, light fixtures, outlets and testing, and Confirm first on conduit and tray.
- "Hydro test" and "Pressure test pipe" don't say water or air. The Engineer proposes one hazard for both, with the air wording inside a control.
- "Pressure test" can also mean duct, a tank or a hose. The Engineer proposes the same hazard wherever something is put under pressure to test it.
- "Test gas line" can mean an air test or a leak check with gas in it. The Engineer proposes the pressure line as definite and the gas line as Confirm first.
- "Tie into existing pipe" and "Drain pipe" don't say what is in it. The Engineer proposes the leftover contents line as definite and the acid and toxic vapor lines as Confirm first.
- "Install motor" is new and unpowered, and "Replace motor" is not. "Start up equipment" is the point where guards and people's hands matter most.
- "Install valve" can be on new pipe, while "Replace valve" opens an existing line.
- "Insulate pipe" may be on hot pipe. "Remove pipe insulation" may be asbestos in an older building.

## 10. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-011`:

1. **Part A:** the lines each of steps 1 to 29 should show, and the controls for each, in crew wording. Reuse the records and old controls in §7 where they fit.
2. **Part B, as its own section**, so it can be left out whole if the Product Owner does not add it: controls for each line in §6, the wrong lines in §5 to remove, and the steps that must keep them.
3. A label on each control: OSHA requirement, manufacturer, best practice or company policy.
4. A decision on each ambiguous step in §9.
5. Pairs of ordinary steps to test, one that should show a line and one that should not.

This group covers more steps than Package 010, but most of them share a few hazards. Please aim for about the size of Packages 009 and 010 (1 to 4 new hazards, 10 or 11 new controls), and say so if it needs to be split.

The Engineer will save it word for word as `SIL-PKG-011.md`, check it against the live app and the registries, and send any problem back for review.
