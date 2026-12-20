> **Repository Record (AD-008 §6):** Engineer reconciliation of the SIL-PKG-004 candidate (Rigging and Hoisting), revision r2.2 — r1 plus Architect Responses 001, 002 and 003 and SIL PO Decision 007 — against the v1.4.1-p1 canonical library, with the production crosswalk re-run on the current implementation base v1.4.1-p12c. Candidate under review — not approved. Nothing in production is changed by this document. No Package 004 implementation is authorized.

# SIL-PKG-004 — Rigging and Hoisting (Reconciled r2.2)

**Candidate:** `SIL-PKG-004.md` (Architect, Candidate 1.0, November 26, 2026) · **Baseline:** v1.4.1-p1 (122 hazard IDs, 418 controls, 10 policies) · **Reviewed by:** Claude (Engineer), November 26, 2026 · **Revisions:** r1 `637b067` · r2 `43b6e82` Architect Response 001 and SIL PO Decision 007 (§11) · r2.1 `6da0a1f` Architect Response 002 (§12) · r2.2 Architect Response 003 (§13) · **Companion records:** `SIL-PKG-004-ENGINEER-REVIEW.md`, `SIL-PKG-004-PRODUCTION-CROSSWALK.md`, `SIL-PKG-004-REGRESSION.md`

## 1. Summary

| Item | Candidate | Reconciled |
|---|---|---|
| Hazard records | 75 provisional (H-RH-001 to H-RH-075) | **39 new canonical records** — 38 keep their candidate IDs, plus H-RH-076 (multiple-lift rigging) added by Architect Response 001 · **12** consolidated into 7 existing records (5 need a text generalization, T-15 to T-19) · **25** consolidated into a retained new record. All 76 IDs are registered; the 37 consolidated IDs are retired and never reused. |
| Controls | 161 candidate lines (§5) | **130 new canonical controls**, proposed C-000419 to C-000548 — 120 selectable, 6 personnel-hoisting controls **withheld** pending validation and 4 **withdrawn** from the JSA by the field-level trim (§16: C-000536, C-000538, C-000546, C-000548; their IDs stay registered and are not reused) (6 Engineer additions for §4 hazards that had no candidate control; 10 added for Architect Responses 001 and 002; 16 added for Architect Response 003; 3 added for the reviews of r2.2 on PR #12; 1 added by PO rule) · 5 candidate lines answered by existing controls (C-000033, C-000231, C-000242, C-000243, C-000247, C-000407) · 64 candidate lines merged into a control drafted from another line (duplicates across activity groups — §5: do not create duplicate controls). Next available after registration: C-000549. Six existing controls gain Package 004 relationships in r2.2 (C-000036, C-000346, C-000403, C-000404 and condition changes on C-000037 and C-000242). |
| Text revisions of approved records | — | T-15 to T-19 (H-BT-014, H-HW-037, H-BT-007, H-BT-002, H-BT-015) — prior wording kept as an alias of the same ID, so saved and signed JSAs keep their text (§7.23) |
| Policy records | 8 PO decisions requested (§8) | **None** — SIL PO Decision 007: no Adena-specific requirements beyond the defaults; apply regulatory, manufacturer and project/client requirements, the more protective where they overlap. |
| Regression scenarios | 50 required (§10) | r2.1 had **80** (50 required + 9 negative + 8 mixed + 13 Architect-required, D-1 to D-13; the r2.1 summary's 79 omitted D-13). r2.2 has **122 task scenarios and 18 wording assertions**: 55 in §A (A-1 to A-50 plus A-13a, A-30a, A-44a, A-44b, A-48a), 9 in §B, 20 in §C (M-1 to M-19 plus M-5a), 38 in §D (D-1 to D-38) and W-1 to W-18 in §E (`SIL-PKG-004-REGRESSION.md`) |

**Identifier families (r2.2).** Regression scenarios are A-*n*, N-*n*, M-*n*, D-*n* and W-*n*. Production-crosswalk defects are now CD-1 to CD-20 (r2.1 called them D-1 to D-20). Finding numbers F1 to F17 refer to Architect Response 003.

Identifiers above are proposed. Hazard IDs H-RH-001 to H-RH-076 and controls C-000419 to C-000548 are entered in the permanent registries only after Architect validation; until then this document is the record of the proposal.

## 2. Hazard reconciliation (75 candidate records + 1 added by Architect Response 001)

| Candidate | Candidate hazard | Disposition | Canonical record |
|---|---|---|---|
| H-RH-001 | Suspended load striking personnel | Consolidated into existing record, generalized by T-15 — retired | H-BT-014 — "Struck by, or caught between, a suspended or moving load" |
| H-RH-002 | Falling load from rigging or lifting equipment failure | **New canonical record** (ID kept) | H-RH-002 — "Load falling from rigging, hardware or lifting-equipment failure" |
| H-RH-003 | Rigging failure from excessive loading | **New canonical record** (ID kept) | H-RH-003 — "Rigging overload from load weight, sling angle, hitch or unequal leg loading" |
| H-RH-004 | Increased sling tension from unfavorable sling angles | Consolidated into retained Package 004 record — retired | H-RH-003 — "Rigging overload from load weight, sling angle, hitch or unequal leg loading" |
| H-RH-005 | Unequal loading of sling legs or lifting points | Consolidated into retained Package 004 record — retired | H-RH-003 — "Rigging overload from load weight, sling angle, hitch or unequal leg loading" |
| H-RH-006 | Load shifting or rotating from an uncontrolled center of gravity | **New canonical record** (ID kept) | H-RH-006 — "Load shifting, tipping or rotating from an unknown or changing center of gravity, including during tailing, upending or turning" |
| H-RH-007 | Load slipping or escaping from the rigging configuration | **New canonical record** (ID kept) | H-RH-007 — "Load slipping, or rigging disengaging, as the load changes orientation, is landed or the rigging slackens" |
| H-RH-008 | Sling damage from sharp edges, abrasion or inadequate bearing surfaces | **New canonical record** (ID kept) | H-RH-008 — "Sling cut or damaged by sharp edges, abrasion or inadequate bearing surfaces" |
| H-RH-009 | Rigging failure from incompatible or improperly connected hardware | Consolidated into retained Package 004 record — retired | H-RH-002 — "Load falling from rigging, hardware or lifting-equipment failure" |
| H-RH-010 | Lifting point failure from inadequate capacity or improper loading direction | **New canonical record** (ID kept) | H-RH-010 — "Lifting point, lug, eye bolt or lifting insert failure from inadequate capacity, wrong loading direction or insufficient concrete strength" |
| H-RH-011 | Shock loading from sudden movement, snagging or abrupt load release | **New canonical record** (ID kept) | H-RH-011 — "Shock loading from sudden movement, snagging or abrupt release" |
| H-RH-012 | Rigging failure from damaged, deteriorated or defective equipment | Consolidated into retained Package 004 record — retired | H-RH-002 — "Load falling from rigging, hardware or lifting-equipment failure" |
| H-RH-013 | Uncontrolled movement of loose components within a lifted assembly | Consolidated into existing record — retired. *r2.2:* the internal load shift is also covered by H-RH-006 with C-000420 and C-000445 (F11) | H-BT-018 — "Dropped tools, equipment, hardware or materials striking personnel below" |
| H-RH-014 | Rigging disengagement during slackening or changes in load orientation | Consolidated into retained Package 004 record — retired | H-RH-007 — "Load slipping, or rigging disengaging, as the load changes orientation, is landed or the rigging slackens" |
| H-RH-015 | Load or rigging damage from excessive heat, chemicals or environmental exposure | Consolidated into existing record, generalized by T-16 — retired. *r2.2:* damage to the load itself is routed to H-RH-010 and H-RH-059 with C-000540 (F11) | H-HW-037 — "Rigging or lifting equipment weakened by heat, welding current, chemicals or environmental exposure" |
| H-RH-016 | Hands or fingers caught between rigging and the load | **New canonical record** (ID kept) | H-RH-016 — "Hands or fingers caught between rigging, hardware and the load" |
| H-RH-017 | Personnel crushed between a moving load and a fixed object | Consolidated into existing record, generalized by T-15 — retired | H-BT-014 — "Struck by, or caught between, a suspended or moving load" |
| H-RH-018 | Personnel caught between the load and its landing surface | **New canonical record** (ID kept) | H-RH-018 — "Hands or feet caught between the load and its landing surface or supports" |
| H-RH-019 | Personnel struck by swinging or rotating loads | Consolidated into existing record, generalized by T-15 — retired | H-BT-014 — "Struck by, or caught between, a suspended or moving load" |
| H-RH-020 | Personnel caught in crane counterweight or rotating superstructure areas | **New canonical record** (ID kept) | H-RH-020 — "Struck or caught by the crane's rotating superstructure, counterweight or other moving crane components" |
| H-RH-021 | Personnel struck by moving crane components or lifting equipment | Consolidated into retained Package 004 record — retired | H-RH-020 — "Struck or caught by the crane's rotating superstructure, counterweight or other moving crane components" |
| H-RH-022 | Entanglement in tag lines, rigging or moving ropes | **New canonical record** (ID kept) | H-RH-022 — "Entangled in, or pulled off balance by, tag lines, ropes or a moving load" |
| H-RH-023 | Personnel struck by tensioned rigging or ropes releasing stored energy | **New canonical record** (ID kept) | H-RH-023 — "Struck by tensioned rigging, rope or a pulling device releasing its energy" |
| H-RH-024 | Personnel pulled off balance while attempting to control a load | Consolidated into retained Package 004 record — retired | H-RH-022 — "Entangled in, or pulled off balance by, tag lines, ropes or a moving load" |
| H-RH-025 | Falls while attaching, adjusting or removing rigging at elevation | Consolidated into existing record — retired | H-BT-017 — "Fall from an elevated work position" |
| H-RH-026 | Dropped rigging, tools or hardware from elevation | Consolidated into existing record — retired | H-BT-018 — "Dropped tools, equipment, hardware or materials striking personnel below" |
| H-RH-027 | Musculoskeletal strain from handling heavy rigging equipment | Consolidated into existing record, generalized by T-17 — retired | H-BT-007 — "Strain from applying force or from handling heavy torque, tensioning, drilling, fastening or rigging equipment" |
| H-RH-028 | Cuts and punctures from damaged wire rope, sharp hardware or load edges | Consolidated into existing record, generalized by T-18 — retired | H-BT-002 — "Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges" |
| H-RH-029 | Crane overturning from inadequate ground support or loss of stability | **New canonical record** (ID kept) | H-RH-029 — "Crane or lifting equipment overturning from overload, inadequate support, improper set-up or loss of stability" |
| H-RH-030 | Outrigger or support failure from unsuitable bearing conditions | **New canonical record** (ID kept) | H-RH-030 — "Outrigger, track or support failure from inadequate ground bearing, voids, vaults, utilities or nearby excavations" |
| H-RH-031 | Ground collapse over underground utilities, voids, vaults or excavations | Consolidated into retained Package 004 record — retired | H-RH-030 — "Outrigger, track or support failure from inadequate ground bearing, voids, vaults, utilities or nearby excavations" |
| H-RH-032 | Crane overload from incorrect load weight or operating configuration | **New canonical record** (ID kept) | H-RH-032 — "Equipment overload from incorrect load weight, radius, configuration or attachment capacity" |
| H-RH-033 | Reduced lifting capacity as operating radius increases | Consolidated into retained Package 004 record — retired | H-RH-032 — "Equipment overload from incorrect load weight, radius, configuration or attachment capacity" |
| H-RH-034 | Crane instability from improper setup, leveling or outrigger configuration | Consolidated into retained Package 004 record — retired | H-RH-029 — "Crane or lifting equipment overturning from overload, inadequate support, improper set-up or loss of stability" |
| H-RH-035 | Boom or structural damage from side loading | **New canonical record** (ID kept) | H-RH-035 — "Side loading of the boom, hook, hoist or lifting hardware" |
| H-RH-036 | Crane or equipment instability while traveling with a suspended load | **New canonical record** (ID kept) | H-RH-036 — "Lifting equipment unstable or out of control while traveling with a load, on slopes or on poor surfaces" |
| H-RH-037 | Uncontrolled equipment movement on slopes or unsuitable travel surfaces | Consolidated into retained Package 004 record — retired | H-RH-036 — "Lifting equipment unstable or out of control while traveling with a load, on slopes or on poor surfaces" |
| H-RH-038 | Collision between cranes, booms, structures or adjacent equipment | **New canonical record** (ID kept) | H-RH-038 — "Load, boom or crane colliding with structures, other equipment or adjacent operations" |
| H-RH-039 | Crane assembly or disassembly instability | **New canonical record** (ID kept) | H-RH-039 — "Boom, jib, counterweight or outrigger components moving, falling or becoming unstable during crane assembly or disassembly" |
| H-RH-040 | Crushing or uncontrolled movement during counterweight, outrigger or boom assembly | Consolidated into retained Package 004 record — retired | H-RH-039 — "Boom, jib, counterweight or outrigger components moving, falling or becoming unstable during crane assembly or disassembly" |
| H-RH-041 | Two-blocking or contact between the load block and upper boom components | **New canonical record** (ID kept) | H-RH-041 — "Two-blocking — the load block contacting the boom tip or upper boom components" |
| H-RH-042 | Uncontrolled load descent from brake, hoist or mechanical failure | **New canonical record** (ID kept) | H-RH-042 — "Uncontrolled load descent or loss of load control from hoist, brake, hydraulic or power failure" |
| H-RH-043 | Loss of load control from hydraulic, electrical or power-system failure | Consolidated into retained Package 004 record — retired | H-RH-042 — "Uncontrolled load descent or loss of load control from hoist, brake, hydraulic or power failure" |
| H-RH-044 | Electrical contact or arcing involving overhead power lines | **New canonical record** (ID kept) | H-RH-044 — "Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines" |
| H-RH-045 | Electrical exposure from an energized crane, load or rigging system | Consolidated into retained Package 004 record — retired | H-RH-044 — "Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines" |
| H-RH-046 | Uncontrolled load movement from wind or gusts | **New canonical record** (ID kept) | H-RH-046 — "Wind or gusts moving the load or reducing crane stability and capacity" |
| H-RH-047 | Reduced crane stability or capacity from wind loading | Consolidated into retained Package 004 record — retired | H-RH-046 — "Wind or gusts moving the load or reducing crane stability and capacity" |
| H-RH-048 | Lightning exposure during lifting operations | **New canonical record** (ID kept) | H-RH-048 — "Lightning strike exposure" |
| H-RH-049 | Reduced visibility of personnel, loads or obstructions | **New canonical record** (ID kept) | H-RH-049 — "Operator or signal person unable to see the load, personnel, landing area or obstructions" |
| H-RH-050 | Loss of communication between operator, signal person and rigging personnel | **New canonical record** (ID kept) | H-RH-050 — "Loss of communication, or conflicting or misunderstood signals, between the operator, signal person and riggers" |
| H-RH-051 | Conflicting or misunderstood lifting instructions | Consolidated into retained Package 004 record — retired | H-RH-050 — "Loss of communication, or conflicting or misunderstood signals, between the operator, signal person and riggers" |
| H-RH-052 | Unauthorized personnel entering the lifting or landing area | Consolidated into existing record, generalized by T-15 — retired | H-BT-014 — "Struck by, or caught between, a suspended or moving load" |
| H-RH-053 | Load collision with structures, scaffolding, utilities or adjacent operations | Consolidated into retained Package 004 record — retired | H-RH-038 — "Load, boom or crane colliding with structures, other equipment or adjacent operations" |
| H-RH-054 | Uncontrolled movement caused by snagged or obstructed loads | **New canonical record** (ID kept) | H-RH-054 — "Snagged or obstructed load moving unexpectedly" |
| H-RH-055 | Reduced traction or equipment stability from rain, mud, ice or surface contamination | Consolidated into retained Package 004 record — retired | H-RH-036 — "Lifting equipment unstable or out of control while traveling with a load, on slopes or on poor surfaces" |
| H-RH-056 | Unequal or changing load distribution during multiple-crane lifts | **New canonical record** (ID kept) | H-RH-056 — "Unequal or shifting load share between cranes, or uncontrolled transfer between lifting devices" |
| H-RH-057 | Uncontrolled load transfer between lifting devices | Consolidated into retained Package 004 record — retired | H-RH-056 — "Unequal or shifting load share between cranes, or uncontrolled transfer between lifting devices" |
| H-RH-058 | Sudden center-of-gravity changes during upending, tailing or rotation | Consolidated into retained Package 004 record — retired | H-RH-006 — "Load shifting, tipping or rotating from an unknown or changing center of gravity, including during tailing, upending or turning" |
| H-RH-059 | Load failure from inadequate temporary reinforcement or structural rigidity | **New canonical record** (ID kept) | H-RH-059 — "Load buckling, bending or breaking from inadequate stiffness or temporary bracing" |
| H-RH-060 | Failure of supporting structures used to suspend hoists or rigging | **New canonical record** (ID kept) | H-RH-060 — "Failure, displacement or unintended travel of the beam clamp, trolley, structure or anchorage supporting a hoist, winch or pulling device" |
| H-RH-061 | Uncontrolled movement from improper winch or pulling-device anchorage | Consolidated into retained Package 004 record — retired | H-RH-060 — "Failure, displacement or unintended travel of the beam clamp, trolley, structure or anchorage supporting a hoist, winch or pulling device" |
| H-RH-062 | Rope or cable failure from improper reeving, bending or sheave compatibility | **New canonical record** (ID kept) | H-RH-062 — "Rope, block or sheave failure from improper reeving, bending or block loading" |
| H-RH-063 | Load release following loss of vacuum or magnetic holding force | **New canonical record** (ID kept) | H-RH-063 — "Load released or slipping from a lifting clamp, vacuum lifter or lifting magnet" |
| H-RH-064 | Plate or beam slipping from an incorrectly applied lifting clamp | Consolidated into retained Package 004 record — retired | H-RH-063 — "Load released or slipping from a lifting clamp, vacuum lifter or lifting magnet" |
| H-RH-065 | Precast lifting insert or surrounding concrete failure | Consolidated into retained Package 004 record — retired | H-RH-010 — "Lifting point, lug, eye bolt or lifting insert failure from inadequate capacity, wrong loading direction or insufficient concrete strength" |
| H-RH-066 | Load displacement from unapproved forklift or telehandler lifting attachments | **New canonical record** (ID kept) | H-RH-066 — "Load falling or equipment tipping from an unapproved or misapplied forklift, telehandler or excavator lifting attachment" |
| H-RH-067 | Equipment overload from incorrect suspended-load configuration or attachment capacity | Consolidated into retained Package 004 record — retired | H-RH-032 — "Equipment overload from incorrect load weight, radius, configuration or attachment capacity" |
| H-RH-068 | Uncontrolled movement of a load during landing or rigging removal | Consolidated into existing record, generalized by T-19 — retired | H-BT-015 — "Load or structural member moving, tipping or collapsing when the rigging is slackened or released" |
| H-RH-069 | Load collapse from inadequate blocking, cribbing or temporary support | **New canonical record** (ID kept) | H-RH-069 — "Load shifting or collapsing off blocking, cribbing or temporary supports, or displaced cribbing striking personnel" |
| H-RH-070 | Premature rigging release before the load is adequately secured | Consolidated into existing record, generalized by T-19 — retired | H-BT-015 — "Load or structural member moving, tipping or collapsing when the rigging is slackened or released" |
| H-RH-071 | Uncontrolled movement from residual connections, attachments or process lines during equipment removal | **New canonical record** (ID kept) | H-RH-071 — "Load held or released unexpectedly by residual fasteners, connections, attachments or process lines during equipment removal" |
| H-RH-072 | Personnel struck by displaced blocking or cribbing under load | Consolidated into retained Package 004 record — retired | H-RH-069 — "Load shifting or collapsing off blocking, cribbing or temporary supports, or displaced cribbing striking personnel" |
| H-RH-073 | Failure of personnel lifting equipment or its supporting system | **New canonical record** (ID kept) | H-RH-073 — "Personnel platform, suspension system or supporting equipment failure" |
| H-RH-074 | Personnel trapped, suspended or stranded during personnel lifting operations | **New canonical record** (ID kept) | H-RH-074 — "Personnel trapped, stranded or suspended in a crane-suspended platform" |
| H-RH-075 | Load or rigging failure from improper use of a pulling device for overhead lifting | **New canonical record** (ID kept) | H-RH-075 — "Load falling from a pulling-only device used for overhead lifting" |
| H-RH-076 | *(added by Architect Response 001)* Multiple-lift rigging / christmas-treeing | **New canonical record** (ID kept) | H-RH-076 — "Multiple suspended members in a multiple lift colliding, falling or overloading the rigging assembly or an attachment point" |

## 3. Proposed text generalizations of approved records

Each generalization widens an approved record so the rigging exposure reuses it instead of duplicating it. Architect acceptance is required. The prior wording stays mapped to the same record, so JSAs saved under v1.4.1-p1 keep their controls.

| # | Record | Current wording (v1.4.1-p1) | Proposed wording | Absorbs |
|---|---|---|---|---|
| T-15 | H-BT-014 | Struck by or caught between suspended structural steel | Struck by, or caught between, a suspended or moving load | H-RH-001, H-RH-017, H-RH-019, H-RH-052 |
| T-16 | H-HW-037 | Rigging or lifting equipment weakened by heat or welding current | Rigging or lifting equipment weakened by heat, welding current, chemicals or environmental exposure | H-RH-015 |
| T-17 | H-BT-007 | Strain from applying force or from handling heavy torque, tensioning, drilling or fastening equipment | Strain from applying force or from handling heavy torque, tensioning, drilling, fastening or rigging equipment | H-RH-027 |
| T-18 | H-BT-002 | Cuts and punctures from sharp metal surfaces, burrs, swarf, pipe ends and flanges | Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges | H-RH-028 |
| T-19 | H-BT-015 | Structural member moving or collapsing when the hoisting line is released | Load or structural member moving, tipping or collapsing when the rigging is slackened or released | H-RH-068, H-RH-070 |

With T-15, C-000034 (connectors) and C-000035 (tag lines) on H-BT-014 become conditional on structural steel erection. C-000036 (signal person) keeps the approved Package 002 relationship for cutting a member that is rigged or suspended, so it is presented for structural steel erection **or** that cutting — for example "Torch cut rigged beam" (M-14). C-000037 on H-BT-015 becomes conditional on structural steel **erection**, and C-000472 on "not structural steel erection", so moving or landing steel in a shop or yard keeps the stable-support check — for example "Move steel beams in fab shop with overhead crane" (M-15). The new general controls apply otherwise (§4, §7.24). The prior wording of every generalized record stays an alias of the same ID, and saved or signed JSAs keep their original text (§7.23).

## 4. Retained records and control relationships

Relationship conditions are evaluated on the task description (Package 001–003 convention). "if …" conditions are proposed applicability rules (§7). r2.2 changes are marked *(r2.2)*; the finding numbers refer to Architect Response 003 (§13).

**H-BT-014 — Struck by, or caught between, a suspended or moving load** · *existing record*

- `C-000519` `[if an operation subject to MSHA requirements is established (§7.13) and the load may need steadying or guidance]` On operations subject to MSHA requirements, attach tag lines to suspended loads that may need steadying or guidance. *(r2.2: both conditions stated, F5)*
- `C-000533` `[if a mine, quarry, pit or plant is named that is not identified as construction or non-mining (§7.13), and MSHA applicability is not established]` Confirm whether MSHA requirements apply to this operation. Where they do, attach tag lines to suspended loads that may need steadying or guidance. *(r2.2, F5)*
- `C-000458` `[if an operation subject to MSHA requirements is not established]` Use tag lines or another load-control method where the load needs steadying or guidance and they can be used safely. *(r2.2: linked to the suspended-load exposure so ordinary lifts can offer load guidance before a tag line is named; never presented with C-000519, F5)*
- `C-000033` Stay out from under the suspended load *(existing)*
- `C-000034` `[if structural steel erection]` Only the connectors make the initial connection *(existing)*
- `C-000035` `[if structural steel erection]` Use tag lines; keep hands off the load except at the connection point *(existing)*
- `C-000036` `[if structural steel erection, or cutting a member that is rigged or suspended]` Keep direct communication with the signal person *(existing — r2.2: the approved P002 relationship for cutting rigged or suspended members is kept, F14)*
- `C-000545` `[if confirmed structural steel erection]` Stay out from under the suspended load. Only the connectors making the initial connection and the workers hooking or unhooking that load may be under it, on its planned route, and only when a qualified rigger rigged it, it is secured, and the hook latch is closed. *(round 2: the steel-erection exception, presented in place of C-000457)*
- `C-000457` `[if not confirmed structural steel erection]` Stay out of the load's fall zone. Go in only to hook, unhook or guide a stationary load, receive the load as it lands, or make the initial connection, and only when a qualified rigger rigged it, it is secured, and the hook latch is closed. During tilt-up or tilt-down, stay out unless you are assigned an essential part of the lift that can't be done from outside, and nobody goes directly under the load. Never go under a moving load. *(r2.2 wording, F2)*
- `C-000422` Establish the lift sequence, hoisting route, travel path and landing location before hoisting, using routes that keep the load away from people.
- `C-000469` Keep personnel out of blind spots and the load and equipment travel path, and do not resume movement until the area is clear.
- `C-000231` Set an exclusion zone around the movement and drop area, and keep everyone out of the line of fire *(existing)*
- `C-000461` Do not try to hold or stop a moving load with your body — let go and get clear.
- `C-000464` `[if a load is lifted or carried]` Control load swing and rotation throughout hoisting, travel and landing. *(r2.2: condition added, F8)*

**H-BT-015 — Load or structural member moving, tipping or collapsing when the rigging is slackened or released** · *existing record*

- `C-000037` `[if structural steel erection]` Do not release the load until the connection required for that member is made and stability is verified *(existing — r2.2: condition narrowed from "structural steel", F14)*
- `C-000032` `[if erection or fit-up]` Follow the erection plan sequence *(existing)*
- `C-000472` `[if not structural steel erection]` Before slackening the rigging, verify the load is on adequate supports, required connections or temporary supports are in place, and it cannot roll, tip, slide or collapse. *(r2.2: condition changed from "not structural steel", so steel handled in a shop or yard keeps the stable-support check, F14)*
- `C-000473` Release rigging tension gradually.
- `C-000474` Remove rigging without pulling it against the load, obstructions or unsecured material.

**H-RH-002 — Load falling from rigging, hardware or lifting-equipment failure**

- `C-000432` Have a competent person designated by the employer inspect slings and their attachments each day before use, inspect rigging before use on each shift and as needed during use, and remove defective rigging from service. *(r2.2 wording, F8)*
- `C-000433` Use only rigging with legible identification and rated capacity where required — do not use a sling that cannot be identified or whose rating cannot be read. *(r2.2 wording, F8)*
- `C-000434` Select rigging suited to the load weight, configuration, material and environmental conditions.
- `C-000436` Use compatible hooks, shackles, links and connecting hardware, connected and secured by manufacturer-approved methods.
- `C-000440` Verify hook latches and other retention devices work, and that shackle pins and threaded lifting accessories are fully engaged and secured.
- `C-000439` Do not knot, shorten or modify rigging by unapproved methods, and do not use makeshift lifting accessories.
- `C-000419` Determine the load weight before lifting, and include the rigging, lifting accessories and below-the-hook attachments in the total load on the equipment.
- `C-000423` `[if crane or hoist]` Confirm the load chart or rated capacity that applies to the actual equipment configuration and radius, and keep the total load within it.
- `C-000535` `[if a crane]` Confirm the crane's shift inspection is done before use, and don't run the crane with a defect that affects safe operation until it is fixed. *(r2.2, F8)*
- `C-000033` Stay out from under the suspended load *(existing)*
- `C-000427` Use riggers qualified for the rigging assigned to them.
- `C-000447` Verify spreader bars, lifting beams and other below-the-hook devices are rated and suitable for the configuration being used.

**H-RH-003 — Rigging overload from load weight, sling angle, hitch or unequal leg loading**

- `C-000419` Determine the load weight before lifting, and include the rigging, lifting accessories and below-the-hook attachments in the total load on the equipment.
- `C-000435` Determine sling capacity from the hitch and sling angle, and do not assume every leg carries an equal share of the load.
- `C-000434` Select rigging suited to the load weight, configuration, material and environmental conditions.
- `C-000420` Identify the load's center of gravity, including how it changes as the load is rotated, tailed or upended, and rig to keep the load balanced.

**H-RH-006 — Load shifting, tipping or rotating from an unknown or changing center of gravity, including during tailing, upending or turning**

- `C-000420` Identify the load's center of gravity, including how it changes as the load is rotated, tailed or upended, and rig to keep the load balanced.
- `C-000445` `[if an assembly is lifted]` Secure or remove loose components before lifting an assembly. *(r2.2: linked to the balance exposure, so internal load shift is kept when nothing can fall out of the assembly — H-RH-013, F11)*
- `C-000442` Take up slack gradually, then stop and verify the slings are seated and the load is balanced before continuing the lift.
- `C-000455` Raise the load a few inches and hold it to check the balance, the rigging and that the brakes hold before the full lift. *(field-level trim, §16: brake-test thresholds and repetition stay out of the JSA)*
- `C-000487` `[if more than one lifting device]` Determine each lifting device's share of the load at every stage of the lift — including changes in center of gravity, radius and orientation — and keep each within its capacity.
- `C-000426` Stop and reassess when the load, equipment configuration, operating conditions or load behavior differ from the plan.

**H-RH-007 — Load slipping, or rigging disengaging, as the load changes orientation, is landed or the rigging slackens**

- `C-000443` Rig so that slings and lifting accessories cannot slip or disengage as the load changes orientation, is landed or the rigging slackens.
- `C-000444` Use a hitch configuration that keeps the load from slipping out of the rigging.
- `C-000440` Verify hook latches and other retention devices work, and that shackle pins and threaded lifting accessories are fully engaged and secured.
- `C-000442` Take up slack gradually, then stop and verify the slings are seated and the load is balanced before continuing the lift.

**H-RH-008 — Sling cut or damaged by sharp edges, abrasion or inadequate bearing surfaces**

- `C-000438` Protect slings from sharp edges and damaging bearing surfaces with suitable softeners or edge protection.
- `C-000441` `[if synthetic slings]` Protect synthetic slings from chemicals and temperatures they are not rated for. *(r2.2: linked here so an ordinary synthetic-sling lift offers it without a heat or chemical cue)*
- `C-000432` Have a competent person designated by the employer inspect slings and their attachments each day before use, inspect rigging before use on each shift and as needed during use, and remove defective rigging from service.
- `C-000434` Select rigging suited to the load weight, configuration, material and environmental conditions.
- `C-000446` Do not twist, kink or bend slings or rigging hardware in ways they are not designed for.
- `C-000475` Inspect and store rigging after use so it is protected from damage.

**H-RH-010 — Lifting point, lug, eye bolt or lifting insert failure from inadequate capacity, wrong loading direction or insufficient concrete strength**

- `C-000421` Use lifting points designed or approved for the intended load, configuration and loading direction.
- `C-000437` Load hooks, shackles, hoists and other lifting hardware only in the directions they are designed and rated for. *(r2.2 wording, F8)*
- `C-000440` Verify hook latches and other retention devices work, and that shackle pins and threaded lifting accessories are fully engaged and secured.
- `C-000498` `[if precast or concrete lifting inserts]` Before lifting precast, verify the lifting inserts, compatible lifting hardware and required concrete strength.
- `C-000540` `[if corrosion, heat, chemical or other damage to the load or its lifting points is named]` Check the load's lifting points and the load itself for corrosion, heat, chemical or other damage that could weaken them before lifting. *(r2.2: load-material weakening from H-RH-015, routed apart from rigging weakening, F11)*

**H-RH-011 — Shock loading from sudden movement, snagging or abrupt release**

- `C-000456` Move the load smoothly — avoid sudden starts, stops and other shock loading.
- `C-000442` Take up slack gradually, then stop and verify the slings are seated and the load is balanced before continuing the lift.
- `C-000463` Stop if the load snags, is obstructed or meets unexpected resistance, and find and correct the cause before continuing.

**H-RH-016 — Hands or fingers caught between rigging, hardware and the load**

- `C-000512` Keep hands and fingers out from between slings, hardware and the load while attaching and tensioning rigging.
- `C-000471` Keep hands and feet out from under and beside the load at the landing — use push-pull or other positioning tools.

**H-RH-018 — Hands or feet caught between the load and its landing surface or supports**

- `C-000471` Keep hands and feet out from under and beside the load at the landing — use push-pull or other positioning tools.
- `C-000470` Prepare a stable landing area with suitable blocking, cribbing or dunnage before moving the load into position.
- `C-000457` `[if not confirmed structural steel erection]` Stay out of the load's fall zone … (r2.2 wording above — only the workers needed to receive the load enter as it is landed)
- `C-000545` `[if confirmed structural steel erection]` Stay out from under the suspended load … (steel-erection exception; wording on H-BT-014; replaces C-000457 — §7.19)
- `C-000473` Release rigging tension gradually.

**H-RH-020 — Struck or caught by the crane's rotating superstructure, counterweight or other moving crane components**

- `C-000454` `[if a crane, or other equipment whose rotation, swing or counterweight is named]` Barricade the swing area of the rotating superstructure and counterweight, and keep personnel out of it. *(r2.2: condition added, F10)*
- `C-000469` Keep personnel out of blind spots and the load and equipment travel path, and do not resume movement until the area is clear.

**H-RH-022 — Entangled in, or pulled off balance by, tag lines, ropes or a moving load**

- `C-000459` Never wrap a tag line around your hand, wrist or body.
- `C-000520` Position tag-line handlers clear of the fall zone, pinch points and the load's path, where they can let go if the load moves unexpectedly.
- `C-000461` Do not try to hold or stop a moving load with your body — let go and get clear.
- `C-000458` `[if an operation subject to MSHA requirements is not established]` Use tag lines or another load-control method where the load needs steadying or guidance and they can be used safely. *(r2.2: not presented where C-000519 applies, so it is never offered as an alternative to a required tag line, F5)*
- `C-000519` `[if an operation subject to MSHA requirements is established and the load may need steadying or guidance]` On operations subject to MSHA requirements, attach tag lines to suspended loads that may need steadying or guidance. *(r2.2, F5)*
- `C-000516` `[if tag lines are used near identified power lines]` Use non-conductive tag lines where tag lines are used near power lines.

**H-RH-023 — Struck by tensioned rigging, rope or a pulling device releasing its energy**

Presented when the task establishes stored tension (§7.25, round 2): an active pull, a tensioned line, or releasing rigging or a pulling device that still carries the load. Unhooking slack rigging from a landed load does not establish it.


- `C-000460` Keep everyone out of the line of pull and the recoil or release path of tensioned rigging, ropes and hoists.
- `C-000473` Release rigging tension gradually.
- `C-000463` Stop if the load snags, is obstructed or meets unexpected resistance, and find and correct the cause before continuing.

**H-RH-029 — Crane or lifting equipment overturning from overload, inadequate support, improper set-up or loss of stability**

- `C-000423` Confirm the load chart or rated capacity that applies to the actual equipment configuration and radius, and keep the total load within it.
- `C-000448` Verify the ground can support the equipment and its outrigger, track or wheel loads, and reassess after rain or other changes in site conditions.
- `C-000451` `[if a mobile crane, or outriggers or stabilizers are named]` Set outriggers or stabilizers and level the equipment as the load chart and manufacturer require. *(r2.2: condition added, F10)*
- `C-000453` `[if a crane]` Verify the counterweight, boom, jib and reeving configuration matches the lift plan and load chart before lifting. *(r2.2: condition added, F10)*
- `C-000450` Use outrigger mats, cribbing or other supporting materials where the ground conditions or the manufacturer require them.
- `C-000428` Use operators who meet the training, qualification and certification requirements for the specific equipment.
- `C-000535` `[if a crane]` Confirm the crane's shift inspection is done before use, and don't run the crane with a defect that affects safe operation until it is fixed. *(r2.2, F8)*

**H-RH-030 — Outrigger, track or support failure from inadequate ground bearing, voids, vaults, utilities or nearby excavations**

- `C-000448` Verify the ground can support the equipment and its outrigger, track or wheel loads, and reassess after rain or other changes in site conditions.
- `C-000449` Identify underground utilities, voids, vaults, tanks, recently disturbed ground and nearby excavations beneath and around the set-up area before setting up.
- `C-000450` Use outrigger mats, cribbing or other supporting materials where the ground conditions or the manufacturer require them.
- `C-000452` `[if near an excavation]` Keep the equipment back from excavation edges and unstable ground by a distance set from the assessed conditions.

H-RH-030 is presented for a mobile crane, or when outriggers, stabilizers, tracks, ground conditions, an excavation, a vault or a void are named (§7.4, r2.2).

**H-RH-032 — Equipment overload from incorrect load weight, radius, configuration or attachment capacity**

- `C-000419` Determine the load weight before lifting, and include the rigging, lifting accessories and below-the-hook attachments in the total load on the equipment.
- `C-000423` Confirm the load chart or rated capacity that applies to the actual equipment configuration and radius, and keep the total load within it.
- `C-000453` `[if a crane]` Verify the counterweight, boom, jib and reeving configuration matches the lift plan and load chart before lifting.
- `C-000499` `[if forklift, telehandler or excavator]` Lift a suspended load with a forklift, telehandler or excavator only with an attachment or lifting point approved for that equipment, using the capacity information for that configuration — standard fork or bucket capacity does not apply.
- `C-000425` `[if critical or complex lift]` Confirm the lift classification, lift-plan and approval requirements that apply — regulatory, manufacturer, project or client — and have any required plan approved before lifting.
- `C-000430` `[if critical or complex lift, other than a multiple-crane lift]` Assign lift supervision suited to the complexity of the operation, meeting any applicable regulatory, project or client Lift Director requirement. *(r2.2: relationship made explicit for A-50; multiple-crane lifts take C-000534)*

**H-RH-035 — Side loading of the boom, hook, hoist or lifting hardware**

- `C-000437` Load hooks, shackles, hoists and other lifting hardware only in the directions they are designed and rated for.
- `C-000537` `[if crane]` Do not drag a load or pull it sideways with the crane. *(r2.2: no manufacturer-approval exception, F8)*
- `C-000462` Keep the load and rigging clear of structures, scaffolding and utilities along the travel path.

**H-RH-036 — Lifting equipment unstable or out of control while traveling with a load, on slopes or on poor surfaces**

- `C-000485` `[if traveling with a load]` Travel with a suspended load only where the manufacturer allows it, using the travel or pick-and-carry capacity for that configuration. *(r2.2: condition added; not presented for an unloaded move, F8)*
- `C-000486` Check the travel route for slope, ground support and overhead clearance, and keep the load position and travel speed within the manufacturer's limits.
- `C-000464` `[if traveling with a load]` Control load swing and rotation throughout hoisting, travel and landing. *(r2.2: condition added, F8)*
- `C-000469` Keep personnel out of blind spots and the load and equipment travel path, and do not resume movement until the area is clear.
- `C-000429` Use a qualified signal person when the operator cannot see the load, the landing area or the travel path, when the operator or the person handling the load calls for one because of a site-specific concern, or when site rules require one. A travel or power-line spotter does not replace a required signal person. *(r2.2 wording, F6)*

**H-RH-038 — Load, boom or crane colliding with structures, other equipment or adjacent operations**

- `C-000462` Keep the load and rigging clear of structures, scaffolding and utilities along the travel path.
- `C-000424` Identify adjacent operations that could interfere with the lift, and coordinate with the affected crews.
- `C-000422` Establish the lift sequence, hoisting route, travel path and landing location before hoisting, using routes that keep the load away from people.
- `C-000429` `[if the operator cannot see the load path, or a signal person is called for]` (r2.2 wording above)
- `C-000484` Maintain lighting and visibility, and stop movement when the operator or signal person cannot see or monitor the operation.

**H-RH-039 — Boom, jib, counterweight or outrigger components moving, falling or becoming unstable during crane assembly or disassembly**

- `C-000513` Assemble and disassemble the crane by the manufacturer's procedure, or by a qualified employer procedure where permitted that does not go against a manufacturer prohibition, under an assembly/disassembly director who meets the competent- and qualified-person requirements. *(r2.2 wording, F9)*
- `C-000514` Before removing boom or jib pins, block or support the sections, and keep everyone out from under them and out of their path if they move.
- `C-000453` Verify the counterweight, boom, jib and reeving configuration matches the lift plan and load chart before lifting.
- `C-000454` Barricade the swing area of the rotating superstructure and counterweight, and keep personnel out of it.

**H-RH-041 — Two-blocking — the load block contacting the boom tip or upper boom components**

- `C-000515` `[if a crane that has, or is required to have, an anti-two-block device]` Verify the anti-two-block device works before use. Watching the block does not replace a required device. *(r2.2 wording and condition, F9)*
- `C-000539` `[if an overhead crane or hoist]` Stop the hook before it reaches the top. Never use the upper-limit switch as a normal stop. *(field-level trim, §16: limit-test timing and procedure stay with the equipment's inspection)*

**H-RH-042 — Uncontrolled load descent or loss of load control from hoist, brake, hydraulic or power failure**

- `C-000455` Raise the load a few inches and hold it to check the balance, the rigging and that the brakes hold before the full lift.
- `C-000491` `[if hoist]` Inspect the hoist's hooks, chain or rope, brake and attachment points before use. *(field-level trim, §16)*
- `C-000535` `[if a crane]` Confirm the crane's shift inspection is done before use, and don't run the crane with a defect that affects safe operation until it is fixed. *(r2.2, F8)*
- `C-000457` `[if not confirmed structural steel erection]` Stay out of the load's fall zone … (r2.2 wording above)
- `C-000545` `[if confirmed structural steel erection]` Stay out from under the suspended load … (steel-erection exception; wording on H-BT-014; replaces C-000457 — §7.19)

**H-RH-044 — Electrical contact or arcing from overhead power lines to the crane, load, rigging or tag lines**

Assessment (presented *Conditional* for mobile, boom-type and tower crane operations, and for other equipment that can reach overhead lines, §7.5):

- `C-000476` Before setting up, lifting or traveling, identify overhead power lines and other electrical sources within reach of the boom, load, rigging and tag lines at their full range of movement and along the travel route. If the work zone or a line's status is uncertain, stop and verify before proceeding. *(r2.2 wording: stop-and-verify and route, F1)*

Confirmed exposure (presented when overhead power lines are identified — H-RH-044 *Explicit*, first):

- `C-000477` `[if overhead power lines are identified]` Keep the equipment, load, rigging and tag lines outside the minimum approach distance for the line voltage. *(r2.2 wording: the boundary and protective measures move to C-000529, F1)*
- `C-000529` `[if a crane operation and the assessment shows any part of the equipment, load or rigging could get within the required clearance of an identified line]` Before lifting near the power line, brief the crew, set a visible boundary such as a warning line or barricade, and add at least one more protection such as a proximity alarm, range limiter, insulating link or dedicated spotter. If the operator can't see the boundary, also use a dedicated spotter who stays in contact with the operator; that spotter is in addition to the other protection. *(r2.2, F1)*
- `C-000478` `[if overhead power lines are identified]` Treat every line as energized until the utility owner or operator confirms it is de-energized and it is visibly grounded at the worksite. *(r2.2 wording, F1)*
- `C-000479` `[if overhead power lines are identified]` Stop if the required clearance cannot be maintained.
- `C-000480` `[if overhead power lines are identified]` Establish an emergency response for electrical contact, and keep everyone away from equipment, loads and rigging that may be energized.
- `C-000516` `[if tag lines are used near identified power lines]` Use non-conductive tag lines where tag lines are used near power lines.

Unloaded travel (presented instead of the lifting controls when the equipment travels without a load — §7.5):

- `C-000530` `[if equipment travels without a load near an identified power line]` Before moving the equipment without a load near the power line, confirm the route, the clearance it needs and whether the move needs a dedicated spotter. If a spotter is needed, don't move without one in constant contact with the operator. If you can't confirm the clearance, stop. At night or in poor visibility, don't move until the line is located and the route is checked. *(r2.2, F1)*

**H-RH-046 — Wind or gusts moving the load or reducing crane stability and capacity**

- `C-000481` Evaluate wind and gusts against the manufacturer's limits and the load's surface area — no single wind-speed limit fits every crane and load.
- `C-000482` Monitor the weather and stop lifting when conditions prevent safe control of the load.
- `C-000458` `[if an operation subject to MSHA requirements is not established]` Use tag lines or another load-control method where the load needs steadying or guidance and they can be used safely.
- `C-000519` `[if an operation subject to MSHA requirements is established and the load may need steadying or guidance]` On operations subject to MSHA requirements, attach tag lines to suspended loads that may need steadying or guidance. *(r2.2: both conditions stated, F5)*
- `C-000533` `[if a mine, quarry, pit or plant is named that is not identified as construction or non-mining (§7.13), and MSHA applicability is not established]` Confirm whether MSHA requirements apply to this operation. Where they do, attach tag lines to suspended loads that may need steadying or guidance. *(r2.2, F5)*
- `C-000464` Control load swing and rotation throughout hoisting, travel and landing.

**H-RH-048 — Lightning strike exposure**

- `C-000483` Follow the applicable lightning suspension and resumption procedure.
- `C-000482` Monitor the weather and stop lifting when conditions prevent safe control of the load.

**H-RH-049 — Operator or signal person unable to see the load, personnel, landing area or obstructions**

- `C-000429` Use a qualified signal person when the operator cannot see the load, the landing area or the travel path, when the operator or the person handling the load calls for one because of a site-specific concern, or when site rules require one. A travel or power-line spotter does not replace a required signal person. *(r2.2 wording, F6)*
- `C-000484` Maintain lighting and visibility, and stop movement when the operator or signal person cannot see or monitor the operation.
- `C-000465` Use standard hand signals or an agreed communication method suited to the operation, and confirm radios work before lifting where they are used.

**H-RH-050 — Loss of communication, or conflicting or misunderstood signals, between the operator, signal person and riggers**

- `C-000465` Use standard hand signals or an agreed communication method suited to the operation, and confirm radios work before lifting where they are used.
- `C-000466` Maintain communication with the operator throughout the lift. If communication is lost, stop, and do not restart until a proper signal is given and understood. *(r2.2 wording, F6)*
- `C-000467` The operator obeys a stop or emergency-stop signal from anyone.
- `C-000468` Have one designated person give the operator signals at a time — anyone may still give a stop signal. *(r2.2 wording, F6)*
- `C-000431` Review the lift plan, roles, signals and stop-work responsibilities with everyone involved before the lift begins. *(r2.2: duplicate link removed, F6)*

**H-RH-054 — Snagged or obstructed load moving unexpectedly**

- `C-000463` Stop if the load snags, is obstructed or meets unexpected resistance, and find and correct the cause before continuing.
- `C-000456` Move the load smoothly — avoid sudden starts, stops and other shock loading.
- `C-000460` Keep everyone out of the line of pull and the recoil or release path of tensioned rigging, ropes and hoists.

**H-RH-056 — Unequal or shifting load share between cranes, or uncontrolled transfer between lifting devices**

All paths (multiple-crane lifts and hoist-to-hoist transfers):

- `C-000487` Determine each lifting device's share of the load at every stage of the lift — including changes in center of gravity, radius and orientation — and keep each within its capacity.
- `C-000488` Do not release one lifting device until the receiving device is verified to be supporting the load safely, and prevent unplanned load transfer between devices.
- `C-000468` Have one designated person give the operator signals at a time — anyone may still give a stop signal.
- `C-000426` Stop and reassess when the load, equipment configuration, operating conditions or load behavior differ from the plan.

Multiple-crane or derrick lifts *(r2.2, F7)*:

- `C-000534` `[if more than one crane or derrick supports the load]` For a lift with more than one crane or derrick, have a qualified person develop the lift plan, with an engineer where that person determines one is needed, and have the lift directed by a lift director who is both a competent and a qualified person, or a competent person assisted by one or more qualified persons, and who reviews the plan in a meeting with everyone involved before the lift.
- `C-000425` `[if more than one crane or derrick supports the load]` Confirm the lift classification, lift-plan and approval requirements that apply — regulatory, manufacturer, project or client — and have any required plan approved before lifting.

Hoist-to-hoist transfers and other multi-device lifts without cranes or derricks:

- `C-000430` `[if no crane or derrick]` Assign lift supervision suited to the complexity of the operation, meeting any applicable regulatory, project or client Lift Director requirement. *(r2.2: no longer presented for multiple-crane lifts, where C-000534 applies, F7)*

**H-RH-059 — Load buckling, bending or breaking from inadequate stiffness or temporary bracing**

- `C-000517` Verify long, flexible or partially assembled loads have the temporary bracing or lifting arrangement needed to keep them from buckling or breaking during the lift.
- `C-000447` `[if spreader bar or lifting beam]` Verify spreader bars, lifting beams and other below-the-hook devices are rated and suitable for the configuration being used.
- `C-000540` `[if corrosion, heat, chemical or other damage to the load is named]` Check the load's lifting points and the load itself for corrosion, heat, chemical or other damage that could weaken them before lifting. *(r2.2, F11)*

**H-RH-060 — Failure, displacement or unintended travel of the beam clamp, trolley, structure or anchorage supporting a hoist, winch or pulling device**

- `C-000489` Verify the beam, structure or anchorage supporting a hoist, trolley or pulling device can carry the anticipated load in the direction it will be loaded.
- `C-000346` `[if installing a beam clamp or trolley to support a hoist]` Use only anchors approved for fall protection, suspended access or lifting, as the application requires — never an ordinary construction anchor without that approval *(existing — r2.2: carried forward from H-DF-026, F15)*
- `C-000406` `[if beam clamp or trolley]` Select a rated clamp or trolley compatible with the beam dimensions and intended application. Install and secure it according to the manufacturer's instructions to prevent unintended movement or disengagement while allowing designed travel where applicable. Keep fingers clear of jaws and pinch points during positioning and adjustment *(existing)*
- `C-000407` `[if beam clamp]` Inspect the clamp before each use for damage, deformation, worn jaws, missing or damaged locking parts and illegible markings, and remove any defective clamp from service *(existing — r2.2: clamps only; trolleys take C-000544, F15)*
- `C-000544` `[if trolley]` Inspect the beam trolley before each use — wheels, side plates, axles, load bar, end stops and markings — and remove a defective trolley from service. *(r2.2, F15)*
- `C-000403` `[if using an existing beam clamp or trolley]` Before using an existing anchor, confirm it is approved and identified for the application, and inspect it for damage, corrosion, deformation or movement *(existing — r2.2: carried forward from H-DF-026, F15)*
- `C-000404` `[if using an existing beam clamp or trolley]` Remove from service any anchor that is damaged, has arrested a fall or cannot be verified, until a qualified person evaluates it *(existing — r2.2: carried forward from H-DF-026, F15)*
- `C-000437` Load hooks, shackles, hoists and other lifting hardware only in the directions they are designed and rated for.
- `C-000521` `[if trolley or monorail]` Verify end stops or other end-of-travel protection keep the trolley or hoist from running off the beam.
- `C-000491` `[if a chain hoist, lever hoist or other hoist is installed or used]` Inspect the hoist's hooks, chain or rope, brake and attachment points before use. *(r2.2: linked here for hoist installation and use, F12)*
- `C-000490` Use a hoist or pulling device rated and approved for the operation — never use equipment intended only for pulling to suspend a load overhead.
- `C-000492` Keep the load chain or rope straight and correctly seated — not twisted, kinked or wrapped around the load.
- `C-000493` Do not extend a hoist's operating handle or add force beyond what the manufacturer permits.
- `C-000494` Do not use a hoist's load chain as a sling unless the hoist is designed for it.

**H-RH-062 — Rope, block or sheave failure from improper reeving, bending or block loading**

- `C-000518` Use blocks and sheaves sized for the rope, reeve them as the manufacturer or lift plan requires, and account for the higher load on a snatch block's anchorage.
- `C-000432` Have a competent person designated by the employer inspect slings and their attachments each day before use, inspect rigging before use on each shift and as needed during use, and remove defective rigging from service.

H-RH-062 is also presented on a pulling task that names a snatch block, reeving or a sheave, without adding suspended-load records to a horizontal pull (§7.6, r2.2, F12).

**H-RH-063 — Load released or slipping from a lifting clamp, vacuum lifter or lifting magnet**

- `C-000495` `[if lifting clamp]` Use a lifting clamp or attachment designed for the material, thickness, dimensions, load range and lifting orientation — a vertical lifting clamp is not a horizontal one.
- `C-000496` `[if lifting clamp]` Install and lock the lifting clamp or attachment by the manufacturer's instructions, on a surface condition compatible with its grip.
- `C-000407` `[if lifting clamp]` Inspect the clamp before each use for damage, deformation, worn jaws, missing or damaged locking parts and illegible markings, and remove any defective clamp from service *(existing)*
- `C-000497` `[if vacuum or magnetic lifter]` Verify a vacuum or magnetic lifter is rated for the load, material and surface condition, and keep everyone clear in case vacuum, power or holding force is lost.
- `C-000443` Rig so that slings and lifting accessories cannot slip or disengage as the load changes orientation, is landed or the rigging slackens.
- `C-000457` `[if not confirmed structural steel erection]` Stay out of the load's fall zone … (r2.2 wording above)
- `C-000545` `[if confirmed structural steel erection]` Stay out from under the suspended load … (steel-erection exception; wording on H-BT-014; replaces C-000457 — §7.19)

**H-RH-066 — Load falling or equipment tipping from an unapproved or misapplied forklift, telehandler or excavator lifting attachment**

- `C-000499` Lift a suspended load with a forklift, telehandler or excavator only with an attachment or lifting point approved for that equipment, using the capacity information for that configuration — standard fork or bucket capacity does not apply.
- `C-000500` Follow the equipment's restrictions on boom extension, load position and travel with a suspended load.
- `C-000547` `[if a forklift or telehandler lifts a suspended load]` Never wrap, choke or hang slings, straps, chains or other rigging on or around the forks. Attach rigging only to the lifting lug or approved lifting attachment. *(round 2 — PO rule, December 20, 2026)*
- `C-000443` Rig so that slings and lifting accessories cannot slip or disengage as the load changes orientation, is landed or the rigging slackens.
- `C-000485` `[if traveling with the load]` Travel with a suspended load only where the manufacturer allows it, using the travel or pick-and-carry capacity for that configuration.

Recognizing a forklift, telehandler or excavator lift does not bring in the mobile-crane outrigger, counterweight or swing-area controls unless the task names that configuration (§7.4, r2.2, F10). H-RH-029 (stability) and the H-RH-044 assessment stay.

**H-RH-069 — Load shifting or collapsing off blocking, cribbing or temporary supports, or displaced cribbing striking personnel**

- `C-000470` Prepare a stable landing area with suitable blocking, cribbing or dunnage before moving the load into position.
- `C-000472` `[if not structural steel erection]` Before slackening the rigging, verify the load is on adequate supports, required connections or temporary supports are in place, and it cannot roll, tip, slide or collapse. *(r2.2: same condition as on H-BT-015; erection takes C-000037)*
- `C-000471` Keep hands and feet out from under and beside the load at the landing — use push-pull or other positioning tools.

**H-RH-071 — Load held or released unexpectedly by residual fasteners, connections, attachments or process lines during equipment removal**

- `C-000501` Verify the equipment is disconnected from fasteners, structural attachments and utilities, and is free, before applying lifting force.
- `C-000503` Support the equipment with the rigging or temporary supports before removing load-bearing fasteners or connections.
- `C-000502` Identify residual contents that add weight or shift the center of gravity.
- `C-000242` `[if a process system, or electrical, hydraulic, pneumatic or stored mechanical energy in the equipment being removed]` Follow the approved isolation and energy-control procedure, and verify the safe state before work *(existing — r2.2: no longer gated on process context alone, F13)*
- `C-000243` `[if process system]` Control residual pressure, temperature and chemical exposure before opening or heating the system *(existing)*

**H-RH-073 — Personnel platform, suspension system or supporting equipment failure**

- `C-000504` `[if the personnel lift is not for covered steel erection work]` Hoist personnel by crane only when the employer has determined that conventional access — ladder, stairway, scaffold, aerial lift or personnel hoist — would be more hazardous or is not possible. *(r2.2 wording and condition, F4)*
- `C-000528` `[if the personnel lift is for covered structural steel erection work]` For steel erection, the exception removes only the conventional-access restriction — the personnel platform, equipment, inspection, testing and operating safeguards still apply, and recognizing the task does not authorize the lift. *(r2.2 wording and condition, F4)*
- `C-000532` `[if the jurisdiction, task scope or method governing the personnel lift is unclear]` If the requirements that govern this personnel lift — jurisdiction, task scope or method — are unclear, confirm them before anyone is hoisted. *(r2.2, F4)*
- `C-000505` Use a personnel platform and suspension system designed for hoisting personnel and suited to the equipment.
- `C-000507` **— withheld pending validation (Architect Response 001)** — not in any selectable path
- `C-000506` **— withheld pending validation (Architect Response 001)** — not in any selectable path

**H-RH-074 — Personnel trapped, stranded or suspended in a crane-suspended platform**

- `C-000511`, `C-000509`, `C-000508`, `C-000510` **— withheld pending validation (Architect Response 001)** — not in any selectable path, including Show More, search and saved-JSA reopening
- `C-000457` `[if not confirmed structural steel erection]` Stay out of the load's fall zone … (r2.2 wording above)
- `C-000545` `[if confirmed structural steel erection]` Stay out from under the suspended load … (steel-erection exception; wording on H-BT-014; replaces C-000457 — §7.19)
- `C-000466` Maintain communication with the operator throughout the lift. If communication is lost, stop, and do not restart until a proper signal is given and understood.

**H-RH-075 — Load falling from a pulling-only device used for overhead lifting**

- `C-000490` Use a hoist or pulling device rated and approved for the operation — never use equipment intended only for pulling to suspend a load overhead.
- `C-000489` Verify the beam, structure or anchorage supporting a hoist, trolley or pulling device can carry the anticipated load in the direction it will be loaded.

**H-RH-076 — Multiple suspended members in a multiple lift colliding, falling or overloading the rigging assembly or an attachment point**

Confirmed structural steel erection (§7.17) — the verified steel-erection requirements, with their numbers:

- `C-000522` `[if confirmed structural steel erection]` Perform a multiple lift only with a multiple-lift rigging assembly, only for beams and similar structural members, only where the crane manufacturer permits it, and with no more than five members per lift.
- `C-000523` `[if confirmed structural steel erection]` Use a multiple-lift rigging assembly certified by the manufacturer or a qualified rigger, based on the manufacturer's specifications with a 5 to 1 safety factor for all components. Keep each attachment point within its own certified rating, and the total load within both the assembly rating and the crane's rated capacity. *(r2.2 wording, F3)*
- `C-000524` `[if confirmed structural steel erection]` Only personnel trained in multiple-lift procedures take part in a multiple lift.
- `C-000525` `[if confirmed structural steel erection]` Rig each member at its center of gravity so it hangs reasonably level, rig from the top down, and rig the members at least 7 feet apart.
- `C-000526` `[if confirmed structural steel erection]` Set the members from the bottom up in the planned sequence, keeping connectors clear of the remaining suspended members.
- `C-000527` `[if confirmed structural steel erection]` Use controlled load lowering whenever the load is over the connectors.
- `C-000037` `[if confirmed structural steel erection]` Do not release the load until the connection required for that member is made and stability is verified *(existing)*
- `C-000545` `[if confirmed structural steel erection]` Stay out from under the suspended load. Only the connectors making the initial connection and the workers hooking or unhooking that load may be under it, on its planned route, and only when a qualified rigger rigged it, it is secured, and the hook latch is closed.
- `C-000031` `[if confirmed structural steel erection]` Leave temporary bolts, bracing and guying in place until removal is authorized under the erection sequence and stability requirements *(existing)*

Not confirmed structural steel erection — jurisdiction unknown, an operation subject to MSHA requirements, or members other than steel beams (§7.17, r2.2, F3):

- `C-000457` `[if not confirmed structural steel erection]` Stay out of the load's fall zone … (r2.2 wording above)
- `C-000531` `[if not confirmed structural steel erection]` Before a multiple lift that is not confirmed structural steel erection, confirm the requirements that apply, the crane and rigging manufacturers' approval and the lift plan, and do not proceed until they are confirmed. *(r2.2, F3 — replaces the r2.1 MSHA non-numeric variants, which are withdrawn)*

All multiple lifts:

- `C-000419` Determine the load weight before lifting, and include the rigging, lifting accessories and below-the-hook attachments in the total load on the equipment.

**H-BT-018 — Dropped tools, equipment, hardware or materials striking personnel below** · *existing record*

- `C-000445` `[p4: if an assembly is lifted]` Secure or remove loose components before lifting an assembly.

**H-HW-037 — Rigging or lifting equipment weakened by heat, welding current, chemicals or environmental exposure** · *existing record*

- `C-000441` `[p4: if synthetic slings]` Protect synthetic slings from chemicals and temperatures they are not rated for.
- `C-000541` `[p4: if wire rope, chain or metal rigging hardware and a chemical, corrosive, heat or environmental exposure is named]` Protect wire rope, chain and metal rigging hardware from chemicals, heat and environmental exposure beyond the manufacturer's limits, and remove damaged rigging from service. *(r2.2, F11)*
- The existing welding-current and slag controls on H-HW-037 (C-000158, C-000247, C-000248) keep their approved hot-work cues. A chemical or environmental cue alone does not present them *(r2.2, F11)*.

**H-BT-007 — Strain from applying force or from handling heavy torque, tensioning, drilling, fastening or rigging equipment** · *existing record*

- `C-000542` `[p4: if rigging is handled]` Move heavy slings, shackles, spreader bars and other rigging with help or a mechanical aid. *(r2.2, F11)*
- The existing wrench, drilling and fastening controls on H-BT-007 (for example C-000017, C-000019, C-000378, C-000379) keep their own cues and are not presented by a rigging cue alone *(r2.2, F11)*.

**H-BT-002 — Cuts and punctures from sharp metal surfaces, burrs, swarf, broken wire-rope strands, pipe ends and flanges** · *existing record*

- `C-000543` `[p4: if wire rope]` Wear cut-resistant gloves when handling wire rope, and keep hands off broken wires. *(r2.2, F11 — removal of rope with broken wires is C-000432)*
- The existing deburring, drilling and swarf controls on H-BT-002 (for example C-000005, C-000278, C-000286) keep their own cues and are not presented by a wire-rope cue alone *(r2.2, F11)*.

## 5. Proposed canonical controls

| Proposed ID | Control (user-facing) | Candidate §5 lines | Basis |
|---|---|---|---|
| C-000419 | Determine the load weight before lifting, and include the rigging, lifting accessories and below-the-hook attachments in the total load on the equipment. | 1, 2 | R; M |
| C-000420 | Identify the load's center of gravity, including how it changes as the load is rotated, tailed or upended, and rig to keep the load balanced. | 3, 39 | BP; C |
| C-000421 | Use lifting points designed or approved for the intended load, configuration and loading direction. | 4, 35 | M; C |
| C-000422 | Establish the lift sequence, hoisting route, travel path and landing location before hoisting, using routes that keep the load away from people. | 5 | R (1926.1425(a), verified); BP |
| C-000423 | Confirm the load chart or rated capacity that applies to the actual equipment configuration and radius, and keep the total load within it. | 6, 49, 51 | R; M |
| C-000424 | Identify adjacent operations that could interfere with the lift, and coordinate with the affected crews. | 8, 76 | BP |
| C-000425 | Confirm the lift classification, lift-plan and approval requirements that apply — regulatory, manufacturer, project or client — and have any required plan approved before lifting. | 10, 114 | R; M; project (SIL PO Decision 007 — no Adena-specific threshold) |
| C-000426 | Stop and reassess when the load, equipment configuration, operating conditions or load behavior differ from the plan. | 11, 120 | BP |
| C-000427 | Use riggers qualified for the rigging assigned to them. | 12 | R (1926.1425(c)(3), 1926.753(c)(2), verified) |
| C-000428 | Use operators who meet the training, qualification and certification requirements for the specific equipment. | 13 | R (1926.1427, not verified in this review) |
| C-000429 | Use a qualified signal person when the operator cannot see the load, the landing area or the travel path, when the operator or the person handling the load calls for one because of a site-specific concern, or when site rules require one. A travel or power-line spotter does not replace a required signal person. *(r2.2)* | 14, 68, 112 | R (1926.1419–1428, not verified); PO |
| C-000430 | Assign lift supervision suited to the complexity of the operation, meeting any applicable regulatory, project or client Lift Director requirement. | 15 | R; project (SIL PO Decision 007) |
| C-000431 | Review the lift plan, roles, signals and stop-work responsibilities with everyone involved before the lift begins. | 9, 16, 17 | BP |
| C-000432 | Have a competent person designated by the employer inspect slings and their attachments each day before use, inspect rigging before use on each shift and as needed during use, and remove defective rigging from service. *(r2.2)* | 18, 31 | R (1926.251(a), verified); C |
| C-000433 | Use only rigging with legible identification and rated capacity where required — do not use a sling that cannot be identified or whose rating cannot be read. *(r2.2)* | 19 | R (1910.184 identification, verified); C |
| C-000434 | Select rigging suited to the load weight, configuration, material and environmental conditions. | 20 | R (30 CFR 56.16007(b), verified); C |
| C-000435 | Determine sling capacity from the hitch and sling angle, and do not assume every leg carries an equal share of the load. | 21, 22 | C; BP |
| C-000436 | Use compatible hooks, shackles, links and connecting hardware, connected and secured by manufacturer-approved methods. | 23, 28 | M; C |
| C-000437 | Load hooks, shackles, hoists and other lifting hardware only in the directions they are designed and rated for. *(r2.2 — crane dragging and side pulling moved to C-000537 with no exception)* | 24, 66, 129 | M; C |
| C-000438 | Protect slings from sharp edges and damaging bearing surfaces with suitable softeners or edge protection. | 25 | R (1926.251 synthetic webbing, paragraph not verified); C |
| C-000439 | Do not knot, shorten or modify rigging by unapproved methods, and do not use makeshift lifting accessories. | 26, 27 | R (1910.184, verified); C |
| C-000440 | Verify hook latches and other retention devices work, and that shackle pins and threaded lifting accessories are fully engaged and secured. | 29, 34 | R (1926.1425(c)(2), verified, fall-zone context); M |
| C-000441 | Protect synthetic slings from chemicals and temperatures they are not rated for. | 30 | M; C |
| C-000442 | Take up slack gradually, then stop and verify the slings are seated and the load is balanced before continuing the lift. | 33, 53, 54 | BP |
| C-000443 | Rig so that slings and lifting accessories cannot slip or disengage as the load changes orientation, is landed or the rigging slackens. | 36, 136, 145 | R (1926.1425(c)(1), verified); BP |
| C-000444 | Use a hitch configuration that keeps the load from slipping out of the rigging. | 37 | C; BP |
| C-000445 | Secure or remove loose components before lifting an assembly. | 38 | BP |
| C-000446 | Do not twist, kink or bend slings or rigging hardware in ways they are not designed for. | 40 | R (1910.184, verified); C |
| C-000447 | Verify spreader bars, lifting beams and other below-the-hook devices are rated and suitable for the configuration being used. | 41 | C; M |
| C-000448 | Verify the ground can support the equipment and its outrigger, track or wheel loads, and reassess after rain or other changes in site conditions. | 42, 52, 106 | R (1926.1402(b), verified); M |
| C-000449 | Identify underground utilities, voids, vaults, tanks, recently disturbed ground and nearby excavations beneath and around the set-up area before setting up. | 7, 43 | R (1926.1402(c)(2), verified) |
| C-000450 | Use outrigger mats, cribbing or other supporting materials where the ground conditions or the manufacturer require them. | 44 | R (1926.1402, verified); M |
| C-000451 | Set outriggers or stabilizers and level the equipment as the load chart and manufacturer require. | 45, 46 | M; R (not verified) |
| C-000452 | Keep the equipment back from excavation edges and unstable ground by a distance set from the assessed conditions. | 47 | BP; competent person |
| C-000453 | Verify the counterweight, boom, jib and reeving configuration matches the lift plan and load chart before lifting. | 48 | M |
| C-000454 | Barricade the swing area of the rotating superstructure and counterweight, and keep personnel out of it. | 50 | R (1926.1424, not verified) |
| C-000455 | Raise the load a few inches and hold it to check the balance, the rigging and that the brakes hold before the full lift. *(field-level trim, §16)* | 55 | BP; C |
| C-000456 | Move the load smoothly — avoid sudden starts, stops and other shock loading. | 56 | C; BP |
| C-000457 | Stay out of the load's fall zone. Go in only to hook, unhook or guide a stationary load, receive the load as it lands, or make the initial connection, and only when a qualified rigger rigged it, it is secured, and the hook latch is closed. During tilt-up or tilt-down, stay out unless you are assigned an essential part of the lift that can't be done from outside, and nobody goes directly under the load. Never go under a moving load. *(r2.2)* | 57 | R (1926.1425(b), (d), verified) |
| C-000458 | Use tag lines or another load-control method where the load needs steadying or guidance and they can be used safely. | 59 | R (30 CFR 56.16007(a), 77.210(c), verified — required in that condition on MSHA sites); PO (decision 5) |
| C-000459 | Never wrap a tag line around your hand, wrist or body. | 60 | BP |
| C-000460 | Keep everyone out of the line of pull and the recoil or release path of tensioned rigging, ropes and hoists. | 61, 87, 128 | BP |
| C-000461 | Do not try to hold or stop a moving load with your body — let go and get clear. | 62 | BP |
| C-000462 | Keep the load and rigging clear of structures, scaffolding and utilities along the travel path. | 63 | BP |
| C-000463 | Stop if the load snags, is obstructed or meets unexpected resistance, and find and correct the cause before continuing. | 64, 65 | BP |
| C-000464 | Control load swing and rotation throughout hoisting, travel and landing. | 67, 111, 130 | BP |
| C-000465 | Use standard hand signals or an agreed communication method suited to the operation, and confirm radios work before lifting where they are used. | 69, 70 | R (1926.1419–1422, not verified); C |
| C-000466 | Maintain communication with the operator throughout the lift. If communication is lost, stop, and do not restart until a proper signal is given and understood. *(r2.2)* | 71, 72 | R (not verified); BP |
| C-000467 | The operator obeys a stop or emergency-stop signal from anyone. | 73 | R (not verified); C |
| C-000468 | Have one designated person give the operator signals at a time — anyone may still give a stop signal. *(r2.2)* | 74, 118 | C; BP |
| C-000469 | Keep personnel out of blind spots and the load and equipment travel path, and do not resume movement until the area is clear. | 77, 78, 113 | BP |
| C-000470 | Prepare a stable landing area with suitable blocking, cribbing or dunnage before moving the load into position. | 79, 80 | BP |
| C-000471 | Keep hands and feet out from under and beside the load at the landing — use push-pull or other positioning tools. | 81, 82 | BP |
| C-000472 | Before slackening the rigging, verify the load is on adequate supports, required connections or temporary supports are in place, and it cannot roll, tip, slide or collapse. | 83, 84, 85, 153 | BP; R (1926.756 for steel, existing C-000037) |
| C-000473 | Release rigging tension gradually. | 86 | BP |
| C-000474 | Remove rigging without pulling it against the load, obstructions or unsecured material. | 88 | BP |
| C-000475 | Inspect and store rigging after use so it is protected from damage. | 89 | R (1926.251(a), verified); BP |
| C-000476 | Before setting up, lifting or traveling, identify overhead power lines and other electrical sources within reach of the boom, load, rigging and tag lines at their full range of movement and along the travel route. If the work zone or a line's status is uncertain, stop and verify before proceeding. *(r2.2)* | 7, 90, 94 | R (1926.1408(a), verified) |
| C-000477 | Keep the equipment, load, rigging and tag lines outside the minimum approach distance for the line voltage. *(r2.2 — boundary and protective measures moved to C-000529)* | 91, 93 | R (1926.1408(a)–(b), verified; no distance placed in user-facing text) |
| C-000478 | Treat every line as energized until the utility owner or operator confirms it is de-energized and it is visibly grounded at the worksite. *(r2.2)* | 92, 95 | R (1926.1408, verified) |
| C-000479 | Stop if the required clearance cannot be maintained. | 96 | R; BP |
| C-000480 | Establish an emergency response for electrical contact, and keep everyone away from equipment, loads and rigging that may be energized. | 97, 98 | R (1926.1408(g) training, not verified); BP |
| C-000481 | Evaluate wind and gusts against the manufacturer's limits and the load's surface area — no single wind-speed limit fits every crane and load. | 99, 101 | M; R (1926.1417(h) storm warning, verified); PO (decision 3) |
| C-000482 | Monitor the weather and stop lifting when conditions prevent safe control of the load. | 100, 102 | BP |
| C-000483 | Follow the applicable lightning suspension and resumption procedure. | 103 | M; project (SIL PO Decision 007) |
| C-000484 | Maintain lighting and visibility, and stop movement when the operator or signal person cannot see or monitor the operation. | 104, 105 | BP |
| C-000485 | Travel with a suspended load only where the manufacturer allows it, using the travel or pick-and-carry capacity for that configuration. | 107, 108 | M |
| C-000486 | Check the travel route for slope, ground support and overhead clearance, and keep the load position and travel speed within the manufacturer's limits. | 109, 110 | M; BP |
| C-000487 | Determine each lifting device's share of the load at every stage of the lift — including changes in center of gravity, radius and orientation — and keep each within its capacity. | 115, 116, 117 | C; BP |
| C-000488 | Do not release one lifting device until the receiving device is verified to be supporting the load safely, and prevent unplanned load transfer between devices. | 119, 121 | BP |
| C-000489 | Verify the beam, structure or anchorage supporting a hoist, trolley or pulling device can carry the anticipated load in the direction it will be loaded. | 122 | C; BP |
| C-000490 | Use a hoist or pulling device rated and approved for the operation — never use equipment intended only for pulling to suspend a load overhead. | 123, 131 | M |
| C-000491 | Inspect the hoist's hooks, chain or rope, brake and attachment points before use. | 124 | C (ASME B30 hoist volumes, not verified); M |
| C-000492 | Keep the load chain or rope straight and correctly seated — not twisted, kinked or wrapped around the load. | 125 | M; C |
| C-000493 | Do not extend a hoist's operating handle or add force beyond what the manufacturer permits. | 126 | M |
| C-000494 | Do not use a hoist's load chain as a sling unless the hoist is designed for it. | 127 | M; C |
| C-000495 | Use a lifting clamp or attachment designed for the material, thickness, dimensions, load range and lifting orientation — a vertical lifting clamp is not a horizontal one. | 132, 133, 137 | M |
| C-000496 | Install and lock the lifting clamp or attachment by the manufacturer's instructions, on a surface condition compatible with its grip. | 135, 138 | M |
| C-000497 | Verify a vacuum or magnetic lifter is rated for the load, material and surface condition, and keep everyone clear in case vacuum, power or holding force is lost. | 139, 140 | M |
| C-000498 | Before lifting precast, verify the lifting inserts, compatible lifting hardware and required concrete strength. | 141 | M (lifting-system instructions); engineer of record |
| C-000499 | Lift a suspended load with a forklift, telehandler or excavator only with an attachment or lifting point approved for that equipment, using the capacity information for that configuration — standard fork or bucket capacity does not apply. | 142, 143, 144 | M; R (not verified); PO (decision 8) |
| C-000500 | Follow the equipment's restrictions on boom extension, load position and travel with a suspended load. | 146, 147 | M |
| C-000501 | Verify the equipment is disconnected from fasteners, structural attachments and utilities, and is free, before applying lifting force. | 148, 152 | BP |
| C-000502 | Identify residual contents that add weight or shift the center of gravity. | 150 | BP |
| C-000503 | Support the equipment with the rigging or temporary supports before removing load-bearing fasteners or connections. | 151 | BP |
| C-000504 | Hoist personnel by crane only when the employer has determined that conventional access — ladder, stairway, scaffold, aerial lift or personnel hoist — would be more hazardous or is not possible. *(r2.2)* | 154 | R (1926.1431(a), verified; not applicable to steel erection per 1926.753(a), verified); PO (decision 7) |
| C-000505 | Use a personnel platform and suspension system designed for hoisting personnel and suited to the equipment. | 155 | R (1926.1431(b)(1), verified) |
| C-000506 **(withheld)** | Plan the personnel lift with a pre-lift meeting of the operator, signal person, platform occupants and the person responsible for the task. | 156 | R (1926.1431, paragraph not verified) |
| C-000507 **(withheld)** | Complete the required inspections, trial lift and proof test before personnel are hoisted. | 157 | R (1926.1431, paragraphs not verified) |
| C-000508 **(withheld)** | Platform occupants use the fall protection required for the personnel platform. | 158 | R (not verified) |
| C-000509 **(withheld)** | Keep continuous communication with the platform occupants, and move the platform slowly and under control. | 159 | R (not verified); BP |
| C-000510 **(withheld)** | Do not hoist personnel in wind, lightning or other conditions outside the platform and equipment limits. | 160 | R (numeric wind limit not verified — none placed in user-facing text); M |
| C-000511 **(withheld)** | Have emergency lowering and rescue arrangements in place before personnel are hoisted. | 161 | BP |
| C-000512 | Keep hands and fingers out from between slings, hardware and the load while attaching and tensioning rigging. | 32 | BP |
| C-000513 | Assemble and disassemble the crane by the manufacturer's procedure, or by a qualified employer procedure where permitted that does not go against a manufacturer prohibition, under an assembly/disassembly director who meets the competent- and qualified-person requirements. *(r2.2)* | — *(Engineer addition)* | E; R (1926.1404(a), verified via state plan summary) |
| C-000514 | Before removing boom or jib pins, block or support the sections, and keep everyone out from under them and out of their path if they move. | — *(Engineer addition)* | E; R (1926.1404, paragraph not verified) |
| C-000515 | Verify the anti-two-block device works before use. Watching the block does not replace a required device. *(r2.2 — presented only for cranes that have or require the device)* | — *(Engineer addition)* | E; R (1926.1415–1416, not verified) |
| C-000516 | Use non-conductive tag lines where tag lines are used near power lines. | — *(Engineer addition)* | E; R (1926.1408(b)(2), verified) |
| C-000517 | Verify long, flexible or partially assembled loads have the temporary bracing or lifting arrangement needed to keep them from buckling or breaking during the lift. | — *(Engineer addition)* | E; BP |
| C-000518 | Use blocks and sheaves sized for the rope, reeve them as the manufacturer or lift plan requires, and account for the higher load on a snatch block's anchorage. | — *(Engineer addition)* | E; C; M |
| C-000519 | On operations subject to MSHA requirements, attach tag lines to suspended loads that may need steadying or guidance. | — *(Architect Response 001)* | AR-001, AR-002; R (30 CFR 56.16007(a), 57.16007(a), 77.210(c), verified) |
| C-000520 | Position tag-line handlers clear of the fall zone, pinch points and the load's path, where they can let go if the load moves unexpectedly. | — *(Architect Response 001)* | AR-001; BP |
| C-000521 | Verify end stops or other end-of-travel protection keep the trolley or hoist from running off the beam. | — *(Architect Response 001)* | AR-001; C; M |
| C-000522 | Perform a multiple lift only with a multiple-lift rigging assembly, only for beams and similar structural members, only where the crane manufacturer permits it, and with no more than five members per lift. *(r2.2: presented only for confirmed structural steel erection; the MSHA non-numeric variant is withdrawn — C-000531 applies outside that scope)* | — *(Architect Response 001)* | AR-001, AR-002; R (1926.753(e)(1), verified) |
| C-000523 | Use a multiple-lift rigging assembly certified by the manufacturer or a qualified rigger, based on the manufacturer's specifications with a 5 to 1 safety factor for all components. Keep each attachment point within its own certified rating, and the total load within both the assembly rating and the crane's rated capacity. *(r2.2 — confirmed structural steel erection only; MSHA variant withdrawn)* | — *(Architect Response 001)* | AR-001, AR-002; R (1926.753(e)(2)–(3), verified) |
| C-000524 | Only personnel trained in multiple-lift procedures take part in a multiple lift. | — *(Architect Response 001)* | AR-001; R (1926.753(e)(1)(iv), verified) |
| C-000525 | Rig each member at its center of gravity so it hangs reasonably level, rig from the top down, and rig the members at least 7 feet apart. *(r2.2: confirmed structural steel erection only; MSHA variant withdrawn)* | — *(Architect Response 001)* | AR-001, AR-002; R (1926.753(e)(4), verified) |
| C-000526 | Set the members from the bottom up in the planned sequence, keeping connectors clear of the remaining suspended members. | — *(Architect Response 001)* | AR-001; R (1926.753(e)(5), verified) |
| C-000527 | Use controlled load lowering whenever the load is over the connectors. | — *(Architect Response 001)* | AR-001; R (1926.753(e)(6), verified) |
| C-000528 | For steel erection, the exception removes only the conventional-access restriction — the personnel platform, equipment, inspection, testing and operating safeguards still apply, and recognizing the task does not authorize the lift. *(r2.2)* | — *(Architect Response 002)* | AR-002; R (1926.753(a), verified: Subpart CC applies except 1926.1431(a)) |
| C-000529 | Before lifting near the power line, brief the crew, set a visible boundary such as a warning line or barricade, and add at least one more protection such as a proximity alarm, range limiter, insulating link or dedicated spotter. If the operator can't see the boundary, also use a dedicated spotter who stays in contact with the operator; that spotter is in addition to the other protection. | — *(Architect Response 003, F1)* | AR-003; R (1926.1408(b)(4), cited by the Architect; Engineer verified (b)(4) on November 26, 2026 — review §4) |
| C-000530 | Before moving the equipment without a load near the power line, confirm the route, the clearance it needs and whether the move needs a dedicated spotter. If a spotter is needed, don't move without one in constant contact with the operator. If you can't confirm the clearance, stop. At night or in poor visibility, don't move until the line is located and the route is checked. | — *(AR-003, F1)* | AR-003; R (1926.1411, cited by the Architect; (a) verified by the Engineer, other paragraphs not verified — P4-U5) |
| C-000531 | Before a multiple lift that is not confirmed structural steel erection, confirm the requirements that apply, the crane and rigging manufacturers' approval and the lift plan, and do not proceed until they are confirmed. | — *(AR-003, F3)* | AR-003; M; P4-U9 open |
| C-000532 | If the requirements that govern this personnel lift — jurisdiction, task scope or method — are unclear, confirm them before anyone is hoisted. | — *(AR-003, F4)* | AR-003; P4-U4 and P4-U8 open |
| C-000533 | Confirm whether MSHA requirements apply to this operation. Where they do, attach tag lines to suspended loads that may need steadying or guidance. | — *(AR-003, F5)* | AR-003; R (30 CFR 56.16007(a), 57.16007(a), 77.210(c), verified — applicability to be confirmed on site) |
| C-000534 | For a lift with more than one crane or derrick, have a qualified person develop the lift plan, with an engineer where that person determines one is needed, and have the lift directed by a lift director who is both a competent and a qualified person, or a competent person assisted by one or more qualified persons, and who reviews the plan in a meeting with everyone involved before the lift. | — *(AR-003, F7)* | AR-003; R (1926.1432, cited by the Architect; not verified by the Engineer — P4-U5) |
| C-000535 | Confirm the crane's shift inspection is done before use, and don't run the crane with a defect that affects safe operation until it is fixed. | — *(AR-003, F8)* | AR-003; R (1926.1412, cited by the Architect; not verified by the Engineer — P4-U5) |
| C-000536 **(withdrawn, §16)** | *(construction cranes, including overhead and gantry cranes not permanently installed)* Test the brakes with the load just clear of the ground on each lift that reaches the crane's brake-test threshold for maximum line pull, or where the manufacturer requires it. On a run of repetitive lifts that each reach the threshold, test on the first lift. Check against the hoist line's maximum line pull, not the load chart. Raising the load to check balance is not a brake test. *(round 2)* | — *(AR-003, F8)* | AR-003; M; R (1926.1417, cited by the Architect; paragraph not verified — P4-U5). The numeric line-pull threshold is a validation item for P4-U5 and is not placed in user-facing text (W-9) |
| C-000537 | Do not drag a load or pull it sideways with the crane. | — *(AR-003, F8)* | AR-003; R (1926.1417, cited by the Architect; paragraph not verified — P4-U5) |
| C-000538 **(withdrawn, §16)** | Have a competent person supervise travel with a suspended load and decide, from the manufacturer's information, whether and at what capacity the load can be carried. | — *(AR-003, F8)* | AR-003; M; R (1926.1417, cited by the Architect; paragraph not verified — P4-U5) |
| C-000539 | Stop the hook before it reaches the top. Never use the upper-limit switch as a normal stop. *(field-level trim, §16 — replaces the upper-limit test wording; C-000548 merged here)* | — *(AR-003, F9)* | AR-003; M; C. Upper-limit test timing and procedure are equipment-inspection detail (§16), not JSA wording |
| C-000540 | Check the load's lifting points and the load itself for corrosion, heat, chemical or other damage that could weaken them before lifting. | — *(AR-003, F11; from candidate H-RH-015)* | AR-003; BP |
| C-000541 | Protect wire rope, chain and metal rigging hardware from chemicals, heat and environmental exposure beyond the manufacturer's limits, and remove damaged rigging from service. | — *(AR-003, F11; candidate line 30 extended to non-synthetic rigging)* | AR-003; M; C |
| C-000542 | Move heavy slings, shackles, spreader bars and other rigging with help or a mechanical aid. | — *(AR-003, F11)* | AR-003; BP |
| C-000543 | Wear cut-resistant gloves when handling wire rope, and keep hands off broken wires. | — *(AR-003, F11)* | AR-003; BP |
| C-000544 | Inspect the beam trolley before each use — wheels, side plates, axles, load bar, end stops and markings — and remove a defective trolley from service. | — *(AR-003, F15)* | AR-003; M; BP |
| C-000545 | Stay out from under the suspended load. Only the connectors making the initial connection and the workers hooking or unhooking that load may be under it, on its planned route, and only when a qualified rigger rigged it, it is secured, and the hook latch is closed. | — *(Architect review of r2.2 on PR #12, finding 2)* | R (1926.753(d), cited by the Architect; Engineer has not verified (d) — P4-U5) |
| C-000546 **(withdrawn, §16)** | Each time you handle a load approaching the crane's rated load, test the hoist brake by raising the load a few inches and applying the brake before continuing. | — *(Codex review of r2.2 round 2 on PR #12)* | R (1910.179(n)(3)(vii), cited by Codex; not verified by the Engineer — P4-U5) |
| C-000547 | Never wrap, choke or hang slings, straps, chains or other rigging on or around the forks. Attach rigging only to the lifting lug or approved lifting attachment. | — *(PO rule, December 20, 2026, Claude Duet voice: "no free rigging to forks … always from a lifting lug")* | PO; M; BP |
| C-000548 **(withdrawn, §16)** | Test the hoist's upper-limit device without a load by the manufacturer's procedure and at its interval. Never test it with a load or use it as a routine stop. | — *(Architect review of r2.2 round 2 on PR #12, finding 3)* | R (1926.554, cited by the Architect; not verified — P4-U5); M |

Basis tags: R regulatory (verification status in the Engineer review §4 and §10) · C consensus standard · M manufacturer · BP recognized practice · PO needs a Product Owner decision · E Engineer addition. No basis tag or citation appears in user-facing text. Verified numerical requirements appear only where Architect Response 002's conditions are met (§12), and only for confirmed structural steel erection (§7.17, r2.2).

## 6. Candidate control lines — disposition

| # | §5 group | Candidate line | Disposition |
|---|---|---|---|
| 1 | Lift planning | Determine the load weight before lifting. | C-000419 |
| 2 | Lift planning | Include applicable rigging, lifting accessories and attachments when determining total crane loading. | C-000419 |
| 3 | Lift planning | Identify the load center of gravity and anticipated changes in orientation. | C-000420 |
| 4 | Lift planning | Verify lifting points are suitable for the intended loading direction and configuration. | C-000421 |
| 5 | Lift planning | Establish the lifting sequence, travel path and landing location before hoisting. | C-000422 |
| 6 | Lift planning | Verify equipment capacity for the actual configuration, radius and operating conditions. | C-000423 |
| 7 | Lift planning | Identify underground and overhead obstructions before equipment setup. | C-000449, C-000476 |
| 8 | Lift planning | Identify adjacent operations that could interfere with the lift. | C-000424 |
| 9 | Lift planning | Establish communication methods and responsibilities before lifting. | C-000431 |
| 10 | Lift planning | Confirm applicable lift-plan and approval requirements before proceeding. | C-000425 |
| 11 | Lift planning | Stop and reassess when the load, equipment configuration or operating conditions change. | C-000426 |
| 12 | Personnel qualifications | Use personnel qualified for their assigned rigging responsibilities. | C-000427 |
| 13 | Personnel qualifications | Use operators meeting applicable equipment-specific training, qualification and certification requirements. | C-000428 |
| 14 | Personnel qualifications | Use qualified signal persons where required. | C-000429 |
| 15 | Personnel qualifications | Assign lift supervision appropriate to the complexity and requirements of the operation. | C-000430 |
| 16 | Personnel qualifications | Review specialized lifting procedures with affected personnel before beginning. | C-000431 |
| 17 | Personnel qualifications | Ensure personnel understand their assigned roles, communication methods and stop-work responsibilities. | C-000431 |
| 18 | Rigging inspection and selection | Inspect rigging and lifting accessories before use and remove defective equipment from service. | C-000432 |
| 19 | Rigging inspection and selection | Verify identification and rated capacity are legible where required. | C-000433 |
| 20 | Rigging inspection and selection | Select rigging suitable for the load weight, configuration and environmental conditions. | C-000434 |
| 21 | Rigging inspection and selection | Account for sling angle and hitch configuration when determining sling capacity. | C-000435 |
| 22 | Rigging inspection and selection | Account for unequal load distribution rather than assuming all sling legs carry equal loads. | C-000435 |
| 23 | Rigging inspection and selection | Use compatible hooks, shackles, links and connecting hardware. | C-000436 |
| 24 | Rigging inspection and selection | Verify hardware is loaded in the intended direction. | C-000437 |
| 25 | Rigging inspection and selection | Protect slings from damaging edges and bearing surfaces using suitable protection. | C-000438 |
| 26 | Rigging inspection and selection | Do not shorten, knot or modify rigging by unauthorized methods. | C-000439 |
| 27 | Rigging inspection and selection | Do not use makeshift lifting accessories. | C-000439 |
| 28 | Rigging inspection and selection | Use manufacturer-approved methods for connecting and securing rigging hardware. | C-000436 |
| 29 | Rigging inspection and selection | Verify hooks, latches and other retention devices are suitable and functioning where required. | C-000440 |
| 30 | Rigging inspection and selection | Protect synthetic rigging from incompatible chemicals, excessive temperatures and hot work. | C-000441; existing C-000247 |
| 31 | Rigging inspection and selection | Remove damaged wire rope, chain, webbing and roundslings from service according to applicable rejection criteria. | C-000432 |
| 32 | Rigging attachment | Keep hands clear of pinch points while attaching and tensioning rigging. | C-000512 |
| 33 | Rigging attachment | Verify slings are seated correctly before applying load. | C-000442 |
| 34 | Rigging attachment | Verify shackle pins and threaded lifting accessories are properly engaged and secured. | C-000440 |
| 35 | Rigging attachment | Use lifting points designed or approved for the intended load and direction. | C-000421 |
| 36 | Rigging attachment | Verify lifting accessories cannot unintentionally disengage as load orientation changes. | C-000443 |
| 37 | Rigging attachment | Use suitable hitch configurations to prevent load slippage. | C-000444 |
| 38 | Rigging attachment | Secure loose components before lifting an assembly. | C-000445 |
| 39 | Rigging attachment | Position rigging to maintain load balance. | C-000420 |
| 40 | Rigging attachment | Avoid twisting or unintended bending of rigging hardware. | C-000446 |
| 41 | Rigging attachment | Verify lifting beams and spreader bars are suitable for the intended configuration. | C-000447 |
| 42 | Crane setup and stability | Verify ground conditions can support the crane and anticipated support reactions. | C-000448 |
| 43 | Crane setup and stability | Identify underground utilities, voids, vaults, recently disturbed ground and adjacent excavations. | C-000449 |
| 44 | Crane setup and stability | Use suitable outrigger mats, blocking or supporting materials where required. | C-000450 |
| 45 | Crane setup and stability | Position and configure outriggers according to the applicable load chart and manufacturer instructions. | C-000451 |
| 46 | Crane setup and stability | Verify equipment is level within manufacturer requirements. | C-000451 |
| 47 | Crane setup and stability | Maintain required clearances from excavation edges and unstable ground based on assessed conditions. | C-000452 |
| 48 | Crane setup and stability | Verify counterweight, boom, jib and reeving configurations before lifting. | C-000453 |
| 49 | Crane setup and stability | Confirm the correct load chart applies to the actual crane configuration. | C-000423 |
| 50 | Crane setup and stability | Establish and maintain exclusion zones around rotating superstructures and counterweights. | C-000454 |
| 51 | Crane setup and stability | Do not exceed rated capacity for the operating configuration. | C-000423 |
| 52 | Crane setup and stability | Reassess ground and support conditions when weather or site conditions change. | C-000448 |
| 53 | Hoisting and load control | Take up rigging slack gradually. | C-000442 |
| 54 | Hoisting and load control | Verify rigging seating and load balance before continuing the lift. | C-000442 |
| 55 | Hoisting and load control | Perform a controlled initial lift to verify load stability where appropriate. | C-000455 |
| 56 | Hoisting and load control | Avoid sudden acceleration, abrupt stopping and shock loading. | C-000456 |
| 57 | Hoisting and load control | Keep personnel clear of suspended loads and the load fall zone except where necessary and permitted for the operation. | C-000457 |
| 58 | Hoisting and load control | Do not allow personnel beneath suspended loads. | existing C-000033 |
| 59 | Hoisting and load control | Use tag lines or other suitable load-control methods when necessary and safe. | C-000458 |
| 60 | Hoisting and load control | Never wrap tag lines around hands, wrists or the body. | C-000459 |
| 61 | Hoisting and load control | Keep personnel out of the line of pull and potential recoil path. | C-000460 |
| 62 | Hoisting and load control | Do not attempt to restrain an uncontrolled load using body weight. | C-000461 |
| 63 | Hoisting and load control | Maintain clearance between the load and adjacent structures. | C-000462 |
| 64 | Hoisting and load control | Stop if the load becomes snagged or obstructed. | C-000463 |
| 65 | Hoisting and load control | Determine and correct the cause of unexpected resistance before resuming. | C-000463 |
| 66 | Hoisting and load control | Avoid side loading unless the equipment and operation are specifically designed and approved for it. | C-000437 |
| 67 | Hoisting and load control | Maintain control of the load throughout lifting, movement and landing. | C-000464 |
| 68 | Communication and exclusion zones | Establish a designated signal person when required. | C-000429 |
| 69 | Communication and exclusion zones | Use recognized signals or an agreed communication system appropriate to the operation. | C-000465 |
| 70 | Communication and exclusion zones | Verify radio communication before lifting. | C-000465 |
| 71 | Communication and exclusion zones | Maintain reliable communication throughout the operation. | C-000466 |
| 72 | Communication and exclusion zones | Stop movement when required communication is lost. | C-000466 |
| 73 | Communication and exclusion zones | Accept stop or emergency-stop signals from anyone identifying an unsafe condition. | C-000467 |
| 74 | Communication and exclusion zones | Prevent conflicting operating instructions. | C-000468 |
| 75 | Communication and exclusion zones | Establish barricades or controlled access around lifting and landing areas. | existing C-000231 |
| 76 | Communication and exclusion zones | Coordinate with adjacent work crews. | C-000424 |
| 77 | Communication and exclusion zones | Keep personnel clear of blind spots, swing areas and load travel paths. | C-000469 |
| 78 | Communication and exclusion zones | Do not resume movement until the affected area is clear. | C-000469 |
| 79 | Landing and rigging removal | Prepare a stable landing area before moving the load into position. | C-000470 |
| 80 | Landing and rigging removal | Use suitable blocking, cribbing or dunnage to support the load. | C-000470 |
| 81 | Landing and rigging removal | Keep hands and feet clear of the landing interface. | C-000471 |
| 82 | Landing and rigging removal | Use suitable positioning tools rather than placing body parts between the load and fixed surfaces. | C-000471 |
| 83 | Landing and rigging removal | Verify the load is stable and adequately supported before slackening rigging. | C-000472 |
| 84 | Landing and rigging removal | Maintain lifting support until required connections or temporary supports are established. | C-000472 |
| 85 | Landing and rigging removal | Verify the load cannot roll, tip, slide or collapse after rigging removal. | C-000472 |
| 86 | Landing and rigging removal | Release rigging tension gradually. | C-000473 |
| 87 | Landing and rigging removal | Keep personnel clear of stored-energy release paths. | C-000460 |
| 88 | Landing and rigging removal | Remove rigging without pulling against unsecured loads or obstructions. | C-000474 |
| 89 | Landing and rigging removal | Inspect and store rigging appropriately after use. | C-000475 |
| 90 | Electrical exposure | Identify overhead power lines and other electrical sources before crane setup or movement. | C-000476 |
| 91 | Electrical exposure | Establish required approach distances based on voltage, equipment and applicable requirements. | C-000477 |
| 92 | Electrical exposure | Coordinate de-energization and grounding with the utility or responsible electrical authority when required. | C-000478 |
| 93 | Electrical exposure | Establish suitable warning boundaries and dedicated monitoring where required. | C-000477 |
| 94 | Electrical exposure | Consider the full movement envelope of the boom, load, rigging and load-control equipment. | C-000476 |
| 95 | Electrical exposure | Treat electrical lines as energized unless their status has been properly verified. | C-000478 |
| 96 | Electrical exposure | Stop operations if required electrical clearances cannot be maintained. | C-000479 |
| 97 | Electrical exposure | Establish an electrical-contact emergency response procedure appropriate to the equipment and operation. | C-000480 |
| 98 | Electrical exposure | Keep personnel away from equipment, loads and rigging that may have become energized. | C-000480 |
| 99 | Weather and environmental conditions | Evaluate wind speed, gusts, load surface area and manufacturer operating limitations. | C-000481 |
| 100 | Weather and environmental conditions | Stop lifting when environmental conditions prevent safe load control. | C-000482 |
| 101 | Weather and environmental conditions | Do not rely solely on a general wind-speed limit for all equipment and loads. | C-000481 |
| 102 | Weather and environmental conditions | Monitor changing weather conditions throughout the operation. | C-000482 |
| 103 | Weather and environmental conditions | Follow applicable lightning suspension and resumption procedures. | C-000483 |
| 104 | Weather and environmental conditions | Maintain adequate lighting and visibility. | C-000484 |
| 105 | Weather and environmental conditions | Stop movement when the operator or signal person cannot safely monitor the operation. | C-000484 |
| 106 | Weather and environmental conditions | Reassess equipment stability following heavy rain or changes in ground conditions. | C-000448 |
| 107 | Traveling with suspended loads | Verify the equipment is approved for traveling with a suspended load. | C-000485 |
| 108 | Traveling with suspended loads | Use the applicable travel or pick-and-carry capacity information. | C-000485 |
| 109 | Traveling with suspended loads | Assess the travel route, slope, ground support and overhead clearances. | C-000486 |
| 110 | Traveling with suspended loads | Maintain load position and travel speed within manufacturer requirements. | C-000486 |
| 111 | Traveling with suspended loads | Prevent uncontrolled load swing. | C-000464 |
| 112 | Traveling with suspended loads | Use spotters or signal persons where required. | C-000429 |
| 113 | Traveling with suspended loads | Keep personnel clear of the equipment and suspended-load travel path. | C-000469 |
| 114 | Multiple-crane lifts and load transfers | Establish an approved lift plan appropriate to the operation. | C-000425 |
| 115 | Multiple-crane lifts and load transfers | Determine anticipated load distribution throughout every stage of the lift. | C-000487 |
| 116 | Multiple-crane lifts and load transfers | Account for changes in center of gravity, operating radius and load orientation. | C-000487 |
| 117 | Multiple-crane lifts and load transfers | Verify each lifting device remains within its applicable capacity. | C-000487 |
| 118 | Multiple-crane lifts and load transfers | Establish coordinated operating instructions and designated lift direction. | C-000468 |
| 119 | Multiple-crane lifts and load transfers | Prevent unintended load transfer between lifting devices. | C-000488 |
| 120 | Multiple-crane lifts and load transfers | Stop if load distribution or movement differs from the approved plan. | C-000426 |
| 121 | Multiple-crane lifts and load transfers | Do not release one lifting device until the receiving system is verified capable of safely supporting the load. | C-000488 |
| 122 | Chain hoists, lever hoists and pulling devices | Verify the supporting structure and attachment point can withstand the anticipated loading. | C-000489 |
| 123 | Chain hoists, lever hoists and pulling devices | Select equipment rated and approved for the intended lifting or pulling operation. | C-000490 |
| 124 | Chain hoists, lever hoists and pulling devices | Inspect hooks, chains, ropes, brakes and attachment points. | C-000491 |
| 125 | Chain hoists, lever hoists and pulling devices | Verify the load chain or rope is correctly aligned. | C-000492 |
| 126 | Chain hoists, lever hoists and pulling devices | Do not extend operating handles unless specifically permitted by the manufacturer. | C-000493 |
| 127 | Chain hoists, lever hoists and pulling devices | Do not use load chains as slings unless specifically designed for that purpose. | C-000494 |
| 128 | Chain hoists, lever hoists and pulling devices | Keep personnel clear of tensioned equipment and potential recoil paths. | C-000460 |
| 129 | Chain hoists, lever hoists and pulling devices | Prevent side loading of hooks, hoists and supporting attachments. | C-000437 |
| 130 | Chain hoists, lever hoists and pulling devices | Maintain control of the load during raising and lowering. | C-000464 |
| 131 | Chain hoists, lever hoists and pulling devices | Do not use equipment intended only for pulling to suspend loads overhead. | C-000490 |
| 132 | Lifting clamps and specialized attachments | Verify the attachment is designed for the material, thickness, dimensions and lifting orientation. | C-000495 |
| 133 | Lifting clamps and specialized attachments | Verify minimum and maximum loading requirements where applicable. | C-000495 |
| 134 | Lifting clamps and specialized attachments | Inspect gripping surfaces, jaws, locking mechanisms and attachment points. | existing C-000407 |
| 135 | Lifting clamps and specialized attachments | Install and engage the attachment according to manufacturer instructions. | C-000496 |
| 136 | Lifting clamps and specialized attachments | Prevent unintended disengagement when the load is landed or rigging tension changes. | C-000443 |
| 137 | Lifting clamps and specialized attachments | Do not assume a vertical lifting clamp is suitable for horizontal lifting. | C-000495 |
| 138 | Lifting clamps and specialized attachments | Verify material surface conditions are compatible with the gripping method. | C-000496 |
| 139 | Lifting clamps and specialized attachments | Verify vacuum or magnetic lifting devices are suitable for the load and surface conditions. | C-000497 |
| 140 | Lifting clamps and specialized attachments | Establish appropriate precautions for loss of vacuum, power or magnetic holding force. | C-000497 |
| 141 | Lifting clamps and specialized attachments | Verify precast lifting inserts, compatible lifting hardware and required concrete strength before lifting. | C-000498 |
| 142 | Forklift and telehandler lifting | Use attachments approved for the equipment and intended suspended-load operation. | C-000499 |
| 143 | Forklift and telehandler lifting | Verify applicable capacity information for the installed attachment and equipment configuration. | C-000499 |
| 144 | Forklift and telehandler lifting | Do not assume standard fork capacity applies to a suspended load. | C-000499 |
| 145 | Forklift and telehandler lifting | Prevent rigging from unintentionally sliding or disengaging from the attachment. | C-000443 |
| 146 | Forklift and telehandler lifting | Maintain stability throughout lifting, placement and travel. | C-000500 |
| 147 | Forklift and telehandler lifting | Follow equipment-specific restrictions on boom extension, load position and travel. | C-000500 |
| 148 | Equipment removal and replacement | Verify equipment is disconnected from structural attachments, utilities and process systems before lifting. | C-000501 |
| 149 | Equipment removal and replacement | Establish applicable hazardous-energy isolation and line-breaking controls. | existing C-000242, C-000243 |
| 150 | Equipment removal and replacement | Identify residual contents that may affect load weight or center of gravity. | C-000502 |
| 151 | Equipment removal and replacement | Support equipment before removing load-bearing fasteners or connections. | C-000503 |
| 152 | Equipment removal and replacement | Verify the load is free before applying lifting force. | C-000501 |
| 153 | Equipment removal and replacement | Establish stable temporary support before releasing rigging. | C-000472 |
| 154 | Personnel lifting | Applicable restrictions and authorization for personnel hoisting. | C-000504 |
| 155 | Personnel lifting | Equipment and platform suitability. | C-000505 |
| 156 | Personnel lifting | Qualified planning and supervision. | C-000506 |
| 157 | Personnel lifting | Required inspections, trial lifts and proof testing. | C-000507 |
| 158 | Personnel lifting | Applicable fall protection. | C-000508 |
| 159 | Personnel lifting | Communication and controlled movement. | C-000509 |
| 160 | Personnel lifting | Environmental operating restrictions. | C-000510 |
| 161 | Personnel lifting | Emergency lowering and rescue arrangements. | C-000511 |

## 7. Applicability rules (design for implementation)

These implement candidate §6, the Engineer findings and Architect Responses 001 to 003. None is implemented. r2.2 changes are marked.

**Scope of these rules (PO rules, December 20, 2026 — `AGENTS.md`).** A JSA covers one crew at one work location and lists only the work being done. The rules are designed and tested against steps a foreman would write. They add no handling for wording that says work is excluded or not being done, and none for tasks spread over more than one location; such wordings are out of scope and are not regression cases. Where a step's wording is unclear, the hazards and controls are kept (PO-012 addendum).

1. **Lifting operation.** Recognized from lifting activity (lift, hoist, pick, fly, set with a crane, lower, swing, boom up/down, tail, upend, turn over, land, transfer, tandem, travel with a load) together with lifting equipment, rigging or a lifted object. A suspended load is established by the operation — the word *suspended* is not required (§6).
2. **Not a lifting operation.** Manual lifting, "pick up" (trash, materials), forklift forks carrying a load on the forks, an MEWP or aerial lift, and "lift station" do not establish suspended-load records. Brand names alone (Grove, Manitowoc, Liebherr, Link-Belt, Tadano, Terex, JLG, SkyTrak, Genie, Columbus McKinnon, Harrington, Coffing, Tirfor, Crosby) establish nothing.
3. **Inspection only.** Inspecting rigging or a crane with no lift presents H-RH-002 *Conditional* with inspection and removal-from-service controls (C-000432, C-000433; C-000535 for a crane), H-BT-002 (broken wire strands, C-000543) and H-BT-007 (handling, C-000542). Suspended-load, stability, swing and power-line records are added only when the inspection is during an active lift.
4. **Equipment classes** *(revised r2.2, F10)*. Recognizing a lifting hazard is separate from deciding which equipment rules apply.
   - **Cranes:** mobile, RT, AT, truck, crawler, lattice and carry-deck cranes; boom trucks; knuckle-boom cranes; derricks. These take the ground (H-RH-030), outrigger and level (C-000451), counterweight and configuration (C-000453), swing-area (H-RH-020, C-000454), shift-inspection (C-000535) and power-line assessment records.
   - **Tower cranes:** take the power-line, swing-area and stability records. Ground records apply only where set-up is described.
   - **Telehandlers, forklifts and excavators lifting a suspended load:** take H-RH-066 (attachment or lifting point, C-000499, C-000500), H-RH-029 (stability), H-RH-032 and the H-RH-044 assessment. These hazards and controls are recognized independently of which equipment rules cover the machine. They do **not** take the outrigger, counterweight or swing-area controls unless the task names that configuration: outriggers or stabilizers (C-000451), rotation or swing (C-000454, H-RH-020), or a rotating telehandler. Ground records (H-RH-030) need a ground, slope, excavation, vault or void cue.
   - **No rigging on the forks** *(PO rule, December 20, 2026)*. When a forklift or telehandler lifts a suspended load, C-000547 is always presented: slings, straps, chains and other rigging are never wrapped, choked or hung on or around the forks, and attach only to the lifting lug or approved lifting attachment (D-34, W-16).
   - **Which equipment rules cover the machine stays behind the scenes** *(field-level trim, §16)*. Whether a forklift, telehandler or excavator lifting a suspended load falls under the crane rules is not decided or shown in the JSA. These machines take the suspended-load, stability, attachment and power-line records above, the pick-and-carry control (C-000485) when they travel with the load, and the fork rule (C-000547) for forklifts and telehandlers. They never take the crane shift inspection (C-000535) (A-29, D-29, D-35). Forks carrying material (A-37, D-30) take none of the suspended-load records.
   - **Overhead bridge, gantry, jib and monorail cranes and hoists:** none of the ground, outrigger or counterweight records. They keep their own electrical exposures (rule 5) and take C-000539 on H-RH-041 (stop the hook before the top; the upper limit is not a normal stop). Overhead power lines follow rule 5 (D-38).
   - **Chain falls, lever hoists, come-alongs, Tirfor-type devices and winches:** H-RH-060, H-RH-023 and H-RH-075 by their use; C-000491 when a hoist is installed or used.
5. **Power lines** *(revised r2.2, F1)*. The work-zone **assessment** stays separate from confirmed **exposure**.
   - **Assessment.** For mobile, boom-type and tower crane operations, and for other equipment that can reach overhead lines, H-RH-044 is presented *Conditional* with C-000476 only. C-000476 covers the set-up, lift and travel route, and says to stop and verify when the work zone or a line's status is uncertain.
   - **Confirmed exposure.** When overhead power lines are identified, H-RH-044 is *Explicit* and ranked first, with C-000477 (clearance), C-000478 (utility owner or operator confirms de-energized, visible grounding at the worksite), C-000479 (stop) and C-000480 (emergency). For a crane operation, C-000529 adds the briefing, the visible boundary **and** at least one additional protective measure, with the dedicated spotter where required. The boundary and the protective measure are never presented as alternatives.
   - **Encroachment precautions for a lift** *(round 2)*. C-000529 requires the briefing, the visible boundary and at least one additional protective measure. When the operator cannot see the boundary, a dedicated spotter in contact with the operator is required **in addition**; that spotter never counts as the additional measure (D-26).
   - **Unloaded travel.** Moving a crane without a load takes H-RH-036 with the route check (C-000486) and the C-000476 assessment. Near identified lines it takes C-000530 in place of the lifting controls: the crew confirms the route, the clearance it needs and whether the move needs a dedicated spotter; if one is needed, no move without the spotter in constant contact, in any visibility; if the clearance can't be confirmed, stop; in poor visibility no move until the line is located and the route checked. Clearance values and the exact spotter trigger stay behind the scenes (P4-U5, W-9; round 4, A-44b). The lifting rule (C-000529) does not apply to unloaded travel. It never takes the pick-and-carry or load-swing controls (rule 21).
   - **Bridge, gantry and jib cranes** used indoors take no power-line assessment. Used outdoors where the crane, load or rigging can reach overhead lines, they take the assessment; when lines are identified, they take the confirmed-exposure controls like any other crane (D-38, field-level trim §16). Their own electrical exposures (runway conductors, festoons, pendant controls, work on energized crane circuits) keep the existing electrical records and are never suppressed by the crane recognition.
   - A wording that says no lines are present is not read (scope note above). The assessment stays *Conditional*, which is what Architect Response 001 asked for when the context does not establish otherwise.
6. **Pulling vs. lifting** *(revised r2.2, F12)*. A come-along, winch or Tirfor-type device used to pull horizontally takes H-RH-023 with C-000460 (an active pull establishes stored tension — rule 25) and H-RH-060, not suspended-load records. A pulling task that names a snatch block, reeving or a sheave adds H-RH-062 with C-000518, still with no suspended-load records. Using a pulling-only device for an overhead lift takes H-RH-075 first.
7. **Clamp roles** (extends the Package 003 distinction, revised r2.2, F15):
   - **Lifting clamps gripping the load** (plate, beam, pipe and drum clamps): H-RH-063, with C-000407 and the clamp-selection controls.
   - **Overhead beam clamps or trolleys positively identified as hanging a hoist** (the task names the hoist, chain fall, monorail or the load the clamp supports): H-RH-060, with structure capacity and loading direction (C-000489, C-000437), approval for lifting when installing (C-000346), compatibility and installation (C-000406), clamp inspection (C-000407) or trolley inspection (C-000544), existing-equipment checks and removal when unverifiable (C-000403, C-000404), end-of-travel protection for trolleys and monorails (C-000521), and the hoist inspection (C-000491). H-DF-026 is not presented for that role.
   - **Fall protection anchorage connectors:** unchanged — H-DF-026, H-DF-042 to H-DF-044.
   - **Ambiguous clamp or trolley wording** (no hoist, load or fall protection named — "install beam clamps", "install beam trolley", "inspect existing beam clamp"): the approved Package 003 path is kept unchanged, with H-DF-026 and its controls.
   - **Clamp hardware for hangers and supports:** fastening only.
   - A task naming more than one role keeps all applicable records. H-DF-026 is suppressed only for the clamp, trolley or lifting point that is positively identified as hoist support or an equipment lifting point — never for the whole mixed task.
8. **Process equipment and equipment removal** *(revised r2.2, F13)*. Lifting new fabricated pipe spools, pumps or vessels takes no process-isolation or process-contents records (P3-U17, implemented in v1.4.1-p12). Removing *existing* equipment takes H-RH-071 with C-000501, C-000502 and C-000503 (support before unfastening). Isolation and verification (C-000242) are added for a process system **or** for electrical, hydraulic, pneumatic or stored mechanical energy in the equipment being removed (a motor, drive, compressor, hydraulic unit, conveyor or other machine). Process-fluid and line-break controls (C-000243 and the process-piping records) are added only with process-system context.
9. **Vessels.** Lifting, tailing or upending a vessel is not vessel entry. Confined-space entry records require entry cues; when the task also names entry, they apply in full (rule 22).
10. **Multiple lifting devices** *(revised r2.2, F7)*. Tandem, two-crane, tailing-crane and hoist-to-hoist transfers take H-RH-056 first with the load-share and transfer controls (C-000487, C-000488, C-000468, C-000426). A lift supported by more than one crane or derrick also takes C-000534 (qualified person's plan, engineer where needed, lift director reviewing the plan with everyone) and C-000425. A hoist-to-hoist transfer without a crane or derrick takes C-000430 instead of C-000534.
11. **Personnel hoisting** *(revised r2.2, F4)*. Recognition and H-RH-073 / H-RH-074 are retained.
   - **Ordinary case:** C-000504 (the employer determines conventional access would be more hazardous or is not possible) and C-000505 (platform).
   - **Covered steel erection:** C-000528 replaces C-000504 only when the personnel lift itself is for structural steel erection work — for example, hoisting connectors or bolt-up crews to make or complete steel connections. A mention of steel, erected steel or a nearby erection crew is not enough. C-000528 removes only the conventional-access restriction; C-000505 and every other independently applicable control stay.
   - **Unclear governing requirements:** where the jurisdiction (for example, an operation that may be subject to MSHA requirements), the task scope or the method is unclear, recognition and the independently applicable controls stay and C-000532 is added.
   - C-000506 to C-000511 are **withheld** and are not in any selectable path — not in the suggestion list, Show More, search, presets or a reopened saved JSA.
   - Independently applicable controls (fall zone, communication, crane stability, power lines) still apply. Nothing presented implies the personnel lift is authorized.
12. **Critical and complex lifts.** Explicit terms (critical lift, engineered lift, tandem, near power lines, over occupied areas) rank H-RH-032 and the plan and supervision controls. No percentage-of-capacity threshold is used (§6).
13. **Tag lines** *(revised r2.2, F5)*. There is no universal tag-line requirement.
   - **Operation subject to MSHA requirements — established:** the task names MSHA or states that the site is MSHA-regulated. C-000519 is presented on H-BT-014, H-RH-022 and H-RH-046 with both conditions on every link: the operation is established, and the load may need steadying or guidance. The control's own wording carries the second condition. C-000458 is not presented alongside it, so it is never offered as an alternative to a required tag line.
   - **Context to check:** the task names a mine, quarry, pit or plant without establishing MSHA applicability — including a mine pit, a mine plant (for example, a beneficiation plant or a mine washer) and a bare "the plant". C-000533 is presented: confirm whether MSHA requirements apply, and where they do, attach the tag line. C-000519 is not presented on the word alone.
   - **Identified as construction or non-mining:** "pit" with construction context (excavation, foundation, elevator, pump or sump pit), and a plant named as a chemical, power, process, water or wastewater plant, establish nothing about MSHA. C-000458 applies as for any lift, through H-BT-014.
   - Tag-line use adds the entanglement (H-RH-022), handler-position (C-000520), release (C-000461), non-conductive (C-000516, near identified lines) and recoil (rule 6, H-RH-023 with C-000460 when the line is tensioned) protections.
   - **Recoil** *(F12)*: H-RH-023 and C-000460 follow rule 25 — for a tag line, when the task names a tensioned, taut or snubbed line, or a tag line used to hold a load back. Guiding a load with a tag line does not by itself assume the line is under dangerous tension.
14. **Independent exposures preserved.** Electrical, fall, hot work, excavation, confined-space, chemical, demolition, process and entertainment-rigging records apply on their own cues and are never suppressed because rigging is the primary activity (§6, rule 22).
15. **Landing and release** *(revised round 2)*. Land, set, place, rest and secure take H-RH-018, H-RH-069 and H-BT-015. Removing, releasing or unhooking rigging takes H-BT-015, never demolition records. H-RH-023 is added under rule 25: when the rigging or pulling device being released still carries the load or is tensioned (D-32), not when slack slings are unhooked from a landed load (D-31), and *Conditional* when the wording does not settle it (A-11).
16. **Assembly and disassembly.** "Assemble", "erect", "dismantle" or "disassemble" a crane, or counterweight installation, takes H-RH-039 first, never demolition or entertainment-rigging records.
17. **Multiple-lift rigging** *(revised r2.2, F3)*. Christmas-treeing, multiple-lift rigging assemblies and multiple-member lifts take H-RH-076 first.
   - **Confirmed structural steel erection** — the task names structural steel or steel members together with erection, setting or connecting work (erect, set, connect, connectors, raising gang, christmas-tree structural steel), and names no mine or MSHA context. C-000522 to C-000527, C-000037 and C-000031 are presented, with the verified numbers in C-000522 (no more than five members), C-000523 (5 to 1 safety factor; each attachment point within its own certified rating) and C-000525 (at least 7 feet apart).
   - **Not confirmed** — no erection cue, jurisdiction unknown (for example, "at the plant"), an operation subject to MSHA requirements, or members other than steel beams (precast, pipe, panels). H-RH-076 is recognized with C-000531 (confirm the requirements, manufacturer approval and lift plan before proceeding), C-000419 and C-000457. None of C-000522 to C-000527 is presented, so the steel-only sequence and numbers are not exported as a universal rule. "Not MSHA" is never treated as confirmation.
   - The r2.1 MSHA non-numeric variants of C-000522, C-000523 and C-000525 are withdrawn; they are not a substitute authorization.
   - A tandem or two-crane lift (H-RH-056) and a single load on a multi-leg sling (H-RH-003) are not multiple lifts.
18. **More protective requirement** *(SIL PO Decision 007)*. Where regulatory, manufacturer and project or client requirements overlap, the controls defer to the more protective one. No Adena-specific threshold or definition is introduced.
19. **Fall zone** *(r2.2, F2; revised round 2)*. C-000033 (stay out from under the suspended load) stays the default on every lift. Only the applicable exception is routed with it:
   - **Ordinary lifts** (not confirmed structural steel erection): C-000457 limits entry to the work and phase — hooking, unhooking or guiding a stationary load, receiving the load as it is landed, making the initial connection — with a qualified rigger, a load secured against displacement and closed hook retention. During tilt-up or tilt-down, a worker stays out unless assigned an essential part of the lift that can't be done from outside the fall zone, and no one goes directly beneath the load; an unassigned worker stays out (round 4, D-27). It never permits anyone under a moving load or anyone not needed at the landing (D-16, D-27).
   - **Confirmed structural steel erection:** C-000545 replaces C-000457 wherever C-000457 is linked (H-BT-014, H-RH-018, H-RH-042, H-RH-063, H-RH-074, H-RH-076). It restates the stay-clear default and limits the below-load exception to the connectors making the initial connection and the workers hooking or unhooking that load, on its preplanned route, with the same rigging conditions; no other crew member gets it (D-37). C-000034 (connectors) and the multiple-lift connector controls (C-000526, C-000527) stay (M-13).
20. **Signals** *(r2.2, F6)*. C-000429 requires a qualified signal person when the operator cannot see the load, landing area or travel path, when the operator or the person handling the load calls for one because of a site-specific concern, or when site rules require one. A travel or power-line spotter (C-000529, C-000530) is never presented as a substitute. C-000468 requires one designated signaler at a time; C-000467 keeps anyone's stop signal; C-000466 requires a proper signal, received and understood, before restarting after a communication loss.
21. **Inspection, brakes and crane movement** *(r2.2, F8; trimmed to field level, §16)*.
   - Slings and their attachments get the daily inspection by a competent person designated by the employer; rigging is also checked before use on each shift and as needed during use; defective rigging is removed (C-000432, round 2). Rigging without legible required identification and rated capacity is not used (C-000433).
   - A crane takes C-000535: the crew confirms the shift inspection is done and the crane has no defect that affects safe operation. The inspection itself, brake tests and upper-limit tests belong to the equipment's inspection program and manufacturer guidance, not the JSA.
   - Before the full lift, the crew raises the load a few inches and holds it to check the balance, the rigging and that the brakes hold (C-000455). A hoist gets its pre-use check (C-000491). Brake-test thresholds and repetition rules are not placed in the JSA (D-24, D-28, D-33, D-36).
   - On an overhead crane or hoist, the crew stops the hook before the top and never uses the upper-limit switch as a normal stop (C-000539). Trolley end stops are separate (C-000521) (D-9, D-24).
   - Dragging a load or pulling it sideways with a crane is prohibited without exception (C-000537). Side loading of hardware follows its design and rating (C-000437).
   - Any equipment that travels with a suspended load takes the pick-and-carry control (C-000485) (D-23, D-29, D-35).
   - An unloaded move takes the route check (C-000486) and never the pick-and-carry (C-000485) or load-swing (C-000464) controls.
22. **Legacy supersession** *(revised r2.2, F16)*. A legacy line is suppressed only when (a) a canonical record presented for the same task covers the same exposure, or (b) the line is positively inapplicable because a recognized meaning rules it out (for example, "lift station" is not lifting, "panel" in "precast panel" is not an electrical panel). A failed or partial classifier match never removes a legacy line. Independent legacy coverage — overhead work, swing area, demolition, vessel entry, electrical-panel work and entertainment rigging — stays whenever its own cues are present, including in mixed tasks (regression M-16 to M-19).
23. **Protected wording and saved JSAs** *(r2.2, F14)*. The prior wording of the generalized records (T-15 to T-19) stays an alias of the same ID. Saved and reopened JSAs, signed or not, keep and display the text they were saved with. No signed content is rewritten by this package, and the A3-U1 document-integrity behavior in v1.4.1-p12 applies unchanged.
24. **Steel handling vs. erection** *(r2.2, F14)*. Structural steel erection (erect, set, connect, bolt up, connectors, decking) takes C-000034 to C-000037. Handling steel in a shop or yard, or lifting steel that is not being erected, takes C-000472 (stable support before slackening) and not C-000034, C-000035 or C-000037. Cutting a member that is rigged or suspended keeps C-000036 (the approved Package 002 relationship) whether or not it is erection.
25. **Stored tension** *(round 2)*. H-RH-023 with C-000460 is presented when the task establishes stored tension: an active pull (winch, come-along, tugger, lever hoist or other pulling device pulling or holding a load), a tensioned, taut or snubbed line, a tag line used to hold the load back, or releasing rigging or a pulling device that still carries the load. Routine removal of slack rigging from a landed load does not. Where the wording does not settle it, H-RH-023 is presented *Conditional* (PO rule: keep when unclear). Neither a horizontal pull nor a snatch block by itself adds suspended-load records.

## 8. Ranking (candidate §7)

| Situation | First records |
|---|---|
| Crane set-up near an excavation or over a vault | H-RH-030, H-RH-029 |
| Hoisting near overhead power lines | H-RH-044 |
| Synthetic slings over sharp steel | H-RH-008, H-RH-002 |
| Upending or tailing a vessel | H-RH-006, H-RH-056 |
| Landing structural steel | H-BT-015, H-RH-018, H-BT-014 |
| Chain hoist from a beam | H-RH-060 |
| Tandem or multiple-crane lift | H-RH-056 |
| Personnel platform | H-RH-073, H-RH-074 |
| Large panel in gusty wind | H-RH-046 |
| Snagged load | H-RH-054 |
| Pulling-only device used to lift | H-RH-075 |
| Crane assembly or disassembly | H-RH-039 |
| Christmas-treeing / multiple-lift rigging | H-RH-076 |
| Crane traveling unloaded near identified power lines *(r2.2)* | H-RH-044, H-RH-036 |
| Removing existing equipment *(r2.2)* | H-RH-071 |

Consequence class 3 (highest) is proposed for H-RH-002, 029, 030, 039, 041, 044, 056, 063, 066, 071, 073, 074, 075 and 076, and for H-BT-014 / H-BT-015. Class 2 is proposed for the rest. The initial suggestion count, Show More, no padding and no automatic selection are unchanged.

## 9. Legacy library — proposed supersession and collision corrections

| Legacy line (entry) | Disposition |
|---|---|
| 5 Rigging — Suspended load / dropped load | H-BT-014, H-RH-002 |
| 5 Rigging — Struck-by from swinging load | H-BT-014 |
| 5 Rigging — Crushing / caught-between from load | H-BT-014 (H-RH-018 at landing) |
| 5 Rigging — Pinch points in rigging components | H-RH-016 |
| 5 Rigging — Stored energy in rigging under tension | H-RH-023 |
| 5 Rigging — Rigging failure from overload or damage | H-RH-002, H-RH-003 |
| 5 Rigging — Line of fire during rigging operations | H-RH-023, H-BT-014 |
| 5 Rigging — Overhead work hazard | Superseded only when H-BT-014 or H-BT-018 is presented for the same task; otherwise kept *(r2.2, §7.22)* |
| 5 Rigging — Swing radius exposure | H-RH-020 where a crane or named rotating equipment is recognized; otherwise kept *(r2.2, §7.22)* |
| 6 Crane — Suspended load / struck-by | H-BT-014 |
| 6 Crane — Crane swing radius exposure | H-RH-020 |
| 6 Crane — Equipment tip-over from overload or soft ground | H-RH-029 |
| 6 Crane — Power line contact | H-RH-044 (class per §7.5) |
| 6 Crane — Rigging failure | H-RH-002 |
| 6 Crane — Dropped load | H-RH-002 |
| 6 Crane — Crushed-by from crane movement | H-RH-020 |
| 6 Crane — Communication failure between operator and rigger | H-RH-050 |
| 6 Crane — Ground bearing failure under outriggers | H-RH-030 (mobile equipment only) |
| 25 Overhead — Overhead load exposure | H-BT-014 when a load is lifted; otherwise kept *(r2.2)* |

Every supersession above applies only when the canonical record it names is presented for the same task (§7.22, r2.2). A failed or partial classifier match leaves the legacy line in place.

**Keyword collisions found in v1.4.1-p1.** Phrase-scoped corrections are proposed: the keywords stay, and the false readings are masked. Re-checked on v1.4.1-p12c on December 20, 2026 (production crosswalk §C): all are still present except the pipe-spool reading, corrected by P3-U17.

| Phrase | False reading today | Correction |
|---|---|---|
| manual lifting, lift boxes, "pick up" | Rigging and crane entries (suspended load, tip-over) | "lifting" / "pick" count only with lifting equipment or rigging |
| remove / dismantle rigging, crane or pump | Demolition entry | Removal of rigging, cranes and equipment is not demolition |
| vessel, tank, vault (lifting or setting up over) | Confined-space entry | Entry cues required |
| panel (precast, rockwork, large panel) | Electrical-panel entry (shock, arc flash) | Electrical only with electrical cues |
| counterweight (crane) | Entertainment rigging / fly system, pyrotechnics | Crane context masks the stage entry |
| beam (lifting a beam, chain fall on a beam) | Steel erection leading-edge fall | Leading-edge records only with erection or elevation cues |
| overhead bridge crane | Mobile-crane entry (outriggers, ground, power lines) | Bridge, gantry and jib cranes mapped separately (§7.4) |
| JLG telehandler | Aerial-lift entry | Brand alone establishes nothing; telehandler is equipment for lifting |
| pipe spool / flange | Process-piping entry (P3-U17) | **Corrected in v1.4.1-p12** (P3-U17). The spool still gets no lifting records (CD-9). |
| lifting point (excavator) | H-DF-026 anchor failure (fall protection, suspended access or lifting anchors) | An equipment lifting point is not an installed anchor |

## 10. Scheduled corrections — implemented (r2.2)

A3-U1 (legacy signed JSA document integrity), P3-U17 (pipe-spool fabrication), P3-U18 (sharp-metal control applicability) and P3-U19 (non-torch roofing) were implemented ahead of Package 004, under the acceptance evidence in Architect Response 003 findings 13 and 17. They are in production v1.4.1-p12c (GitHub Pages; Cloudflare deployed December 20, 2026, PO device check passed).

| Correction | Implemented in | Acceptance assertions |
|---|---|---|
| A3-U1 | PR #4 (`4010bc8`, v1.4.1-p12) | `tests/sil-next-cycle.js` A3-U1 checks: original signatures, names and timestamps unchanged; a recovered baseline marked as not the original signed version; individual re-acknowledgment after a material edit; administrative edits classified as before; accurate PDF and revision history; prior-day rejection; no fabricated historical record |
| P3-U17 | PR #4, PR #8 (`1d3729b`, p12b) | New-spool fabrication with no process records; in-service, pressurized and flange-break cases keep them; mixed new-spool plus existing-flange cases keep every applicable relationship; existing non-process equipment removal keeps isolation and support controls |
| P3-U18 | PR #4 | Sharp steel alone adds no cutting-tool controls; a positive cutting case (cut, saw, torch, bevel, fabricate) keeps them |
| P3-U19 | PR #4, PR #10 (`c318cf9`, p12c) | TPO, EPDM and adhered roofing get no torch or kettle records; torch-applied, kettle and mixed torch/non-torch tasks keep them |

PR #4 was merged at the Product Owner's word without an Architect approval on its final commit; PRs #8 and #10 have Architect approval. Architect closure of these four register items is still open (`SIL-UNRESOLVED-REGISTER.md`). The Package 004 crosswalk (§C) is now run against this base, and the Package 004 regression scenarios 12, 2, 3, 22, M-2 and A-13a cover the interaction with P3-U17 and P3-U18.

## 11. r2 — Architect Response 001 and SIL PO Decision 007

`SIL-PKG-004-ARCHITECT-RESPONSE-001.md` and `SIL-PO-DECISION-007.md` are preserved verbatim.

| Disposition | r2 change |
|---|---|
| Reconciliation approach accepted; record-level acceptance pending, with P-1 to P-5 | No change. P-1 to P-5 stay proposed. |
| Electrical: assessment vs. exposure | §7.5. Clearance controls on H-RH-044 apply only when lines are identified. *Conditional* for mobile, boom-type and tower crane operations unless the context establishes no lines. None of these on bridge cranes. |
| Tag lines: MSHA requirement; no universal requirement; conductivity, entanglement, recoil, positioning, effectiveness | C-000519 (mine sites) and C-000520 (handler position). §7.13. |
| Four clamp applications accepted; hoist-support clamps and trolleys | H-RH-060 retitled to include unintended travel. C-000406, C-000407 and C-000521 (end-of-travel) attached. C-000489 reworded to capacity and loading direction. §7.7. |
| Multiple-lift rigging added | New record H-RH-076 and controls C-000522 to C-000527. Numeric limits verified against 1926.753(e) by the Engineer but kept out of user-facing text. §7.17. |
| Personnel hoisting: retain recognition, withhold unvalidated controls, no implied authorization, steel erection separate | C-000506 to C-000511 withheld. C-000504 not presented for steel erection. §7.11. |
| 20 production defects accepted, subject to crosswalk review; A3-U1 and P3-U17 to P3-U19 preserved | No change. |
| 12 additional regression scenarios | `SIL-PKG-004-REGRESSION.md` §D |
| SIL PO Decision 007: no Adena-specific requirements; follow the more protective requirement; no unsupported thresholds | No policy records. Rewording: C-000425 (lift plan), C-000430 (supervision) and C-000483 (lightning) defer to applicable requirements. §7.18. |

## 12. r2.1 — Architect Response 002

`SIL-PKG-004-ARCHITECT-RESPONSE-002.md` is preserved verbatim.

| Clarification | r2.1 change |
|---|---|
| MSHA applicability | C-000519 reworded: "On operations subject to MSHA requirements, attach tag lines to suspended loads that may need steadying or guidance." The condition is now *operation subject to MSHA requirements* (§7.13). "MSHA" names the jurisdiction; it is not a regulatory citation. Section and part numbers stay out of user-facing text. |
| Numerical requirements, evaluated against Architect Response 002's five conditions | **Included** in C-000522 (no more than five members), C-000523 (5 to 1 safety factor) and C-000525 (at least 7 feet apart). See the evaluation table below. |
| Personnel hoisting: the steel-erection exception is not unrestricted authorization | New C-000528 is presented for steel-erection personnel lifts instead of C-000504. C-000505 is retained. C-000506 to C-000511 stay withheld. |
| P4-U8, P4-U9 | Retained as open. |
| Record-level review | The four records are provided at r2.1. P-1 to P-5 and record-level acceptance remain pending. |

**Numerical requirement evaluation (multiple-lift rigging)**

*r2.2 note:* the MSHA non-numeric variants described below are withdrawn, and the numbers now need confirmed structural steel erection, not only the absence of MSHA context (§7.17, §13 F3).

| Condition (Architect Response 002) | Assessment |
|---|---|
| Operation correctly recognized | H-RH-076 only for christmas-treeing, multiple-lift rigging assemblies or multiple-member steel lifts. Not for tandem lifts, multi-leg slings or single-member lifts (regression D-1 to D-4). |
| Requirement validated | Engineer-verified against 1926.753(e)(1)(ii), (e)(2) and (e)(4)(iii) (review §8). Architect validation is pending as part of record-level acceptance. |
| Jurisdiction established | The requirement is the construction steel-erection standard (federal OSHA; the WA and MI state plans checked carry the same values). The numeric wording is presented for construction steel erection. On operations subject to MSHA requirements, the non-numeric variant is presented. |
| Not generalized | The numbers sit only in the three multiple-lift controls and nowhere else. Sling-angle, capacity and spacing controls for ordinary lifts carry no numbers. |
| Practical value | The member count, spacing and safety factor are what a foreman and rigger check in the field. |

Other verified numbers were not added; Architect Response 002 asked only for the multiple-lift values. These include the 20 ft power-line clearance, Table A distances, the 50 ft distance above 350 kV and the dedicated spotter within 20 ft during travel. They can be evaluated the same way on request (review §9).

## 13. r2.2 — Architect Response 003

`SIL-PKG-004-ARCHITECT-RESPONSE-003.md` (the Architect review of r2.1, VERDICT: CHANGES) is preserved verbatim. Findings 13 and 17 set the acceptance evidence for A3-U1 and P3-U17 to P3-U19, which were implemented in v1.4.1-p12 to p12c (§10). r2.2 answers findings 1 to 16 in the records and finding 17 in the records and the regression library. No application file changed.

**PO rules applied (December 20, 2026, `AGENTS.md`).** The rules are judged against steps a foreman would write, for one crew at one work location, listing only the work being done (§7 scope note). Two requested cases rest on wording a foreman does not write, and are handled as follows:
- *"Mine lift not needing guidance"* (F5): a JSA step does not state that a load needs no steadying. C-000519 carries that condition in its own wording, and the PO rule keeps controls when the wording is unclear, so an established MSHA lift presents C-000519 (M-5a). No separate case is added.
- *"No overhead lines present"* (r2.1 D-10): wording that says something is absent is out of scope. D-10 is rewritten as an open-yard crane set-up with no lines identified, which keeps the assessment *Conditional* without reading a negation.

| Finding | r2.2 change | Regression |
|---|---|---|
| F1 Power lines | C-000476 reworded (set-up, lift and route; stop and verify when uncertain). C-000477 is the clearance only. New C-000529 (briefing, visible boundary **and** an additional protective measure, dedicated spotter where required — not alternatives). C-000478: utility owner or operator confirmation and visible grounding at the worksite. New C-000530 for unloaded travel. Bridge cranes keep their own electrical records (§7.5). | A-8, A-44, A-44a, D-8, D-10, D-25, W-4, W-5 |
| F2 Fall zone | C-000457 reworded: entry only by work and phase, with qualified rigger, secured load and closed hook retention; never under a moving load. C-000033 stays the default. Steel-erection provisions and connector controls kept (§7.19). | A-30, D-16, W-2, W-3 |
| F3 Multiple lifts | Numbers only for confirmed structural steel erection. C-000523 adds the manufacturer basis and each attachment point within its own rating. New C-000531 (confirm requirements, manufacturer approval and lift plan) outside that scope. MSHA non-numeric variants withdrawn (§7.17). | D-1, D-2, D-3, D-4, D-13, D-14, D-15, M-6, W-1, W-9 |
| F4 Personnel hoisting | C-000528 only when the personnel lift is for covered steel erection work. C-000504: employer determination. New C-000532 when the governing requirements are unclear. Withheld controls out of every selectable path (§7.11). | A-36, D-12, D-17, D-18, W-7, W-8 |
| F5 Tag lines | MSHA context is checked, not assumed: C-000519 only when established, with both conditions on every link (H-BT-014, H-RH-022, H-RH-046). New C-000533 when a mine, quarry, pit or plant is named that is not identified as construction or non-mining. C-000458 not presented where C-000519 applies (§7.13). | M-5, M-5a, D-11, D-19, D-20 |
| F6 Signals | C-000429: operator or load handler may call for a signal person; a spotter is not a substitute. C-000468: one designated signaler. C-000466: restart only after a proper signal is received and understood. Duplicate C-000431 removed (§7.20). | A-33, W-6 |
| F7 Tandem | New C-000534 (qualified person's plan, engineer where needed, lift director reviewing the plan with everyone) for multiple-crane or derrick lifts. Hoist-to-hoist transfers keep a separate path with the load-share and transfer controls (§7.10). | D-3, A-14, A-16 |
| F8 Inspections and movement | C-000432 (shift inspection, qualified inspector, removal), C-000433 (legible rating required). New C-000535 (crane shift inspection), C-000536 (brake test, apart from the balance lift C-000455), C-000537 (no dragging or side pulling with a crane, no exception), C-000538 (loaded travel supervision and capacity decision). Unloaded moves never take C-000485, C-000538 or C-000464 (§7.21). | A-1, A-28, A-44, D-23 |
| F9 Assembly and travel limits | C-000513 recognizes qualified employer procedures without overriding manufacturer prohibitions, with the director's qualifications. C-000515 gated to cranes that have or need the device. New C-000539 for overhead hoist upper travel. | A-34, A-35, D-24 |
| F10 Equipment classification | Equipment rules separated from hazard recognition. Forklifts, telehandlers and excavators keep stability, attachment and power-line assessment, and take outrigger, counterweight or swing controls only on named configuration (§7.4). | D-21, D-22, A-29, A-28 |
| F11 Lost or overbroad relationships | C-000445 linked to H-RH-006. New C-000540 (load-material weakening on H-RH-010 and H-RH-059), C-000541 (non-synthetic rigging and chemicals), C-000542 (heavy rigging handling), C-000543 (wire rope). Welding, wrench, drilling and deburring controls stay on their own cues. | M-9 to M-12 |
| F12 Pulling and hoist support | Recoil (H-RH-023, C-000460) on a tensioned line only. C-000491 linked to H-RH-060 for hoist installation and use. H-RH-062 and C-000518 on pulls that name a snatch block, reeving or sheave, with no suspended-load records (§7.6, §7.13). | A-18, A-30, A-30a, A-48a |
| F13 Equipment removal | C-000242 on process context **or** machine energy cues; C-000243 on process context only; C-000503 kept (§7.8). Already implemented for the existing library in p12 (sil-next-cycle U17-9, U17-10, A59-8). | A-13, A-13a, A-12, M-2 |
| F14 Protected steel and hot work | C-000036 keeps the P002 rigged-or-suspended cutting relationship. C-000037 gated to erection; C-000472 to "not structural steel erection", so shop handling keeps the stable-support check. Old wording stays an alias; signed content is never rewritten (§7.23, §7.24). | M-13, M-14, M-15 |
| F15 Protected anchor coverage | H-RH-060 carries C-000346, C-000403 and C-000404 with C-000406 and C-000407 (clamps), and new C-000544 (trolleys). H-DF-026 is suppressed only for the positively identified hoist-support or lifting-point role; ambiguous wording keeps the approved path. Before/after below. | P-4 table below; D-5, D-6, M-1 |
| F16 Legacy supersession | A legacy line is suppressed only when a canonical record for the same exposure is presented or the line is positively inapplicable (§7.22, §9). The 20 production defects were re-run on v1.4.1-p12c (crosswalk §C). | M-16 to M-19; crosswalk §C |
| F17 Acceptance evidence | Summary count corrected (r2.1 had 80). Crosswalk defects renamed CD-1 to CD-20. Each correction is linked to assertions (§10, regression §F). Assertions that change under P-1 to P-5 are listed in regression §F. | Regression §F |

**P-4 and P-5 before/after expectations (F15).** "Before" is the approved Package 003 behavior in v1.4.1-p12c; "after" is the Package 004 proposal.

| Scenario | Task | Before (approved, p12c) | After (Package 004 proposal) |
|---|---|---|---|
| FP-10 | Install lifting beam clamps for rigging | H-DF-026, H-BT-001; C-000406, C-000407; legacy rigging lines | Role not positively identified (no hoist or load named) — **unchanged**: H-DF-026 with C-000406, C-000407; H-BT-001. The legacy rigging lines are superseded by H-RH-002 *Conditional* only where it is presented (§7.22). |
| FP-18 | Install beam clamp to hang chain hoist | H-DF-026; legacy "Suspended load / dropped load"; no FP connector records | Hoist support positively identified — H-RH-060 **first** with C-000346, C-000406, C-000407, C-000489, C-000437, C-000491; H-DF-026 not presented; H-RH-002 *Conditional* replaces the legacy suspended-load line; FP connector records still excluded |
| FP-19 | Install beam trolley for monorail hoist | H-DF-026; no FP connector records | H-RH-060 **first** with C-000346, C-000406, C-000544 (trolley inspection, not the jaw wording of C-000407), C-000521, C-000489, C-000491; H-DF-026 not presented |
| ED-1-1 to ED-1-4 | Install clamp anchors · Install beam clamps · Install clamp-on anchor · Install beam anchor | H-BT-001; H-DF-026; C-000346, C-000406, C-000407 | **Unchanged** — no hoist, load or lifting role named |
| ED-1-5 | Install beam trolley | H-BT-001; H-DF-026; C-000346, C-000406, C-000407 | **Unchanged** — the trolley's role is not named, so the approved anchor path is kept |
| ED-1-9 | Hang chain hoist from beam clamp and rig the load | H-DF-026, H-BT-001, C-000406; legacy suspended-load and swinging-load lines | H-RH-060 **first** with the carried controls; H-BT-001 kept; H-BT-014 and H-RH-002 replace the legacy suspended-load and swinging-load lines; H-DF-026 not presented |
| ED-1-10 | Inspect existing beam clamp before use | H-DF-026; C-000403, C-000404, C-000407 | **Unchanged** — no hoist role named |
| FP-21 | Install beam clamp for fall protection and rig chain hoist from a separate clamp | H-DF-026, H-DF-042; C-000408, C-000417; legacy suspended-load line | Mixed — H-DF-026 and H-DF-042 to H-DF-044 with the connector controls **kept** for the fall protection clamp, **and** H-RH-060 for the hoist clamp |
| A-29 (P-5) | Lift equipment using approved excavator lifting point | H-DF-026 and legacy lines | H-RH-066 with C-000499; H-DF-026 not presented for the equipment lifting point; any installed or fall protection anchor named in the same task keeps H-DF-026 |

## 14. r2.2, round 2 — Architect review on PR #12

The Architect reviewed r2.2 at `77b9580` on PR #12 (VERDICT: CHANGES, eight findings). The review is on the pull request; the changes are recorded here. The finding numbers below (R1 to R8) are that review's.

| Finding | Change | Regression |
|---|---|---|
| R1 Power lines | C-000529: when the operator cannot see the boundary, a dedicated spotter is required in addition, and it does not count as the additional measure. C-000530: verified route, travel clearance decided for it, dedicated spotter in continuous contact; the lifting rule does not apply to unloaded travel (§7.5). | D-26, A-44a, W-4, W-10 |
| R2 Fall zone | C-000457: tilt-up and tilt-down need the employer's determination that the task cannot be done from outside the fall zone; no one directly beneath. New C-000545 routes the steel-erection exception in place of C-000457 for confirmed structural steel erection, on every hazard where C-000457 is linked (§7.19). | D-16, D-27, M-13, W-2, W-3 |
| R3 Inspection and lift director | C-000432: daily sling and attachment inspection by the employer's designated competent person, with the shift and as-needed checks kept. C-000534 names the lift director's qualifications. | A-1, D-3, W-11, W-12 |
| R4 Brake test | C-000536 is for construction cranes (Codex follow-up: overhead and gantry cranes take new C-000546, keyed to the rated load — D-33, W-15), triggered by maximum line pull (not chart capacity) or the manufacturer, repeated as required; the balance lift is not a brake test. Overhead hoists use C-000491. The numeric threshold stays a validation item (P4-U5), not user-facing text (W-9). | D-24, D-28, W-13 |
| R5 Upper limit | C-000539: a no-load test at the start of each operator's shift and more often where the manufacturer requires (Codex follow-up), never a routine stop; basis recorded as the overhead crane and hoist provisions, not the crane anti-two-block rule. Trolley end stops stay separate. | D-24, W-14 |
| R6 Equipment coverage | Coverage decided by configuration and operation: hook- or winch-configured equipment moving a suspended load takes C-000535 and C-000538; *Conditional* when not stated (§7.4). | A-28, D-29, D-30, A-29 |
| R7 Protected steel wording | §3 paragraph reconciled with §4 and §7.24: C-000036 kept for rigged-or-suspended cutting, C-000037 erection-only, C-000472 for steel handling; aliases kept. | M-14, M-15 |
| PO rule (Dec 20) | New C-000547: no rigging wrapped, choked or hung on the forks; rigging attaches only to the lifting lug or approved lifting attachment, on every forklift or telehandler suspended-load lift (§7.4). | D-34, W-16, A-28, A-38, D-22, D-29 |
| R8 Stored tension | One rule (§7.25): an active pull, a tensioned line, or releasing rigging that still carries load. Slack unhooking does not; unclear wording is *Conditional*. | A-11, A-19, A-48a, D-31, D-32 |

## 15. r2.2, round 3 — Architect review of `d4f39b1` on PR #12

The Architect reviewed `d4f39b1` (VERDICT: CHANGES, five findings, S1 to S5) and confirmed the inspection, lift-director, protected-steel and stored-tension fixes. The PO rule on rigging and forks (C-000547) was added at `58ecc9f` before this round.

| Finding | Change | Regression |
|---|---|---|
| S1 Excavators | The crane inspection and loaded-travel controls (C-000535, C-000538) are gated to cranes and to hook- or winch-configured forklifts and telehandlers; an excavator lifting with rigging never takes them, whatever its attachment, and keeps its suspended-load, stability, attachment and electrical controls (§7.4, §7.21). | A-29, D-35 (with D-29, D-30) |
| S2 Brake tests | C-000536 applies to construction cranes including overhead and gantry cranes not permanently installed; it is tested on each qualifying lift, with the first lift tested on a run of repetitive qualifying lifts; the threshold stays internal. C-000546 applies to overhead and gantry cranes: alone when permanently installed, with C-000536 otherwise (§7.21). | D-28, D-33, D-36, W-13, W-15 |
| S3 Upper limit | C-000539 (shift-start no-load test) is for overhead and gantry cranes. New C-000548 gives standalone construction overhead hoists the manufacturer's procedure and interval. Neither is a loaded test or a routine stop. | D-24, D-33, W-14, W-17 |
| S4 Power lines | C-000529: the blind-boundary spotter stays in continuous contact and can judge the clearance. C-000530: a route keeping the required unloaded-travel clearance for speed and ground, the boom or mast lowered enough to keep it, and in poor visibility both reliable line location and a verified safe path. Spotter trigger and values stay internal (§7.5). | D-26, A-44a, W-4, W-10 |
| S5 Fall zone | C-000457: tilt-up and tilt-down entry only for an essential guiding, monitoring or directing role or the initial attachment or detachment that the employer has determined cannot be done from outside. C-000545 restates the stay-clear default and limits the steel exception to the identified roles on the preplanned load route (§7.19). | D-27, M-13, D-37, W-2, W-18 |

## 16. Field-level trim — PO decision, December 20, 2026

**Decision.** On December 20, 2026 the PO paused PR #12 and reset its depth: the app helps a foreman brief the work the crew is doing at one location — the steps, what can hurt someone and what the crew will do about it. It does not turn that brief into a crane inspection checklist or a regulatory classification exercise. The PO said yes (Claude Duet, 17:30Z) to trimming Package 004 to field-level content and to adding the matching scope rule to the review guidelines (separate PR). The Architect's own scope note, relayed by the PO the same minute, agrees: excavator classification stays behind the scenes; brake and hoist-limit thresholds, repetition rules and inspection procedures stay in equipment guidance; power lines and fall zones stay in the JSA, short and specific to the task; block only for a missing, misleading or unsafe suggestion on steps a foreman would write.

**What changed in this document.** Earlier sections (§13 to §15) keep their history; where they differ from this section, this section governs.

| Area | Before (round 3, `372d563`) | After (field-level trim) |
|---|---|---|
| Brake tests | C-000536 (line-pull threshold, each qualifying lift, first of a repetitive run) and C-000546 (each load near rated load) | Both **withdrawn** from the JSA. C-000455 now reads: raise the load a few inches and hold it to check the balance, the rigging and that the brakes hold. Thresholds and repetition rules belong to the equipment's inspection program and the manufacturer |
| Upper limits | C-000539 (shift-start no-load test, overhead and gantry cranes) and C-000548 (standalone hoist, manufacturer's procedure and interval) | C-000548 **withdrawn**, merged into C-000539, which now reads: stop the hook before it reaches the top; never use the upper-limit switch as a normal stop. Test timing and procedure stay with the equipment's inspection |
| Crane shift inspection | C-000535 for cranes and for hook- or winch-configured forklifts and telehandlers, never excavators; *Conditional* when the configuration was not stated | C-000535 for cranes only, reworded as a crew check: confirm the shift inspection is done and don't run the crane with a defect that affects safe operation |
| Loaded travel | C-000538 (competent-person supervision and capacity decision) added to the pick-and-carry control | C-000538 **withdrawn**. C-000485 (travel with a load only where the manufacturer allows it, at the right capacity) covers any equipment that travels with a suspended load |
| Equipment classification | Rule 4 decided whether a forklift, telehandler or excavator was covered by the crane rules | Kept behind the scenes. These machines take their own suspended-load, stability, attachment, travel and power-line records, and never the crane shift inspection |
| Power lines | Long C-000529 and C-000530 wording; overhead and gantry cranes took no power-line records | C-000529 and C-000530 shortened to plain field wording with the same protections. A bridge, gantry or jib crane used outdoors takes the assessment, and named lines take the confirmed-exposure controls like any other crane (answers the Codex finding on `372d563`, regression D-38) |
| Fall zone | Long C-000457 and C-000545 wording, including the employer's determination for tilt-up | Shortened to plain field wording with the same limits: who may go in, when, and never under a moving load |

**Counts.** 130 proposed controls stay registered (C-000419 to C-000548): 120 selectable, 6 withheld (C-000506 to C-000511) and 4 withdrawn (C-000536, C-000538, C-000546, C-000548). Withdrawn IDs are not reused. Regression: 121 task scenarios (D-38 added) and 18 wording assertions; W-13 to W-15 and W-17 were rewritten for the trim.

**Not changed.** Nothing is implemented; no app file changes. The protected baseline, the Lane 2 gates and the PO rules already recorded (keep hazards when wording is unclear; one JSA per crew location; no rigging on the forks, C-000547) stay as they are.

## 17. Round 4 — Architect review of `33b144d` on PR #12

The Architect found the field-level trim on target (no-rigging-on-forks kept, outdoor gantry keeps its power-line controls, equipment classification and test schedules out of the JSA) and asked for two wording fixes (VERDICT: CHANGES).

| Finding | Change |
|---|---|
| 1. C-000530 (moving an unloaded crane near power lines) | "Spotter when the clearance is hard to judge" could let a crew skip a required spotter on a clear day. C-000530 now says to confirm the route, the clearance it needs and whether the move needs a dedicated spotter; if one is needed, don't move without one in constant contact with the operator; if the clearance can't be confirmed, stop. Distances and the spotter trigger stay behind the scenes. New A-44b: good visibility, spotter still required. W-10 revised |
| 2. C-000457 (tilt-up) | "Go in only if your job can't be done from outside" left workers to decide for themselves. Now: stay out unless assigned an essential part of the lift that can't be done from outside; nobody goes directly under the load. D-27 and W-2 check that an unassigned worker stays out. C-000545 unchanged |

Regression: 122 task scenarios (A-44b added) and 18 wording assertions.

