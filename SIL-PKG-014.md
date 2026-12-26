> **Repository Record (AD-008 §6):** Architect candidate for Package 014, Lockout and Maintenance, posted December 26, 2026 (02:31:54 UTC, PR #56, comment 8082522571). Preserved word for word below. Candidate only, not approved. The version for review is `SIL-PKG-014-RECONCILED.md`.

Architect candidate: SIL-PKG-014
Baseline: bbd70ca71e30fc13430d5b6f110ee9ce24a4bcee (v1.5.1-p1)
Lane 2 — candidate records only, not approval to build, merge or release.

**Boundary:** everyday lockout/service at the crew's location; both Parts A and B below. Preserve the approved ride, vessel-entry, electrical installation, process/mining, equipment-operation and other package mappings. No changes to HIGH RISK, policy records or existing control text. Actual separately named work/exposure keeps its approved lines, even within a maintenance step. Confirm first (CF) means the foreman checks whether the exposure exists, not that the hazard is silently dropped.

### 1. New records (four hazards, ten controls)

| Hazard | New crew-facing wording | Controls when selected alone |
|---|---|---|
| H-LO-001 | Raised equipment or parts dropping, rolling or shifting while being worked on | C-000736, C-000242; C-000734 where stored energy; C-000060 where hydraulic |
| H-LO-002 | Tire bursting or wheel/rim parts being thrown by air pressure | C-000737 |
| H-LO-003 | Battery acid or electrolyte splashing or leaking | C-000738, C-000331, C-000334 |
| H-LO-004 | Fire, explosion or burns from battery gas or a short across battery terminals | C-000739, C-000386; battery chemistry determines applicability |

Use H-RH-069 for actual unstable cribbing/support exposure (also C-000736 on equipment service); don't duplicate the same hazard merely to show two lines. H-DF-039 and its approved tool-battery controls stay intact; for equipment lithium batteries use the manufacturer's applicable battery controls, not acid or gassing assumptions.

| ID | Crew wording | Internal basis / applicability |
|---|---|---|
| C-000732 | Notify the crew, shut down, isolate every energy source and apply your own lock and tag at the isolation points or approved group lockbox. A stop button or emergency stop is not isolation. Follow the site's lockout procedure. | OSHA requirement where applicable: GI 1910.147(d),(f)(3); construction 1926.702(j), 1926.555(a)(7), 1926.417 (inoperative and tagged; do not claim a universal construction lock mandate). MSHA 56.12016/56.14105 where applicable; personal lock/try and group lockbox method best practice/site procedure. On electrically powered mine machinery also use worker-signed warning notices at the switch as required. |
| C-000733 | Clear people from the machine, verify all energy is controlled, and try the normal start control where safe to confirm it cannot start. Return controls to off or neutral. Do not rely on the start switch to prove wiring is dead. | OSHA GI 1910.147(d)(6), App A; 1910.333(b)(2)(iv) for electrical work; best practice/site procedure construction and mine. |
| C-000734 | Wait for motion to stop; safely release or restrain springs, belt tension, gravity and trapped pressure. Block or support anything that could move. Verify the safe state and keep it that way; stop if energy can build back up. | OSHA GI 1910.147(d)(5)-(6), construction 1926.600(a)(3)(i) for raised equipment; MSHA 56.14105; best practice/manufacturer elsewhere. |
| C-000735 | Put guards back, remove tools and clear everyone from the machine. Each worker removes their own lock and tag; if someone is absent, stop and follow the approved removal procedure. Tell affected workers before restarting. If more hands-on work is needed after testing, shut down, lock out and verify again before reaching in. | OSHA GI 1910.147(e),(f)(1), 1910.333(b)(2)(v); MSHA 56.12016 and 56.14105 as applicable; construction best practice/site procedure. No permission for an ordinary crew member to remove another person's lock. |
| C-000736 | Park on firm level ground, set the brake, chock where it could roll and lower attachments. If they must stay raised, use the manufacturer's mechanical support or rated stands/solid cribbing before anyone goes under or between parts. Support the load before opening a hydraulic line. Never rely on a jack or hydraulics alone. | OSHA construction 1926.600(a)(3), 1926.305(c),(d); MSHA 56.14105; manufacturer and best practice in other service work. |
| C-000737 | Only trained tire service workers handle tire/rim repairs. Stay out of the tire and rim's path; use approved remote inflation equipment and the required cage or restraint. Deflate before disassembling a rim; never loosen rim hardware under pressure. Stop and get tire service help for a damaged or suspect tire/rim. | OSHA construction 1926.600(a)(2) for split/locking-ring rims; GI 1910.177 for covered large-vehicle rim wheels, not passenger-car/general construction blanket rule. Manufacturer/BP elsewhere; distinction between removing an intact wheel and dismantling its rim. |
| C-000738 | Wear acid-resistant gloves and apron, goggles and face shield when handling exposed electrolyte or lead-acid batteries. Have an eyewash and body rinse ready; keep spill cleanup supplies nearby. Follow the battery's instructions and SDS. | OSHA construction 1926.441(a)(5)-(7); GI 1910.178(g) for applicable industrial-truck battery handling; SDS/manufacturer/BP elsewhere. |
| C-000739 | Shut the equipment and charger off before connecting or removing a battery; secure the machine and use approved lifting help for heavy batteries. Follow the battery and charger instructions, keep tools off the terminals, and check connections are secure before restoring power. Charge in the designated ventilated area, away from sparks and flames; keep vent caps in place where fitted and do not charge damaged batteries. | OSHA construction 1926.441; GI 1910.178(g) for applicable industrial trucks; manufacturer/BP elsewhere. Apply chemistry-appropriate charging and handling, not a universal acid-battery procedure. |
| C-000740 | Let the engine and cooling system cool before opening the coolant cap or hose. Never open a hot, pressurized cooling system. Wear splash protection and gloves suited to the fluid; catch spills. | Manufacturer/BP, all relevant service work. |
| C-000741 | A qualified electrical worker verifies exposed parts are dead with a properly rated, proven tester, checking for backfeed and stored charge. Treat the parts as live and use the required electrical protection until proven dead. Do not work on exposed live parts under an ordinary lockout JSA. | OSHA GI 1910.333(b)(2)(iv), 1910.334(c); construction 1926.416/417 (isolate/guard/tag), tester method BP/site procedure. C-000628 remains. |

**Reusable bundles (crew picks individual hazards, not a bundle):** All reused controls keep their current wording and registry labels. These shorthand keys specify complete standalone pairings for this package; Engineer cross-checks canonical IDs and old text. A named condition makes the corresponding line definite, an unknown but credible condition CF.

- U = "Unexpected energization during maintenance" / "Unexpected energization" (same exposure, avoid duplicate suggestions): C-000242, 732, 733, 734; C-000698 where moving machinery. Electrical exposure adds 628/741, hydraulic adds 060/695, raised parts add 736. No voltage-test PPE for a mechanical lockout alone.
- M = "Pinch points from rotating or moving parts": C-000698, 242, 732/733/734 on servicing; 735 on planned start. Fitting/hand placement = H-BT-001 with C-000002/003/376 as applicable. Hand cuts = H-BT-002/C-000006 plus C-000004 on steel (company policy) or C-000286 on sharp non-steel; C-000276 precedence at exposed rotation, separate handling retains gloves.
- S = "Stored energy release (hydraulic, pneumatic, gravity, spring)" and genuine equivalent old lines: C-000242, 732, 733, 734; 736 for supported parts; 695/243 if pressure involved. Electrical-specific controls only for actual electrical stored energy.
- P = "Stored pressure release injury" / "Struck-by from sudden release" / pressurized-line failure: each alone C-000695/242/243/734; 060 hydraulic, 070 pneumatic, 736 if pressure holds parts up. No vehicle or pressure-test controls unless that exposure or test is separately stated. Hydraulic injection H-BT-023: C-000058–062 plus 695/736 as relevant; fluid spray H-BT-024 and hose whip H-BT-025 keep approved controls plus isolate/bleed before disconnection (695, 060 hydraulic or 070 air). No hydraulic injection for water alone.
- R = H-LO-001/736 (raise/support); H-RH-069/736 only actual cribbing instability; retain H-RH-071 with 501/503/242 when removing attached heavy parts. Falling parts/crush: C-000696 on equipment support/secure and hands/feet clear. Strains and sprains / awkward posture / poor body mechanics: C-000697 (handling aid/help, clear route and avoid awkward load); keep relevant existing controls.
- E = electrical shock: C-000628, 741; existing electrical hazard controls including stored electrical charge on appropriate equipment; "Improper grounding" C-000700 only when grounding of electrical equipment matters. No grounding line from the word lockout alone.
- F = fall from raised work position or "Fall if working on elevated equipment": C-000611 for access, C-000039 at required height, C-000042/043/044 when personal fall protection used. Overhead drops H-BT-018/C-000047/108 independently when appropriate, not a fall-to-lower-level just because something is overhead. Keep ladder/lift controls for actual access named. Company P-000003 unchanged.
- Q = chemical skin/eye/inhalation (actual oil, coolant, fuel, cleaner, grease): C-000334/335/336/337, C-000331 when splashing; ventilation alone C-000336 (SDS, manufacturer), C-000180/181 only actual combustion exhaust H-HW-041. Flammable product CF if not specified; keep ignition controls when present. Slips on fluid H-DF-021/C-000065. Hot parts H-HW-008/C-000147; coolant C-000740. Do not imply H2S/ammonia or a permit space solely from lubrication. Existing confined-space line CF only if entry is credible; explicit entry keeps the approved P010 protection, not a generic air test for all maintenance.
- T = H-LO-002/C-000737; B = H-LO-003/C-000738/331/334 and H-LO-004/C-000739/386, electrolyte and gas CF when battery type not named, definite where relevant type/exposure stated. For battery equipment movement apply R when raised or rolling, strain for heavy batteries (C-000697). Tool battery = H-DF-039 and C-000384–388, not vehicle lead-acid controls. 
- START = existing moving-parts hazard with C-000698 and 735; reuse "Unexpected energization during maintenance" as CF for incomplete work/people still exposed, with C-000735 first (not instructions to lock out an intentional start). If energized adjustment/testing is necessary, use approved test plan, keep everyone out of hazardous motion, stop/re-isolate before any further hands-on work. E/CO/flying material or nearby moving equipment only as applicable.

### 2. Part A — 35 empty steps

| Steps (§2 numbers) | Hazard lines (and pairings above) |
|---|---|
| 1 Lock out equipment; 2 Lock out tag out; 3 Apply locks and tags | U, M, S; E?, P?, R? |
| 4 Shut down equipment; 5 Isolate power | U, M, S if preparing service; E? (electrical power definite only if exposed electrical work), P?, R?; ordinary shutdown without servicing CF for lockout |
| 6 Release stored energy | S, U, M; P?, R?, E? |
| 7 Bleed off pressure | P, U, S; H-BT-023/024 if hydraulic, H-BT-025 if hose; R? |
| 8 Test for zero energy | U, S; M?, E?, P?, R?; try-start ≠ electrical absence-of-voltage test |
| 9 Re-energize equipment; 10 Restore power; 11 Test run equipment | START; E? (exposed circuit), CO? (engine/enclosed), P? (pressurized system), R? if test involves raised parts |
| 12 Replace drive belt; 13 Change fan belt; 14 Tension belts; 15 Replace chain; 16 Replace sprocket; 17 Replace shaft | U, M, S, fitting/pinch, strain; heavy-part release/handling or cuts if applicable; E?; belt/chain tension retained even if motor off |
| 18 Install guards | U, M, fitting/pinch, cuts?; S?, strain? |
| 19 Clean equipment | slips/chemical only where actual cleaner/fluid, U?, M?, S? when reaching inside; strain? |
| 20 Clean mixer; 21 Clear jam | U, M, S; pinch/fitting or trapped material release, strain; P?, E?, R?; keep actual concrete contact/slurry/silica when named, entry only if applicable |
| 22 Work on equipment; 23 Lubricate equipment | U, M, S?; Q for grease/oil, strain?; R?, E?, P?, F?; for a general walk-around/lube point outside moving-part exposure U/M CF |
| 24 Change coolant | Q, hot parts/pressurized coolant C-000740, P, U, M?; R? |
| 25 Replace hose | P? (definite pressurized service), U/M where machinery, Q/slips when contents or fluid, strain?; H-BT-023/024 only hydraulic, H-BT-025 for pressurized hose; R? |
| 26 Replace brakes | U, M, S, R (secure against rolling; raised support if lifted), pinch/strain, suspect brake dust CF; reuse appropriate approved suspect-material/dust controls, no blowing dust |
| 27 Change blade | H-HW-030/C-000224 for tool; U/M/S for stationary or machine blade, cuts/handling with correct glove condition, R? for grader blade |
| 28 Jack up equipment; 29 Crib equipment; 30 Work under equipment | R, actual unstable support H-RH-069, U/S where service, crush/pinch, strain, P? when hydraulic; C-000736 even on raised-equipment hazard alone |
| 31 Change tire | R (rolling/jacking), strain, pinch, T? for possible rim service or suspect pressurized tire; T definite when mounting/demounting/inflation named |
| 32 Air up tires | T, R? if raised, strain?; no generic hydraulic injection |
| 33 Change battery | B, U (secure/deenergize equipment), strain, pinch; tool-battery branch when named |
| 34 Replace fuse; 35 Replace contactor | E, U, stored electrical energy S if relevant, grounding only if applicable; no live replacement under generic maintenance |

Question marks denote CF. Equivalent natural phrases from §2 follow the same mapping. Where the battery, blade, hose or filter object is ambiguous, offer conditional relevant alternatives rather than assume a specific equipment type. Explicit actual elevated access, nearby traffic, falling parts, heavy lifts or other exposures keep their separately approved suggestions.

### 3. Part B — existing outputs (36–62)

| Step | Retain/add | Remove or qualify |
|---|---|---|
| 36 Lockout/LOTO equipment; apply, verify, try, clear lockout | U/M/S; E?/P?/R?; "clear lockout" START if removing, verification if checking | Electrical-only set/grounding only when actual electrical work; no shock merely for a mechanical try-start |
| 37 Remove lockout/LOTO | START and 735 | demolition and lock-it-out instructions for the planned restart itself |
| 38 Remove locks and tags; Remove guards | START for locks/tags; U/M/S and cuts/pinch for guards before handling | demolition for both; do not treat removing guards as restart |
| 39 Lock out conveyor; Replace belt; Replace conveyor belt; Unjam conveyor | U/M/S for lockout/jam; retain approved conveyor controls for actual conveyor; drive belt as 12–17 otherwise | mine/process conveyor lines not on ordinary fan/drive belt. No conveyor redesign or package expansion; conveyor lockout only |
| 40 Lock out crane/forklift; Replace forklift battery | U/M/S/R? for lockout; B and strain, secure forklift for battery | operating hazards absent unless actual operation/nearby traffic named |
| 41 Lock out valve | U/S/P, C-000695/243, Q/heat where fluid | no vehicle controls or pressure testing inferred |
| 42 Lock out compressor/air line; Replace compressor | U/M/S/P; 070 and hose whip if air, strain, part removal as applicable | hose-trip line only where hose access actually creates trip exposure |
| 43 Repair/service/maintenance, motor/fan/HVAC/overhead door | U/M/S, strain, pinch, E?/P?/R?/F?; overhead door spring/raised part definite when stated, H-BT-018 for people below | preserve correct existing lines; confined space CF only credible entry; no refrigerant mapping |
| 44 Inspect equipment | U?/M?/S?/R?/F? if reaching into or climbing; actual operating/nearby exposure stays | do not force a full repair lockout for an exterior walk-around |
| 45 Repair forklift/excavator/skid steer/crane; Service crane | U/M/S, R? becoming definite raised attachment/bed or work underneath, hydraulic P?/injection?, strain; actual fall/access | no operating lines just because repaired machine named; preserve actual traffic, movement or lift |
| 46 Replace bearings/coupling/fan | U/M/S, fitting, strain, E?; support heavy parts | retain appropriate original lines |
| 47 Remove motor; 48 Pull motor | U/M/S, E? (definite if exposed wiring), strain/handling, H-RH-071 if attached motor/actual heavy removal | don't assume a suspended load just because "pull"; actual lift keeps rigging |
| 49 Change filter/air filters/HVAC filters | U?/M? for access to machinery, dust? and strain, Q? for actual contaminants | no process/drum/filter-pit lines unless real process filter named |
| 50 Change oil/fuel filter | U/M?, S/P? (pressurized circuit), Q/heat/slips, fuel ignition where fuel; strain? | no process filter assumptions |
| 51 Change oil; Grease bearings/equipment; Check oil | Q, heat?, slips?, U/M/S where service/reach, R? under machine, ventilation per SDS; external check CF | no generic H2S/ammonia air-monitoring instruction |
| 52 Change/replace hydraulic hose; bleed/relieve hydraulic pressure | U/S/P, H-BT-023/024/025 as applicable, R? (definite when supporting raised part), Q/slips; 695/060/736 where applicable | no vehicle control solely from pressure or sudden release |
| 53 Block equipment; Block up equipment | R, cribbing, pinch/crush, strain; U/S for service | no concrete/masonry lines; Lay block unchanged |
| 54 Raise equipment on jacks; Raise dump bed | R and actual unstable support, U/S, P? hydraulic, pinch | no suspended-load/rigging set unless actual hoist named |
| 55 Clear blockage; Clean concrete mixer | U/M/S, strain, trapped material; P? for line blockage; retain concrete/slurry where named; entry CF/definite according to actual space | no concrete package solely from blockage |
| 56 Change saw blade; Lock out saw | H-HW-030/224; U/M/S as applicable, cuts on blade handling; E? | no running saw noise/vibration/flying-cut particles unless actually running |
| 57 Replace ballast | E/U, stored electrical charge, actual fall F? | no solar ballast inference for light ballast |
| 58 Replace hoses | same as 25 | no housekeeping package solely from hose |
| 59 Replace tracks | U/M/S/R, pinch/crush, strain, actual tension/pressure; C-000734 plus support 736/manufacturer | no drywall from equipment tracks; actual drywall track stays |
| 60 Repair welder | U/E/S, state stored electrical charge, M? and F? if applicable; CO? if engine tested indoors | no welding arc/fume/hot-work package unless welding actually named |
| 61 Charge battery | B or tool battery branch; gas/acid CF by chemistry, actual ignition/short circuit protection; strain if handling large battery | tool battery-only inference on named forklift battery removed |
| 62 Troubleshoot equipment/electrical | U/M and S where service, E? on equipment, E definite for exposed electrical troubleshooting; START only where actual powered test; qualified worker and controlled test | no permission to work energized, no universal electrical set for mechanical troubleshooting |

**Standalone gaps (§5 and §4):** U → C-000242/732/733/734 (plus 698 where applicable); ergonomic strain → C-000697; grounding on actual electrical → C-000700; pressure alone → P pairing; ventilation alone → C-000336 and actual exhaust controls where applicable. Process filter heat/handling stay on actual process filters, not oil/HVAC; where actual hot parts or awkward load use C-000147/697. Hidden utilities, unstable demo and suspect material lines disappear only from the four false demolition triggers; preserve on real demo. Maintenance fall uses F, not vehicle controls. Tip-over on parked/jacked equipment (if retained or manually selected) brings C-000736; actual driving/operating tip-over stays baseline. Prefer R instead of duplicating it with Tip-over for a supported machine. Existing C-000675 can supplement actual rolling equipment where relevant. Preserve baseline controls for mixed separately named operations. Every retained line must produce relevant controls on its own; compare old exact outputs outside scope.

### 4. Decisions on §9

1. Generic lockout = U/M/S definite; E/P/R CF unless explicitly present. Mechanical switch operation does not mean exposure to conductors.
2. Zero-energy test = U/S definite; try-start with clear area and controls off again, electrical testing CF unless named; electrical test requires qualified worker and C-000741. A stop switch is never electrical proof.
3. Removing locks/restoring power/test run = START, not an instruction to lock out the intended restart; re-isolate before further servicing.
4. Belt defaults drive-belt service; conveyor only where named or genuine same-location context; no inference from a different job.
5. Filter defaults ordinary service; process only for named press/drum/disc/process equipment.
6. Cleaning and exterior inspection: U/M CF when reaching hazard unclear, definite clearing jam/reaching in. Keep actual fluids/dust/fall.
7. Blade: powered tool H-HW-030; machine blade U/M/S, grader raised R; cuts when handling sharp blade, not running-tool controls automatically.
8. Jam/blockage: U/M/S when hazardous machine or trapped material; P CF if line/pressure unspecified; no chute or plant package solely from word.
9. Hose: pressure CF when unknown, definite pressurized air/hydraulic etc.; water hose alone does not imply hydraulic injection. Pressure relief is never by loosening a fitting.
10. Stay within PO scope: no new pump rebuild/conveyor rebuild or process/mining package, no new electrical installation, no ride changes, no hot-work or refrigerant expansion. If any ordinary scope conflict cannot be reconciled, ask rather than waive.

### 5. Paired foreman tests (hazard + each standalone control; also select combinations)

- Lock out equipment / Lock out electrical panel (E CF vs actual exposed wiring; retain P011); try start switch after lockout / meter exposed circuit to verify dead (733 vs 741).
- Remove lockout / remove wall; remove guards / reinstall guards; test run equipment / replace drive belt (735 vs 732/733; combined test then repair must re-isolate).
- Replace fan belt / replace conveyor belt; change HVAC filter / clean filter press; replace ballast in light fixture / install solar ballast.
- Repair forklift / operate forklift; repair forklift beside moving trucks / parked repair (retain nearby traffic only when exposed).
- Block up equipment / lay block; raise dump bed / raise beam with crane; work under raised bucket / inspect equipment from ground (736 vs actual rigging/access). Change hydraulic hose under raised bed / replace garden hose (pressure + support vs CF water).
- Bleed air line / replace hydraulic hose (070 vs 060 and injection); replace hydraulic hose / pressure test pipe (695 both where appropriate, no test-specific controls for hose replacement).
- Change coolant / check cold oil; grease bearings / clean equipment (heat/chemical and motion conditions); repair motor from ladder / repair motor at bench (actual fall).
- Change saw blade / cut material with saw; replace steel blade / inspect rotating shaft (cuts while isolated vs no gloves at live exposed rotation).
- Change tire / air up tire / walk around equipment; mount split-rim tire / change intact wheel (737 applicability).
- Charge forklift lead-acid battery / charge drill battery / change lithium equipment battery (acid/gas vs thermal; do not conflate).
- Repair welder / weld steel; replace equipment tracks / install drywall track; repair equipment and lift heavy motor (actual lift stays); lockout ride before track access and lockout tank before entry unchanged.
- Regression: previously approved P011 electrical and P009/010 lockout/mixed exposure examples, prior scope exact outputs, no changes to protected app functions.

Internal references checked for new labels: OSHA [1910.147](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147), [1910.333](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333), [1910.334](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.334), [1926.417](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.417), [1926.702(j)](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.702), [1926.555](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.555), [1926.600](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.600), [1926.305](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.305), [1926.441](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.441), [1910.177](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.177), [1910.178(g)](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.178), MSHA [56.12016](https://www.ecfr.gov/current/title-30/section-56.12016), [56.14105](https://www.ecfr.gov/current/title-30/section-56.14105). Keep citations in registries, never crew-facing suggestions. Existing records retain their registry classifications; any uncertain source label must be verified in reconciliation. The applicable work and governing site rules determine the standard; 1910.147 is not a construction mandate. Other manuals, mine tire/battery rules and site-specific procedures not verified; keep unverified references in unresolved register. Engineer should reconcile existing IDs, status and boundaries, not invent additional policy. No release authorization.
