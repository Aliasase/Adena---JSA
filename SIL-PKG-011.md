> **Repository Record (AD-008 §6):** Architect candidate for Package 011, Pipe, Duct, Electrical and Mechanical, received December 24, 2026 UTC (PR #44, comment 8034626457, as edited by the Architect at 13:34:55 UTC). Preserved word for word below. Candidate only, not approved. The version for review is `SIL-PKG-011-RECONCILED.md`.

Architect candidate: SIL-PKG-011
Basis: c5e19851df38df9bc4ea4e232cb53e1703e261da; Package 010 live v1.4.8-p1. Records-only proposal, Lane 2. Three new hazards, eleven new controls; no new policy or changes to approved wording. Part A was selected; Part B is separately included based on the PO scope decision recorded in PR #44 comment 8033121143 (December 24, 12:36 UTC). This is not authorization to merge, build or deploy.

## Part A — crew steps

**New hazard records and standalone relationships** (proposed IDs):
- H-PE-001 — Pipe, cap, plug or fitting moving, bursting or being thrown during a pressure test → C-000693/694/695; C-000109/110 if test hoses are used. Applies to both water and gas/air tests; use on other equipment actually being pressurized for a test, not routine electrical testing.
- H-PE-002 — Fire or explosion from fuel gas leaking or collecting during line testing or purging → C-000699, C-000198, C-000133, C-000242 as applicable to isolation. Definite when fuel gas is present/released; CF when the medium is unknown. No hot-work-only requirements unless hot work is named.
- H-PE-003 — Insulation dust or fibers irritating eyes, skin or lungs → C-000701, C-000334. Definite for fibrous/dusty insulation; CF if type unknown. Suspect old insulation is a distinct asbestos/lead line, not ordinary dust.

**New controls, crew wording** (R = OSHA requirement where applicable; M = manufacturer; B = best practice; P = company policy):
| ID | Wording | Basis |
|---|---|---|
| C-000693 | Follow the approved test plan. Check that the pipe, joints, test plugs, caps and supports are secure and rated for the test before raising pressure. Use water rather than air when permitted and practical; vent trapped air as planned. Never use air or gas where the system or manufacturer prohibits it. | B/M |
| C-000694 | Barricade the test area and keep people out of the path of caps, plugs, joints and pipe movement. Check from a safe position. Never tighten, adjust or repair a pressurized test line. | B |
| C-000695 | Isolate the pressure source. Bleed and verify zero pressure in every section, including behind closed valves, using the approved relief points before loosening anything. Never crack a fitting, cap or bolts to relieve pressure or check for pressure. | B/M |
| C-000696 | Block round pipe against rolling. Support and secure pipe, duct or equipment before releasing the lift, temporary support or connection. Keep hands and feet out from under moving pieces. | R for stored pipe, 1926.250(b)(9); B for placement |
| C-000697 | Use a handling aid or get help with heavy, long or awkward pieces. Agree on the carry or pull, keep the route clear and avoid sudden force or reaching overhead with a heavy load. | B |
| C-000698 | Keep hands out of moving shafts, couplings, belts and gears. Before startup put guards back, clear people and tools, and have one person give the all-clear. Stop and isolate before reaching in or making adjustments. | R for exposed moving-part guarding, 1926.300(b)(2); B rest |
| C-000699 | Follow the approved gas test or purge plan. Keep ignition sources and unnecessary people away, use gas monitoring where gas can collect, and vent purged fuel gas to a safe outdoor location away from people and ignition sources. Stop, clear the area and get the line checked if gas is detected outside its intended system. Don't rely on smell. | B (CSB) |
| C-000700 | Have the qualified electrical worker verify required grounding and bonding are in place before energizing the equipment. Do not remove or bypass grounding. | R where required, 1926.404(f)(6)-(7); verification B |
| C-000701 | Keep insulation dust down; wear eye protection, gloves and sleeves, and use the respiratory protection required for the material and exposure. If old insulation may contain asbestos, stop and have it evaluated before disturbing it. | B/M; R for applicable asbestos and PPE requirements |
| C-000702 | Keep primer, cement and sealant containers closed when not in use; keep vapors out of the breathing zone. Use splash protection and keep flames, sparks and other ignition sources away when the product is flammable. | B/M/SDS |
| C-000703 | Keep everyone clear of test leads and cable ends during electrical testing. Isolate from the supply, follow the test equipment instructions, discharge any stored charge after the test and verify safe before touching or reconnecting. | B/M |

**Shared approved sets** — exact existing wording, each hazard selected alone brings its own controls. Labels below describe applicable basis; preserve registry labels and conditions.
- FIT H-BT-001: C-000376, C-000002 for holes, C-000003 where mating plies fit (B); old hands clear of pinch points (B).
- CUT H-BT-002: C-000006 (B), C-000004 (P steel), C-000286 (B/M non-steel sheet/chips); C-000276 (B/M) overrides gloves at exposed rotating spindle.
- MOVE old shifting-material/crush/pinch lines: C-000696 + applicable FIT; strain/poor body mechanics: C-000697. Named hoisting: existing P004, C-000471/472 (B), never sling around forks.
- HEIGHT H-BT-017: C-000039 (P), C-000042/043/044 (B, personal fall protection); H-BT-018: C-000046/047/108 (B, tools/materials as applicable). Named access keeps all P005, including C-000582 (B), C-000584 (R), C-000628 (R/B) as applicable and 100% lift tie-off.
- LINE old stored pressure/release lines: C-000242/243 (B/site), C-000695; pressurized line failure also C-000694 on a test. Hot pipe/steam: C-000243/147 (B). Chemical/toxic: C-000242/243, C-000334/335/336/337 (B/M/SDS), old splash PPE/eyewash for actual corrosives and site line-break controls. H-DF-021: C-000065 (B).
- ELEC old electrical shock/burns: C-000628 (R/B), C-000242 (B/site), test-before-touch and old qualified worker/guarding controls (R/B). Unexpected energization/stored energy: C-000242, old LOTO/verify-zero (B; electrical disabling/tagging at every reenergization point R); C-000703 on electrical testing. Arc flash/blast CF where exposure unclear: C-000628 and approved qualified worker, distance and arc-rated PPE controls (R/B); stop if isolation can't be verified, follow site electrical protections. Improper grounding: C-000700. Powered tools H-BT-026/027: C-000071–074 (R/B); concealed service drilling/fastening H-DF-013/014: C-000301–305 (B).
- MECH old unexpected maintenance energization/stored energy: C-000242 and old identify/control/block/verify zero (B/site); C-000060 hydraulic (B). Pinch from moving/rotating parts: C-000242/698 and old never reach into operating equipment (R/B); H-BT-010 with C-000025/026/275/276 (B/M) only for actual rotating tools. Startup: C-000698 before movement; isolate again before adjustment.
- CHEM old chemical/respiratory/splash lines: C-000334–337 (B/M/SDS), C-000702; old flammable liquid/vapor line: C-000702/334/336 (B/M), CF if product flammability unknown. No hot work merely from flammable product.
- OLD H-DF-019 or old suspect-material line: C-000322/324 (R as applicable), C-000323 for drilling/cutting/fastening, C-000701 stop/evaluate.

**29 baseline steps** — abbreviations above refer to exact hazard/control sets. D = definite; CF = Confirm first with plain specific condition. Retain separately named work and applicable preexisting controls; no duplicate or automatic selections.
| # | Step | Suggest |
|---|---|---|
| 1 | Install pipe | FIT, MOVE, CUT if metal/sharp ends; HEIGHT CF if off floor, LINE CF if connecting to existing system |
| 2 | Install pipe hangers | FIT, MOVE if handling heavy hangers, CUT if sharp, HEIGHT CF; concealed services when drilling/fastening named |
| 3 | Fit up pipe | FIT, MOVE, CUT; HEIGHT CF; LINE CF if existing/previously in service |
| 4 | Thread pipe | FIT, CUT, H-BT-010 if powered threader (CF if method unknown), C-000696 secure pipe; powered-tool lines when named; manual threading does not imply powered rotation |
| 5 | Glue PVC pipe | CHEM (flammable product CF if unknown); FIT, H-BT-002 only if sharp edges/cuts named |
| 6 | Install sprinkler pipe | Same as 1; overhead HEIGHT definite where ceiling/rack/lift named |
| 7 | Tie into existing pipe | LINE definite pressure/contents; thermal, chemical/toxic, gas/fire CF by contents; FIT/CUT/MOVE, HEIGHT CF |
| 8 | Drain pipe | LINE definite pressure/contents and H-DF-021 if liquid can spill; thermal/chemical/toxic/gas CF by contents; no automatic pipe opening or hot work |
| 9 | Pressure test pipe | H-PE-001, LINE stored pressure; actual hose H-BT-025 C-000109/110 (M/B) and C-000390 (R pneumatic); water spill CF if water used |
| 10 | Hydro test | Same test hazard and pressure controls, spill/wet surfaces CF if water can escape; no named air test assumption |
| 11 | Air test pipe | Same as 9, no assumed water; keep people out of compressed-air release path |
| 12 | Test gas line | H-PE-001, LINE; H-PE-002 CF if gas present, definite if gas leak check/purge named; pressure controls worded for actual pressure test, C-000198 leak check |
| 13 | Insulate pipe | H-PE-003 CF by insulation type; MOVE if heavy/awkward, HEIGHT CF, thermal CF if hot pipe; OLD CF if disturbing existing suspect insulation |
| 14 | Install ductwork | CUT, FIT, MOVE; HEIGHT CF; H-DF-013/014 when fastening/drilling named; no entry unless P010 applies |
| 15 | Install air handler | MOVE/FIT/CUT if sharp; HEIGHT CF; ELEC/MECH CF if connecting power or energy could move equipment |
| 16 | Install conduit | FIT, CUT, MOVE; HEIGHT CF; ELEC CF if near or connected to energized wiring; grounding CF for metal system requiring it |
| 17 | Install cable tray | Same as 16; H-BT-018 CF for material/tools overhead |
| 18 | Install light fixtures | ELEC definite shock/energization, arc exposure CF; FIT/MOVE, HEIGHT CF |
| 19 | Install outlets | ELEC definite shock/energization, ground where required; arc exposure CF; CUT/FIT when handling/connecting wires |
| 20 | Terminate wire | ELEC definite shock/energization, arc exposure CF, CUT/FIT; HEIGHT CF when working at height |
| 21 | Megger test cable | ELEC shock/stored charge definite, C-000703 on each; arc exposure CF; no mechanical pressure test |
| 22 | Install transformer | MOVE/FIT, ELEC definite potential shock/energization and grounding, arc exposure CF unless energized exposure named; HEIGHT CF if elevated |
| 23 | Install switchgear | Same as 22 |
| 24 | Install motor | MOVE/FIT; ELEC CF if connecting power, MECH CF if energy connected or parts can move; grounding where required |
| 25 | Replace motor | MOVE/FIT, ELEC/MECH definite isolation, ground where required; arc exposure CF |
| 26 | Align coupling | FIT/MECH definite, MOVE if heavy; electrical shock CF if exposed parts, no default live adjustment |
| 27 | Replace bearing | FIT/MECH, MOVE; thermal CF if hot, no assumed conveyor |
| 28 | Replace gearbox | FIT/MECH/MOVE; thermal CF if hot, chemical CF if fluid/lubricant can contact crew; no assumed conveyor |
| 29 | Start up equipment | MECH moving parts/guarding and C-000698 all-clear definite; MOVE/LINE/ELEC only where actual exposure applies (CF if energy type unknown); C-000242 before adjustment, not during intended operation |

CF: height only if the crew works off the floor or material/tools overhead; support/drop exposure definite where overhead is stated, H-BT-017 definite for exposure to lower level; no height line on explicit floor-level work unless open edge/hole. New unconnected conduit/tray retains physical installation hazards, not definite electrical shock. Circuit work retains shock until proven safe, not an assumption that new equipment is energized. Named liquid, heat, fuel gas or chemicals make their particular hazard definite; unspecified existing contents remain conditional. Never suppress actual named rigging, hot work, drilling, trench or confined-space hazards. No new pressure/hold-time, arc-flash table, licensing or inspection-program detail.

## Part B — separately recorded wrong lines and standalone control gaps

**Wrong lines to remove; contrasting work stays:**
1. Seal duct/pipe: no pump lines from “seal” alone; actual pump seal retains pump work. Same correction for Seal windows/concrete without adding new lines for those other trades. Applicable CHEM/FIT/HEIGHT for pipe/duct sealing.
2. Dry pipe supports/rack/insulation/fittings: no live process/acid lines. Keep FIT/MOVE/CUT/HEIGHT and insulation exposure. Break flange/tie into existing pipe/replace valve: LINE definite pressure/contents, actual medium hazards definite, unknown medium CF. Install valve on new pipe LINE CF only if tying into existing; replace pump LINE/MECH/MOVE, actual fluid/heat conditional if unknown. Hose-only hazards require actual flexible hose exposure, CF if method unknown.
3. Replace hydraulic cylinder: keep H-BT-023/024, C-000060/065, approved hydraulic controls, LINE/MECH/MOVE; no gas-cylinder rupture unless compressed gas cylinder named.
4. Charge refrigerant: no rechargeable battery fire; actual battery charging stays. Refrigerant-specific mapping unresolved for later PO scope, not a generic fuel-gas purge.
5. Remove insulation/conduit: no structural demolition/rebar from “remove” alone; keep OLD on suspect insulation, handling/cuts/height and ELEC CF if conduit contains conductors. LINE only if opening pipe; actual demo pipe/wall keeps applicable demolition lines.

**Every §6 line alone (only in PO-authorized Part B scope):**
- Stored pressure release injury / stored pressure and process fluid release during disassembly: LINE C-000242/243/695, C-000060 hydraulic.
- Heat from pump motor and bearings: C-000147/242 (B).
- Ergonomic strain from heavy pump components / strains and sprains / poor body mechanics: C-000697. Hand injury: C-000376/006 (B), C-000004 (P steel), C-000286 (B/M sheet), as applicable.
- Unexpected energization: ELEC/MECH C-000242, verify-zero; C-000060 hydraulic. Improper grounding: C-000700. Apply within the authorized §6 actual electrical and material-handling exposures; do not change unrelated work.
- Lead or asbestos in older structures: OLD; collapse duplicate only if all controls retained.
- Hidden utilities: C-000301–305 (B as applicable). Unstable structure during phased demo: C-000234–236 (B) where actual demo remains.
- Hose whip H-BT-025: C-000109/110 (M/B), C-000390 (R pneumatic), C-000068/069 (R/B where required by hose system); none of these solely for rigid pipe.
- Struck-by from sudden release: C-000242/243/695, C-000060 hydraulic, C-000694 on a test. Traffic controls only for actual traffic.

## Acceptance pairs (each selected hazard alone must return its listed controls; rerun earlier suites)
- Pressure test pipe / Install pipe; Hydro test / Megger test cable; Air test pipe / Hydro test (same pressure hazard, water/air exposure as stated); Test gas line / Air test new pipe (gas CF vs no assumed gas); Purge gas line / Install new pipe; Tie into existing pipe / Fit up new pipe.
- Install conduit from ladder / Install conduit at floor level; Install lights from scissor lift / Install light fixtures at bench; Terminate wire / Install empty conduit; Megger test cable / Install cable tray; Install motor / Replace motor; Start up equipment / Set unconnected motor; Thread pipe on powered threader / Thread pipe by hand; Glue PVC pipe / Install steel pipe; Insulate hot pipe / Insulate new cold pipe; Insulate pipe with fiberglass / Install bare pipe.
- Part B: Seal duct / Replace pump seal; Install pipe supports / Break flange; Install valve on new pipe / Replace valve on existing pipe; Replace hydraulic cylinder / Handle compressed gas cylinder; Charge refrigerant / Charge tool battery; Remove old pipe insulation / Demo pipe; Remove conduit / Demolish wall; flexible hose under pressure / rigid pipe assembly. Pick the old pressure, energization, grounding, strain, hand and suspect-material lines alone, including mixed task pairs.
- No weakened earlier assertions or saved/signed JSA changes. Use the 29 baseline steps and the ordinary pairs above, not invented wording permutations.

Internal reference notes (not crew text): pressure test controls are B/M, not a claim of an OSHA construction pressure test standard: [MSU MIFACE pressure test alert](https://oem.msu.edu/images/Alerts/HAZ_ALERT_Victaulic_End_Cap_Pressure_Testing.pdf). Electrical [1926.416](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.416), [1926.417](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.417), [1926.404](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.404); [storage](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.250), [guarding](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.300); [asbestos](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1101), [HazCom](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.59), [NIOSH fiberglass](https://www.cdc.gov/niosh/fibrous-glass/about/), [CSB gas purge guidance](https://www.csb.gov/userfiles/file/csb_safety%20bulletin_final_embargoed_10_2_09.pdf). ANSI/ASSP A10.35, NFPA, ASME, SMACNA, refrigerant standards and specific manufacturer manuals not validated; keep those open, no citations to them as requirements. Engineer to check exact registry labels and any conflict before reconciliation.
