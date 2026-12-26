> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 014, Lockout and Maintenance. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 014 — Lockout and Maintenance: Engineer Baseline

**Prepared:** December 26, 2026 (UTC) · **App checked:** v1.5.1-p1 (`e83a9aa`)
**Scope:** On December 26, 2026 (01:51 UTC), after Package 013, the Product Owner answered "Start lockout" to the question "I suggest lockout and maintenance next … Should I start it as Package 014?". The packages left take in three things: everyday steps that show nothing, steps that show wrong hazards, and hazards that bring no controls. All three are in scope here, for lockout and everyday maintenance steps only. His pick does not authorize a merge, a build or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Written energy control procedures, periodic inspections, lock color and key programs, authorized and affected employee training, arc flash studies and equipment inspection schedules stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).
- The HIGH RISK banner stays as it is (December 25, 2026).
- Slings and straps never go on or around forks. Use a lifting lug or an approved attachment.

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

## 2. What the app shows today

### Part A — Steps that show nothing

| Group | Steps |
|---|---|
| Locking out | 1 Lock out equipment; 2 Lock out tag out; 3 Apply locks and tags; 4 Shut down equipment; 5 Isolate power; 6 Release stored energy; 7 Bleed off pressure; 8 Test for zero energy |
| Putting it back | 9 Re-energize equipment; 10 Restore power; 11 Test run equipment |
| Belts, chains and shafts | 12 Replace drive belt; 13 Change fan belt; 14 Tension belts; 15 Replace chain; 16 Replace sprocket; 17 Replace shaft |
| Guards, cleaning and jams | 18 Install guards; 19 Clean equipment; 20 Clean mixer; 21 Clear jam |
| General service | 22 Work on equipment; 23 Lubricate equipment; 24 Change coolant; 25 Replace hose; 26 Replace brakes; 27 Change blade |
| Raised or blocked equipment | 28 Jack up equipment; 29 Crib equipment; 30 Work under equipment |
| Tires and batteries | 31 Change tire; 32 Air up tires; 33 Change battery |
| Electrical parts | 34 Replace fuse; 35 Replace contactor |

"Lock and tag out", "Lock out tag out equipment", "Lock out machine", "Lock out motor", "Lock out fan", "Hang tags", "Isolate equipment", "Isolate energy", "Shut off power", "Turn off power", "Turn power on", "Verify zero energy", "Try out", "Test equipment", "Change belts", "Replace V-belts", "Adjust belt", "Adjust chain", "Replace gears", "Reinstall guards", "Clean machine", "Clear jammed material", "Work on machine", "Lubricate bearings", "Replace alternator", "Replace starter", "Replace wheels", "Chock wheels", "Work under bucket", "Work under raised bed", "Mount tire", "Inflate tires", "Replace battery", "Replace worn parts" and "Calibrate equipment" also show nothing.

### Part B — Steps that show something

"No controls" means the line brings none when a crew picks it alone.

| # | Step | Today |
|---|---|---|
| 36 | Lockout equipment; LOTO equipment; Apply lockout; Verify lockout; Try out equipment after lockout; Clear lockout | Eight lines, most of them electrical. "Stored energy release" and "Unexpected energization" fit. "Improper grounding" brings no controls. Nothing on moving parts, and no control on each worker's own lock |
| 37 | Remove lockout; Remove LOTO | **Wrong:** nine demolition lines, "Lead or asbestos in older structures" among them, on top of the lines in 36. Nothing on people still in the machine when it starts |
| 38 | Remove locks and tags; Remove guards | **Wrong:** the nine demolition lines and nothing else |
| 39 | Lock out conveyor; Replace belt; Replace conveyor belt; Unjam conveyor | 12 conveyor lines that fit a mine or plant conveyor. "Replace belts on fan" shows the same 12 |
| 40 | Lock out crane; Lock out forklift; Replace forklift battery | **Wrong:** only the crane or vehicle operating lines. Nothing on the energy |
| 41 | Lock out valve | Pressure lines, one with no controls |
| 42 | Lock out compressor; Lock out air line; Replace compressor | **Wrong:** one line, the trip over hoses |
| 43 | Repair equipment; Service equipment; Perform maintenance; Preventive maintenance; Repair motor; Repair fan; Repair HVAC unit; Repair overhead door | Nine old maintenance lines, with two more on the overhead door. **"Unexpected energization during maintenance" brings no controls on any of them.** "Confined space conditions at maintenance location" shows on every one |
| 44 | Inspect equipment | The nine maintenance lines, though nobody may be reaching in |
| 45 | Repair forklift; Repair excavator; Repair skid steer; Repair crane; Service crane | The maintenance lines plus the operating lines, 18 in all. No line names the raised boom, bucket or forks coming down |
| 46 | Replace bearings; Replace coupling; Replace fan | Moving parts, start-up, fitting and strain. They fit |
| 47 | Remove motor | One rigging line, on a part coming free. Nothing on shock or moving parts, although "Replace motor" shows both |
| 48 | Pull motor | Seven hand carrying lines, three with no controls. Nothing on power |
| 49 | Change filter; Change air filters; Change HVAC filters | **Wrong:** ten process plant lines, "Caught-in from rotating drum or disc filter" and "Confined space in filter building or pit" among them |
| 50 | Change oil filter; Change fuel filter | **Wrong:** the ten lines in 49, with the eight chemical lines in 51 |
| 51 | Change oil; Grease bearings; Grease equipment; Check oil | Eight chemical lines, one with no controls. Nothing on the engine or shaft being stopped, hot oil, or working under it |
| 52 | Change hydraulic hose; Replace hydraulic hose; Bleed hydraulic system; Relieve hydraulic pressure | The right lines. "Stored pressure release injury" brings no controls, and "Struck-by from sudden release" brings only barricade, securing and vehicle controls. Nothing on what the pressure is holding up |
| 53 | Block equipment; Block up equipment | **Wrong:** nine concrete lines, because of the word "block" |
| 54 | Raise equipment on jacks; Raise dump bed | **Wrong:** nine rigging lines. Nothing on the jack slipping or the bed coming down |
| 55 | Clear blockage; Clean concrete mixer | Nine concrete lines. They fit cleaning up concrete, not a blockage. Nothing on the mixer or the machine starting |
| 56 | Change saw blade; Lock out saw | Noise, vibration and flying particles, as if the saw were running. Two bring no controls. Nothing on the saw starting or on the blade |
| 57 | Replace ballast | **Wrong:** eight solar panel lines |
| 58 | Replace hoses | **Wrong:** seven housekeeping lines |
| 59 | Replace tracks | **Wrong:** seven drywall lines |
| 60 | Repair welder | 26 lines, most of them for welding with it |
| 61 | Charge battery | One line, for tool batteries. Nothing on the gas or acid of an equipment battery |
| 62 | Troubleshoot equipment; Troubleshoot electrical | 17 lines. The start-up line brings no controls on either |

"Replace motor", "Install motor", "Start up equipment", "Replace breaker", "Lock out panel", "De-energize panel", "Test for voltage", "Replace light fixture" and "Replace valve" show the lines approved in Package 011 or fit. "Lock out ride" and "Lockout ride before track access" show the lines approved in Package 009. They are not reopened.

## 3. Cause

The old library knows "lockout" as one word, "loto", "tagout" and "de-energize". It does not know "lock out" as two words, "locks and tags", "zero energy", "isolate", "shut down", "restore power", "drive belt", "fan belt", "chain", "guard", "jam", "jack up", "tire" or "lubricate". Lockout sits in its electrical section, so a lockout reads as wiring work.

It reads "remove" as demolition, "block" as masonry, "filter" as a drum filter in a process plant, "raise" as rigging, "saw" as a running saw, "welder" as welding, "track" as drywall track, "ballast" as solar panel ballast and "hoses" as housekeeping.

Package 011 gave "Unexpected energization during maintenance" its controls (C-000242, C-000698) on pipe and mechanical steps only. Every "repair", "service" and "maintenance" step outside it still brings none.

## 4. Wrong hazards and wrong controls

1. **Demolition lines on "Remove lockout", "Remove LOTO", "Remove locks and tags" and "Remove guards"** (steps 37 and 38). "Demo electrical panel" and "Remove wall" should keep them.
2. **Concrete lines on "Block equipment"** (step 53). "Lay block" should keep them.
3. **Process plant filter lines on filter changes** (steps 49 and 50). "Clean filter press" and "Replace drum filter cloth" should keep them.
4. **Rigging lines on "Raise equipment on jacks" and "Raise dump bed"** (step 54). "Raise beam with crane" should keep them.
5. **Operating lines on a crane, forklift or machine that is being locked out or repaired** (steps 40 and 45). "Operate forklift" and "Set steel with crane" should keep them. The Engineer proposes they come off only when the step is a lockout, service or repair.
6. **Solar, drywall and housekeeping lines** on steps 57, 58 and 59.
7. **"Confined space conditions at maintenance location"** on every repair and service step. The Engineer proposes Confirm first.
8. **Vehicle controls on the maintenance fall line.** "Fall if working on elevated equipment" brings spotters, swing radius, high-visibility clothing and eye contact with the operator.
9. **Electrical controls on a line about springs and gravity.** "Stored energy release (hydraulic, pneumatic, gravity, spring)" brings eight, arc-rated clothing and approach distances among them.
10. **"Never enter areas with potential H2S, ammonia, or toxic vapor without air monitoring"** on "Change oil" and "Grease bearings".

## 5. Lines that bring no controls when picked alone

Counted on 312 lockout and maintenance wordings.

| Line | Steps |
|---|---|
| **Unexpected energization during maintenance** | 62 |
| Ergonomic strain from awkward access positions | 64 |
| Improper grounding | 19, where the app sees a lockout with nothing electrical named |
| Stored pressure release injury | 15 hydraulic, valve, air and pump steps |
| Inadequate ventilation during use | 13 oil, grease and fluid steps |
| Heat from process material; Ergonomic strain from filter pan and media handling | 9 filter changes |
| Hidden utilities in walls and floors; Unstable structure during phased demo; Lead or asbestos in older structures | 9 "Remove" steps, where they are wrong |
| Tip-over | 7 steps that repair, service or lock out a machine |

## 6. Gaps for the Architect to consider, most serious first

1. **Somebody starts it, or it starts by itself, while a worker is in it.** C-000242 (follow the procedure, verify the safe state) and C-000628 (electrical) fit in part. **No approved control tells each worker to put on their own lock and tag, to try the start switch once people are clear, or that an on/off switch or emergency stop is not a lockout.** The MSHA alert and the first two reports in §7 are about this.
2. **Taking the locks off and starting back up.** C-000698 covers guards, clearing people and the all-clear before start-up. **No approved control says that only the worker who put a lock on takes it off, or to tell everyone before power comes back.**
3. **Raised equipment coming down:** a bucket, boom, dump bed, forks or a machine on jacks. H-RH-069 is worded for a load on cribbing and fits in part. **No approved control says to lower it to the ground, or put in the lift arm support or solid cribbing, before anyone goes under, or never to trust the hydraulics or a jack alone.**
4. **Opening a hydraulic line that is holding something up.** C-000060 and C-000695 cover the pressure. Neither says to support the raised part first.
5. **Moving parts:** belts, chains, shafts, gears and fans, reached into to clean, grease, adjust or clear a jam. C-000698 fits.
6. **Stored energy that isn't electrical:** springs, belt tension, raised weights, air, steam. Old "Identify ALL energy sources…" and "Block, support, or restrain equipment…" fit.
7. **Tires:** the tire or rim coming apart while it is aired up or taken off. No approved hazard or control.
8. **Equipment batteries:** acid, gas that can explode, a short across the posts. H-DF-039 with C-000384 to C-000388 is for tool batteries.
9. **Hot engines, oil and coolant.** H-HW-008 with C-000147 fits hot parts. Nothing on opening a hot radiator.
10. **Testing to see that it is dead.** C-000628 fits. Nothing tells a crew that the test itself is live work until it proves dead.
11. **Blades and cutters handled during a change.** H-HW-030 with C-000224, and C-000286, fit.
12. **Strain** from heavy parts. C-000697 fits.

## 7. References read by the Engineer, December 26, 2026

Read through a tool that returns extracts and summaries, not the full page. Some copies were stored earlier. Check the exact text before relying on it.

### Which rule applies

| Work | Rule |
|---|---|
| Construction | **1910.147 does not cover it** (1910.147(a)(1)(ii)(A)). The construction rules below do |
| Maintenance in a shop, plant or finished building | 1910.147, general industry. OSHA has no regulatory definition of maintenance. It looks at the purpose, scale and complexity of the work (letter of November 18, 2003) |
| Mine sites | 30 CFR Part 56 or 57 |

Because one JSA step can be any of the three, the Engineer proposes that each control's label name the rule for each kind of work and that no control claim 1910.147 for construction.

### OSHA requirements (construction, 29 CFR 1926)

| Rule | What it says |
|---|---|
| 1926.417(a) to (c) | Tag controls that are turned off for the work. Make de-energized equipment and circuits inoperative, and tag every point where they could be energized. **It asks for tags and "inoperative", not a lock:** OSHA's letter of September 28, 2006 says other methods can comply |
| 1926.702(j) | No maintenance or repair on compressors, mixers, screens or pumps used for concrete and masonry, where starting by accident could hurt someone, until every energy source is locked out **and** tagged |
| 1926.555(a)(7) | Conveyors are locked out or made inoperable, and tagged "Do Not Operate", during repairs |
| 1926.416(a)(1), (a)(3), (d) | No work near a live circuit unless it is de-energized and grounded, or guarded. Find out what is live before starting. Special insulated tools for fuses with a live terminal |
| 1926.307 | Guards on belts, pulleys, shafts, chains, sprockets, gears and couplings. (p)(7): oil machinery when it is not moving, wherever possible |
| 1926.600(a)(3)(i) | Heavy machinery or parts held up by slings, hoists or jacks are blocked or cribbed before anyone works under or between them. Blades, buckets and dump bodies are lowered or blocked during repairs. Controls in neutral, motors stopped, brakes set, unless the work needs otherwise |
| 1926.600(a)(2) | Safety tire rack, cage or equal protection for tires on split rims or rims with locking rings |
| 1926.305(c), (d)(1)(i) | Jack on a firm, blocked base. Crib, block or secure the load at once after it is raised |
| 1926.441(a), (b) | Batteries: ventilation, face shield, apron and rubber gloves for acid, eye and body wash within 25 feet, vent caps in place while charging |

### General industry and mining

- **1910.147:** (d) prepare, shut down, isolate, lock or tag, release stored energy, verify. (e) check the area, clear people, tell them, and the worker who put the device on takes it off, with one written exception. (f)(1) testing in the middle of a job: clear, unlock, test, lock out again. (f)(3) and (f)(4) group lockout and shift change.
- **30 CFR 56.12016 and 56.14105:** de-energize and lock out before mechanical work, with a signed warning notice at the switch. Repairs only with the power off and the machine blocked against hazardous motion.

### OSHA letters

- **February 29, 2008:** until a circuit is confirmed dead, workers testing it still need shock protection. Arc flash risk is judged by site conditions.

### Incident reports

- **MSHA lock, tag, try alert:** since 2005, 28 metal and nonmetal miners died in electrical and machinery accidents where the power was not disconnected and locked out. The alert says to lock out at the main or circuit power source, not at a stop button or selector switch, and to try it.
- **Concrete mixer, Tennessee, May 15, 1995:** a laborer cleaning the mixer turned the breaker back on, apparently thinking he was turning it off. The operator came back and pressed the switch. One killed (NIOSH FACE 95-12).
- **Angle iron machine, Nebraska, 1996 report:** the moving carriage crushed a mechanic tightening bolts inside it. Not locked out. One killed (96NE035).
- **Skid steer, Massachusetts, November 30, 2012:** the raised bucket came down on a mechanic troubleshooting the loader. The lift arm support was not installed. One killed (Massachusetts FACE).
- **Roll-off truck, California, 2006 report:** a mechanic working under the raised bed opened a hydraulic line that was holding it up. No blocking. One killed (05CA008).
- **Split rim on a test roller, Minnesota, 1992 report:** a repairman removed the wrong bolts and the tire exploded. One killed (Minnesota FACE).
- **Front-end loader tire, Massachusetts, 2004 report:** a laborer sat in front of the sidewall while airing it up. One killed (Massachusetts FACE).

### Not read

1926.302 (air and hydraulic tools), 1910.333, 1910.177 (rim wheels), 1910.178(g), 30 CFR 56.14104 (tire repairs) and 56.12017, NFPA 70E, ANSI/ASSP Z244.1, ANSI B20.1, equipment and jack manuals, battery and tire manufacturer instructions, and any site owner's lockout procedure. No control should cite them.

## 8. Approved records to reuse before adding new ones

| Exposure | Record |
|---|---|
| Starting or energizing | "Unexpected energization during maintenance" and "Unexpected energization" with C-000242; C-000628 when electrical; C-000680 stays on rides |
| Moving parts | "Pinch points from rotating or moving parts" with C-000698 |
| Pressure | "Stored pressure release injury" with C-000695, C-000243; C-000070 for air; H-BT-023 with C-000058 to C-000062; H-BT-025 |
| Raised or blocked equipment | H-RH-069; "Crush hazard from dropped material" with C-000696 |
| Heavy part coming free | H-RH-071 with C-000501, C-000503, C-000242 |
| Power tools and blades | H-HW-030 with C-000224; H-BT-002 with C-000004, C-000286 |
| Grounding | "Improper grounding" with C-000700, on electrical work only |
| Hot parts | H-HW-008 with C-000147 |
| Batteries | H-DF-039 with C-000384 to C-000388, tool batteries |
| Spilled oil | H-DF-021 with C-000065 |
| Engine running indoors | H-HW-041 |
| Strain | "Strains and sprains from improper lifting" with C-000697 |
| Overhead work | H-BT-017, H-BT-018 |

Next available control: **C-000732**. Policy register: P-000001 to P-000010. The hazard prefix H-LO is unused.

## 9. Proposed boundary

**In:** locking and tagging out, isolating, releasing stored energy, trying it out, taking locks off and starting back up; belts, chains, shafts, guards, bearings, motors, filters, fluids, greasing, hoses, tires, batteries, blades, jams and cleaning; blocking and jacking equipment to work on it; and the repair, service and maintenance steps in §2, with the wrong lines in §4 and the no-control lines in §5 on those steps.

**Out:** pump rebuilds, conveyor belts and rollers beyond the lockout itself, crusher and dragline work, vessels, chutes and process filters (mining and process plant package); driving and operating machines, "Tip-over" included (heavy equipment package); demolition steps other than the four in §4, item 1; ride lockout and ride maintenance (Package 009); new electrical and pipe installation (Package 011); refrigerant (P11-U2); hot work on equipment.

**Ambiguous steps for the Architect to decide:**

- "Lock out equipment" does not say what powers it. The Engineer proposes start-up, moving parts and stored energy as definite, and electrical shock, pressure and raised parts as Confirm first.
- "Test for zero energy" may mean a meter on a circuit or pressing the start switch. The Engineer proposes shock as definite, because the step can be live work until it proves dead.
- "Re-energize equipment", "Restore power" and "Remove lockout" are the moment it can start with someone in it. The Engineer proposes the start-up controls, not the lock-it-out controls (Package 011 E-18 took the same view of "Start up equipment").
- "Replace belt" may mean a drive belt or a conveyor belt. The Engineer proposes the conveyor lines only when a conveyor is named or already on the job, and drive belt lines otherwise.
- "Change filter" may mean a furnace filter, an engine filter or a process filter. The Engineer proposes process lines only when a press, drum, disc, pan or process is named.
- "Clean equipment" may be a wipe-down or reaching into it. The Engineer proposes moving parts and start-up as Confirm first.
- "Inspect equipment" may be a walk-around. The Engineer proposes the same.
- "Change blade" may mean a saw, a mower or a grader.
- "Clear jam" does not say what is jammed. "Clear blockage" may be a chute or a pump line.
- "Replace hose" may be water, air or hydraulic. The Engineer proposes stored pressure as definite.

## 10. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-014`:

1. **Part A:** the lines each of steps 1 to 35 should show, and the controls for each, in crew wording. Reuse the records in §8 where they fit.
2. **Part B:** what steps 36 to 62 should show, the wrong lines and wrong controls in §4 to remove with the steps that must keep them, and controls for each line in §5 that stays.
3. A label on each control: OSHA requirement, MSHA requirement, manufacturer, best practice or company policy, and for which kind of work.
4. A decision on each ambiguous step in §9.
5. Pairs of ordinary steps to test, one that should show a line and one that should not.

Most of this is approved lines that don't reach the right steps. Please aim for about 2 to 4 new hazards and 6 to 10 new controls, and say so if it needs to be split.

The Engineer will save it word for word as `SIL-PKG-014.md`, check it against the live app and the registries, and send any problem back for review.
