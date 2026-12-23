> **Repository Record (AD-008 §6):** Architect candidate for Package 008, Drill Rigs, received December 23, 2026 UTC (PR #32, comment 7974744878). Preserved word for word below. Candidate only, not approved. The version for review is `SIL-PKG-008-RECONCILED.md`.

Architect candidate: SIL-PKG-008
Basis: Engineer baseline at 14066ecbf2d785b4a6707c222b83debfb36897a9; v1.4.5-p1. Candidate records only, Lane 2. No implementation or release approval.

## 1. New hazards (5)
| ID | Crew wording | Controls |
|---|---|---|
| H-DR-001 | Caught in a turning auger, drill rod or drive head | C658–660 as applicable; C026, C275 |
| H-DR-002 | Drill rig tipping or rolling over during travel, setup or drilling | C662–664 as applicable; C448–450, C452 |
| H-DR-003 | Drill mast, rods or rig contacting overhead power lines | C665, C478–480 |
| H-DR-004 | Hands or body crushed by moving, dropping or shifting drill rods, augers, casing or mast | C660–661; C060 if hydraulic/stored pressure |
| H-DR-005 | Struck by soil or rock thrown or falling from the auger or drill | C667, C054; C055 if fragments can reach face |

Use full C-000xxx IDs below; do not duplicate existing hazards for the same exposure.

## 2. New controls (13)
R = OSHA requirement where applicable; M = MSHA requirement on surface metal/nonmetal mine sites only; BP = best practice; P = company policy. References are internal, not crew wording.

| ID | Crew wording | Basis |
|---|---|---|
| C-000658 | Keep clear of turning or moving drill steel and augers. Never reach over, step across or shovel beside a moving auger. Keep helpers outside the marked work zone, at least 10 feet from a running auger or farther if required. | BP (OSHA auger bulletin); M 56.7005/7018 for keeping clear |
| C-000659 | Run the rig from its designated controls. Keep guards and emergency stops in place and working; never bypass them. Stop if anyone enters the danger area. | BP (OSHA auger bulletin); M 56.7012 for attending operating drill; guarding R 1926.300(b) where applicable |
| C-000660 | Stop rotation and movement before hands or tools go near the auger. For hand cleaning, jam clearing, tool changes or servicing, shut down, isolate and secure against restart; release stored pressure and secure parts that could move or fall. | BP; M 56.14105 for repairs/maintenance; R 1926.600(a)(3) for suspended/raised parts where applicable |
| C-000661 | Support and secure rods, auger sections and casing before releasing a connection or clamp. Keep hands out of joints and the path of moving parts; use a handling aid or get help with heavy pieces. | BP |
| C-000662 | Secure the trailer and rated ramps on firm, level ground. Keep the rig lined up on the ramps, move slowly and keep everyone clear. | BP |
| C-000663 | Check the travel route for soft ground, slopes, holes and overhead clearance. Secure rods and tools, put the mast in its approved travel position and keep helpers in sight or in communication. | BP; M 56.7008–7009 |
| C-000664 | Set the rig up on a firm, level working surface within its operating limits. Stop if the rig shifts, sinks or the ground changes. | BP (NIOSH rig overturn guidance); M 56.7003 for checking the area |
| C-000665 | Look for overhead lines before setting up, raising or lowering the mast or moving the rig. Maintain at least 10 feet from energized lines, more for higher voltage or stricter site limits. Confirm required clearance before moving; use a dedicated spotter if the operator cannot judge it. Stop if clearance cannot be maintained. | R 1926.600(a)(6) where applicable (clearance/observer); BP conservative 10-ft minimum for rig travel, not a universal voltage rule |
| C-000666 | Guard or securely cover drilled holes as soon as they are exposed. Keep people back during drilling, cage setting and pouring; protect the opening whenever work stops or the rig moves away. | R 1926.501(b)(7)(ii) for shafts 6 ft or deeper; P P-000003/lower where required; BP for smaller holes; M 56.7013 if hazardous |
| C-000667 | Keep clear of soil and rock dropping or being thrown from the auger; never stand beneath raised drill parts. Place spoils at least 2 feet back from the hole edge or use a retaining method, and keep the approach clear. | BP; R 1926.651(e),(j)(2) where excavation provisions apply |
| C-000668 | Follow the task's silica control plan. For vehicle-mounted rock or concrete drilling, collect dust at the bit with a shroud and wet the collector discharge, or use an enclosed cab with water at the bit. | R 1926.1153(c) Table 1(ix), or separately assessed exposure method under (d); not the default for all soil drilling |
| C-000669 | Confirm the marked utilities before drilling. Near a marked line, safely expose and verify its actual location before advancing the auger into the clearance area. Stop if a location is uncertain. | R 1926.651(b)(1)–(3) where applicable; BP stop/verify |
| C-000670 | Shut off the engine for fueling, keep ignition sources away and have an extinguisher available. Clean spilled fuel before restarting. | R 1926.152(g)(8),(10),(11) where applicable; BP clean spill |

## 3. Reuse, unchanged wording
- H-RH-030: C448/449/450 (BP on a dedicated rig, OSHA crane requirements only when applicable); C452 (BP) near excavation. Use H-DR-002 for tipping, not H-RH-029 unless actually hoisting with lifting equipment.
- H-DR-003: C478 (R 1926.600(a)(6)(vi)), C479 (R/BP), C480 (BP on rig). Existing mobile equipment lines: clear travel/swing path, blind spots, spotter and high visibility (BP; backing requirements where applicable); reuse C469 (BP). H-FP-020: C610–612 (BP) only for actual trailer/bed/climbing work.
- Underground utility strike: reuse existing 811 line (R locate/contact; 811 is the method), C669. Keep existing hand dig/hydrovac 18-inch line only under applicable approved site/local clearance; not a universal OSHA value.
- H-FP-003: C113 (P), C666; when covering use C552/553 (R), C618 (R/BP) when equipment could drive over the cover. H-FP-004/C559 (R/P where fall exposure requires protection) for placing/removing protection. No anchor assumption on mast, rod or casing. H-RB-001/C631 (R) for actual exposed rebar impalement; H-BT-013/C641 (R)/642 (BP) for cage stability; H-BT-012/C029 (BP) for crushing. Actual suspended cage/casing/mat lifts keep applicable P004 records C457 (R when covered by Subpart CC), C471/472/512 (BP), C547 (P) only for rigging with forks.
- H-DR-001 C026/275 (BP); H-HW-030 with C660 (BP) for unexpected startup on changing/cleaning; no hand-tool disconnect instructions for a rig. H-BT-002/C004 (P) while handling steel rods/casing; no C276 or general glove exemption. Hands stay away from rotation. H-BT-007/C019 (BP) when handling heavy drill tools, C661 for rods and existing manual handling controls for samples/spoils. H-BT-023/024 C058/060 (BP, hydraulic work/pressure exposure only). H-BT-019/C049 (P); C054/055 (R hazard-based eye/face protection); H-DF-017 C315/316 (R when applicable to stated method), C668 for vehicle-mounted rigs; H-DF-021 C065 (BP); H-DF-022 C330/331 (R hazard-based PPE), C332 (BP); lightning H-RH-048/C483 (P/project procedure) when exposure is stated.

## 4. Ordinary steps (baseline §2, grouped)
| # | Steps | Expected (in addition to fitting existing lines) |
|---|---|---|
| 1 | Unload drill rig from trailer | H-DR-002 C662/663; mobile equipment, overhead clearance CF, trailer fall when climbing |
| 2–3 | Walk/move drill rig to next hole | H-DR-002 C663, H-RH-030, H-DR-003 CF, travel/swing and spotter controls |
| 4–5 | Set up drill rig; set mats for drill rig | H-DR-002/030, C664/448–450/452; hand pinch/crush and handling for mats; rigging only if lifting gear stated |
| 6–7 | Raise/lower mast | H-DR-002, 003, 004; C664/665/660 as applicable; clear mast sweep path, no fictitious suspended load |
| 8 | Call in utility locates | Utility strike, 811/C669; no trench-entry lines |
| 9–15,17,29 | Operate drill rig; drill holes with rig; drill piers/foundation holes/auger cast piles/soil borings; auger foundation holes; drill post holes with skid steer auger; drill blast holes | H-DR-001/002/003/005, H-RH-030, utility strike, H-FP-003 as hole develops, noise, eye protection. C658/659/664/665/666/667/669; silica definite for rock/concrete, CF for dusty unknown material; keep mine-specific drilling controls for blast holes, no explosive loading/blasting work. Maintain mobile-equipment controls for skid steer. |
| 16 | Take soil samples | Manual handling, sharp material and open bore/rig proximity CF if unspecified; no assumed rotating tool in sample collection |
| 18–21 | Add drill rods; add/remove auger sections; change/clean auger | H-DR-001/004, H-HW-030 C660/661, H-DR-005 when cuttings present, steel gloves/handling/eye lines; approved hoisting controls if lifting named |
| 22–23 | Shovel spoils away from hole; remove spoils | H-FP-003, C666/667; H-DR-001 C658/660 if beside rig or auger (CF when unspecified); strain, slip/trip; no demolition |
| 24 | Load spoils into dump truck | Existing mobile-equipment/struck-by controls, no automatic drilling lines |
| 25–26 | Set casing; set/lower rebar cage in hole | H-DR-004 C661; H-FP-003 C666; cage stability, rebar/impalement as applicable; rigging CF if means unknown, definite with crane/hoist; no hand drill |
| 27 | Place concrete in drilled shaft; pour drilled shafts | H-DF-022, applicable pour lines, open shaft C666; no jackhammer unless named |
| 28 | Cover open holes | H-FP-003/004, C666/552/553/559 as applicable; no assumed drill operation |
| 30 | Fuel drill rig | Existing flammable liquid/vapor line, C670, fitting spill/skin/eye controls; no drilling or unrelated chemical lines |

CF overhead: only if overhead lines are present; definite when named. CF silica: only if material may contain respirable crystalline silica and exposure occurs; use the applicable method. CF rig/auger proximity: only if working near operating drill equipment. Explicitly identify and protect a drilled opening; a bare location, sample or cover task does not imply powered drilling.

## 5. Ambiguity and wrong lines
- Drill piers/shafts/auger cast piles/soil borings, auger holes and install auger cast piles are rig/auger work; remove hand-drill kickback, chuck, cord, workpiece and vibration lines. Keep actual independent work in the same step.
- "Drill holes"/"Change drill bit" alone stay P003; "Drill rock"/"Drill post holes" keep both plausible tool families as Confirm first (handheld versus rig/auger; no unsupported simultaneous exposures). "Raise mast" alone keeps rig-mast lines CF and existing hoisting lines CF only if a load is actually lifted. Explicit rig mast is not a crane pick.
- Remove spoils is earth handling, not demolition; remove lead/asbestos and hidden-wall-utility lines. No pour controls for drilling foundation holes; no trench entry from utility locates or a bored shaft alone. No general pour cleanup beyond drilled shaft jackhammer false positive. Keep hand/core/magnetic drill scope, explicit crane-mounted drill Subpart CC coverage and all separately named work.
- No shaft entry, design, inspection programs, certification, directional drilling, driven/helical piles or blasting added. No new policy, existing record text unchanged. Validate these 30 steps and paired ambiguous/explicit cases before build.

Internal references checked: [OSHA auger bulletin](https://www.osha.gov/sites/default/files/publications/SHIB041608A.pdf), [NIOSH drill rig overturn guidance](https://www.cdc.gov/niosh/bulletin/2023/drill-rig-safety.html), [1926.1400](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1400), [1926.600](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.600), [1926.651](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.651), [1926.501](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.501), [1926.1153](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1153), [1926.300](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.300), [1926.152](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.152), [30 CFR Part 56 Subpart F](https://www.govinfo.gov/content/pkg/CFR-2025-title30-vol1/xhtml/CFR-2025-title30-vol1-part56-subpartF.html), [56.14105](https://www.ecfr.gov/current/title-30/chapter-I/subchapter-K/part-56/subpart-M/section-56.14105). ANSI/ADSC standards and rig-specific manuals remain unverified; retain in unresolved register, not crew-facing requirements.
