> **Repository Record (AD-008 §6):** Architect candidate for Package 015, Demolition, posted December 27, 2026 (19:41 UTC, PR #60, comment 8128847499). Preserved word for word below. Candidate only, not approved. The version for review is `SIL-PKG-015-RECONCILED.md`.

Architect candidate: SIL-PKG-015
Basis: e57ef080a04fe5a1a815b724857078a633674224, v1.5.2-p1. Demolition, records only, Lane 2. Candidate for reconciliation, not approval to merge, build or release.

## 1. Scope and rules
Use §9 boundary, including the expressly listed wrong removals. No HIGH RISK, policy, storage, signature, PDF or unrelated package changes. One work location. Do not turn a JSA into a demolition plan, inspection checklist or abatement procedure. A qualified/competent person's approved plan is a prerequisite, not something this app designs.

Keep an exposure when genuinely uncertain with “Confirm first” (CF); make it definite when stated. Do not equate CF with optional protection. Show only realistic exposures; no arbitrary count. Preserve actual method, tool, nearby work and access hazards from earlier packages. All actual demolition gets C-000112 (A4 or higher), including manual and machine demolition. Do not apply A4 merely because a word contains “remove” or “demo”; keep existing steel/knife/lath policies independently. Apply appropriate additional PPE and the existing exposed-spindle rule; no gloves at exposed rotation.

## 2. New records (4 hazards, 10 controls)
Hazards:
- H-DM-001 — Floor or working surface giving way under equipment, debris or workers.
- H-DM-002 — Cuts or punctures from broken or falling glass.
- H-DM-003 — Harmful or flammable contents remaining in pipes, tanks or equipment being removed.
- H-DM-004 — Breathing or contacting mold-contaminated material (only named/suspected mold; abatement procedure out of scope).

Controls (R = OSHA requirement in its applicable context; B = best practice; M = manufacturer; P = company policy; references are internal, never crew display):
| ID | Crew wording | Basis |
|---|---|---|
| C-000742 | Confirm the competent person has cleared the area and removal sequence. Shore or brace weak parts before anyone goes in or cuts. Take exterior walls and floors down from the top in the approved order; take steel down tier by tier. Don't undercut or remove supports out of sequence. Stop and clear the area if anything shifts or becomes loose. Leave walls stable at the end of the shift. | R: 1926.850(a),(b),(j), .854(b),(d),(h), .859(g), .858(c),(d); B for practical stop/clear wording |
| C-000743 | Confirm the floor or surface can carry the machine, people and debris before loading it. Shore weakened floors first, remove debris as you go and stay within the approved load. Keep equipment back from openings and use the required stops at the edges. | R: 1926.853, .854(a), .856(a),(b), .857(a); B |
| C-000744 | Protect each new or enlarged opening as you go. Move protection with the work; use a sound surface and approved anchors, not the piece being removed. Stop if the edge or its support is weakened. | R: 1926.850(g),(i), .501(b)(4); B; P-000003 remains |
| C-000745 | Close off the drop and landing area and keep everyone clear. For a floor drop without a chute, use 42-inch-or-higher barricades at least 6 feet back from the opening's projected edge and post warnings on each level. Stop dropping before anyone goes below to clear debris. | R: 1926.850(h), .252(b), .852(a); B for coordination |
| C-000746 | Use the approved, secured debris chute; enclose steep chutes and use an enclosed chute for outside drops over 20 feet. Guard dump openings, cover gaps, use the required wheelbarrow/equipment stops, keep the gate controlled and close off the discharge area when idle. Keep people clear while debris is moving. | R: 1926.252(a), .852(a)-(g); M/B for installation and handling within chute design |
| C-000747 | Before demolition, confirm the affected services have been shut off, capped or otherwise made safe outside the building, with the utility owner notified. Identify and protect any services that must remain live. Stop if a line is unidentified or its status cannot be confirmed. | R: 1926.850(c),(d); B for stop |
| C-000748 | Keep hand crews and others outside the machine's swing, travel, collapse and debris zones. Stop the machine and agree on the all-clear before anyone enters. Use the operator protection and attachment approved for the work. For silica demolition with the specified cab method, keep the cab closed and use water or dust suppressant as needed when workers outside the cab are involved. | R: 1926.859(a),(g), .1153(c)(1) Table 1(xvii) and (c)(2); B/M for machine protection and clearance; alternative silica assessment method remains valid |
| C-000749 | Remove glass that could break and injure someone before taking the surrounding material down. Keep others out of its path; handle glass with suitable cut protection and eye/face protection, and put broken glass in a suitable container. | R: 1926.850(f), .95, .102; B for handling |
| C-000750 | Find out what the tank, pipe or equipment held before opening or cutting it. Isolate it, relieve pressure safely and have any suspected hazardous contents tested, removed or purged under the approved plan before demolition. Stop if the contents or safe condition are unknown. | R: 1926.850(e); B/M on isolation and pressure; no entry authorization |
| C-000751 | Stop and have suspect mold evaluated before disturbing it. Keep others clear and follow the approved remediation and containment plan with the specified gloves, eye protection, clothing and respiratory protection. | B: OSHA mold guidance, not a stand-alone mold regulation |

## 3. Reusable hazard/control key
The groups below are shorthand for crew lines, not extra UI text. C numbers are the existing C-000xxx records unchanged. Keep each displayed line independently selectable with its applicable controls. For reused records use their existing wording and source classifications; no rewriting. R/B/P/M labels below are for the controls in this mapping, with OSHA attribution only in the context already verified.

- S — structural instability/collapse H-BT-013: 234,235,236 (B), 742 (R/B); 031 (B) only for actual existing bracing/connection removal. Retain the old structural collapse, unstable structure and collapsing material aliases as inputs/resolution for old records; on a new demo step show one structural line, not the trench mapping. For shores also H-RH-069 (support shifts/collapses): 235,236,470 (B),742 (R/B); secure shore heads/bases on sound bearing per approved plan (742/235); 646 (R) only if actual formwork shores, not generic building shoring.
- F — floor gives way H-DM-001: 743 (R/B),742 (R/B) where weakened structure. No concrete-pour deck assumption.
- U — hidden utilities in walls and floors: 301 (R/B),302,304,305 (B),747 (R/B) on demolition/structural cut; check concealment even after shutoff. For below-slab services use actual locate plan, preserve 669 only on its previously approved applicable ground-disturbing work, not universal trench controls.
- E — electrical shock: 628,741 (R/B),747 (R/B) where demolition; 732/733 for actual isolation/verification. Electrical work by qualified workers only. Actual arc exposure keeps approved arc/PPE lines; not on a plain disconnected component solely by name.
- L — unexpected energization / stored energy: 732,733,734,242 (R/B; preserve P014 scope/context), 741/628 (R/B) actual electrical; 695 (B/M),060 (B) actual hydraulic pressure, 736 (R/B/M) actual raised equipment. **Pressure** “Stored pressure release injury” separately: 695,734,242,747 (when service), 060 hydraulic, 736 before pressure release if raised; keep 740 (M/B) coolant and 070 (B) air when applicable under existing P014/P011 controls. **Gas** H-PE-002: 747,242,695,699 (R/B/M as above); stop/clear on gas leak; no ordinary demo authorization to purge.
- T — residual contents H-DM-003 (CF when contents unknown, definite for named/suspect residues; verify before work): 750 (R/B/M),242 (R/B),695 (B/M) for pressure; keep H-HW-034/238 (R) when hot cut, C334/331 (R/B) for known chemical splash; no confined-space entry line definite without entry.
- Rls — cut-free piece falls/swings/springs H-HW-032: 230,231,232 (B); H-RH-071 when equipment or attached load: 501,502,503 (B),242 (R/B). Add existing pinch/hand-placement controls (C376 B where holding/fitting, “Keep hands and body clear of all pinch points and nip points” B), separate from structural collapse.
- O — falling material striking people below H-BT-018 / legacy falling debris or overhead work exposure: 047,231 (B),609 (R) where needed; 745 (R/B) actual dropping, 746 (R/M/B) chute. No harness or vehicle PPE just because debris falls. If falling fragments can hit eyes, H-BT-032/054,055 (R/B).
- H — fall at height H-BT-017: 039 (P),042-044 (R/B when using personal fall arrest), existing access method controls. Hole H-FP-003: 551,552,553,554 (R/P),744 (R/B),039,042-044 as applicable; wall/door opening H-FP-022: 614,744,039,042-044 (R/P/B), and H-FP-004 when protection itself is removed/installed: 559 (R/P) with same applicable anchor/rescue controls. Do not rely on a warning line alone. Truck bed H-FP-020: 610,611,612 (B) when climbing/on bed; CF unless on bed.
- A — lead/asbestos in older structures: 322,323,324 (R/B),701 (R/B/M) specifically insulation,169 (R) specifically lead-coated hot work. Always check material survey before disturbing suspect finishes/coatings/insulation; CF when presence unknown, definite for known or suspect material; no disturbance until cleared, only authorized trained crew under required plan. No generic abatement technique.
- D — dust H-DF-018: 318,321,164 (R/B as applicable); silica H-DF-017: 315,318,319,271 (R),164 (R) if required by plan, 748 (R/B/M) when mechanical silica demolition. For actual saw/jackhammer use tool-specific silica method and respiratory protection, not drill examples as instruction for a saw. Wet cutting adds splash/slip controls 331,065 (R/B), not caustic fresh-cement burns unless fresh cement stated. Known asbestos/lead uses A, not ordinary dust sweeping.
- K — cuts/punctures (existing Cuts and lacerations / sharp edges and exposed rebar; H-BT-002 for sharp metal): 112 (P) on all actual demo, 654 (R), 006 (B) for plate/pipe/steel, 631 (R) only exposed reinforcing ends a person could fall onto. Ordinary sharp-metal work keeps 004 (P steel) or 286 (R/B non-steel) as applicable; protect protruding sharp debris by clearing/isolation using 653 (R) and 654, 631 when applicable. Glass H-DM-002: 749 (R/B),054,055 (R/B),112 where demo (P),654 (R). H-FW-003 for nails/timber: 653,654 (R),054,055 (R/B if fragments), preserve 656 (B) if hammering nails/stakes. No formwork-only line elsewhere.
- X — flying pieces H-HW-029 or actual flying-debris legacy: 054,055 (R/B),111 (R/B if fragments get around glasses),221 (R/B for handheld grinding/abrasive cutting); keep tool guard/selection/control and kickback lines for named tool (217,226 B) from existing approved method mapping. No hammer-strike line on hoe ram.
- N — noise H-BT-019: 049 (P) and existing “Limit duration of exposure to high noise where feasible” (B); “Reduced communication in noisy areas”: “Communicate with hand signals or radios in high-noise areas” (B), stop if signal cannot be understood. Vibration (V) H-BT-020 (or actual jackhammer/fatigue legacy, no duplicate): 050,051,380,381,382 (B/M); not on non-powered hand lifting.
- Mv — heavy or awkward handling/manual handling injuries/strain/poor body mechanics: 697 or 655 (B) where material handling, agreed carry/aid/route; not eye/vehicle controls as the answer.
- W — slip/trip, blocked access and egress, poor emergency access (existing lines, independently): 653,074 (R/B), “Keep all walkways and access routes clear of debris, cords, and materials” (B/R, 1926.25/.252(c)); keep exits and emergency routes open (“Keep emergency access and exits clear” use approved equivalent; if not present use preceding access-route control). 065 for fluid spills (B). For dusty debris also D.
- Q — machine operation/struck-by/backing/blind spots: keep existing applicable equipment lines; 469,748 (B/R/M),718 (R/B) only actual vehicle travel/backing; actual tip-over: 704 (R/M/B),743 (R/B) when surface/edge matters. Actual crane/rigging and power lines retain earlier packages, not crane controls on excavator words alone. 714 (M/B) secured hauled loads, Never put slings or straps on or around forks; use a lifting lug or approved attachment. Existing “Struck-by from shifting material” on scrap/dumpster: 470,469,697 (B),714 only actual tied load. Stop on uncontrolled movement.
- Mold H-DM-004: 751 (B); do not equate mold with lead or asbestos.

**Standalone selection rule:** legacy §5 aliases must resolve to applicable S/U/A/N/Mv/W/K/O/Q bundles above. For “Impalement from protruding objects” use 653,654 and 631 only where rebar applies; don't suggest scratch caps. For “Musculoskeletal strain” use Mv (and Vibration only if vibration named). “Overhead work exposure” gets O, and H only for worker's actual elevated access. Tip-over gets 704 and applicable 743; “Blocked access” and “Poor emergency access” always bring W without selecting another line. Confirm first lines have the same appropriate controls when selected alone. Any retained actual line with no controls on these scoped steps is a reconciliation finding; don't silently hide a real hazard.

## 4. Part A — baseline-empty steps 1–22
Keys above include the controls; ? = CF. K includes A4 on demolition even with no named blade. Add H/O/Q etc when stated, not a whole generic list.
| # / step | Suggested lines |
|---|---|
| 1 Take down wall; 2 Knock out wall | S (stability; structural load-bearing ? unless stated), Rls,K,X,U,A?,D (silica ? unless masonry/concrete), Mv, H?/O?,F? if raised floor |
| 3 Take down ceiling | S? (support above),Rls,O,K,X,U,A?,D,Mv,H? |
| 4 Gut interior | S?,Rls,K,X,U,A?,D,Mv,W,O?,H?,F? |
| 5 Take out cabinets | Rls,K,Mv,U? (built-in services),A?/D? if disturbing coatings, O?/H?; S? only if structural support uncertain, not freestanding cabinet |
| 6 Rip out carpet | K,Mv,W,D?,A? (backing/adhesive), cuts from blade when used; no structural collapse on carpet alone |
| 7 Rip up floor | K,Rls,Mv,D,A?,U?,S?/F?/Hole? if deck/structure, definite if floor construction removed |
| 8 Scrape floor | K,X,Mv,D,A?,W; silica if cement/mineral substrate abraded; method controls when powered |
| 9 Knock down building | S,F?,U,A?,D,K,Rls,O,W,H?,Q? if method unknown |
| 10 Take down steel | S,Rls,K,Mv,O?,H?,A? (coating), U?; no trench; actual rigging or torch layers stay |
| 11 Disassemble equipment | L,Rls,K,Mv,Pressure?/T?/E?/raised?, H?/O?; no blanket building demolition |
| 12 Tear up asphalt; 13 Tear up sidewalk | U,K,X,D (silica if concrete/mineral breaking),N?/Mv,Q? when machine not stated, W; no structure collapse on grade unless adjacent structure named |
| 14 Take down sign | Rls,K,Mv,U?/E? if power, H?/O? if elevated, S? if supporting structure; actual lifting retained |
| 15 Shut off utilities; 16 Cap utilities | U (747 if demolition), E?/Pressure?/Gas? by type, L, K/Mv on physical cap/disconnection; known type definite, no generic demo collapse |
| 17 Shore wall; 18 Brace wall | S,Rls/H-RH-069,K,Mv,O?/H?,F? where bearing or deck, U? if fastening, no cave-in unless actual trench |
| 19 Set up dust containment | W,Mv,K,D? (near dust),A? if suspect material/active contaminated area, H? when overhead hang; no demolition operation from prep wording |
| 20 Load scrap | K,Mv,W,Q? if equipment, shifting material, truck fall? only if bed access uncertain, O? if overhead drop; glass only when named/suspected, secure load if transported |
| 21 Swap dumpster | Q, shifting material, pinch, W; no one in path during swap, 469/470/748 (748 only when actual demo machine works nearby), C718 on backing, K/Mv if handling debris |
| 22 De-nail lumber | K (nails/splinters H-FW-003),X,Mv,W; C653/654/054,055 as applicable, 656 if hammering; A4 if from demolition, keep ordinary non-demo tool rules |

## 5. Part B — existing-populated steps 23–62 (targeted changes)
Use only the listed steps and ordinary aliases, preserve other packages. These are required families, not a fixed maximum; apply conditions in §3 and §6. Keep existing legitimate specific exposures (e.g. electrical, tool, fire, energized lines, nearby moving equipment, fall protection).
| # / group | Candidate mapping / correction |
|---|---|
| 23 Explicit demo/tear out/selective | S/U/A/K/Rls/O/D/Mv/W as object and method warrant, S/F/H/Q? for unspecified general demo. Cabinet vs building distinction below; consolidate repeats. |
| 24 Remove wall/ceiling/floor/tile/cabinets/tear down building | Read object (A 1,3,5,7,9); tile/finish K,X,D,A?,Mv,W,U? if cut substrate, no definite structural collapse; building S definite. |
| 25 Load-bearing wall | S definite with 234–236/742, Rls,O,U,A?,D,K,F?/H?, temporary support; no vehicle/trench unless named. |
| 26–27 Demo/remove/rip out/strip drywall or grid | S? if removing supporting structure/ceiling supports; Rls,O? (grid overhead definite),K,X,U,A?,D,Mv,H?; remove sanding joint compound/stilts etc unless actual finishing named. |
| 28–29 Windows, doors, storefront | Rls,K,Mv,Glass? (window/glazed storefront definite, solid door not), U?/E?,A? (old coatings), H-FP-022 if drop definite otherwise CF; add O? when elevated. No generic full demo list. |
| 30–33 Demo concrete/block/brick, break slab, break/chip/jackhammer | K,X,U,silica,N,Vibration when powered hand chipping, Mv,W; S definite structural wall/column/beam, S/F? if slab support unclear; definite raised slab; ground slab no collapse from building removal alone; rebar/impalement? definite if exposed ends; remove wet-cement and pump lines. Run jackhammer unspecified material silica/U CF. |
| 34 Demo footing/remove foundation | S if supports structure (CF if not stated), U,K,X,silica,N?/V?,Rls,Mv,Q?,F/H? if actual raised/open; preserve actual excavation only if trench/dig named, not automatically. No concrete hose. |
| 35 Saw cut slab for demo / cut concrete with demo saw | U,K,X,silica,N,Vibration?,W; keep saw kickback/guard/splash/strain by tool, S?/F?/Hole? if structural slab or opening; no fresh concrete. |
| 36–38 Demo with excavator/skid steer; hoe ram; hammer concrete with excavator | Q definitely + 748, Tip-over/704, F?/743 (definite on suspended floor), K, U, S/Rls/O if structure above, silica if concrete, N, D, outdoor/indoor modifiers; no hand-hammer or pump control. Keep other real machine/traffic/nearby lines. |
| 39 Roof/stairs/mezzanine/skylight | S,Rls,H/Hole/Wall opening per actual geometry, O,K,U,A?,D?,F (floor/roof support), preserve actual access; no roofing installation-only lines. |
| 40–41 Structural steel/beams/columns/dismantle structure | S,Rls,K,Mv,O?,H?,F? (support changes),A? coated steel, U?; actual rigging and hot work preserve P004/P002; no trench on steel collapse. Dismantle steel on ground not definite fall. |
| 42 Equipment/machine/HVAC | L,Rls,K,Mv,Pressure?/E?/T?/raised?, U? when connected to building services, S? if part supports structure, H?/O?; explicit demo A4; ordinary remove only relevant component work. Keep P014 and P011 controls, not blanket service outside scope. Refrigerant isolation confirm by qualified worker under site procedure; log full refrigerant work for later. |
| 43 Demo/remove/dismantle tank | T,Pressure,L?,Rls,K,Mv, E?; H-HW-034 hot cutting only; H?/O? if elevated, H-CS entry CF only if access suggests potential entry; no definite entry simply because tank named. Actual entry preserves P010; no entry by ordinary demo JSA. |
| 44–45 Demo electrical/panel/wiring/lights / remove fixtures/wire | E,L (electrical verification), U if concealed, Rls,K,Mv,H?/O?,A? if disturbing materials; actual arc retains P011/P014; no shock on empty known disconnected conduit alone. |
| 46 Demo plumbing/pipe | U,Pressure,L?,T?,Gas? by contents,Rls,K,Mv,H?/O?,A? insulation; preserve Package 011 applicable controls and hot work; no blanket pressure test. |
| 47 Cut and cap gas/water/utilities | U (if buried/concealed), L (isolate), Pressure (695 + 747 for demolition), Gas definite on gas; E? for unnamed utilities, definite electrical; Rls,K,X?,Mv; actual steam/hot fluid retains burn protection. No live cutting procedure. |
| 48 Disconnect/verify utilities disconnected | U (747), E?/Pressure?/Gas? by service, L verification, Rls/K/Mv for actual physical disconnect not verify-only. No electrical tester required for water-only isolation. |
| 49 Cut/make opening wall/floor | S? unless load-bearing, U,K,X,D,A?,Rls,Hole or wall opening (definite if drop; CF if not clear), O? below, F? if deck; 744 while opening grows. Keep existing saw/core method. |
| 50–52 Load/haul/clean/drop debris, floor drop, demo debris | K,Mv,W,D?, shifting material/Q? if actual loading/hauling; O? if overhead not stated, definite throw/drop from height, 745 actual drop; Hole and 744/551–554 on floor opening. No active wrecking from cleanup alone; stage work so clear below before restarting above. A4 on actual demo debris handling, not generic trash. A? if suspect demo material; F? if accumulating debris on floor. |
| 53 Install/use debris chute | O with 745/746, Hole/Wall opening and 744, Rls/K/Mv when installing, W around discharge, Q if truck/loading, F? at dump floor. No hopper/process/engulfment/entry merely because chute. |
| 54 Setup/barricade/walk/inspect demolition area | S? (definite weak structure), U? (747 confirm before demo), H?/Hole?/Wall opening?, O? if nearby overhead, W; no active breaking/cutting/chemical exposure unless stated. |
| 55–56 Shore wall before demo/install temporary shoring | S,H-RH-069,Rls,K,Mv,H?/O?,F? where support bearing; U? if fastening; retain trench cave-in on actual excavation shoring only. |
| 57 Remove asbestos/lead paint/mold | A definite for lead/asbestos (322–324, applicable 169/701, required specialist exposure-control procedure); H-DM-004/751 for mold; K/D/Mv as actual material handling, do not propose ordinary abatement; no assumption of other contaminants solely by “remove.” |
| 58 Remove trees/stumps/brush | Strip only false demo list; keep approved P012 tree records/controls, no new tree scope. |
| 59 Remove trash/snow/water/dirt/tools/tarp/cones/barricades/temporary fence | Strip only false demo list; preserve actual handling, traffic, site, and fall-protection-control removal exposures when named. No new cleanup scope. |
| 60 Remove screws/clips/shims/wheels/hose/chains/straps/stakes | Strip only false demo list; preserve approved P014/P004/P007 and tool/pressure/stored energy/attached load controls as indicated. Named structural connection removal gets S/Rls; ordinary individual fastener removal not demo. |
| 61 Remove caution tape | Remove false demo and drywall-finishing lines; retain actual access/traffic hazards supported by original scope. |
| 62 Demobilize/equipment | Remove substring demo only; retain existing travel/load controls. No new demobilization package. |

## 6. Ambiguity decisions (§9)
1. Remove/dismantle/disassemble alone is not demo. Built-in structure/finishes and explicit demolition synonyms establish it; panel/platform unclear gets Rls/K plus support/height/utility CF, not the whole demo list.
2. Wall removal S definite for unstable/falling sections; load-bearing status CF unless stated. Structural wall/column/beam/roof/raised slab definite S. No building collapse on ordinary cabinets, carpet, tile, trim.
3. Always check material survey before disturbance. Lead/asbestos CF if unknown, definite if named/suspect; stop until evaluated. No assumption by age or permission for abatement.
4. Equipment/HVAC L/Rls/K/Mv, pressure/electrical/contents/raised CF when unknown; U/S CF only if connected/support unclear. No building collapse on bench disassembly. A4 on demolition, not ordinary removal.
5. Break/jackhammer concrete: U definite for cutting/penetrating intact material; CF loose rubble/unnamed material. S definite actual structural component, CF unknown slab support; no collapse on known grade. Silica definite concrete. A4 on actual demolition.
6. Debris: K/Mv/W and dust when dusty, O CF if above unknown, definite actual drop. Cleanup is not wrecking.
7. Prep/inspect S/U/openings/W as conditions warrant; no active demolition implied.
8. Shut off utilities: type-specific exposure definite for named types, CF unspecified; no electrical tester on water-only isolation.
9. Demo/start demo: A4 and core risks, uncertain object/method exposures CF, never all definite; ask for specific step.
10. Consolidate duplicate pairs, retain old saved labels/IDs and control resolutions. Structural collapse and falling debris distinct. Actual cave-in retains trench mappings.

## 7. Acceptance pairs (real foreman wording)
Select each actual displayed line alone, then with others; assert CF/definite, applicable controls, absence of wrong lines. Check current and opposite exposure. Preserve unrelated baseline output and policies.
- Demo load-bearing wall / Remove cabinet: S and 742 on wall; no building collapse by cabinet name alone.
- Take down ceiling / Hang drywall: falling material/utility on dismantling; finishing still correct on hanging/sanding.
- Demo concrete wall / Break concrete slab on grade: S definite on wall, no building collapse on known grade; silica and utilities both.
- Jackhammer concrete / Move broken concrete by hand: powered vibration only jackhammer, material cuts/strain both.
- Saw cut slab for demo / Pour concrete: silica/saw and U first; cement burns on wet concrete, not hardened slab.
- Demo with excavator on elevated deck / Demo with excavator on grade: F/743 definite vs no unsupported-floor assumption; Q and 748 both. Tip-over alone has 704. Hoe ram vs hammer nails keeps correct tool.
- Cut opening in floor / Scrape floor at ground level: opening protection/744 on cut hole, not ordinary scrape.
- Remove window above ground / Remove solid door at ground level: glass and drop controls on first, not definite on second.
- Drop debris through floor opening / Load scrap at ground level: 745 and hole protection only first; dust/handling both as applicable.
- Use debris chute / Clean process hopper: chute discharge controls vs existing actual hopper entry/process hazards.
- Demo tank / Enter tank: T/750 on demo; P010 remains for entry. Torch cut tank vs cold dismantle tank: hot-container controls only first, residual contents both.
- Demo wiring / Remove cabinet: electrical isolation 628/741 only where exposure applies. Cut and cap gas line / Cut and cap water line: gas/fire only gas, pressure controls both.
- Shore wall before demo / Shore trench: structural sequence and sound support vs actual cave-in controls. No "trench" on building.
- Remove asbestos insulation / Remove new cabinet: A definite first, unknown suspect materials CF only where applicable; remove mold gets 751 not lead.
- Load demo debris / Demo wall: cleanup no active collapse by word demo alone; actual adjacent falling work still included.
- Remove trees / Demo structural steel: tree findings retained; no false demo list, steel A4 and stability retained.
- Demobilize equipment / Demolish building: whole-word matching, no false demo by prefix.
- Remove lockout / Remove drywall; remove guards / demo equipment; remove formwork / tear down building; remove scaffold / dismantle structure: approved previous tasks remain; demolition-specific additions only in scope.
- Remove screws / Remove structural beam connections: ordinary removal vs actual structural S/Rls; remove caution tape does not become drywall.
- Demo alone / Demo floor at grade: uncertain conditions labeled, explicit at-grade removes unsupported fall/raised deck assumption while retaining actual task hazards.

## 8. Reconciliation / source notes
No split needed for this candidate: distinct Part A/B, four new hazard IDs and ten controls. Do not extend it into abatement, blasting, balling, underground tanks, equipment-specific inspections or earlier open packages. If a broader change is needed, bring scope back to PO rather than alter protected mappings. P14-U2/U3, P12-U2 except the false demo removals actually verified, and APP-U1 remain open.

Primary OSHA source text checked for demolition preparatory operations, floor drops, chutes, weakened floors, wall/steel removal, equipment and debris loading (1926.850, .852–.854, .856–.859, .252); https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.850 (same standardnumber path for cited sections). Silica methods, including jackhammer and mechanical demolition, https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1153 ; asbestos identification/communication https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1101 §(k), lead interim exposure protections https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.62 §(d)(2), mold guidance https://www.osha.gov/publications/shib101003 . Keep source details and method-specific requirements in records; no new claims for unreviewed EPA/state, ANSI or manufacturer manuals. Engineer to validate exact registry/app wording and aliases before the separate records review; no test removed or weakened.
