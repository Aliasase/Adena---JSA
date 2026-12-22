> **Repository Record (AD-008 §6):** Implementation record for build v1.4.3-p1 — SIL Package 005 (Fall Protection and Access, r3) built into the suggestion engine, with the ride track correction. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys, after his iPad and iPhone check.

# Safety Intelligence Library Engine — v1.4.3-p1

**Authority:** `SIL-PKG-005.md` and `SIL-PKG-005-REGRESSION.md` r3 (Architect review of `03fd343`: APPROVE; merged by the PO as `840d8a6`, December 22, 2026) · PO request of December 22, 2026 ("Merge PR 20 and build")
**Branch:** `feat/pkg005-build` · **Build:** `APP_VERSION 1.4.3`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.3-p1`
**Base:** v1.4.2-p2 (app as merged at `25e0a75`; `main` at `840d8a6`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.2-p2` (`840d8a6`, the v1.4.2-p2 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 24 hazards H-FP-001 to H-FP-024 and 80 controls C-000551 to C-000630, with the relationships and conditions of `SIL-PKG-005.md` §3; controls added to H-BT-017, H-BT-018, H-DF-026, H-DF-043 and H-DF-044; wording changes T-20 to T-24 (C-000042, C-000549, C-000550, C-000041, C-000040) |
| SIL engine | Package 005 recognition (`SIL_RX5`, `silP5Norm`, `silConceptsP5`), the H-FP rules and the widened H-BT-017, H-BT-018, H-DF-026, H-DF-043 and H-DF-044 rules (§6); ranking (`silFocusP5`, `SIL_CONSEQ`); condition labels (`silP5Cond`); misread words (`silLegacyTextP5`), replaced lines (`SIL_LEGACY_DROP`, `SIL_P5_OLD`, `SIL_P5_CTL_OLD`) (§7); ride track (`silP5RideNorm`) (§8) |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.3`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.3-p1` |

**Unchanged:** old libraries (masked, not edited); drawer UI and Show More; storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; lab and demo pages. A saved JSA keeps its text. A saved hazard line that §7 replaces finds the controls of the record that replaces it.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 141 | 165 |
| Controls in the app | 540 | 620 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg005.js` (new; steps in `tests/sil-pkg005-cases.js`) — the 100 approved scenarios, W-1 to W-14, the app's words and conditions compared with `SIL-PKG-005.md`, ranking, the approved scenarios again with other equipment or work named nearby (8 variations), and wording checks EX-1 to EX-284 | 4,958 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts, as the approved scenarios allow |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's iPad and iPhone check covers loading, the update from v1.4.2-p2, saved JSAs and offline use. |

A side-by-side run of the 809 task phrases found in the existing suites against v1.4.2-p2 shows 26 whose hazard list changes. Each is a Package 005 record showing for a ladder, lift, scaffold, truck, stairs, water, mezzanine or handrail named in the step, or an old line leaving because that record covers it.

## 4. Engineer decisions made during implementation (for Architect validation)

None adds a number or new crew-facing wording. Each is an applicability or wording-recognition rule.

| # | Decision | Why |
|---|---|---|
| ED-P5-1 | The four old fall control lines in §7 (guardrails and covers; floor holes; aerial lift or scaffold; ladder angle) leave a step when a control that replaces them is offered there, whichever hazard brought them. The ladder line is also not shown on a step that names no ladder. Otherwise they stay. | H-BT-017 brings up the same four lines beside the H-FP records, so the crew would read the same protection twice. F-20 and F-41 say no ladder-angle line. |
| ED-P5-2 | On an edge, opening, ladder, scaffold or lift step that names no vehicle, crane or equipment, "Dropped tools, equipment…" (H-BT-018) and the old line "Struck-by from overhead steel" bring up no backing, swing-radius or operator lines. | F-16, F-31, F-39, F-41, F-47 and F-48 say those lines must not show. They came from the words "equipment" and "struck-by". The dropped-object controls stay. |
| ED-P5-3 | "Lift platform" and "lift basket" after a word such as leave, exit, from or to are read as the machine, not as lifting a platform. | "Leave lift platform to connect steel" brought up suspended-load and rigging hazards. |
| ED-P5-4 | Parking, returning or leaving the machine, moving material from it, and getting on or off at ground level are not transfers. "Move from", "climb from", "access the roof from" and "basket" are. The ground counts only where the move itself happens: "exit onto the roof 20 feet above ground level" is a transfer (Codex review of `ca9f193`). | H-FP-024 is for a person leaving or boarding the platform at height (§6 rule 10). |
| ED-P5-5 | Rails, stairs or grating fabricated or welded in a shop show no fall record unless the step installs or removes them, or names an edge, opening or height. | Nobody is at an open edge at a shop bench. |
| ED-P5-6 | A roof slope written as a pitch counts: above 4 in 12 is a steep roof, 4 in 12 or less is low-slope. The number is never shown. | The dividing line is OSHA's definition (1926.500(b)). Foremen write "6/12 roof". |
| ED-P5-7 | Another item removed with the protection keeps the demolition lines, whichever is named first ("Remove guardrails and brick wall", "Remove brick wall and guardrails"). | Only the guardrail is not demolition. The second order is from the Codex review of `34dcc08`. |
| ED-P5-8 | Temporary beam anchorage connectors keep their approved Package 003 rules for H-DF-043 and H-DF-044. | Those rules already say when swing fall and clearance apply to a connector. |
| ED-P5-9 | "Electrical contact from boom" stays on a scissor or unnamed aerial lift step, because H-FP-019 does not show there (§6 rule 11 names boom lifts). If the crew picks it, it offers C-000585. | §7: a line is replaced only when the record that covers it shows. |
| ED-P5-10 | H-BT-017 for steel needs the steel to be what is installed, set, erected, connected, climbed or landed on. Precast, wood, rebar, column covers, shop fabrication and work named "at ground level" don't count. | §6 rule 14. Two approved ground-level checks (R-33, P2-1) stay as they are. |
| ED-P5-11 | Drain, storm, trench, tree, inlet and parking lot grating is not floor grating for any fall record, including H-FP-004 (Codex review of `ca9f193`). | §6 rule 1 names ground-level grates as not openings. |
| ED-P5-12 | A word that rules a record out counts only for the thing it describes, not for the whole step: a concrete slab below steel beams, a telehandler or crane beside a boom lift, a shop next door, a crew on the ground, a sidewalk, foundation or slab on grade below the edge or steel. | Codex reviews of `687a84e` and `8d7e200`. The step keeps its fall hazards when other work or material is named beside it. |
| ED-P5-13 | Everyday lift names count: "manlift", and "the bucket", "the scissor" or "the boom" when a person gets in, gets out or works from it. A paint, concrete or excavator bucket and a crane boom do not. A ladder reaches a landing, roof or upper level however that level is described ("second-floor landing", "unguarded landing"). | Architect review of `2930915`, findings 1 and 2. §6 rules 6, 10 and 15. |
| ED-P5-14 | Work over or above a conveyor, crusher, mixer, machinery, an open vat or tank, or equipment named as running, moving or energized is "work over dangerous equipment" and offers C-000113. Working beside it, reaching over it or setting a guard over it is not. Neither is a load that a crane, telehandler or forklift sets, swings or lowers over it, or that the crew handles from the ground: those steps keep the rigging hazards only. A crew working, standing or walking over it, or guiding the load from a platform, scaffold, ladder or lift, keeps the fall hazard even when the crane is named, and so does a step that doesn't say. "Near dangerous equipment" no longer shows H-BT-017. | Architect reviews of `2930915` (finding 3) and `d4300e2`. §6 rule 16 says "over". |
| ED-P5-15 | Ride track named only as the place ("beside the ride track", "near the coaster track") is not read as the steel being set. With no other object in the step ("work under ride track", "bolt up at ride track"), or with a part of the track itself ("bolt splice plates between ride track sections"), it still is. | Architect review of `2930915`, finding 4. §8. |
| ED-P5-16 | Standing on, straddling or walking out on steel counts as climbing it. An open stairwell counts as a floor opening, and plywood or a plate over a hole counts as its cover. | Engineer's own check of everyday wordings. §6 rules 1, 4 and 14. |
| ED-P5-17 | Other names for the same equipment count: a suspended platform or suspended access is a suspended scaffold (one hung from a crane is a crane personnel platform and is not), a Baker or mobile tower is a rolling scaffold, "HLL" is a horizontal lifeline, "PFAS" is fall arrest gear, "A-frame" and "ext ladder" are ladders, and "iron" that is hung or connected is steel. | Codex review of `7015cc5` and the Engineer's synonym check. §6 rules 2, 5, 6, 9, 10 and 14. |
| ED-P5-18 | Getting into a lift at height counts the same as getting out ("enter", "access", "mount", "get in"), and so does using a lift as the way onto a roof, steel or deck. Any change to a fixed scaffold (level added, raised, lowered, outriggers) offers the base and bracing controls C-000592 and C-000593. Unbolting, lowering, sliding off or loosening protection counts as removing it, and unloading a truck counts with loading. | Codex review of `485d7ab` and the Engineer's check of each conditional control. §6 rules 4, 9, 10, 11, 12 and 15. |
| ED-P5-19 | Something named once and then called "it" keeps its hazard: equipment under "the catwalk directly over it", steel in "inspect the column and climb it", a roof or landing in "set the ladder at the roof and climb onto it". Equipment also counts when the step leaves it out ("from the catwalk above") or names it as what is below the crew ("with the conveyor running below"). "From the catwalk beside it" does not count. | Architect review of `a678777`. §6 rules 14, 15 and 16. |
| ED-P5-20 | Covering or protecting drilled, bolt, anchor or other fastener holes shows no opening or cover record. Marking a floor hole or a hole cover does not make it a drilled hole. | Codex review of `6945118`. §6 rule 1. |
