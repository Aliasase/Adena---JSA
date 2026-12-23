> **Repository Record (AD-008 §6):** Architect candidate for Package 009, Ride Testing and Trench Utility Strike, received December 23, 2026 UTC (PR #36, comment 8004663608). Preserved word for word below. Candidate only, not approved. The version for review is `SIL-PKG-009-RECONCILED.md`.

Architect candidate: SIL-PKG-009

Commit: a9888ea30572cccf677001b2095cb7d7a2c3d33f
Lane 2 — candidate records only; not approval to build, merge or release.

## A. Ride testing — four new hazards, nine new controls (proposed IDs)

| Hazard | Crew wording | Controls |
|---|---|---|
| H-RT-001 | Struck by a ride vehicle or train during testing | 672, 673, 678 |
| H-RT-002 | Ride vehicle rolling away or rolling back | 674, 675; 676 during planned movement |
| H-RT-003 | Caught between the vehicle, track, structure or moving ride parts | 677; 674/675 when accessing parts |
| H-RT-004 | Struck by loose tools, parts or test weights thrown from the ride | 678; 672 during testing |

Keep the existing “Unexpected energization” with C-000242 and 674, and 680 when electrical isolation applies. Keep “Unauthorized access during live system testing” with 672/673. Neither may be a control-less hazard. Don't create duplicate stored-energy, fall, strain or access hazards.

| Proposed control | Crew wording | Basis |
|---|---|---|
| C-000672 | Barricade and control every access into the test area. Stay outside the vehicle's travel path, including its clearance and rollback areas, while the ride moves under power. | B |
| C-000673 | One designated person controls the run. Clear and account for everyone, confirm all access points are secure, announce the run and wait for the all-clear before moving. Stop testing if anyone enters or communication is lost. | B |
| C-000674 | Before entering the track or working on ride parts, stop and isolate the ride, prevent restart, release or secure stored energy and verify it is safe. Reapply isolation before each return to the track between runs. | B; reuse C-000242 |
| C-000675 | Secure the vehicle against rolling or rollback with approved blocks, chocks or restraints before releasing support, accessing it or working downhill of it. Treat stalled vehicles as able to move. | B |
| C-000676 | Follow the planned push, pull or recovery method. Keep movement controlled, assign one person to direct it, stay clear of the downhill and rollback path, and stop if control is lost. | B |
| C-000677 | Keep hands and feet out of wheels, track gaps, brakes, chains and pinch points. Never reach into moving or coasting ride parts. Use positioning tools when needed. | B |
| C-000678 | Remove loose tools and parts from the track and vehicle; secure test weights and loose components before a run. Keep clear until the vehicle stops and is secured. | B |
| C-000679 | Use a handling aid or get help with heavy test weights and when pushing or pulling vehicles. Keep the route clear and avoid sudden force or awkward lifting. | B |
| C-000680 | Make deenergized electrical equipment and circuits inoperative and tag each point where they could be energized. | O — construction electrical isolation |

Internal references only: O = OSHA requirement; B = best practice; P = company policy. [1926.417](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.417) supports 680, not a universal construction requirement to use a particular lock method. Follow the actual approved site energy-control procedure. [1910.147(a)(1)(ii)(A), (f)(1)](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) supports the test/adjust sequence as BP for construction (general industry scope differs); [FACE 03MI022](https://stacks.cdc.gov/view/cdc/169166) supports preventing ride-area entry and controlled isolation. No unverified ASTM claims.

**Reuse (no text changes).** F = H-BT-017/C-000039 (P-000003, 6 ft or lower if required), C-000042, C-000613, H-FP-001/C-000557 as applicable (O/B, keep registered basis). D = H-BT-018/C-000046/047 (existing O/B) where tools or materials could fall onto people below. L = H-BT-014/015, H-RH-018 with C-000033 (O where applicable), 471/472 (B), and all applicable approved crane/rigging lines. Pull = H-RH-023/060, C-000463/473/489 (B), retain applicable line-of-fire controls and H-RH-042 where runaway/load control fits. No suspended-load wording on ground pulling alone. S = existing strain hazard with new 679 (B); water slips H-DF-021/C-000065 (B, keep registered basis). E = existing unexpected energization + 242/674 (B), 680 (O when electrical), 060 (B, when hydraulic/air pressure present); retain existing electric shock protection when energized electrical exposure is stated. T = 001 + unauthorized access (672/673/678) + 003 where moving machinery exposure exists + 004; add E when someone will enter/adjust or energy release is possible. Noise H-BT-019/C-000049 (P-000005) if noisy exposure stated or present; CF if unclear. Do not label reused controls differently from their approved registry.

## Ordinary steps (all 32)
CF = Confirm first, with a plain condition; definite where expressly stated. Numbers RT refer to H-RT-00x.

| Step(s), baseline §2 | Show |
|---|---|
| 1 Set ride vehicle on track; 2 with crane; 3 Remove ride vehicle from track | RT2/3, 675/677, E if access to energized machinery; L definite with crane (CF otherwise if lifting), F/D if elevated. No demolition for removal of intact vehicle. |
| 4 Load water dummies; 5 Load sandbags in ride vehicle | RT2/3, S, 675/677, RT4/678; water slips on water dummies; E if vehicle can move under power; F/D if raised. |
| 6 Push ride vehicle through track by hand; 7 Push coaster train through station; 9 Pull test ride vehicle | RT2/3, 675 before releasing/resting, 676/677, S; E where powered motion possible, Pull CF only if using tensioned equipment (definite if named). F/D if elevated. |
| 8 Pull ride vehicle along track with come-along; 10 Winch ride vehicle up lift hill | RT2/3, 675/676/677, Pull; no people in line of tension or downhill. F/D definite for lift hill, CF for unspecified track elevation; S when manual force/handling. |
| 11 Check ride clearances; 12 Pull clearance gauge through track | RT3, E for track access, RT2/675 when vehicle present, 676 when gauge/vehicle moved manually, S on 12; F/D if elevated; T CF if powered clearance test, with personnel outside envelope. No drywall. |
| 13 Barricade ride area for testing; 14 Clear track before testing; 15 Inspect track before cycling | RT1 + access 672/673, E for entry (definite on track clearing/inspection), RT2/3 when vehicle present, F/D if elevated; 678 to clear loose items. Barricading outside the danger zone does not require isolation unless entry is needed. |
| 16 Energize ride system; 17 Test ride system; 18 Cycle ride vehicle; 19 Test ride vehicles; 20 Test run coaster train; 21 Test ride brakes; 22 Test block brakes; 23 Launch test (CF ride context); 24 Run lift hill chain; 25 Stand by during ride testing | T; RT2 where vehicle can roll back (definite lift hill, brake/launch testing); E for any entry/adjustment, stored pressure/energy if applicable; F/D where exposed (definite if crew is working at elevation, not merely because vehicle travels high). 24 retains catch-in-chain/677. Standby stays outside barricade. No brake test procedure or timing. |
| 26 Recover stalled ride vehicle | RT1/2/3, E, 672/673/675/676/677, F/D CF for elevated recovery, L/Pull CF depending on recovery method, S if manual handling. No entry until isolated and secured. |
| 27 Inspect lift hill; 28 Lockout ride before track access; 29 Adjust ride vehicle wheels; 30 Adjust sensors on ride track; 31 Adjust track after test run; 32 Inspect ride track after test | E, RT2/3 when vehicle or moving parts present, 675/677; F/D definite on lift hill or stated elevated access, CF on unspecified track height. RT1/672/673 when cycling remains possible (no track access during powered motion). Retain actual hand-tool/electrical lines. |

## Recognition and removal decisions (§8)
- YES: track + testing/cycling/test-run context is ride track, not drywall; bare “Install track” stays as today. Remove drywall and irrelevant demolition on the named ride tasks only. Actual “Demo ride track” keeps demolition, and any explicitly named separate real exposure stays.
- Vehicle/train alone is not a ride cue. Require ride/coaster or clear ride-test context; don't read truck, rail or training as ride work. “Test block brakes” is ride work, not masonry. “Run lift hill chain” is ride work, not dragline.
- “Launch test” alone: CF ride testing, only if launching a ride vehicle/coaster train; explicit ride launch definite. Do not suppress other meaningful context. 
- Generic “Test ride system” / “Energize ride system”: retain existing show lines as CF where actual show equipment may be involved, alongside ride lines; definite show hazards only with stated show equipment/exposure. No automatic pyrotechnics on an ordinary coaster run. 
- CF notes must describe real conditions (e.g., “If the crew is exposed to a fall to a lower level”; “If the vehicle is pulled with a winch or come-along”). Unknown height isn't ground level; do not infer a fall solely from a vehicle traveling high. No default tie-off to ride rail. Test procedures, ride design, passenger operation, other ride types and unrelated scopes stay out.

## B. Underground utility strike (§7)
**YES**: selecting that hazard alone on non-rig trench/footing work must show both existing controls verbatim (811 verification and approved 24-inch outside-edge/wider-zone hand dig/hydrovac, supervised machine work, stop if uncertain). Keep the existing 811 verification meaning (including positive responses), C-000669 on actual drill rig work and the approved 811-only form-stake case. O: [1926.651(b)](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.651); Florida 556.102(15)/556.105 as verified in Package 008, 24 inches not a nationwide statutory number. Retain all other excavation controls.
**YES**: “Locate underground utilities” / “Call in utility locates” without drilling uses those same two general controls, not auger wording. Change the existing Package 008 check explicitly as a Lane 2 decision, with paired tests against “Locate utilities before drilling piers” (keep C-000669), driving form stakes (811 only), and trench digging (both controls from utility hazard alone, even without cave-in). No saved/signed JSA changes.
Leave the four other standalone excavation-control gaps in the unresolved register pending PO scope decision; no fix to them in this candidate.

Acceptance: all 32 steps, the 23 utility steps with utility hazard selected alone, plus paired ordinary examples: “Cycle ride vehicle” vs “Install drywall track”; “Remove ride vehicle from track” vs “Demo ride track”; “Test block brakes” vs “Lay block”; “Launch test” vs “Launch coaster train”; “Adjust track after test run” vs “Test run coaster train”; “Pull ride vehicle by hand” vs “Pull ride vehicle with come-along”; “Set ride vehicle with crane” vs “Push ride vehicle through station”; “Inspect lift hill” vs “Inspect ride vehicle at ground level.” Check every hazard has a useful control when selected alone, no false ride/rig/show lines, and no regressions to approved packages. Engineer reconcile IDs/bases against the registries before the next exact-head Architect review.

