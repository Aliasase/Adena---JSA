> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 009, Ride Testing and Trench Utility Strike. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 009 — Ride Testing and Trench Utility Strike: Engineer Baseline

**Prepared:** December 23, 2026 (UTC) · **App checked:** v1.4.6-p1 (`8e79cca`)
**Scope:** On December 23, 2026 (18:38 UTC), after Package 008, the Product Owner picked two gaps for one package: "Both together". The first is ride vehicle testing steps. The second is trench and footing steps, where picking only the underground utility strike hazard brings up no controls. The baseline roles hold: the Architect drafts, the Engineer reviews and builds. His pick does not authorize a merge or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Ride test procedures, test criteria, control system checks and operator qualification stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

# Part A — Ride vehicle testing

## 2. What the app shows today on 32 ordinary steps

The steps are ones a ride installation crew would write, from setting the first vehicle to adjusting track after a test run. "Drywall lines" means stilts, metal stud edges and joint compound. "Show lines" means the old theatrical set: truss, fly system, pyrotechnics.

| # | Step | Today |
|---|---|---|
| 1 | Set ride vehicle on track | Lifting and fall lines fit. Nothing on the vehicle rolling once it is down |
| 2 | Set ride vehicle on track with crane | Same as step 1, with the crane lines |
| 3 | Remove ride vehicle from track | Wrong: demolition lines (lead or asbestos, utilities in walls, collapse) |
| 4 | Load water dummies in ride vehicle | Nothing |
| 5 | Load sandbags in ride vehicle | Nothing |
| 6 | Push ride vehicle through track by hand | Fall and hand material handling lines. Nothing on the vehicle rolling away or back |
| 7 | Push coaster train through station | Hand material handling lines only |
| 8 | Pull ride vehicle along track with come-along | Old rigging lines are written for a hanging load. Fall lines fit |
| 9 | Pull test ride vehicle | Hand material handling lines only |
| 10 | Winch ride vehicle up lift hill | Pulling lines fit (H-RH-023, H-RH-060, H-RH-042). Nothing on falls |
| 11 | Check ride clearances | Nothing |
| 12 | Pull clearance gauge through track | Wrong: drywall lines |
| 13 | Barricade ride area for testing | Nothing |
| 14 | Clear track before testing | Wrong: drywall lines |
| 15 | Inspect track before cycling | Wrong: drywall lines |
| 16 | Energize ride system | Show lines. "Unauthorized access during live system testing" fits, but brings no control by itself |
| 17 | Test ride system | Same as step 16 |
| 18 | Cycle ride vehicle | Nothing |
| 19 | Test ride vehicles | Nothing |
| 20 | Test run coaster train | Nothing |
| 21 | Test ride brakes | Nothing |
| 22 | Test block brakes | Wrong: concrete and masonry lines, because of "block" |
| 23 | Launch test | Nothing |
| 24 | Run lift hill chain | Nothing. "Test lift chain" shows dragline lines |
| 25 | Stand by during ride testing | Nothing |
| 26 | Recover stalled ride vehicle | Nothing |
| 27 | Inspect lift hill | Nothing, not even a fall line |
| 28 | Lockout ride before track access | Electrical and fall lines fit. "Unexpected energization" brings no control by itself |
| 29 | Adjust ride vehicle wheels | Nothing |
| 30 | Adjust sensors on ride track | Fall lines fit. Nothing on the ride moving |
| 31 | Adjust track after test run | Wrong: drywall lines |
| 32 | Inspect ride track after test | Fall lines fit. Nothing on the ride moving |

Fourteen of the 32 show nothing, and four show drywall lines. None shows a line written for a ride vehicle striking someone on or beside the track.

**Cause.** The old library has no entry for ride vehicles, trains, cycling or test runs. Package 005 reads "ride track" and "coaster track" as ride steel, but "track" with no ride word directly tied to it is still read as drywall track.

## 3. Gaps for the Architect to consider

1. Struck by a ride vehicle or train moving under test, including one coming from out of sight or rolling back.
2. The ride started or moved while someone is still on the track, in the vehicle's path or in the machinery.
3. A vehicle rolling away or rolling back while it is set, pushed, pulled, winched, staged or freed after a stall.
4. Caught between the vehicle and the track, station edge, nearby structure, clearance gauge or drive, brake and lift parts.
5. Loose parts, tools, sandbags or water dummies thrown or dropped from the vehicle or track.
6. Falls from track, lift hills and catwalks while clearing, inspecting, adjusting or recovering.
7. Stored energy in brakes, launch equipment, chains and pull lines.
8. Strain from loading sandbags or water dummies and from pushing vehicles, and slips where dummies leak.

Gaps 1 and 2 are where every death in §5 happened. The Engineer suggests they come first on any step where the ride moves under power, and on any step where people go onto the track between runs.

## 4. Approved records to reuse before adding new ones

| Exposure | Record |
|---|---|
| Falls from track, lift hills and catwalks | H-BT-017 with C-000039, C-000042, C-000613; H-FP-001 with C-000557 |
| Dropped tools and parts | H-BT-018 with C-000046, C-000047 |
| Setting the vehicle with a crane | Package 004 lines as they show today: H-BT-014, H-BT-015, H-RH-018 with C-000033, C-000471, C-000472 |
| Pull lines, winches, come-alongs | H-RH-023, H-RH-060 with C-000463, C-000473, C-000489 |
| Isolation | C-000242 ("Follow the approved isolation and energy-control procedure, and verify the safe state before work") |
| Hydraulic or air pressure in brakes and launch equipment | C-000060 |
| Unwanted access during testing | Old line "Unauthorized access during live system testing". It brings no control by itself today |
| Unexpected start | Old line "Unexpected energization". It brings no control by itself today |
| Pinch points | Old pinch lines, including "Never reach into operating or coasting equipment" |
| Strain | Old line "Strains and sprains from improper lifting". It brings no control by itself on these steps (P8-U2). C-000671 is worded for shoveling |
| Noise | H-BT-019 with C-000049 (P-000005) |
| Slips on water | H-DF-021 with C-000065 |

H-HW-030 and C-000224 are worded for tools and shop machines, not rides. Next available control: **C-000672**. Policy register: P-000001 to P-000010. The hazard prefix H-RT is unused.

## 5. References read by the Engineer, December 23, 2026

Read on osha.gov, cdc.gov and flsenate.gov through a tool that returns extracts, not the full page. Check the exact text before relying on it. No park or employer is named here.

### OSHA requirements (construction)

| Rule | What it says |
|---|---|
| 1926.417(a) to (c) | Tag controls that are deactivated during work. Equipment and circuits that are deenergized must be made inoperative and tagged at every point where they can be energized |

Fall protection at 6 feet (P-000003) already sits behind the fall records in §4. The Engineer did not read the fall rules again for this package.

An OSHA letter of September 28, 2006 says 1926.417 lets an employer use a method other than a lock. The Engineer read no OSHA construction rule written for ride testing.

### OSHA general industry, best practice on a construction site

- **1910.147(a)(1)(ii)(A)** says the lockout standard does not cover construction employment. Label a lockout control as an OSHA requirement only where 1926.417 supports it. A site or client lockout program may still require more.
- **1910.147(f)(1)** gives an order for energizing equipment to test it: clear tools and materials, get people out, remove the locks, energize and test, then deenergize and put the controls back before anyone goes back to work on it. It fits test and adjust cycles closely.

Whether a given test or adjustment is construction or general industry work depends on the job. The Engineer did not settle that, and crew wording doesn't need it.

### Florida law

Florida Statutes 616.242 (2024 text) covers inspection, permits and commissioning reports for amusement rides. Parks with at least 1,000 full-time employees and their own full-time inspectors are mostly exempt. It sets nothing for the installation crew's JSA.

### Consensus standards — not read

ASTM F770 (ownership, operation, maintenance), F1193 (manufacture, construction, installation testing) and F2291 (design, including clearances) are sold, not free. Only a preview of the 2022 edition of F1193 was read. EN 13814 was not read. No control should cite them.

### Incident reports

- **Florida, March 2011 (OSHA accident 202528451).** A mechanic on a ride's engineering test crew was struck by a ride car during wet testing and died.
- **May 1986 (OSHA accident 694059).** A maintenance crew was test running a coaster and had told people to clear the track. They did not see a worker cutting grass between the tracks. He was struck at about 38 mph and killed.
- **1990 (OSHA accident 772517).** Two workers were inspecting a looping ride. One started it to check another part of the rollers, not knowing the other was on the track. The train struck and killed him.
- **1993 (OSHA accident 953372).** A maintenance worker walked through a restricted area to clear a branch and was struck by a suspended train at about 50 mph and killed.
- **March 2003 (state FACE report, CDC Stacks 169166).** A manager entered the fenced area of an indoor coaster while it was running and was struck from behind and killed. The operator did not see him enter. The report recommends lockout, keeping everyone out while the ride moves, and a sign at the rear entrance.

Dates for 1990 and 1993 are the year OSHA opened the inspection.

### Best practice, no authoritative source read

- One named person controls testing. Nothing moves until that person has confirmed everyone is out and accounted for.
- Announce each run by radio or horn, and stop if contact is lost.
- Chock, block or tie back a vehicle before anyone works on it, in front of it or downhill of it.
- Treat a stalled vehicle as able to move. Secure it before anyone goes to it.
- Secure sandbags and water dummies, and check for loose parts before each run.

# Part B — Utility strike on trench and footing steps

## 6. What the app shows today

Checked on 23 ordinary steps, among them "Dig trench", "Excavate footings", "Hand dig footings", "Lay pipe in trench", "Backfill trench", "Dig post holes", "Pothole utilities" and "Set trench box". On all 23, "Underground utility strike (gas, electric, water, communications)" is offered as a hazard. When it is the only hazard picked, the app offers **no controls**. When a cave-in line is picked too, both utility controls show.

**Cause.** The old library matches controls to words in the hazard line. The 811 and hand dig controls sit in the excavation group, which looks for words such as cave-in, excavation, trench and collapse. The utility strike line has none of them.

## 7. Proposed fix

On any step outside drill rig work where the utility strike line is offered, that line brings its two old controls by itself, with no wording change:

1. "Call 811 and verify all utilities located before any digging"
2. "Hand dig or hydrovac within 24 inches of either outside edge of a marked utility, or a wider zone the state or site requires, to find its exact location. Supervise any machine digging in that zone. Stop if the clearance is uncertain." (approved in Package 008, E-1)

Drill rig steps keep C-000669. Driving form stakes keeps the 811 control alone, as approved in Package 007. Nothing is removed.

**Requirement basis.** 1926.651(b)(1) to (b)(3) (locate utilities before opening an excavation, contact the owners, find the exact location by safe means), and Florida Statutes 556.102(15) and 556.105 for the 24 inch zone. Both were read for Package 008 (`SIL-PKG-008-ENGINEER-BASELINE.md` §5, `SIL-PKG-008-RECONCILED.md` E-1).

**A related point to decide.** "Locate underground utilities" and "Call in utility locates" name no drilling, but show C-000669, which speaks of drilling and the auger. On a trench JSA that reads oddly. The Engineer suggests the two old controls above on a locate step that names no drilling. This changes one approved Package 008 check, so the Architect should say yes or no.

**Same fault, not in the Product Owner's pick.** Four other lines on the same steps also bring no control by themselves: "Water accumulation and hydrostatic pressure", "Spoil pile surcharge causing wall failure", "Inadequate access and egress" and "Undermining adjacent structures". Old controls exist for the first three (inspect after rain, spoils 2 feet back, access every 25 feet). None is written for undermining. The Engineer is asking the Product Owner whether to include them. **Leave them out of the candidate unless he says yes.** **Update, December 23, 2026 (18:46 UTC):** he said "Yes, add them". They are in scope; see `SIL-PKG-009-RECONCILED.md` §6.

# Both parts

## 8. Proposed boundary

**In:** ride vehicles, trains and cars on their own track, during installation and testing: setting and removing them, pushing, pulling and winching, clearance checks, loading test weight, cycling under power, brake, launch and lift tests, keeping people clear, recovery, lockout before access, and adjustments between runs. The utility strike fix in §7.

**Out:** test procedures, pass or fail criteria and control system checks; operating with guests; ride design; animated figures, show sets and platforms; flat rides and water rides with no vehicle on a track. General crane, rigging and electrical lines are not reopened.

**Ambiguous steps:**

- "Clear track", "Inspect track" and "Adjust track" with a test word ("before testing", "before cycling", "after test run") are ride track. The Engineer proposes the ride lines and no drywall lines. "Install track" alone keeps the drywall lines, as today.
- "Vehicle" or "train" alone could be a truck or training. The Engineer proposes the ride lines only where the step also names a ride, a coaster, cycling, a lift hill, or track with a test word.
- "Test block brakes" is ride work. The concrete lines should leave.
- "Launch test" alone could be something else. The Architect should say whether it shows the ride lines or needs "ride", "coaster" or "train".
- "Remove ride vehicle from track" is not demolition. Those lines should leave. "Demo ride track" keeps them.
- "Test ride system" and "Energize ride system" keep the show lines and gain the ride lines, because a dark ride can have both.

## 9. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-009`:

1. Hazards and controls for Part A in crew wording, with reused record numbers where they fit.
2. The ordinary steps that should show each one, starting from the 32 above.
3. Wrong lines to remove from those steps.
4. A label on each control: OSHA requirement, best practice or company policy.
5. A decision on each ambiguous step in §8.
6. A yes or no on the Part B fix, and on the locate step wording in §7.

Please keep it smaller than Package 008 (5 new hazards, 14 new controls). Three or four hazards may be enough.

The Engineer will save it word for word as `SIL-PKG-009.md`, check it against the live app and the registries, and send any problem back for review.
