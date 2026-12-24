> **Repository Record (AD-008 §6):** Consolidated register of unresolved items across Safety Intelligence Library Packages 001–003, created with Package 003 r1; updated in r2 (Architect Response 005) and r2.1 (AD-010); Package 004 items added with SIL-PKG-004 r1 to r2.1 and updated with r2.2 (December 20, 2026). Not approved. Nothing in production is changed by this document (SIL PO Decision 005 §6).

# Safety Intelligence Library — Consolidated Unresolved Register

**Status at the v1.4.1-p1 production release (November 26, 2026, PO-009):** 9 carried open (Packages 001–002) · 4 open and 1 deferred (P3-U16) from Package 003 · 3 recognition defects and 1 document integrity defect scheduled for the next authorized development cycle (P3-U17 to P3-U19; A3-U1) · 6 open from the Package 004 review (P4-U2 to P4-U5, P4-U8, P4-U9) · closed in Package 003: 13 (P2-U16; P3-U1, U2, U3, U4, U5, U6, U8, U9, U13, U14, U15). Package 003 implementation and field acceptance are complete (PO-009); Phase A-4 remains open.
**Update, December 21, 2026:** the six Package 004 open items are closed by `SIL-PKG-004-CLOSEOUT.md` (build 1.4.2-p2).
**Update, December 20, 2026:** A3-U1 and P3-U17 to P3-U19 are implemented in production v1.4.1-p12c (PRs #4, #8 and #10; `SIL-PKG-004-RECONCILED.md` §10). They stay listed until the Architect closes them.

**Correction rule for P3-U17 to P3-U19:** preserve cumulative applicability — where the task establishes several work methods or exposures (e.g. fabricating a spool and then breaking an existing process flange; cutting steel; torch-applied and adhered roofing in one task), every applicable relationship still applies.
Resolved items from earlier packages stay recorded in their package files. "Verified (Engineer, …)" records the Engineer's check of a source; it is not Architect validation (Architect Response 005 §13).

## Open — carried from Packages 001 and 002

| # | Item | Owner | Source |
|---|---|---|---|
| U-4 | Unverified citations: 1926.754(a), 1926.752(e), 1926.753(d), 1926.755, 1926.757, 1926.760(a)–(b), 1926.300–.302 except Architect-checked items, 1926.404(b)(1), 1926.502(d)/(j), 1926.1053(b)(22), 1926.52/.101/.102, 1926.95/.28, 1926.64; all OSHA-GI and MSHA references not marked verified; MSHA 56.13021 100-psi definition. *P003 note:* 1926.302(b), 1926.302(e) and 1926.502(d)(15) have Engineer verification; Architect validation pending. | Architect | P001 §9 |
| U-5 | RCSC provisions other than §2.11; AISC 303/360; ASME PCC-1; whether client procedures govern | Architect | P001 §9 |
| U-9 | Company vs. client requirements beyond hand protection | PO | P001 §9; SIL PO Decision 005 §5 |
| U-10 | OSHA-GI and MSHA equivalents marked "To be identified" | Architect | P001 §9 |
| U-20 | The six withheld RCSC controls (C-000081, -082, -083, -085, -086, -087) return to the app once U-5 is validated | Architect | P001 §9; PO-008 §3; AR-005 §13 |
| P2-U10 | Unverified citations (Package 002 §7 list) | Architect | P002 §8 |
| P2-U11 | MSHA Part 56 equivalent of 57.14116 (constant hand pressure on hand-held grinders) | Architect | P002 §8 |
| P2-U17 | C-000259 basis (welding machines outside confined spaces) | Architect | P002 §8 |
| — | Remote push of `production-baseline-v1.2.0` and `production-baseline-v1.3.0` tags deferred (tags exist locally) | — | BASELINE.md; PO-008 report |

## Open — Package 003

| # | Item | Owner |
|---|---|---|
| P3-U7 | Adhesive anchors installed overhead or upwardly inclined under sustained tension — validate ACI 318, adopted code and project requirements before specific certification or inspection requirements are presented as mandatory. C-000398 added as a conditional verification control (AR-005 §7). | Architect — technical validation |
| P3-U10 | Unverified citations: 1926.300, .95, .102, .62, .1101, .59; 1910.212, .242(b), .243, .132–.138, .1053, .1200; ANSI A10.3; ACI 318 Ch. 17; AISC; PTI. Independent Architect validation of OSHA-C, OSHA-GI and MSHA provisions, including those with Engineer verification. | Architect |
| P3-U11 | OSHA-GI and MSHA (Parts 56, 62) equivalents for drilling, PAT and nailers | Architect |
| P3-U12 | Retrieve and review the OSHA interpretation on gas-actuated tool training under 1926.302(e). Equipment-specific instruction is kept regardless (C-000405). | Architect |
| P3-U16 | **Deferred library expansion** (Architect disposition of ED-6, November 26, 2026): foundation, geotechnical and surface-mining drill-rig operations. A bare "drill rig" step returns no hazards in v1.4.1; existing production drilling and mining coverage is preserved. Recorded only — not authorization to develop the package. **Update, December 23, 2026 (UTC):** opened as Package 008 by the Product Owner ("Drill rigs next"); see `SIL-PKG-008-ENGINEER-BASELINE.md`. **Closed** — released December 23, 2026 in v1.4.6-p1 (`8e79cca`, deploy run #13; `SIL-ENGINE-v1.4.6.md`, `BASELINE.md`). Wordings left out of that build are listed in P8-U5 | — |
| P3-U17 | **Recognition defect** (Architect disposition, PO-009 release closure): distinguish pipe-spool fabrication from existing process-piping work. Shop or field fabrication of new spools ("pipe spool", flange fit-up on new pipe) must not establish in-service process hazards or line-break / depressurization controls without process-system context. | **Implemented** in v1.4.1-p12c (PRs #4 and #8); Architect closure pending — assertions in `tests/sil-next-cycle.js` |
| P3-U18 | **Recognition defect** (Architect disposition, PO-009 release closure): sharp-metal exposure (H-BT-002, "Sharp edges on steel") must not independently trigger cutting-tool controls (line of cut, blades, cutting zone). Cutting-tool controls require a cutting activity in the task. | **Implemented** in v1.4.1-p12c (PR #4); Architect closure pending — assertions in `tests/sil-next-cycle.js` |
| P3-U19 | **Recognition defect** (Architect disposition, PO-009 release closure): non-torch roofing methods (e.g. TPO, EPDM, mechanically fastened or adhered systems) must not automatically trigger torch and hot-kettle hazards. Torch and kettle hazards require torch-applied, hot-mopped, built-up or kettle work in the task. | **Implemented** in v1.4.1-p12c (PRs #4 and #10); Architect closure pending — assertions in `tests/sil-next-cycle.js` |
| A3-U1 | **Document integrity defect — accepted** (Architect disposition of PO-010 closure, November 26, 2026; found in PO-010 update-path validation). A JSA signed before Revision A-3 (v1.2.0-p1 or earlier) has no signing snapshot. After it is updated in place, a later material change does not raise re-acknowledgment. **Correction requirements (Architect):** (1) preserve all original signatures, names and timestamps; (2) never fabricate historical acknowledgment records or claim the original signed content was independently verified; (3) establish a prospective document baseline when a legacy signed JSA is recovered, before subsequent edits; (4) distinguish the recovered baseline from a verified original signed document; (5) require individual re-acknowledgment after subsequent material safety changes; (6) apply the existing material vs. administrative change classification; (7) preserve prior-day JSA rejection; (8) represent legacy signature status and subsequent acknowledgments accurately in the PDF and revision history. **Scheduled** for the next authorized development cycle with P3-U17 to P3-U19. No interim application change or standalone release. | **Implemented** in v1.4.1-p12c (PR #4); Architect closure pending — assertions in `tests/sil-next-cycle.js` |

## Open — Package 004

None. P4-U2 to P4-U5, P4-U8 and P4-U9 were closed by the Package 004 closeout (`SIL-PKG-004-CLOSEOUT.md`, December 21, 2026; Architect review and PO merge of that PR).

## Open — Package 005 (`SIL-PKG-005.md` r3, implemented v1.4.3-p1)

| # | Item | Owner |
|---|---|---|
| P5-U1 | References not verified for Package 005: MSHA Part 56 fall protection and ladder rules, 29 CFR 1910 Subpart D, ANSI Z359, ANSI A92, ANSI A14, manufacturer manuals other than the JLG and Genie lift pages in `SIL-PKG-005.md` §9 (still open there: the JLG external fall arrest supplement 3128935 and any angle limit for an outside lift anchor). No control rests on them alone. | Architect |
| P6-U1 | Package 006 (rebar): ANSI/ASSP A10.9 and CRSI guidance not read. **Closed for C-000643:** the Steel Erectors Association of America safety flash "Rigging and Hoisting Rebar Bundles" (February 16, 2026, seaa.net) says wire ties or shipping bands should never be used as lifting points. Read by the Engineer December 22, 2026. The control stays best practice, wording unchanged | Engineer |
| P6-U2 | **Closed** — "Install rebar in columns" shows H-BT-017 as possible, like "Install column rebar" and "Tie column rebar". Approved Package 005 check EX-33 changed from "must not show" to "shows" (Architect review of `088fc10`, finding 1; ED-P6-3) | — |
| P6-U3 | Rebar wordings logged under the Package 006 wording rule (PR #24), not built: "steel" or "mat" alone meaning rebar ("place steel in footing", "tie slab steel", "tie bottom mat"), "rodbusting" and "stirrups" | Engineer |
| P7-U1 | Package 007 (formwork): ACI 347 and ANSI/ASSP A10.9 not read. The controls labeled best practice stay labeled that way | Engineer |
| P7-U2 | "Vibration exposure from jackhammer" (old library) shows on every concrete pour. Package 007 removes it from a formwork pour only (Architect review of `b39b49a`, finding 4). Other pours stay open | Engineer |
| P7-U3 | Seen while testing Package 007, same as before it: "Install embeds in wall forms" shows nothing, and "Set forms for elevator pit" also shows mining lines, because the old library reads "pit" as a mine pit. Neither is on the approved step list. **Update, December 24, 2026 (UTC):** the pit fault is listed in Part B of the Package 010 baseline (`SIL-PKG-010-ENGINEER-BASELINE.md` §4), which waits on a Product Owner scope decision | Engineer |
| P8-U1 | Package 008 (drill rigs): ANSI/ASSP A10.19, A10.23 and A10.30, the ADSC working platform guidance, the National Drilling Association guide and rig manuals not read. The controls labeled best practice stay labeled that way | Engineer |
| P8-U2 | The old lines "Underground utility strike" and "Strains and sprains from improper lifting" bring no control by themselves on ordinary steps outside Package 008. **Update, December 23, 2026 (UTC):** the utility strike line is opened as Part B of Package 009 by the Product Owner ("Both together"); see `SIL-PKG-009-ENGINEER-BASELINE.md`. **Utility strike line: closed** — released December 24, 2026 (UTC) in v1.4.7-p1 (`73df756`, deploy run #14; `SIL-ENGINE-v1.4.7.md`, `BASELINE.md`). It now brings the 811 and hand dig controls when picked alone. **Strain line: closed for the approved ride steps** in the same release. It stays open on other steps, where it still brings no control by itself | Engineer |
| P8-U3 | **Corrected in v1.4.6-p1, released December 23, 2026.** The old library control said to hand dig "within 18 inches of marked utilities". Florida's zone is 24 inches from the outer edge of either side of the marked line (Florida Statutes 556.102(15), 2026). The approved 24-inch wording (`SIL-PKG-008-RECONCILED.md` E-1) replaces it on every step that shows it. The Product Owner deployed it on December 23, 2026 (`8e79cca`, run #13), so the live app now suggests 24 inches. Text already saved in a JSA is unchanged. Other states not checked | Architect / PO |
| P8-U4 | Which MSHA silica rule governs drilling on a mine site (30 CFR Part 60 not read). C-000668 is labeled best practice there | Engineer / Architect |
| P8-U5 | Drill rig wordings logged while building Package 008, not built: "Drill monitoring wells" and "Drill tieback holes" (outside the approved scope) and a hole named only by its size, such as "Drill 36 inch holes", still show the hand drill lines; "Set up rig" with nothing else in the step still shows rigging lines, because it could be rigging | Engineer |
| P9-U1 | Package 009 (ride testing): ASTM F770, F1193 and F2291, EN 13814 and ride manufacturer manuals not read. The controls labeled best practice stay labeled that way | Engineer |
| P9-U2 | Old lines that still bring no control by themselves outside Package 009: "Overhead work exposure" on ride track installation, "Improper grounding" on electrical work, "Vibration exposure from jackhammer" and "Musculoskeletal strain" on footings, "Hidden utilities in walls and floors" on demolition | Engineer |
| P9-U3 | Animated figures, show sets, ride platforms, ride doors and turntables show nothing on test steps. Not in the approved Package 009 scope | Engineer |
| P9-U4 | Ride wordings logged while building Package 009, not built: a train or vehicle with no ride, coaster or lift hill named ("Dispatch train", "Load test weights in train") shows no ride line, as approved in §5; "Test ride wiring" shows nothing; "Inspect ride", "Reset sensors" and "Inspect ride track" with no test word show what they did before | Engineer |

## Closed

| # | Item | Resolution |
|---|---|---|
| P2-U16 | Induction and resistance heating as hot work | **Closed** — SIL PO Decision 005 §2; classification logic corrected by AR-005 §10 (combustible clearance never suppresses hot work). Rule: `SIL-PKG-003-RECONCILED.md` §3.2. |
| P3-U1 | Gloves at exposed rotating spindles vs. P-000001 | **Closed** — SIL PO Decision 006 §1; scoped by AR-005 §4 to the exposed rotating-machinery operation. C-000276 presents in place of C-000004 there only; P-000001 and P-000002 apply to handling steps. |
| P3-U2 | Text generalizations T-1 to T-12 | **Closed** — accepted with refinements (AR-005 §1); T-13 (C-000164) added (§12). Applied at implementation. |
| P3-U3 | 18 consolidations | **Closed** — accepted (AR-005 §2). Retired identifiers never reused. |
| P3-U4 | Production supersession | **Closed** — accepted with conditions (AR-005 §3); Crosswalk r2. |
| P3-U5 | 30 psi cleaning air in user-facing text | **Closed** — SIL PO Decision 006 §2; wording clarified by AR-005 §11 (cleaning limit, not tool pressure; construction-specific exception labeled). |
| P3-U6 | PAT field vocabulary | **Closed** — SIL PO Decision 006 §3 as clarified by AR-005 §5: Hilti gun, Ramset gun, shoot / shot pins → PAT; standalone Hilti or Ramset needs PAT fastening context; deck gun ambiguous. The PO record is preserved unchanged. |
| P3-U8 | Hot structural riveting | **Closed** — accepted (AR-005 §8). |
| P3-U9 | Electromagnetic fields near induction heating | **Closed** — new canonical H-DF-041 (AR-005 §9). |
| P3-U14 | 99% filter efficiency in C-000395 | **Closed** — approved, AD-010 §1; scoped to prescribed dust-collection methods (§3.1). |
| P3-U15 | C-000164 rewording | **Closed** — approved, AD-010 §1; wording per §3.8. |
| P4-U1 | Package 004 Product Owner policy decisions 1–10 | **Closed** — decisions 1–8 by SIL PO Decision 007 (no Adena-specific requirements; follow the more protective applicable requirement); decision 9 by Architect Response 001 (withhold unvalidated personnel-hoisting controls); decision 10: mine sites recognized from task context. |
| P4-U6 | Tag lines on MSHA-regulated sites | **Closed** — Architect Response 001: recognize the MSHA requirement (C-000519); no universal tag-line requirement. |
| P4-U7 | Multiple-lift rigging gap | **Closed** — added in Package 004 r2 (H-RH-076, C-000522 to C-000527); 1926.753(e) verified by the Engineer. |
| P4-U2 | Architect record-level validation of the r2.2 reconciliation | **Closed** — Architect reviews of `804f686` (PR #12) and `d3db6fb` (PR #14), both APPROVE, merged at the PO's word (`3ea4048`, `c62fbc5`); in production as v1.4.2-p1. `SIL-PKG-004-CLOSEOUT.md`. |
| P4-U3 | Proposed changes to approved records P-1 to P-5 (T-15 to T-19 and scoping) | **Closed** — approved in the same reviews and merged at the PO's word; changed assertions limited to Regression §F. `SIL-PKG-004-CLOSEOUT.md`. |
| P4-U4 | Personnel hoisting: C-000506 to C-000511 withheld pending validation | **Closed** — 1926.1431 paragraphs verified on osha.gov; C-000506 to C-000511 released, reworded to the rule, on personnel lifts only; any water word adds drowning hazard H-RH-077 with water protection (1926.106); platform fall arrest always shown, worded so that over water the water protection takes its place (Architect review of `8025fe9`; PO decision of December 21, 2026) (build 1.4.2-p2). `SIL-PKG-004-CLOSEOUT.md`. |
| P4-U5 | Unverified references (Subpart CC, 1910.179, 1926.602 / 1910.178, ASME B30 and others) | **Closed** — every listed reference read on osha.gov except ASME B30 (not freely readable); C-000465 and C-000529 reworded, C-000515 relabeled PO policy / BP, four citations corrected. `SIL-PKG-004-CLOSEOUT.md`, `SIL-PKG-004-REFERENCE-CHECK.md`. |
| P4-U8 | Steel-erection personnel hoisting (1926.753(a) and 1926.1431) | **Closed** — 1926.753(a), (c)(3) and (c)(4) verified: all of 1926.1431 applies in steel erection except (a); C-000528 already states it. `SIL-PKG-004-CLOSEOUT.md`. |
| P4-U9 | Multiple-lift rigging outside steel erection | **Closed** — 1926.1425 read: Subpart CC has no general multiple-lift rule; numbered multiple-lift controls stay limited to confirmed steel erection, and C-000531 stays the control elsewhere. `SIL-PKG-004-CLOSEOUT.md`. |
| P3-U13 | v1.4.0-p1 defects F-1 to F-16 (Crosswalk §C) | **Closed** — corrected in v1.4.1-dev1, accepted after PO physical testing of v1.4.1-dev4, and released to production in v1.4.1-p1 (PO-009). |
