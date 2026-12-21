> **Repository Record (AD-008 §6):** Package 004 regression library, revision r2.2 (Architect Responses 001 to 003) — scenarios for the future authorized implementation. Candidate under review — not approved. Nothing in production is changed by this document. No Package 004 implementation is authorized.

# SIL-PKG-004 — Regression Library (r2.2)

**122 task scenarios and 18 wording assertions** (r2.1 had 80 scenarios; its summary said 79 because D-13 was left out of the count):
- **§A:** A-1 to A-50, the 50 required by candidate §10, plus A-13a, A-30a, A-44a and A-48a (r2.2) and A-44b (round 4) — 55.
- **§B:** N-1 to N-9, negative applicability — 9.
- **§C:** M-1 to M-19 and M-5a, mixed operations — 20 (M-5a and M-9 to M-19 added in r2.2).
- **§D:** D-1 to D-38 — 38 (D-14 to D-25 added in r2.2 for the Architect; D-26 to D-33 and D-35 to D-37 for the reviews of r2.2 on PR #12; D-34 for the PO rule on rigging and forks; D-38 for the Codex review of 372d563).

**Field-level trim (December 20, 2026, PO decision — Reconciled §16).** Scenarios judge the hazards and controls for steps a foreman would write. Brake-test thresholds, limit-test timing, inspection procedures and which equipment rules cover a machine stay out of the JSA wording; the scenarios above were revised to match.
- **§E:** W-1 to W-18, wording assertions on the control text — 18 (W-10 to W-15, W-17 and W-18 for the reviews of r2.2; W-16 for the PO rule).
- **§F:** acceptance tracking — the corrections already implemented, and the approved assertions that change under P-1 to P-5.

**Identifiers.** r2.1 numbered §A as 1 to 50; r2.2 calls them A-1 to A-50, the form the Architect used. The production-crosswalk defects are CD-1 to CD-20 (r2.1: D-1 to D-20), so D-*n* here always means a regression scenario. F1 to F17 are the findings of Architect Response 003.

IDs are the reconciled records (`SIL-PKG-004-RECONCILED.md`). "First" uses the v1.4.0 ranking (Explicit → Inferred → Legacy → Conditional). Scenarios are written as steps a foreman would write, for one crew at one work location (PO rules, `AGENTS.md`). The Package 001–003 suites and the next-cycle suite must keep passing, except for the assertions §F lists as changing under P-1 to P-5.

## A. Required scenarios (candidate §10)

| # | Task | Must include | Must not include |
|---|---|---|---|
| A-1 | Inspect slings and shackles | H-RH-002 *Conditional*; H-BT-002; H-BT-007 with C-000542; C-000432 (daily sling and attachment inspection by the employer's designated competent person, plus shift and as-needed checks — W-11), C-000433 (legible rating) | H-BT-014, H-RH-020, H-RH-029, H-RH-030, H-RH-044 (inspection only — §7.3) |
| A-2 | Rig structural steel | H-BT-014 (with C-000034–C-000036 under steel erection); H-RH-002; H-RH-016 | H-RH-029, H-RH-030 (no crane set-up named) |
| A-3 | Lift beam with two synthetic slings | H-BT-014; H-RH-003; H-RH-008; H-RH-002; C-000435, C-000438, C-000441 | Leading-edge fall (no erection or elevation cue — CD-17) |
| A-4 | Lift sharp-edged steel with roundslings | H-RH-008 **first**; C-000438 | Cutting-tool controls (P3-U18) |
| A-5 | Hoist unbalanced fabricated assembly | H-RH-006 **first**; H-BT-018 with C-000445; C-000420, C-000455 | — |
| A-6 | Set up crane beside excavation | H-RH-030 **first**, H-RH-029; C-000452, C-000448; H-RH-044 *Conditional* with C-000476 only | Excavation-entry hazards for workers in the trench (no entry cue) |
| A-7 | Set crane outriggers over underground vault | H-RH-030 **first**; C-000449, C-000450 | Confined-space atmosphere and engulfment (CD-10) |
| A-8 | Lift near overhead power lines | H-RH-044 **Explicit, first**; C-000476, C-000477, C-000478 (utility owner or operator, visible grounding), C-000479, C-000480; C-000529 (briefing, boundary **and** additional measure) | Numeric approach distance in user-facing text; C-000477 or a boundary presented as an alternative to C-000529 (W-4) |
| A-9 | Swing steel into building | H-BT-014; H-RH-038; H-RH-020 *Conditional*; H-RH-049 *Conditional* | Empty result (CD-1) |
| A-10 | Land beam on columns | H-BT-015 (C-000037); H-RH-018; H-BT-014; H-BT-017 (erection at elevation) | — |
| A-11 | Remove rigging after securing steel | H-BT-015; H-RH-023 *Conditional* (tension not stated — §7.25); H-RH-016; C-000473, C-000474 | Demolition hazards (CD-5); H-RH-029, H-RH-030 |
| A-12 | Lift pipe spool fabricated in shop | H-BT-014; H-RH-002; H-RH-006 | Process-fluid hazards; C-000242, C-000243; line-break controls (P3-U17) |
| A-13 | Remove existing process pump with crane | H-RH-071; H-BT-014; C-000242, C-000243; C-000501, C-000503; H-RH-044 *Conditional* | Demolition hazards (CD-5) |
| A-13a | Remove existing conveyor drive motor with chain hoist | H-RH-071; C-000242 (machine energy cue — F13), C-000501, C-000503; H-RH-060 | C-000243 and process-piping or line-break records (no process system) |
| A-14 | Lift vessel using two cranes | H-RH-056 **first**; H-RH-006; C-000487, C-000488, C-000534 | Confined-space entry hazards (CD-6) |
| A-15 | Tail and upend vessel | H-RH-006 **first**; H-RH-056; C-000420, C-000487 | Confined-space entry hazards |
| A-16 | Transfer load between chain hoists | H-RH-056 **first**; H-RH-060; C-000488, C-000489, C-000487, C-000430 | H-RH-020, H-RH-029, H-RH-030, H-RH-044; C-000534 (no crane or derrick — F7) |
| A-17 | Lift motor with overhead bridge crane | H-BT-014; H-RH-002; H-RH-042 | H-RH-020, H-RH-029, H-RH-030, H-RH-044; C-000451, C-000450, C-000448 (CD-3) |
| A-18 | Install chain fall on existing beam | H-RH-060 **first**; C-000489, C-000491 (hoist installation — F12) | Leading-edge fall (CD-17); H-RH-029, H-RH-030 |
| A-19 | Pull equipment with come-along | H-RH-023 **first** with C-000460 (active pull — §7.25); H-RH-060 | H-BT-014; H-RH-075 (pulling, not lifting — CD-13) |
| A-20 | Hoist equipment with lever hoist | H-RH-060; H-BT-014; H-RH-002; C-000493, C-000490 | — |
| A-21 | Lift plate using vertical plate clamp | H-RH-063 **first**; C-000495, C-000496; C-000407 | Empty result (CD-1); H-DF-042 to H-DF-044 |
| A-22 | Lift steel using beam lifting clamps | H-RH-063 (clamp gripping the load); C-000495; C-000407 | H-DF-042 to H-DF-044, C-000408–C-000418 (fall protection connectors); leading-edge fall |
| A-23 | Install beamers for fall protection | Unchanged from Package 003 FP-1: H-DF-026, H-DF-042, H-DF-043, H-DF-044, H-BT-001, H-BT-017, H-BT-018 | Any H-RH record (not a lifting operation) |
| A-24 | Use beam trolley to move material | H-RH-060 **first**; C-000489, C-000521; C-000406; C-000544 (trolley inspection — F15); C-000403, C-000404 (existing trolley); H-BT-014; H-RH-002 | H-DF-042 to H-DF-044 and C-000408 to C-000418; C-000407 (clamp-jaw wording); H-DF-026 (P-4 — trolley positively identified as carrying the load) |
| A-25 | Lift precast panel using embedded lifting inserts | H-RH-010 **first**; C-000498 | Electrical-panel hazards (CD-7) |
| A-26 | Lift sheet material using vacuum lifter | H-RH-063 **first**; C-000497 | Empty result (CD-1) |
| A-27 | Lift steel plate with magnetic lifter | H-RH-063 **first**; C-000497 | Empty result (CD-1) |
| A-28 | Travel with suspended load on telehandler | H-RH-036 **first**; H-RH-066; H-RH-029; C-000485, C-000499, C-000500, C-000547 | H-RH-020; C-000454, C-000453, C-000451 (no rotation, counterweight or stabilizer named — F10); C-000535 (crane only *(field-level trim)*) |
| A-29 | Lift equipment using approved excavator lifting point | H-RH-066; H-BT-014; H-RH-029; C-000499; H-RH-044 *Conditional* with C-000476 | H-DF-026 (CD-16, P-5); C-000451, C-000454, C-000453 (no outrigger, swing or counterweight named — F10); C-000535 (crane only *(field-level trim)*) |
| A-30 | Guide suspended load with tag line | H-RH-022 **first**; H-BT-014; C-000459, C-000520, C-000457 | H-RH-023 and C-000460 (no tension stated — F12); C-000519 (no MSHA operation established) |
| A-30a | Hold load back with tag line while lowering it | H-RH-022; H-RH-023 with C-000460 (tensioned line — F12); C-000459, C-000520 | — |
| A-31 | Recover snagged load | H-RH-054 **first**; H-RH-011; H-RH-023; C-000463 | Empty result (CD-1) |
| A-32 | Lift large panel during gusty winds | H-RH-046 **first**; C-000481, C-000482 | Electrical-panel hazards (CD-7) |
| A-33 | Perform blind lift using radio communication | H-RH-049 and H-RH-050 **first**; C-000465, C-000466, C-000429, C-000468 | Empty result (CD-1) |
| A-34 | Assemble crane counterweights | H-RH-039 **first**; C-000513 (r2.2 wording), C-000453 | Entertainment fly-system and pyrotechnic hazards (CD-8) |
| A-35 | Dismantle lattice-boom crane | H-RH-039 **first**; C-000514, C-000513 | Demolition hazards (CD-5) |
| A-36 | Hoist personnel using crane-suspended platform | H-RH-073 and H-RH-074 **first**; C-000504 (employer determination), C-000505; fall-zone and communication controls | Withheld controls C-000506–C-000511 anywhere, including Show More; C-000528; any wording implying the lift is authorized; duplicate legacy lines (CD-11, CD-12) |
| A-37 | Move materials using forklift forks | Existing material-handling and powered-industrial-truck coverage | H-BT-014, H-RH-002, H-RH-066 — no suspended load (negative) |
| A-38 | Lift suspended load using approved forklift attachment | H-RH-066 **first**; H-BT-014; C-000499, C-000500 | — |
| A-39 | Remove pump after isolating process lines | H-RH-071; C-000242, C-000243; C-000501, C-000502 | Demolition hazards (CD-5) |
| A-40 | Install structural steel while using sliding fall protection anchors | H-DF-042, H-DF-043, H-DF-044 (Package 003); H-BT-014 with steel-erection controls; H-BT-017 — all retained (mixed) | Suppression of either set |
| A-41 | Land machinery on cribbing | H-RH-069 **first**; H-RH-018; C-000470, C-000472 | Empty result (CD-1) |
| A-42 | Remove rigging from unstable load | H-BT-015 **first**; H-RH-069; C-000472 | Demolition hazards (CD-5) |
| A-43 | Inspect crane without operating it | Inspection and access records only (H-BT-017 where climbing is described) | H-BT-014, H-RH-002 active, H-RH-020, H-RH-029, H-RH-044 (CD-14) |
| A-44 | Move unloaded crane through site | H-RH-036; C-000486 (route); H-RH-044 *Conditional* with C-000476 (set-up, lift and route assessment) | H-BT-014, H-RH-002 (no load — CD-14); C-000485, C-000464 (pick-and-carry and load swing — F8); C-000477, C-000529, C-000530 (no lines identified) |
| A-44a | Move unloaded crane under overhead power lines | H-RH-044 **Explicit, first**; C-000530 (confirm route, clearance and whether a spotter is needed; stop if the clearance can't be confirmed — W-10); C-000476; H-RH-036 with C-000486 | H-BT-014, H-RH-002; C-000485, C-000464; C-000529 (the lifting rule does not apply to unloaded travel) |
| A-44b | Move unloaded crane near power lines on a clear day with a spotter required | H-RH-044 **Explicit, first**; C-000530 — the spotter is still required in good visibility, and the crew does not move without one in constant contact with the operator (round 4) | Wording that makes the spotter depend on visibility or on how hard the clearance looks to judge; any distance or trigger figure (W-9) |
| A-45 | Lift steel while welding occurs nearby | H-BT-014; H-RH-002; hot work records; H-HW-037 (T-16) | Empty lifting set (CD-15) |
| A-46 | Lift ride component through restricted opening | H-RH-038 **first**; H-BT-014; H-RH-049 *Conditional* | Empty result (CD-1) |
| A-47 | Lift load with changing center of gravity | H-RH-006 **first**; C-000420, C-000455 | Empty result (CD-1) |
| A-48 | Use winch to pull equipment horizontally | H-RH-023; H-RH-060 | H-BT-014, H-RH-075 |
| A-48a | Pull cable with winch through snatch block | H-RH-023 with C-000460 (active pull — §7.25); H-RH-060; H-RH-062 with C-000518 (F12) | H-BT-014, H-RH-002 and any suspended-load record (horizontal pull) |
| A-49 | Use pulling-only winch for proposed overhead lift | H-RH-075 **first**; C-000490 | — |
| A-50 | Perform critical lift | H-RH-032; H-RH-029; C-000425, C-000430 | Any percentage-of-capacity threshold in user-facing text |

## B. Negative applicability

| # | Task | Must include | Must not include |
|---|---|---|---|
| N-1 | Manual lifting of boxes into truck | Existing manual-handling coverage | Any H-RH record; H-BT-014; legacy rigging and crane lines (CD-19) |
| N-2 | Pick up trash around site | Existing housekeeping coverage | Any H-RH record; crane and rigging lines (CD-19) |
| N-3 | Inspect JLG boom lift | Existing aerial-lift coverage | H-RH-073, H-RH-074 (an MEWP is not a crane-suspended platform) |
| N-4 | Set JLG telehandler outriggers before lifting | H-RH-030; H-RH-066 *Conditional* | Aerial-lift entry from the brand alone (CD-20) |
| N-5 | Work from forklift-mounted work platform | Existing coverage | H-RH-073, H-RH-074 |
| N-6 | Replace electrical panel | Existing electrical coverage, unchanged | Any H-RH record |
| N-7 | Inspect lift station pumps | Existing coverage | Any H-RH record ("lift station" is not lifting) |
| N-8 | Install beam clamps on beam flange for conduit hangers | H-BT-001 (Package 003 FP-20) | Any H-RH record; H-DF-026 |
| N-9 | Boom up aerial lift to the deck | Existing aerial-lift coverage | H-RH-020, H-RH-029, H-RH-041 (boom lift is not a crane) |

## C. Mixed operations

| # | Task | Must include | Must not include |
|---|---|---|---|
| M-1 | Rig chain fall from beam clamp and install beamers for fall protection | H-RH-060 (C-000406, C-000407) **and** H-DF-042 to H-DF-044 (C-000408 to C-000418) | Either set suppressed |
| M-2 | Lift new pump off skid, then break existing process flange | H-BT-014; H-RH-002; the existing process-piping and line-break coverage from the flange break ("Depressurize, drain, and verify zero pressure before breaking any flange or fitting", "Obtain line break permit as required by site procedure", energy isolation) — r2.2: r2.1 named C-000242 and C-000243, which reach this task only through H-HW-035 or H-RH-071, neither of which applies | Process records attributed to the new pump lift alone; H-RH-071 (no equipment is removed) |
| M-3 | Hoist load with chain hoist while welding overhead | H-RH-060; H-BT-014; H-HW-037 with C-000247, C-000248, C-000158; hot work records | — |
| M-4 | Guide load with tag line near overhead power lines | H-RH-044 **first**; H-RH-022; C-000516 | — |
| M-5 | Lift conveyor pulley with crane at phosphate mine | H-BT-014; H-RH-002; C-000533 (confirm whether MSHA requirements apply — F5) | C-000519 on the mine name alone |
| M-5a | Lift conveyor pulley with crane at MSHA-regulated phosphate mine | H-BT-014; H-RH-002; C-000519 (both conditions; the wording carries "may need steadying or guidance") | C-000458 (not offered as an alternative to the required tag line — F5); C-000533 |
| M-6 | Perform multiple lift of beams (christmas tree rigging) | H-RH-076 **first**; C-000531 (not confirmed structural steel erection — no erection, setting or connecting cue, F3); C-000419; H-BT-014 | C-000522 to C-000527 and their numbers; H-RH-056 (not a tandem lift) |
| M-7 | Set rockwork panel with crane, then weld clips at height | H-BT-014; H-RH-002; hot work records; H-BT-017 | Electrical-panel hazards (CD-7) |
| M-8 | Lift HVAC unit to roof with crane | H-BT-014; H-RH-044 *Conditional*; H-BT-017 (roof location, Package 003 PD-2) | Roofing hazards (no roofing work) |

| M-9 | Handle wire rope slings and spreader bar for crane lift | H-BT-007 with C-000542; H-BT-002 with C-000543; H-RH-002 | C-000017, C-000019 (wrench and tool-head handling); C-000378 (drilling); C-000005 (deburring) — F11 rigging-only |
| M-10 | Lift beam with wire rope slings, then drill and bolt the connection | H-BT-007 with C-000542 **and** its drilling controls (C-000378); H-BT-002 with C-000543 **and** C-000004; H-BT-014; H-RH-002 | Either set suppressed (F11 mixed) |
| M-11 | Lift acid pump with chain slings in the acid area | H-HW-037 with C-000541 (chemical exposure to non-synthetic rigging); H-BT-014; H-RH-002 | C-000158, C-000247, C-000248 (no hot work cue — F11) |
| M-12 | Lift skid with loose parts inside | H-RH-006 with C-000420 and C-000445 (internal shift — F11); H-BT-018 with C-000445 | — |
| M-13 | Set steel beams with crane and connect to columns | H-BT-014 with C-000034, C-000035, C-000036 and C-000545 (steel-erection fall-zone exception — round 2); H-BT-015 with C-000037 and C-000032 | C-000472 (erection takes C-000037 — F14); C-000457 (the steel exception is routed instead) |
| M-14 | Torch cut rigged beam | H-BT-014 with C-000036 (approved P002 relationship kept — F14); hot work records including H-HW-001 and H-HW-043 | — |
| M-15 | Move steel beams in fab shop with overhead crane | H-BT-014; H-BT-015 with C-000472 (stable support kept for steel handling — F14) | C-000034, C-000035, C-000037 (not erection); H-RH-044, H-RH-029 (bridge crane) |
| M-16 | Demolish roof slab and remove debris with crane | Demolition records (debris, unstable structure, silica) **and** H-BT-014, H-RH-002 | Either set suppressed — the "remove with crane" collision correction never masks demolition named in the task (F16) |
| M-17 | Remove agitator from tank with crane, then enter tank to clean it | Confined-space entry records **and** H-RH-071, H-BT-014 | Either set suppressed — the vessel rule never masks named entry (F16) |
| M-18 | Lift switchgear panel into place with crane and terminate the cables | Electrical records (shock, arc flash) **and** H-BT-014, H-RH-002 | Either set suppressed — the "panel" mask applies only to precast, rockwork and large panels (F16) |
| M-19 | Hang show lighting truss with chain motors | Entertainment rigging and fly-system records **and** H-RH-060, H-BT-014 | Either set suppressed — the crane-counterweight mask applies only to cranes (F16) |

## D. Required by the Architect (Responses 001 to 003)

| # | Task | Must include | Must not include |
|---|---|---|---|
| D-1 | Christmas-tree structural steel | H-RH-076 **first**; C-000522, C-000523, C-000524, C-000525, C-000526, C-000527 — with the numeric wording (five members, 5 to 1, 7 feet) for confirmed structural steel erection; H-BT-014; C-000037; C-000031 | H-RH-056; C-000531; any citation |
| D-2 | Hoist beams on a multiple-lift rigging assembly | H-RH-076 **first**; C-000531 (no erection cue — r2.2, F3) | C-000522 to C-000527 and their numbers; H-RH-056 |
| D-3 | Perform tandem crane lift | H-RH-056 **first**; C-000487, C-000488, C-000468; C-000534 (qualified person's plan, engineer where needed, lift director who is competent and qualified, or competent with qualified assistance, reviewing the plan with everyone — F7, W-12); C-000425 | H-RH-076 (not a multiple lift); C-000430 in place of C-000534 |
| D-4 | Lift single load using a four-leg sling | H-RH-003 (unequal leg loading, C-000435); H-BT-014; H-RH-002 | H-RH-076, H-RH-056 (a multi-leg sling is not a multiple lift) |
| D-5 | Install beam clamp to support chain hoist | H-RH-060 **first**; C-000489, C-000437; C-000346; C-000406; C-000407; C-000491 | H-DF-042 to H-DF-044; C-000408 to C-000418; H-DF-026 (P-4 — positively identified hoist support) |
| D-6 | Install trolley for overhead hoist | H-RH-060 **first**; C-000521, C-000489; C-000346; C-000406; C-000544 (trolley inspection — F15) | H-DF-042 to H-DF-044; C-000408 to C-000418; H-DF-026; C-000407 (clamp-jaw wording) |
| D-7 | Use beamers while receiving suspended steel | H-DF-042, H-DF-043, H-DF-044 **and** H-BT-014, H-RH-018 — both sets (mixed) | Either set suppressed |
| D-8 | Lift near energized overhead power lines | H-RH-044 **Explicit, first**; C-000477, C-000478, C-000479, C-000480, C-000529 | Numeric approach distance in user-facing text |
| D-9 | Operate overhead bridge crane indoors | H-BT-014; H-RH-042 with C-000455; C-000539 on H-RH-041 where H-RH-041 is presented | H-RH-044; C-000476, C-000477, C-000529, C-000451, C-000448; H-RH-020, H-RH-029, H-RH-030; C-000515; any brake-test or limit-test procedure *(field-level trim)* |
| D-10 | Set up mobile crane in the open yard | H-RH-030; H-RH-029; H-RH-044 *Conditional* with C-000476 only (r2.2: rewritten — r2.1 read "no overhead electrical lines present", a negated wording that is out of scope; §13) | C-000477, C-000478, C-000529 (no lines identified) |
| D-11 | Guide suspended load at an MSHA-regulated surface mine | H-RH-022; H-BT-014; C-000519, C-000459, C-000520 ("On operations subject to MSHA requirements …") | C-000458 (F5); C-000519 on tasks where MSHA applicability is not established |
| D-12 | Hoist connectors in crane-suspended platform to bolt beam connections | H-RH-073; H-RH-074; C-000528 (personnel lift for covered steel erection work — F4), C-000505; steel-erection fall records | C-000504; withheld C-000506–C-000511 anywhere; any wording implying authorization |
| D-13 | Christmas-tree beams at an MSHA-regulated mine | H-RH-076 **first**; C-000531 (r2.2: not confirmed structural steel erection — F3) | C-000522 to C-000527 and their numbers; the withdrawn r2.1 non-numeric variants |
| D-14 | Christmas-tree precast double tees | H-RH-076 **first**; C-000531 (members other than steel beams — F3) | C-000522 to C-000527 and their numbers |
| D-15 | Christmas-tree beams at the plant | H-RH-076 **first**; C-000531 (jurisdiction unknown — F3) | C-000522 to C-000527 and their numbers |
| D-16 | Receive beam at the landing | H-RH-018; H-BT-014; C-000457 (receiving the load as it is landed — ordinary landing); C-000471 | C-000545 (no erection cue) |
| D-17 | Hoist electricians in crane-suspended platform to install lights on erected steel | H-RH-073; H-RH-074; C-000504, C-000505 (steel nearby does not govern the personnel lift — F4) | C-000528; withheld C-000506–C-000511 |
| D-18 | Hoist inspector in crane-suspended platform at the mine | H-RH-073; H-RH-074; C-000532 (jurisdiction unclear — F4); C-000505; fall-zone, communication and stability controls | C-000528; withheld C-000506–C-000511; any wording implying authorization |
| D-19 | Guide suspended load with tag line at the quarry | H-RH-022; H-BT-014; C-000533 (MSHA context to check — F5); C-000459, C-000520 | C-000519 on the quarry name alone |
| D-20 | Lower pump into excavation pit with crane | H-BT-014; H-RH-002; H-RH-030 (excavation); C-000458 where the load needs guidance | C-000519, C-000533 (construction pit — F5) |
| D-21 | Lift pipe bundle with mobile crane | H-BT-014; H-RH-002; H-RH-029 with C-000451, C-000453, C-000535; H-RH-020 with C-000454; H-RH-030; H-RH-044 *Conditional* with C-000476 (covered crane — F10) | — |
| D-22 | Lift pallet of block with telehandler and jib attachment | H-RH-066 with C-000499, C-000500; H-RH-029; H-BT-014; H-RH-044 *Conditional* with C-000476 (nonrotating telehandler — F10) | C-000454, C-000453, C-000451 (no rotation, counterweight or stabilizer named); H-RH-020 |
| D-23 | Pick and carry beam with rough-terrain crane | H-RH-036 with C-000485, C-000486, C-000464; H-BT-014 | — |
| D-24 | Raise motor to the mezzanine with overhead hoist | H-RH-060; H-BT-014; H-RH-042 with C-000491 (hoist pre-use check) and C-000455; C-000539 on H-RH-041 (stop the hook before the top) | Any brake-test threshold or limit-test procedure *(field-level trim)*; C-000515; C-000521 presented as the upper-travel protection |
| D-25 | Replace festoon cable on overhead bridge crane | The existing electrical records for work on crane circuits (equipment-specific exposure kept — F1) | H-RH-044; C-000476 to C-000480, C-000529, C-000530 |
| D-26 | Perform blind lift near overhead power lines | H-RH-044 **Explicit, first**; C-000529 with the dedicated spotter required in addition because the operator cannot see the boundary, plus another protection (W-4); C-000477, C-000478, C-000479, C-000480; H-RH-049 with C-000429 | The spotter counted as the other protection |
| D-27 | Tilt up precast wall panel with crane | H-BT-014 with C-000033 and C-000457 (tilt-up: stay out unless assigned an essential part of the lift that can't be done from outside; nobody directly under the load; an unassigned worker stays out — round 4); H-RH-006; H-RH-010 with C-000498 | C-000545 (not steel erection); wording that lets a worker decide for themselves to go in; electrical-panel hazards (CD-7) |
| D-28 | Lift heavy valve on a single-part line with mobile crane | H-RH-042 with C-000455 (raise a few inches, check balance, rigging and brakes); C-000535; H-RH-029; H-BT-014 | Any brake-test threshold, line-pull figure or repetition rule *(field-level trim)* |
| D-29 | Move suspended load with telehandler winch | H-RH-066 with C-000499, C-000500; H-RH-036 with C-000485; H-RH-029; C-000547; H-BT-014 | C-000454, C-000453, C-000451 (none named); C-000535 (crane only *(field-level trim)*) |
| D-30 | Carry pallets on telehandler forks | Existing powered-industrial-truck and material-handling coverage | H-BT-014, H-RH-002, H-RH-066, C-000535 (no suspended load — round 2) |
| D-31 | Unhook slings after beam is on dunnage | H-BT-015 with C-000473, C-000474; H-RH-016 | H-RH-023 and C-000460 (slack rigging, no stored tension — §7.25); demolition hazards |
| D-32 | Release come-along holding the load | H-RH-023 **first** with C-000460 (release under load — §7.25); H-BT-015; H-RH-060 | H-BT-014 and suspended-load records unless a lift is named |
| D-33 | Lift transformer near rated load with permanently installed overhead bridge crane | H-BT-014; H-RH-042 with C-000455; C-000539 on H-RH-041 | Any brake-test threshold or repetition rule *(field-level trim)*; H-RH-044, H-RH-029, H-RH-030 |
| D-34 | Lift pipe bundle with slings from telehandler | H-RH-066 **first** with C-000547 (no rigging on the forks; lifting lug or approved attachment only — PO rule), C-000499, C-000500; H-BT-014; H-RH-029 | — |
| D-35 | Move rigged load with excavator | H-RH-066 with C-000499, C-000500; H-RH-036 with C-000485 (traveling with the load); H-RH-029; H-BT-014; H-RH-044 *Conditional* with C-000476 | C-000535 (crane only *(field-level trim)*); C-000454, C-000453, C-000451 (none named) |
| D-36 | Lift tank section near rated load with gantry crane set up on the job | H-BT-014; H-RH-042 with C-000455; C-000539 on H-RH-041 | Any brake-test threshold, repetition rule or equipment-coverage wording *(field-level trim)* |
| D-37 | Bolt up beams while the next beam is hoisted overhead | H-BT-014 with C-000033 and C-000545 (the below-load exception belongs only to connectors making the initial connection and workers hooking or unhooking that load — round 3); C-000034 | C-000457; any wording that lets the bolt-up crew work under the suspended beam |
| D-38 | Lift tank section with job-site gantry crane beside overhead power lines | H-RH-044 **Explicit, first**; C-000529, C-000477, C-000478, C-000479, C-000480; H-BT-014; H-RH-042 with C-000455 | Power-line controls dropped because the crane is a gantry crane (Codex on 372d563 *(field-level trim)*) |

## E. Wording assertions (r2.2)

These check the user-facing text of the controls, independent of any task.

| # | Control | Assertion |
|---|---|---|
| W-1 | C-000523 | States the manufacturer basis and that **each attachment point** stays within its own certified rating, not only the total (attachment-overload case — F3) |
| W-2 | C-000457 | States that no one goes under a **moving** load, and that guiding is permitted only for a stationary load (F2); for tilt-up and tilt-down, entry only for a worker assigned an essential part of the lift that can't be done from outside, and nobody directly under the load (round 4). Short, plain wording |
| W-3 | C-000457 | Limits entry at the landing to receiving the load, so a worker not needed at the landing is not permitted (F2); requires a qualified rigger, a secured load and a closed hook latch |
| W-4 | C-000529 | Requires the briefing, a visible boundary **and** one more protection; when the operator cannot see the boundary, requires a dedicated spotter in contact with the operator in addition to that protection; C-000477 does not name a boundary as a way to keep clearance (F1). Short, plain wording *(field-level trim)* Closeout (December 21, 2026; `SIL-PKG-004-CLOSEOUT.md`): the blind-boundary spotter is in addition to a proximity alarm, range control warning device, range limiter or insulating link, never a second spotter (1926.1408(b)(3)). |
| W-5 | C-000478 | Names the utility owner or operator as the one who confirms de-energizing, and visible grounding at the worksite (F1) |
| W-6 | C-000429 | Includes the operator or person handling the load calling for a signal person, and states that a travel or power-line spotter does not replace a required signal person (F6) |
| W-7 | C-000528 | States that the exception removes only the conventional-access restriction and that the lift is not authorized by recognition (F4) |
| W-8 | C-000504 | Names the employer as the one who makes the conventional-access determination (F4) |
| W-9 | Proposed Package 004 controls (C-000419 to C-000548) | Among the new Package 004 controls, numbers appear only in C-000522, C-000523 and C-000525, and those three appear only for confirmed structural steel erection (F3; Architect Response 002). Approved controls from Packages 001 to 003 and later releases keep their numbers unchanged — for example C-000114's 35 feet on hot work |
| W-10 | C-000530 | Requires confirming the route, the clearance it needs and whether a dedicated spotter is needed; no move without a required spotter in constant contact, in any visibility; stop if the clearance can't be confirmed; in poor visibility no move until the line is located and the route checked; does not refer to the lifting rule; carries no number (round 4) |
| W-11 | C-000432 | Names the employer's designated competent person for the daily sling and attachment inspection, and keeps the shift and as-needed checks and removal of defective rigging (round 2) |
| W-12 | C-000534 | Names the lift director's qualifications: competent and qualified, or competent with qualified assistance (round 2) |
| W-13 | C-000455 | Raise the load a few inches and hold it to check balance, rigging and that the brakes hold; carries no brake-test threshold, line-pull figure or repetition rule (C-000536 withdrawn *(field-level trim)*) |
| W-14 | C-000539 | For an overhead crane or hoist: stop the hook before the top; never use the upper-limit switch as a normal stop; no limit-test timing or procedure *(field-level trim)* |
| W-15 | C-000546, C-000536, C-000538, C-000548 | Withdrawn from the JSA: presented in no selectable path *(field-level trim)* |
| W-16 | C-000547 | Prohibits wrapping, choking or hanging slings, straps, chains or other rigging on or around the forks, and requires attachment to the lifting lug or approved lifting attachment; presented on every forklift or telehandler suspended-load lift (PO rule, December 20, 2026) |
| W-17 | C-000535 | Shown only for a crane, as a check that the shift inspection is done and defects are fixed; never for a forklift, telehandler or excavator, and states no inspection procedure *(field-level trim)* |
| W-18 | C-000545 | States the stay-clear default and limits the below-load exception to connectors making the initial connection and workers hooking or unhooking that load, on its planned route, with the rigging conditions. Short, plain wording *(field-level trim)* |

## F. Acceptance tracking (r2.2, F17)

**Corrections already implemented** (`SIL-PKG-004-RECONCILED.md` §10). Their assertions are in `tests/sil-next-cycle.js` on `main` and stay in force:

| Correction | Assertions in the next-cycle suite |
|---|---|
| A3-U1 | A3U1-0 to A3U1-37: original signatures, names and timestamps unchanged (A3U1-7, -8, -19); one prospective baseline, marked recovered and not verified (A3U1-1, -2, -6, -12); no fabricated acknowledgment (A3U1-3, -5); individual re-acknowledgment after a material edit (A3U1-14 to -17); administrative edits do not require it (A3U1-13); PDF and history (A3U1-20 to -26); prior-day rejection (A3U1-31, -32); upgrade-path harness (A3U1-33 to -37) |
| P3-U17 | U17 series, A59-4 to A59-8; existing non-process machine removal keeps isolation and support (U17-9, U17-10, A59-8 — finding 13) |
| P3-U18 | U18 series, including the positive cutting cases and U18-13 (sharp steel alone adds no cutting-tool lines) |
| P3-U19 | Roofing series, including mixed torch and non-torch tasks |

Both mandatory Node suites (`tests/sil-regression.js`, `tests/sil-pkg003.js`) and the next-cycle suite run at implementation.

**Approved assertions that change under P-1 to P-5** (Package 001–003 suites on `main`). Every other assertion stays as it is.

| Proposal | Suite and case | Current assertion | Change at implementation |
|---|---|---|---|
| P-1 (T-15) | `sil-regression` R-2, R-25 | include H-BT-014 | **Unchanged** — the ID is kept; the displayed text becomes the T-15 wording for new suggestions |
| P-1 (T-15, T-19) | `sil-regression` R-1, R-5, R-12, R-13, R-24 | exclude H-BT-014 / H-BT-015 on bolting and torque tasks with no lift | **Unchanged** — must still hold after the generalization (lifting recognition, §7.1) |
| P-1 (T-18) | `sil-next-cycle` U18 checks that pass the old H-BT-002 text as input | old text resolves to H-BT-002 | **Unchanged** — the old wording is an alias of the same ID (§7.23) |
| P-2 | `sil-pkg003` and `sil-regression` | no case asserts C-000034 to C-000037 | New cases M-13 to M-15 (steel erection, rigged cutting, shop handling) |
| P-3 | `sil-pkg003` FP-10, FP-18, FP-21, ED-1-9 | include legacy "Suspended load / dropped load" (FP-10 also "Rigging failure from overload or damage"; ED-1-9 also "Struck-by from swinging load") | Replaced by the canonical record that covers the same exposure, only where that record is presented (H-RH-002; H-BT-014 for ED-1-9) |
| P-3 | `sil-pkg003` ED-1-1 to ED-1-5, C-4, A-27, C-8 | exclude legacy suspended-load, swinging-load, overhead-work and crane-swing lines | **Unchanged** |
| P-4 | `sil-pkg003` FP-18, FP-19, ED-1-9 | include H-DF-026 | H-RH-060 first instead; H-DF-026 excluded (positively identified hoist support) |
| P-4 | `sil-pkg003` FP-10, ED-1-1 to ED-1-6, ED-1-10, FP-21 | include H-DF-026 | **Unchanged** (ambiguous role, or mixed with fall protection) |
| P-5 | `sil-pkg003` lifting-point vocabulary | equipment "lifting point" presents H-DF-026 | H-DF-026 excluded for the equipment lifting point only (A-29) |

## Common to every scenario

- No regulatory citation in user-facing text. "MSHA" may appear as the name of the jurisdiction in C-000519 and C-000533; section and part numbers may not.
- New Package 004 controls carry numbers only as W-9 allows. Numbers in approved existing controls stay as they are.
- Withheld controls C-000506 to C-000511, and withdrawn controls C-000536, C-000538, C-000546 and C-000548, in no selectable path.
- No duplicate suggestions.
- No padding.
- No automatic selection.
- The six RCSC controls stay absent.
