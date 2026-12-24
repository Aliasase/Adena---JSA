> **Repository Record (AD-008 §6):** Architect candidate for Package 010, Confined Space, received December 24, 2026 UTC (PR #40, comment 8016316413). Preserved word for word below. Candidate only, not approved. The version for review is `SIL-PKG-010-RECONCILED.md`.

Architect candidate: SIL-PKG-010
Basis: 326dce4f63a34b73e371f3586ebfabbdc9ae28a3 | v1.4.7-p1 | Lane 2, records candidate only. Part B is now in scope per the recorded PO decision (comment 8016271519), but remains separate below. No merge, build or release authorization.

## Part A — Standalone controls

Retain existing hazard text and approved controls. Reuse numbered records and the nine old entry controls in §5; do not create another permit, air-monitoring or ventilation record merely to repeat them. Proposed new controls (O = OSHA construction requirement as applicable; B = best practice; P = existing company policy; no new policy):

| Proposed ID | Crew wording | Basis |
|---|---|---|
| C-000683 | Confirm the designated rescue service is ready for this space before entry. If someone is in trouble, call for rescue; never enter to rescue unless trained, equipped and authorized for that rescue. | O, full permit entry |
| C-000684 | Set up the approved retrieval system before entry. Use the harness and retrieval line secured to the approved device or point outside; use a rescue winch where required for vertical retrieval. If retrieval is unsafe or ineffective, confirm the designated entry-rescue plan before entering. | O, permit entry; non-entry rescue unless unsuitable; §1211(c), mechanical device required for vertical permit spaces over 5 ft; no unsuitable/entangled lines |
| C-000685 | Get out immediately if the air alarm sounds, conditions become unsafe, the blower fails or contact is lost. Do not re-enter until the space is checked and cleared. | O, permit/alternate entry when unsafe; B for stopping on loss of blower/contact |
| C-000686 | Stop and isolate equipment and all material or liquid feeds and discharge points before entry. Lock out moving equipment and verify it cannot start or release material. | O, full permit entry |
| C-000687 | If a continuous system cannot be isolated, do not enter without the approved entry plan and an early warning of incoming material or water that gives everyone time to get out. Leave at the warning. | O, permit entry, §1204(e)(1)(iii); not permission to enter |
| C-000688 | Provide a safe way in and out, with enough light to exit. Keep the opening and exit route clear of hoses, cords and material. | O, permit/alternate entry access, O permit lighting; B clear route |
| C-000689 | Stay off loose, bridged or hung-up material. Clear it from outside where possible; do not work underneath it or enter where moving material or the shape of the space can trap you until the hazard is controlled. | B; O permit physical hazard isolation |
| C-000690 | Keep ignition sources out of the space. Use lighting and equipment suitable for the atmosphere; do not enter with unsafe conditions. | O, permit lighting/safe conditions; B ignition-source control; retain C-000135 for hot work |
| C-000691 | If ventilation is needed, bring in clean air away from exhaust and keep it running while people are inside. Check the air before entry and while working. | O, permit ventilation as needed; O alternate entry continuous forced clean air; B clean air on other ventilated entries |
| C-000692 | During permit entry, keep the trained attendant outside, count everyone in and out, stay in contact and keep unauthorized people out. No other work that takes attention away from entrants; remain until relieved. | O, full permit entry |

**Standalone relationships (every selected line must produce the listed applicable controls):**

| Existing line from §3 | Controls |
|---|---|
| Rescue difficulty | Old rescue plan/equipment + 683/684/692; 688 |
| Limited access and egress | 688, 683/684 when permit rescue applies; existing ladder controls only where ladder access applies |
| Engulfment from bulk material | 686, 689, 683/684; 687 only for an approved non-isolatable continuous system |
| Entrapment from converging walls | 689, 688, 686 where material/mechanical movement can occur, 683/684 |
| Engulfment from residual process material | 686, 689 where solids, C-000242/243; 683/684; 687 if applicable |
| Stored pressure or thermal energy | C-000242/243, 686 where feed/movement present; allow cooling/depressurization and verify safe before opening or entry |
| Engulfment from material flow if chute or bin is not isolated | 686/689, C-000242, 683/684 |
| Stored material above that could release during entry | 686/689, C-000242, 683/684 |
| Poor access and egress in confined chute areas | 688, 683/684; ladder controls if applicable |
| Heat from process material | C-000243 and H-HW-021 existing controls (C-000182/183/184/185/262/263/264 as applicable); cool/isolate hot material before entry |
| Flammable atmosphere / ignition risk | Old air test/monitor + ventilation, C-000133/134, 685/690/691; C-000135 if hot work; retain extinguisher, not a substitute for prevention |
| Toxic / hazardous atmosphere | Existing air/chemical protection + C-000133/134/270, 685/691, old attendant/comms/rescue and 683/684/692 where full permit entry applies |

Keep existing oxygen deficiency, communication and permit rescue relationships; also offer 685/691 on oxygen, 685/692 on communication, 683/684/692 on permit rescue. Keep other trade controls, no weakening or old-text changes. Existing control labels: evaluate/classify before entry O (§1203(a)); permit/attendant/comms/rescue O for full permit entry; air testing O permit/alternate; continuous forced ventilation O alternate only, otherwise O as needed/B; old blinding line is O when that isolation method is appropriate, not required for every space; C-000242/243 existing isolation/site procedure (O in applicable permit context); C-000133/174 O where applicable, C-000134 B/O when exit required, C-000270 O respiratory restrictions, C-000135 O hot work. Preserve P-000003. Deduplicate identical controls, not distinct protections. Conditional permit controls must say “only if full permit entry is required”; if unknown, Confirm first, never presume alternate entry or authorize someone to enter.

## Part B — Recognition, not a space-classification engine

One proposed new hazard only: **H-CS-001 — Engulfment by incoming water, sewage or other liquid.** On manhole/sump/wet well/lift station/culvert or vessel with liquid flow possible, definite if the flow is named; otherwise Confirm first. Map 686/687 (687 only when isolation infeasible under approved continuous-system plan), 685, 683/684 when applicable. Bulk material remains for solids, not the default for water/sewage. Residual product line remains where applicable.

- §2 steps 1–14: retain entry lines, other stated trade work and applicable process hazards. On tank/vessel suppress duplicate oxygen/toxic/rescue/heat/engulfment displays only when the retained line carries all appropriate controls; prefer separate oxygen and toxic lines, one rescue line, H-HW-021 for heat, and distinguish solid/residual vs liquid engulfment. Remove demolition from removing sludge, mining from sandblasting a tank; retain actual blasting dust/flying particles and related controls. Actual demolition and mine blasting stay unchanged.
- Pump water out of manhole, clean tank, shovel hopper material: entry Confirm first unless inside/entry is stated; retain pump/material handling and opening protection as applicable. Enter hopper/silo: entry plus applicable hopper/bin lines; engulfment/shape traps definite if named, otherwise Confirm first for unknown materials/configuration. Work inside boiler/duct/box girder, enter sump/lift station/culvert, work in wet well/crawl space: recognize potential entry; confined-space status Confirm first if configuration is not established. Keep actual trade lines.
- Elevator pit and ride-equipment pit: entry lines Confirm first if restricted access/non-occupancy criteria apply, not every pit is a permit space. Remove mining lines from these tasks only; gravel/mine pit remains mining. Excavations/tunnels retain their existing rules, no Subpart AA substitution.
- Remove manhole cover / open manway: H-FP-003 with C-000113/551/554 (O/P), C-000552/553 if a cover is used (O), C-000039/559 under existing policy when exposed; C-000243 where residual pressure, heat or product can release. Guard immediately; do not imply entry. Keep entry lines Confirm first for actual planned entry; no removal/demolition lines for ordinary cover opening. Keep applicable pinch/handling controls; H-FP-007/008 with existing O/B ladder controls if ladder access stated.
- Test air before entry, blind lines before entry, hole watch: recognize likely confined-space preparation (Confirm first when space unstated); test/monitor and safe air for testing; C-000242/243/686 for blinding, 692/683/685 for hole watch. Do not imply the outside worker enters. Set blower or tripod/winch at manhole: show the applicable ventilation/rescue controls and opening protection, not housekeeping from “tripod” nor ordinary cargo-pulling-only lines; retain actual pulling work if specified. Lockout tank before entry: preserve isolation/electrical work. Attendant and permit closeout: count and account for entrants, keep access controlled; no new entrant exposure solely for paperwork.
- Set tank, install manhole, set precast vault: retain actual installation/lifting and entry lines Confirm first only if someone enters. “Work inside duct” differs from “Install duct”; crawl-space vapor barrier installation **in** a restricted crawl space retains potential entry, external material preparation does not. Converging walls definite when inward slopes or narrowing are named, Confirm first on other entries; no assumption of constriction on ordinary open work.

**Paired tests (positive / contrast; test each relevant line alone, then all together):**
1. Enter manhole / Install manhole cover (entry vs outside work; open-hole protection remains).
2. Enter silo / Set tank (entry now recognized vs installation/Confirm first).
3. Work inside duct / Install duct (potential entry vs ordinary installation).
4. Work in elevator pit / Work in gravel pit (entry possible vs mining).
5. Sandblast tank / Blast rock in quarry; remove sludge from tank / Demolish concrete wall.
6. Remove manhole cover / Replace tank nameplate (opening protection only where opening exposed).
7. Test air before entry / Test air compressor; set up tripod and winch at manhole / Pull pipe with winch (rescue vs actual pulling).
8. Enter wet well with incoming sewage / Enter dry hopper with loose material (liquid vs solid engulfment; no inappropriate crossover).
9. Enter tank with agitator / Paint outside tank (isolation/entry vs external painting).
10. Attendant at confined space / Close out confined space permit (active watch vs closeout; no invented entry).
11. Work in crawl space / Cut vapor barrier outside (entry possible vs ordinary cutting). Preserve stated hot work, electrical, crane/rigging, ladder, excavation and mining regressions.

**Internal references only:** verified OSHA [1926.1201](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1201), [1202](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1202), [1203(a),(e)](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1203), [1204(c)–(i)](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1204), [1208](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1208), [1209](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1209), [1211](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1211). GI 1910.146 and MSHA-specific applicability/details remain separate validation items; no universal construction-rule claim on mine or GI work. ANSI/NFPA/API and owner procedures remain unverified. No citations on crew-facing lines.

Candidate: 1 proposed hazard (Part B only), 10 proposed controls; no new policy, no old wording changes or saved-JSA changes. Engineer reconciliation and exact-head Architect review/PO approval precede any build.
