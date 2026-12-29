> **Repository Record (AD-008 §6):** Architect candidate for Package 016, Heavy Equipment and Material Handling, posted December 29, 2026 (00:39 UTC, PR #64, comment 8169410774). Preserved word for word below. Candidate only, not approved. The version for review is `SIL-PKG-016-RECONCILED.md`.

Architect candidate: SIL-PKG-016
Baseline commit: fbd2c5909b924e4786711f08ba9ba111f1f30da3
Lane 2 — records-only candidate, not a verdict or authority to merge, build or release.

## 1. Scope and new records

Keep one package, with Part C as an independently testable additive layer. All 82 step groups in §2 and their ordinary equivalents are in scope. Keep the previously approved work and HIGH RISK rules. No global repair rewrite, new inspection program, or load-chart lesson. Use the existing records unchanged wherever their words fit. Four new hazards and eleven controls proposed (one beyond the target because a material hoist/lift gate needs a different control from lifting people). Do not add a duplicate where the Engineer finds a truly equivalent approved record.

| ID | Hazard |
|---|---|
| H-HE-001 | Bucket, forks or attachment coming loose and falling |
| H-HE-002 | Stacked or stored material sliding, rolling or falling |
| H-HE-003 | Truck or trailer moving away while equipment is loading or unloading |
| H-HE-004 | Pile, hammer or clamp dropping or moving unexpectedly |

New controls (crew wording; source labels are **record metadata only**, not shown to crews):

| ID | Control | Basis |
|---|---|---|
| C-000752 | Keep the load stable, centered, fully supported and within the machine's capacity at that reach. Travel with it low; slow down, keep clear of edges and don't turn with it raised. Wear the seat belt or use the operator restraint provided for the machine. Follow the machine's tip-over instructions. Stay clear of raised forks, loaded or empty. | OSHA construction rated capacity; OSHA GI shop load handling; manufacturer; best practice |
| C-000753 | Stay clear of the machine's swing, travel path and blind spots. Agree on signals; stop when sight or communication is lost. Get the operator's all-clear with the machine stopped before approaching. No riders unless the machine has an approved riding position. | OSHA construction rider/backing requirements where applicable; manufacturer; best practice |
| C-000754 | Lower and support the attachment before changing it; isolate the machine before hands go into the connection. Fit the pins and locks as the manufacturer requires. From a safe position, check that the attachment is secured before lifting or using it. Keep everyone out from underneath. | Manufacturer; best practice; OSHA construction blocking/lowering |
| C-000755 | Stack material on sound, level supports and block or secure it so it cannot roll, slide or tip. Keep within the floor capacity and clear of openings, edges and access routes. Secure the load before releasing bands or restraints and stand to the side. During truck unloading, keep people off the far side. | OSHA construction storage; best practice |
| C-000756 | Use a cart, pallet jack or skates rated for the load. Secure the load, clear the route and move slowly on a firm surface. Keep hands and feet out of wheels and pinch points. Don't try to catch a tipping load; keep clear downhill and stop if the load cannot be controlled. | Manufacturer; best practice |
| C-000757 | Prevent the truck or trailer from moving before boarding with equipment. Set the brakes and use the approved restraint or chocks. Support an uncoupled trailer as needed; check the floor and secure the rated bridge plate or ramp. Keep the driver and crew in contact; don't release the vehicle until everyone and equipment are clear. | OSHA GI shop trailer loading requirements where applicable; OSHA construction dockboards; manufacturer; best practice |
| C-000758 | Keep the pile stable and everyone clear while it is raised into the leads. Use the approved clamp or attachment and agree on signals. Secure the hammer before anyone works below it, and secure the hammer hoses as required. Stop driving before cutting pile tops in the nearby work area. | OSHA construction pile driving; manufacturer; best practice |
| C-000759 | Use an approved recovery plan, rated recovery gear and the equipment's approved tow points. Keep everyone out of the pull path and away from the tensioned line; agree on signals and pull smoothly. Stop if the equipment or connection shifts. Never use forks, a bucket tooth or a hitch ball as a recovery point. | Manufacturer; best practice |
| C-000760 | Lift people only with a machine and personnel platform approved for that use. Secure the platform to the carriage or forks as specified, keep the guardrails and gate closed, use the required fall protection at the approved anchorage, and confirm the occupants can stop the machine. Stay in communication; keep clear below and don't travel with people raised unless specifically permitted by the equipment instructions and site procedure. | OSHA construction personnel platform provisions where applicable; manufacturer; company fall protection policy; best practice |
| C-000761 | Dump on firm, level ground with people clear of the bed and tailgate. Keep clear of the discharge path; lower the bed before moving. Lower the bed before servicing; if it must stay raised, isolate the machine and install its approved support before anyone goes under it. | OSHA construction lowered/blocked bodies; manufacturer; best practice |
| C-000762 | Secure the load on the lift gate or material hoist, keep hands and feet clear of the moving platform, guard the landing opening and keep everyone clear below. Follow rated capacity and operating instructions; never ride a material-only hoist. | OSHA construction material hoists; manufacturer; best practice |

**Source notes (not crew text):** Existing controls inherit their approved individual source classification in SIL-CONTROL-REGISTRY.md (do not relabel crane requirements as ordinary equipment rules). Verify applicability in reconciliation. Primary sources checked: [1926.600](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.600), [1926.602](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.602), [1926.603](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.603), [1926.250](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.250), [1926.416](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.416), [1926.552](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.552), [1910.178](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.178), [OSHA quick-coupler bulletin](https://www.osha.gov/sites/default/files/publications/SHIB072205A.pdf), [OSHA forklift load handling](https://www.osha.gov/etools/powered-industrial-trucks/operating-forklift/load-handling), [NIOSH skid-steer guidance](https://www.cdc.gov/niosh/docs/2011-128/pdfs/2011-128.pdf), [Purdue recovery guidance](https://www.extension.purdue.edu/extmedia/ppp/ppp-98.pdf). GI trailer rules are not asserted as identical law on construction sites or for every highway truck; use positive restraint as the field practice. Use existing mine-specific controls only on applicable mine steps; references in §7 not independently checked remain unverified, including unreviewed manuals. Manufacturer means follow the particular equipment's instructions; not a claim that every model permits work or that its manual was read.

## 2. Hazard/control bundles

These are selectable lines, not one combined hazard. Each listed line must bring its own applicable controls when selected alone. C numbers below are C-000xxx; existing IDs/text/classifications unchanged. CF = Confirm first only where a real condition/method is unstated; named exposures definite. Use fewer distinct lines, not fewer protections.

| Bundle / line | Controls |
|---|---|
| M — Struck-by from equipment; Backing hazard; Caught-between equipment and fixed object / Crushing from equipment movement | Each: 469, 753; 718 for actual backing/truck travel; use a spotter where people or restricted visibility require it. Blind spots and pedestrian interaction covered here, no duplicate empty lines. No machine guarding, push sticks or steel connection C037 on ordinary traffic. |
| T — Tip-over / Uneven ground instability | 704, 448 (actual ground/edge support); 752 for forklift/telehandler, 705 for ramps. No cords/footwear as machine stability controls. Operator restraint belongs here; for sit-down counterbalanced forklifts stay in and brace if tipping, other designs follow their own emergency instructions, not a universal jump/stay instruction. |
| F — Dropped load from equipment (forks, buckets, carts as appropriate) | Forks: 752, 469, 471, 755 for truck unload; bucket: 469, 753, 231, 754 if attachment release; cart: 756, 471. Never crane slings/shackles/tag lines for an ordinary fork-supported load. |
| H — Strains and sprains from improper lifting / Poor body mechanics / awkward access | Each: 655, 697; 671 for shoveling; maintenance strain use 697 and get safe access. |
| H — Pinch points from material handling / Hand injury | 471, 654 where sharp material, 655/697 as appropriate; 756 for carts; 754 for attachments. Hands off actual pinch points. Keep existing steel/specific glove rules; don't assume A4 for ordinary handling. |
| H — Crush hazard from dropped material / Struck-by from shifting material | 471, 755; 696 for pipe/equipment support, 657 forms/lumber, 726 steel, 756 carts. 231 for exposed others. |
| H — Slip and trip from material in path | Clear route (655/697), 074 on hoses/cords, 653 on debris; 755 on storage. |
| S — H-HE-002 | 755; 657 lumber/forms, 696 pipe, 726 steel as applicable. Band/strap release also H-RH-023 → 714, 755 (steel/rebar approved records remain). |
| A — H-HE-001 | 754, 469, 231. Pinch / Unexpected energization / Raised equipment parts on attachment change each gets 754 plus applicable isolation/support below. |
| P — Parked machine / service | H-LO-001 → 736, 734; Unexpected energization during maintenance and rotating/moving parts → 732, 733, 734, 242; stored energy → 732/734/733/242; Stored pressure release injury → 736 support first, 734, 695, 060; H-BT-023/H-BT-024/H-BT-025 and legacy spray → applicable 060, 063, 065, 066, 695, 736 (support-before-bleed); awkward access → 697; keep the approved P014 standalone maintenance controls for other applicable lines. No driver/backing list just because a parked machine is named. Park-only: rolling equipment/raised attachment where applicable → 736; not full maintenance isolation unless service named. |
| L — H-FP-020 truck-bed fall | 610, 611, 612; 039 where applicable; CF unless climbing/standing on bed named. Trailer ramp machine fall distinct T/705. |
| E — H-FP-001 / H-FP-022 landing opening | 039, 614; keep guardrail or suitable fall protection before open-edge receiving, tie-off to approved anchor as applicable (042). H-BT-018 / Overhead work hazard or exposure → 609, 231, 469; never empty. Only if elevated work or people below are possible/stated. |
| D — H-HE-003 | 757, 469; T on ramp → 705/757/752 as appropriate. |
| R — H-RH-066 suspended attachment load | 499, 500, 547, 033, 469; H-RH-029/032 → 448 and 499/500. H-BT-014 and H-BT-015 on true hung loads each keep approved rigging controls, not fork-only advice. |
| V — H-RH-073 approved personnel platform (not crane-suspended) / fall from platform / H-FP-017 / raised platform movement / dropped tools | 760 on platform failure, fall and travel; 039/042 if PFAS required; 753 on movement/crush, 609/231 on dropped tools; T → 752/704 + 760. Do not apply an unrelated boom/scissor anchorage rule or crane personnel-hoist proof test. |
| I — H-HE-004 pile/hammer/clamp | 758, 231; H-BT-019 → 049; T → 704/448; H-BT-025 → 758, 063, 469 plus safe isolation controls when opening a hose; H-BT-023/024 applicable pressure controls. H-HW-032 cut end → 230/231/232 + 758. |
| W — H-RH-023 recovery tension | 759, 231; motion/crush → 753/759; T → 704; named trailers also 713 where hitching and 718 driving. |
| G — Moving/raised material platform (crush/pinch/dropped load/landing) | 762, 471, 231, 490 for rated hoist; E on actual landing/edge; D for vehicle movement. H-RH-063 → 497 plus 231 on vacuum lifter. |
| Dust/noise/other named work | H-BT-019 → 049 (company 85 dBA rule); dust/silica → applicable approved P012/P003/P015 controls, 319 and actual task's dust method (not handheld-drill controls on a truck); H-BT-026 electrical power as applicable. Preserve earlier package/material-specific lines, not add them just because of a look-alike word. |

## 3. Part A — baseline-empty steps

Numbers are §2. Bundles specify hazard lines and standalone controls above. Add only the named work and reasonable CF conditions.

| Steps | Mapping |
|---|---|
| 1–3 Operate haul truck, scraper, water truck | M, T; truck travel 718; dust CF for dusty haul/earthmoving; 761 only actual dumping. |
| 4 Spot trucks | M pedestrian side only, 753/469 and applicable backing/spotter controls; stay out of path. |
| 5–6 Stockpile material, Load from stockpile | S, F and M/T CF if method unstated; M/T definite when using equipment; H if handling by hand; dust CF. Keep machine back from unstable pile/edge via 704/448. |
| 7 Park equipment | P park-only and M/rolling crush while parking; 611 on climbing; no maintenance-start lines unless service. |
| 8,14 Change bucket/forks | A + P hands-on isolation, pinch/crush, H handling; 754/736/732–734. |
| 9–10 Hoe ram/auger attachment | M,T,A (if attachment connection in work), noise, thrown material, dust CF (definite on rock/concrete), hydraulic line/rotating attachment only as applicable; auger entanglement/utility strike if drilling ground (keep P008 controls). |
| 11–12 Pallet jack, Move pallets | H, F, 756; powered jack adds M/T and 752 only where appropriate to machine, not seat belt on walk-behind. |
| 13 Stack pallets | S,H, F; M/T CF if machine unspecified. |
| 15 Receive delivery | M traffic/loading area, H/F shifting/crush and strain CF where manually handling; D/L CF if vehicle boarded. |
| 16–17 Offload equipment/pipe | F,H,S; M/T CF as method unknown; L/D CF; 705 on actual equipment ramp; 696 pipe; R only if hung load named or CF when lift method ambiguous. |
| 18 Tarp load | L CF unless on bed; H pinch/strain, strap tension 714, F shifting 755; use ground/tarp station 610; secure load. |
| 19 Tow trailer | M/vehicle travel 718; 713 hitching/uncoupling, F 714 load securement. Recovery W only if stuck/pulling. |
| 20 Use lift gate | G,D,H; fall from platform/bed where applicable L; 762. |
| 21–23 Stack, Store material, Set up laydown area | S; H, F while stacking/moving; clear travel/access, M CF if machine/traffic unclear; no wet cement on dry block. |
| 24 Move gang box | H,F; M/T CF, 756 if cart, R if suspended. |
| 25–26 Material cart/wheelbarrow | H,F,756, route clear/strain. |
| 27–28 Move drums/plywood | H,F, S where stacking; 756 if cart; drum contents spill/chemical CF, approved SDS controls only where applicable; plywood wind CF and 655/657. |
| 29 Uncrate equipment | H/F,S, band/strap H-RH-023 CF; 755/714, cuts and nail protection 654, 054/055 if flying fragments; no energized machine simply from equipment noun. |
| 30 Set equipment | H crush/strain (manual strain CF), shifting/support 696/471; F where moving/lifting; methods CF unless specified. |
| 31 Machinery skates | H,F,756/696; no crane by default. |
| 32 Duct lift | F,H,G (752 not ordinary duct lift), 762/490, 696; E CF if elevated landing. |
| 33 Buck hoist | G, E, F; material vs personnel use CF if unspecified; 762 material-only, no riders; designated personnel hoist remains governed by approved access procedure, not a fork platform. |
| 34–36 Drive/install piles, Set up pile driver | I,M,T, noise; P support/isolation if hands-on changes; utility clearance for ground penetration (keep existing approved ground/utility controls); crane R only if named, Part C below. |
| 37 Splice piles | H,F/I if pile held or driving nearby, pinch/shift/support 696/230, elevated E CF. Actual welding/bolting keeps approved hot work/steel lines; splice alone does not mean welding. |
| 38 Stage piles | S,H,F (pipe/round piles blocked), M/T CF; R if actual hung load. |
| 39–40 Tow equipment, Recover stuck truck | W, M,T, H pinch at connection; 759/753/704. No demolition or crane pick by word association. |

## 4. Part B — baseline-populated steps

| Steps | Correction / expected mapping |
|---|---|
| 41 Operate excavator/loader/dozer/skid steer/telehandler/forklift | M,T; F on load-handling equipment, CF if load unstated. 752 on forks; 704 on earthmoving; actual riding/operating restraints. |
| 42 Dump truck/load dump trucks | M,T,F, 761 on dumping/raised bed, 755 far-side during unloading/loading. Keep Haul dirt baseline; 718 road/site travel. |
| 43 Work around heavy equipment/excavator | M pedestrian only, 753/469; suspended or falling material if exposed, F; no operator-only tip-over/seat-belt lines simply for walking nearby. |
| 44–46 Trackhoe, Track loader, Track excavator, Move drywall with telehandler, Grader | M,T,F as applicable. Remove drywall-track and grading/layout false matches; drywall material handling H/S and sharp edges if relevant, not stilts/joint compound. |
| 47 Push dirt with dozer | M,T; machine work, remove hand list. Dust CF or definite when dusty. |
| 48 Dig with excavator/backhoe | M,T + all applicable approved excavation/trench lines (underground separately); preserve their controls. |
| 49 Hydraulic hammer | M,T, noise, thrown debris/eye protection, hydraulic exposure if applicable, dust by material. Not hand hammer. |
| 50 Change bucket/attachments | A/P/H as 8; remove drive-only lines. |
| 51–52 Load/unload equipment on trailer | M,T, 705; D when boarding/loading, L CF on foot access; no manual-lifting list solely because unloading. |
| 53–54 Unload truck/material with forklift/telehandler; move/stage with machine | M,T,F, S as applicable, 752/755, D if entering trailer, L CF for crew on bed. H only actual manual handling or CF for dunnage/straps; no crane controls on dropped fork load. |
| 55 Load floor / place material on upper floor | M,T,F,E (edge/opening CF if unclear, definite if named), 614/039/609; no workers below; rated floor support. |
| 56 Lift/pick with forklift/telehandler | M,T,F + R CF if method unstated; named forks ordinary load, named hook/lug or hanging load R definite, no authorization to sling forks. |
| 57 Order picker/reach lift | M,T,F, 752 for applicable trucks; order picker elevated operator fall → approved platform/fall protection instructions; use 760 only actual approved personnel platform, otherwise manufacturer-required restraint/039/042. No crane/two-blocking. |
| 58–59 Set pipe/manhole with excavator | R if named suspended, CF if method unclear; M,T,F, H pinch/support 696; preserve relevant excavation/pipe and opening hazards CF when present. Setting a manhole isn't entry: retain P010 only actual entry or applicable CF if the crew could enter. |
| 60 Truss boom/jib on telehandler | R,M,T; approved attachment 499/500/547; no show/pyrotechnics. |
| 61–62 Man basket/work platform on forklift or telehandler | V,M,T,E; 760, no crane suspension/control list or duplicate tip-over. Do not imply ordinary forks or pallet are a personnel platform. |
| 63 Forklift into trailer/up ramp | D,M,T,F as applicable; 757/705/752; L only on-bed foot work CF or definite as stated. |
| 64 Refuel/inspect/charge | P park-only; refuel fuel/fire and spill 670/716, propane 719 when applicable; battery type CF, lead acid H-LO-003/004 → 738/739; electric charging 739. Inspect CF hands-on isolation if exposed moving parts, no generic driving list. Actual test drive retains M/T. |
| 65 Unload truck/flatbed/trailer | H,F,S,L CF, M/D CF when method unspecified; far side 755; 714 on restraint release. |
| 66 Unload/move/carry/stage by hand | H/F,S as appropriate, each legacy strain/hand/body mechanics line independently controlled. No crane list. |
| 67 Dry block | H,F,S, cuts/abrasion and dust CF if dusty; no wet cement or jackhammer simply from block. |
| 68 Unload drywall | H,F,S, 655/657 as appropriate; no finishing/stilts. |
| 69 Panels | H,F,S; wind/large panel CF; actual electrical panel/wiring exposure preserves approved electrical controls, not electrical arc lines for wall panels. |
| 70 Receive/lift heavy material | H,F; strain CF if method not stated, definite by hand; R CF for unspecified lift method, actual material receiving not automatically a crane pick. |
| 71–72 Cut bands/remove straps | S,H-RH-023, H pinch/hand cut → 755/714/654, eye/face 054/055 where band springs; C726 steel; no grinding line absent grinding. |
| 73–76 Pile driving/helical/sheet/steel/concrete piles, vibratory hammer | I,M,T; helical rotating/ground penetration and drilling controls as applicable, no assumed impact hammer for helical work; sheet pile actual trench context preserves trench lines, steel/wet concrete only actual steel/wet concrete work; noise and vibration as applicable. No solar, hand hammer or false wet concrete. |
| 77 Cut off piles | H-HW-032 → 230/231/232; I/758 when pile driving nearby CF or definite if named; actual cut method/material adds approved silica, grinding, hot work lines, not every cutting method by default. |
| 78 Repair loader/telehandler/backhoe/dozer/service loader | P using approved Repair excavator analogue; stationary, with raised/pressure/access conditions mapped independently. No unrelated operating hazard. |
| 79 Repair hydraulic system | P as Repair hydraulic hose, pressure, injection, spray and startup standalone; 736 before 695/060, 732–734. Test-run is separate and uses approved restart protections, never bleed-down on intentional run. |
| 80–81 Replace bucket teeth/change cutting edge/fix excavator track | A where attachment/part could come loose + P,H (stored pressure/raised parts/hand pinch), support 736/734, 754 and 079 if driving pins; actual cutting/welding only when named. No dragline, drywall or grinder by word alone. |
| 82 Free/pull out stuck equipment | W,M,T, H connection pinch; 759, no demolition/crane list. |

For every §5 line retained in these steps, assert the actual displayed line first and select it alone: Tip-over → T; Hand injury and Poor body mechanics → H; Strains → H; Unexpected energization and Stored pressure release → P (including spray); Ergonomic strain → H/P; Overhead work hazard → E. No empty lines, and no removal/weakening of approved earlier-package suggestions elsewhere.

## 5. Part C — overhead lines and places

Accept the cross-trade power-line extension in the stated scope. Match all eight ordinary phrasings and variants; keep one applicable overhead **electrical** contact line, not 'Overhead load exposure' or pump motor shock as a substitute. Keep the other task's already-approved lines and controls.

- Named machine, truck, raised bed, boom/pump or heavy equipment near lines → H-SW-004, 706/478/480; 530 **only on actual equipment travel without load**, not parked work. For actual suspended load/crane use H-RH-044 with approved 476–480/516/529 as applicable; for actual drill mast keep H-DR-003 approved controls. If a prior approved package has an applicable electrical hazard already, preserve that record and its controls rather than duplicating it or narrowing its applicability.
- Work by hand, roof, scaffold, ladder, lift or long material → H-FP-019, 585/478; 585 covers long conductive material as well as access equipment. Keep other electrical hazards when actual wiring is involved. No general arc-flash/panel lines from adjacent overhead lines.
- Explicit near/under/overhead power lines are definite. 'Near electrical lines' or 'near live wires' is CF overhead if unclear; outdoor machine or roof context makes overhead plausible, confirm location before proceeding; actual exposed wiring gets appropriate shock protection, not automatic overhead-only or arc-flash claims. Explicit underground/buried utilities are not overhead. Dig trench near power lines keeps underground utility strike separately and adds H-SW-004 where equipment may contact overhead (CF method if no equipment stated; definite named overhead). Never trade one for the other.
- No named line: keep already-approved Haul dirt, Move equipment, Dump load outputs. CF for raised/moving bed, dumping, tall/reaching telehandler, piledriving; preserve all old CF/definite protections. Don't add a universal overhead line to work that doesn't name or plausibly reach a line.
- Append the exposure after identifying the plain task, independent of the older-list 'empty' gate. The approved Package 012 entry gate is retained for *which* plain tasks are eligible; a named condition must not make an eligible approved plain task ineligible. The new layer extends only approved P012 steps and P016 steps for other places; power-line addition applies across trades. “Overhead” in “overhead power lines” isn't a suspended load. Preserve actual overhead load if separately stated; old false matches removed only in scoped cases, never erase an actual load exposure.
- Near trench/excavation adds edge support and machine tip-over protection (704/448), and actual digging retains trench lines; nearby water adds the approved drowning and edge protections when exposed, nearby traffic adds pedestrian/vehicle controls, rain adds footing/ground stability and reassessment, spotter retains visibility/backing protection; night retains lighting/visibility. Do not add a trench-entry or confined-space task solely from nearby location. Named buildings, laydown yards, upper floor and open edge keep the plain-task lines and add genuinely applicable exposures. No new package for unrelated trades.
- Field wording from approved C706/585/478; stop before work if clearance is uncertain or cannot be kept; line treated live until utility confirms de-energization and visible grounding. No generic numeric transit shortcut or assumption every electrical line has the same voltage. Use appropriate existing clearance and spotter rules, and keep people away from possibly energized equipment. Company rules unchanged.

## 6. Decisions on §9 ambiguity

Accept the Engineer's scope with these refinements: one overhead contact line as above; ambiguous electrical/live-wire wording CF where location unclear, independent actual wiring; underground and overhead remain separate on trench; preserve no-line baseline and add only listed CF high-reach work; normal forks vs hook discerned rather than assume both methods definite; unqualified lift/receive material CF manual or rigged as needed, no default crane; panels hand/machine handling first, named electrical equipment retains appropriate approved electrical lines; Set equipment handling/support first, method CF if needed; personnel lift must be approved for that equipment, no crane platform lines; pile/hammer operation tied to actual method, crane only if named; Cut bands → release and shifting, not grinding; Work around excavator → pedestrian not operator; combine overlapping M lines while preserving each distinct exposure and standalone controls. Do not rewrite approved earlier-package mappings outside defined boundary. “Repair pump”, “Repair roof”, wider equipment-service changes and existing unresolved P014/P015 items outside scope stay open. New scope decisions remain PO's.

## 7. Acceptance pairs (actual displayed hazard, then select alone)

- Operate trackhoe / Install drywall track; Operate grader / Set grade stakes.
- Move drywall with telehandler / Hang drywall; Push dirt with dozer / Push loaded cart.
- Unload block / Pour wet concrete; Move wall panels / Install electrical panel.
- Forklift unload pipe on forks / Lift pipe with excavator hook; Lift material with telehandler / Lift material with telehandler using approved jib; never sling forks.
- Work around excavator / Operate excavator; Park excavator / Repair excavator; Change bucket / Drive excavator; Refuel loader / Operate loader; Repair hydraulic system / Test run hydraulic system.
- Unload truck from ground / Climb on truck bed; Drive forklift into trailer / Move pallets across yard; Load excavator on trailer / Drive excavator on site; Place material at open floor edge / Set material at ground level.
- Stack pallets / Carry one box; Cut bands / Grind steel; Use pallet jack / Carry lumber; Use material hoist / Use approved personnel platform.
- Drive piles / Install solar racking; Use vibratory hammer / Drive nails with hammer; Install helical piles / Drive sheet pile; Cut off pile / Drive pile; Free stuck truck / Tow trailer.
- Haul dirt / Haul dirt near overhead power lines; repeat all eight expressions on all 91 baseline step kinds, assert actual overhead electrical line distinct from overhead loads, underground or motor shock, and compare controls for all original legitimate lines. Include Pump concrete near power lines / Pump concrete; Dig trench near overhead power lines / Dig trench; Install fence near overhead power lines / Install fence; Set steel with crane near power lines retains approved rigging protection.
- Haul dirt near trench / Haul dirt; Operate loader in rain / Operate loader; Move pallets with forklift near open edge / Move pallets with forklift; Move pipe and lumber with telehandler / Move pipe with telehandler + Move lumber with telehandler; Unload truck and stack material / both plain steps; Move old equipment / Move equipment; ordinary aliases excavator/trackhoe, skid steer/bobcat, telehandler/lull, haul truck/off-road truck. Actual nearby hazard adds, does not suppress plain accepted task hazards or applicable controls. Unlisted odd wording stays registered, not a reason to expand this package.

Reconcile against approved registry IDs, list differences and exact source classifications, retain no-regression checks and the scoped prior-package boundaries. This is the candidate only; fresh exact-head Architect review and separate PO authorization required.
