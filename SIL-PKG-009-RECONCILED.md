> **Repository Record (AD-008 §6):** Package 009, Ride Testing and Trench Controls, r2. Engineer reconciliation of the Architect candidate (`SIL-PKG-009.md`) with the app (v1.4.6-p1) and the registries. **Approved:** Architect review of `d6dd158`: APPROVE; merged by the PO as `7d09015`, December 23, 2026 ("Merge PR 36 and build", given with the "Call in utility locates" change named in the question). Implemented in build v1.4.7-p1 (`SIL-ENGINE-v1.4.7.md`). The text below is the approved r2, unchanged.

# SIL Package 009 — Ride Testing and Trench Controls: Reconciled, r2

The Architect's four hazards, nine controls, classifications and scope are kept. The Engineer's changes and the Architect's decisions on them (review of `5b793a4`, December 23, 2026: CHANGES, all eleven accepted) are in §1. The fixes made for that review are in §9. Two controls are added for the trench lines the Product Owner put in scope (E-1). Totals: **4 new hazards, 11 new controls, no new policy, no change to the text of any numbered control.**

**Scope pick after the candidate's basis.** The candidate leaves four standalone trench gaps out "pending PO scope decision". On December 23, 2026 (18:46 UTC), asked "Should I add those four to this package?", the Product Owner said "Yes, add them" (PR #36, comment 8004611706). They are in §6.

## 1. Engineer changes and the Architect's decisions

| # | Change | Why | Architect |
|---|---|---|---|
| E-1 | **Four trench lines and two controls added** (§6): water, spoil piles, access and undermining. C-000681 and C-000682 are new | Product Owner scope pick. Spoil piles and access have an old control that fits. Water has only the shift inspection, and undermining has none, while 1926.651(h) and (i) ask for more | Accepted. The locate step test change is accepted too |
| E-2 | C-000672 says "while a ride vehicle is moving or could move", not "while the ride moves under power" | A coaster runs most of its track by gravity. A crew could read "under power" as clear to enter while a train is coasting | Accepted |
| E-3 | C-000674 says "by the site's lockout procedure", and C-000242 is not shown beside it on ride steps | C-000242 ("Follow the approved isolation and energy-control procedure…") says the same thing. One isolation instruction, not two. "Isolate" stays | Accepted, on ride lines only |
| E-4 | C-000680 is reworded for the crew: "Disable the ride's electrical supply and tag every point where it could be turned back on." | Same requirement, 1926.417(b) and (c). "Make deenergized electrical equipment and circuits inoperative" is rule wording | Wording accepted, shown only where electrical isolation applies (§9, finding 1) |
| E-5 | Fall lines are definite on steps on the track itself, and Confirm first elsewhere. The candidate makes them Confirm first wherever the height isn't stated | The app shows them as definite today on steps that name ride track, such as "Inspect ride track after test". Confirm first there would weaken a live line. "Clear track", "Inspect track" and "Adjust track" with a test word are the same track | Accepted. Work stated at ground level shows no fall line |
| E-6 | "Set ride vehicle on track" keeps today's lifting lines as definite, not Confirm first | Same reason. "Set" is read as a lift since Package 004 | Accepted |
| E-7 | Four old hand material lines leave steps 6, 7, 8, 9 and 12: "Crush hazard from dropped material", "Struck-by from shifting material", "Pinch points from material handling" and "Hand injury". "Poor body mechanics" leaves too. "Slip and trip from material in path" stays | H-RT-002, H-RT-003 and the strain line say the same things in ride terms. Two of the five bring no control by themselves, and the candidate asks that no line do that. **They stay when the step also has that work**: a load that is lifted, carried or could drop, or sharp or rough material handled by hand | Accepted for the numbered steps, with the lines kept where the work has the exposure (§9, finding 2) |
| E-8 | "Overhead work exposure" leaves the 32 steps, and "Improper grounding" leaves step 28 | Neither brings a control by itself. H-BT-018 covers falling objects overhead, and "Electrical shock" covers the lockout, with controls. "Improper grounding" stays on actual electrical work, such as "Install electrical wiring on ride" | Accepted where the replacement keeps the protection (§9, finding 2) |
| E-9 | On steps 8 and 10 the lines for a hanging load leave (§4, "Pull lines") | The candidate says no suspended-load wording on ground pulling alone. Package 004 checks already keep H-BT-014 and H-RH-075 off "Pull equipment with come-along" | Accepted, with C-000460 and C-000490 kept |
| E-10 | On steps 16 and 17, "Pinch from mechanical ride systems" leaves because H-RT-003 replaces it. "Simultaneous operations with show systems active" stays as Confirm first and brings C-000673 | One pinch line. The other brings no control by itself today | Accepted |
| E-11 | On step 13, "Unexpected energization" is Confirm first. On steps 14 and 15 it is definite | The candidate's own note: setting barricades outside the danger zone needs no isolation | Accepted |

Checked with no change needed: the reused control numbers exist and keep their registry labels; 1926.417 is quoted for the electrical part only; 1910.147 is used as best practice; FACE 03MI022 is the same case as CDC Stacks 169166.

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-RT-001 | Struck by a ride vehicle or train during testing | C-000672; C-000673; C-000678 |
| H-RT-002 | Ride vehicle rolling away or rolling back | C-000675; C-000676 *(if the vehicle is pushed, pulled, winched or recovered)*; C-000674 *(if the ride has power or people go onto the track)* |
| H-RT-003 | Caught between the vehicle, track, structure or moving ride parts | C-000677; C-000674 and C-000675 *(if hands or people go near ride parts)*; C-000676 *(if a vehicle or clearance gauge is moved by hand or pulled)* |
| H-RT-004 | Struck by loose tools, parts or test weights thrown from the ride | C-000678; C-000672 *(if the ride is tested or cycled)* |

## 3. New controls

References stay out of crew wording.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000672 | Barricade and control every access into the test area. Stay outside the vehicle's travel path, including its clearance and rollback areas, while a ride vehicle is moving or could move. | Best practice. The five deaths in `SIL-PKG-009-ENGINEER-BASELINE.md` §5; FACE 03MI022 recommends keeping people out while the ride moves |
| C-000673 | One designated person controls the run. Clear and account for everyone, confirm all access points are secure, announce the run and wait for the all-clear before moving. Stop testing if anyone enters or communication is lost. | Best practice. Same order as 1910.147(f)(1), which does not cover construction |
| C-000674 | Before entering the track or working on ride parts, stop and isolate the ride by the site's lockout procedure, prevent restart, release or secure stored energy and verify it is safe. Isolate it again before each return to the track between runs. | Best practice. Same source |
| C-000675 | Secure the vehicle against rolling or rollback with approved blocks, chocks or restraints before releasing support, accessing it or working downhill of it. Treat stalled vehicles as able to move. | Best practice |
| C-000676 | Follow the planned push, pull or recovery method. Keep movement controlled, assign one person to direct it, stay clear of the downhill and rollback path, and stop if control is lost. | Best practice |
| C-000677 | Keep hands and feet out of wheels, track gaps, brakes, chains and pinch points. Never reach into moving or coasting ride parts. Use positioning tools when needed. | Best practice |
| C-000678 | Remove loose tools and parts from the track and vehicle; secure test weights and loose components before a run. Keep clear until the vehicle stops and is secured. | Best practice |
| C-000679 | Use a handling aid or get help with heavy test weights and when pushing or pulling vehicles. Keep the route clear and avoid sudden force or awkward lifting. | Best practice |
| C-000680 | Disable the ride's electrical supply and tag every point where it could be turned back on. | OSHA requirement: 1926.417(b), (c). It does not require a particular lock method; the site's procedure governs |
| C-000681 | Stay out of the excavation while water is standing or coming in, until the competent person has it under control and says it is safe to go back in. | OSHA requirement: 1926.651(h)(1), (h)(2), (k)(2). Best practice beyond it: staying out until the competent person says so, since (h)(1) allows work with adequate precautions |
| C-000682 | Don't dig below or close beside a footing, wall, slab, pavement or pole until the required support is in place. Stop and get people out if it cracks, leans or moves. | OSHA requirement: 1926.651(i)(1) to (i)(3), (k)(2). Best practice beyond it: poles, and "close beside" where the rule says below |

Old library lines reused on ride steps, each with the controls that fit:

| Old line | Controls |
|---|---|
| "Unauthorized access during live system testing" | C-000672; C-000673 |
| "Unexpected energization" | C-000674; C-000680 *(if electrical isolation applies: steps 14 to 24 and 26 to 32, or any step that names electrical work on the ride)*; C-000060 *(if hydraulic or air pressure is named)* |
| "Strains and sprains from improper lifting" on steps 4 to 9, 12 and 26 | C-000679 |
| "Simultaneous operations with show systems active" on steps 16 and 17 | C-000673 |

## 4. What each step shows

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

- **Test lines:** H-RT-001, H-RT-004, "Unauthorized access during live system testing"; H-RT-003 (CF, only if people work near moving ride parts); H-RT-002 (CF, only if a vehicle could roll or roll back); "Unexpected energization" (CF, only if someone goes onto the track or adjusts the ride); H-BT-019 (CF, only if the run is loud); fall lines (CF, only if the crew works where they could fall to a lower level).
- **Fall lines:** H-BT-017 with C-000039, C-000042 and C-000613, or today's H-FP-001 set where the step already shows it; H-BT-018 with C-000046 and C-000047. A vehicle that travels high is not a fall hazard for a crew on the ground. No line suggests the ride rail as an anchor.
- **Pull lines:** H-RH-023, H-RH-060 and H-RH-042 with C-000460, C-000463, C-000473, C-000489 and C-000490; H-RH-003, H-RH-011, H-RH-016 and H-RH-032 where they show today; the old rigging failure and rigging pinch lines on step 8. These leave: H-BT-014, H-RH-002, H-RH-006, H-RH-007, H-RH-075, and the old suspended load, swinging load, load crushing, overhead work and swing radius lines.

| # | Step | Shows | Must not show |
|---|---|---|---|
| 1 | Set ride vehicle on track | H-RT-002, H-RT-003; lifting and fall lines, as today; energization (CF, only if the ride has power) | |
| 2 | Set ride vehicle on track with crane | Same as step 1, with the crane lines as today | |
| 3 | Remove ride vehicle from track | Same as step 1, with lifting lines CF (only if it is lifted off; definite with a crane) | Demolition lines, structural collapse |
| 4 | Load water dummies in ride vehicle | H-RT-002, H-RT-003, H-RT-004, strain; H-DF-021 with C-000065; energization (CF, only if the ride has power); fall lines (CF) | |
| 5 | Load sandbags in ride vehicle | Same as step 4 without H-DF-021 | |
| 6 | Push ride vehicle through track by hand | H-RT-002, H-RT-003, strain, slip and trip; fall lines; energization (CF, as step 4); pull lines (CF, only if a winch, come-along or tugger is used) | Lines in E-7 |
| 7 | Push coaster train through station | Same as step 6, with fall lines CF | Lines in E-7 |
| 8 | Pull ride vehicle along track with come-along | H-RT-002, H-RT-003, pull lines, strain, slip and trip; fall lines | Lines in E-7, hanging load lines |
| 9 | Pull test ride vehicle | Same as step 7 | Lines in E-7 |
| 10 | Winch ride vehicle up lift hill | H-RT-002, H-RT-003, pull lines, fall lines | Hanging load lines, aerial lift lines |
| 11 | Check ride clearances | H-RT-003, energization; H-RT-002 (CF, only if a vehicle is on the track); fall lines (CF); test lines (CF, only if a ride vehicle moves during the check, under power or by gravity) | |
| 12 | Pull clearance gauge through track | Step 11, with C-000676 on H-RT-003 whether or not a vehicle is on the track, strain, slip and trip, and fall lines definite | Drywall lines, lines in E-7 |
| 13 | Barricade ride area for testing | H-RT-001, unauthorized access; energization (CF, only if someone has to go onto the track) | |
| 14 | Clear track before testing | H-RT-001, H-RT-004, unauthorized access, energization, fall lines; H-RT-002 and H-RT-003 (CF, only if a vehicle is on the track) | Drywall lines |
| 15 | Inspect track before cycling | Same as step 14 | Drywall lines |
| 16 | Energize ride system | Test lines, with energization definite; today's show lines, CF (only if show equipment is part of the test) | |
| 17 | Test ride system | Same as step 16 | |
| 18 | Cycle ride vehicle | Test lines | |
| 19 | Test ride vehicles | Test lines | |
| 20 | Test run coaster train | Test lines | |
| 21 | Test ride brakes | Test lines, with H-RT-002 and H-RT-003 definite | |
| 22 | Test block brakes | Same as step 21 | Concrete and masonry lines |
| 23 | Launch test | Test lines, all CF (only if a ride vehicle or train is launched). "Launch test coaster" is definite, with H-RT-002 definite | |
| 24 | Run lift hill chain | Test lines, with H-RT-002 and H-RT-003 definite. "Test lift chain" on a ride is the same | Dragline lines |
| 25 | Stand by during ride testing | H-RT-001, H-RT-004, unauthorized access; H-BT-019 (CF) | |
| 26 | Recover stalled ride vehicle | H-RT-001, H-RT-002, H-RT-003, energization, unauthorized access, strain; fall lines (CF); pull and lifting lines (CF, only if it is pulled or lifted) | |
| 27 | Inspect lift hill | Fall lines, energization, H-RT-003; H-RT-001 and H-RT-002 (CF, only if the ride could still be cycled or a vehicle is on it) | |
| 28 | Lockout ride before track access | Energization, today's electrical lines, fall lines; H-RT-001, H-RT-002 and H-RT-003 (CF, as step 27) | |
| 29 | Adjust ride vehicle wheels | H-RT-002, H-RT-003, energization; fall lines (CF); H-RT-001 (CF, as step 27) | |
| 30 | Adjust sensors on ride track | Fall lines, energization, H-RT-003; H-RT-001 and H-RT-002 (CF, as step 27) | |
| 31 | Adjust track after test run | Same as step 30 | Drywall lines |
| 32 | Inspect ride track after test | Same as step 30 | |

No fall line shows when the step says the work is at ground level. Hand tool, electrical, welding, lift, ladder, crane and rigging lines show as they do today when the step names that work.

## 5. How the app decides it is ride work

As the candidate, §8 decisions:

- "Track" with testing, cycling or a test run is ride track. "Install track" alone stays drywall.
- "Vehicle" or "train" alone is not a ride cue. It needs ride, coaster, lift hill, or track with cycling or testing.
- "Block brakes" and "lift hill chain" are ride parts.
- "Demo ride track" keeps the demolition lines. Removing an intact ride vehicle does not show them.
- "Launch test" alone is Confirm first.

## 6. Trench, footing and excavation steps

On every step where the app offers one of these lines today, picking that line by itself now brings these controls. No line is added or removed. No old wording changes.

| Old line | Controls it brings by itself |
|---|---|
| "Underground utility strike (gas, electric, water, communications)" | "Call 811 and verify all utilities located before any digging"; "Hand dig or hydrovac within 24 inches of either outside edge of a marked utility, or a wider zone the state or site requires, to find its exact location. Supervise any machine digging in that zone. Stop if the clearance is uncertain." |
| "Water accumulation and hydrostatic pressure" | C-000681; "Inspect excavation at start of each shift and after any rain or change in conditions" |
| "Spoil pile surcharge causing wall failure" | "Keep spoil piles minimum 2 feet from the edge of excavation" |
| "Inadequate access and egress" | "Provide safe access and egress every 25 linear feet of trench" |
| "Undermining adjacent structures" | C-000682; "Inspect excavation at start of each shift and after any rain or change in conditions" |

- Drill rig steps keep C-000669. Driving form stakes keeps the 811 control alone.
- **Locate steps that name no drilling** ("Locate underground utilities", "Call in utility locates") show the two general utility controls instead of C-000669. **This changes one approved Package 008 check** ("Call in utility locates" expects C-000669). The candidate approves the change. "Locate utilities before drilling piers" keeps C-000669.

**Basis.** Utilities: OSHA 1926.651(b)(1) to (b)(3); Florida Statutes 556.102(15) and 556.105, as verified for Package 008. Access: 1926.651(c)(2), for trenches 4 feet or deeper, no more than 25 feet of travel. Spoils: (j)(2). Water: (h). Adjacent structures: (i). Inspections: (k). Read on osha.gov December 23, 2026, through a tool that returns extracts.

## 7. Checks for the build

The 32 ride steps, and the 23 excavation steps with each of the five lines picked alone, plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard or control | Does not |
|---|---|
| Cycle ride vehicle (H-RT-001) | Install drywall track (H-RT-001) |
| Demo ride track (demolition lines) | Remove ride vehicle from track (demolition lines) |
| Lay block (masonry lines) | Test block brakes (masonry lines) |
| Launch coaster train (test lines, definite) | Launch test (test lines, definite; they show as CF) |
| Install track (drywall lines) | Adjust track after test run (drywall lines) |
| Pull ride vehicle with come-along (pull lines, definite) | Pull ride vehicle by hand (pull lines, definite; they show as CF) |
| Set ride vehicle on track with crane (crane lines) | Push coaster train through station (crane lines) |
| Inspect lift hill (fall lines, definite) | Inspect ride vehicle at ground level (fall lines) |
| Locate utilities before drilling piers (C-000669) | Call in utility locates (C-000669) |
| Dig trench, utility strike alone (811 and hand dig) | Drive form stakes, utility strike alone (hand dig) |
| Dig trench, water alone (C-000681 and the shift inspection) | Dig trench, spoil pile alone (C-000681) |
| Dig trench, spoil pile alone (spoils 2 feet back) | Dig trench, access alone (spoils 2 feet back) |
| Dig trench, access alone (access every 25 feet) | Dig trench, undermining alone (access every 25 feet) |
| Dig trench, undermining alone (C-000682 and the shift inspection) | Dig trench, water alone (C-000682) |
| Lockout ride before track access, energization alone (C-000674 and C-000680) | Push ride vehicle through track by hand, energization alone (C-000680; C-000674 shows) |
| Lift clearance gauge onto ride track (lifting lines, H-BT-018, H-BT-002) | Pull clearance gauge through track (lifting lines) |
| Install electrical wiring on ride ("Electrical shock", "Improper grounding") | Lockout ride before track access ("Improper grounding"; "Electrical shock" shows) |
| Pull clearance gauge through track (C-000676, no vehicle named) | Check ride clearances (C-000676) |

On the 32 ride steps, every line shown must bring at least one control when picked alone. All existing suites must keep passing, apart from the one approved Package 008 check named in §6. If another approved check would have to change, the Engineer stops and brings it to the Architect first. Saved and signed JSAs are not changed.

## 8. Still open

- **P9-U1:** ASTM F770, F1193 and F2291, EN 13814 and ride manufacturer manuals have not been read. Controls labeled best practice stay labeled that way.
- **P9-U2:** old lines outside this package that still bring no control by themselves: "Overhead work exposure" on ride track installation steps, "Improper grounding" on electrical work, "Vibration exposure from jackhammer" and "Musculoskeletal strain" on footing steps, and "Hidden utilities in walls and floors" on demolition steps.
- **P9-U3:** animated figures, show sets, ride platforms, ride doors and turntables still show nothing on test steps. Not in the approved scope.
- Whether a given test is construction or general industry work depends on the job. Crew wording doesn't turn on it.

**Wording rounds.** The Engineer is working to one round of wording fixes, then logging odd phrasings. That is a working approach here, not a Product Owner decision for Package 009.

## 9. Architect review of `5b793a4` (CHANGES): what was done

| Finding | Done |
|---|---|
| 1. Electrical isolation | C-000680 now shows only where electrical isolation applies (§3). C-000674 stays on the line everywhere, and C-000060 when pressure is named. Electrical shock lines are unchanged. The pair uses "Push ride vehicle through track by hand" as the step with no electrical isolation, because a crew would not write "unpowered" |
| 2. Removals by exposure | E-7 and E-8 keep the old lines when the step has that work: a load that could drop, material handled by hand, or electrical work. Two pairs added. C-000676 is also on H-RT-003, so step 12 shows it with no vehicle on the track |
| 3. Trench acceptance | Spoil pile, access and undermining each have their own row in §7. The parts of C-000681 and C-000682 that go beyond the rule are labeled best practice |
