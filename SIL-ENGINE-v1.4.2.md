> **Repository Record (AD-008 §6):** Implementation record for build v1.4.2-p1 — SIL Package 004 (Rigging and Hoisting, r2.2 field level) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys, after his iPad and iPhone check.

# Safety Intelligence Library Engine — v1.4.2-p1

**Authority:** `SIL-PKG-004-RECONCILED.md` and `SIL-PKG-004-REGRESSION.md` r2.2 (Architect review of `804f686`: APPROVE; merged by the PO as `3ea4048`, December 20, 2026) · PO request of December 20, 2026 ("Yes to both": build Package 004 into the app) · field-level review rule (`AGENTS.md`, `docs/REVIEW_GUIDE.md`, merged `557ae3c`)
**Branch:** `feat/pkg004-impl` · **Build:** `APP_VERSION 1.4.2`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.2-p1`
**Base:** v1.4.1-p12c (`557ae3c`). `SIL-ENGINE-v1.4.0.md` and `SIL-ENGINE-v1.4.1.md` still apply unless changed below.
**Rollback:** branch `rollback/v1.4.1-p12c` (`557ae3c`, the p12c app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 39 new hazards (H-RH records); 120 selectable controls C-000419 to C-000548 (6 personnel-hoisting controls withheld and 4 withdrawn controls are not in the app at all); T-15 to T-19 wording on H-BT-014, H-HW-037, H-BT-007, H-BT-002, H-BT-015, with the old wording kept in `SIL_DATA.prior` so saved JSAs keep their text and controls; Package 004 relationships with their conditions (`RECONCILED` §4) |
| Existing relationships | C-000034, C-000035, C-000036, C-000037 → structural steel erection (C-000036 also cutting a rigged or suspended member); C-000032 on H-BT-015 → erection or fit-up; C-000158, C-000247, C-000248 on H-HW-037 → hot work; C-000005, C-000017, C-000018 not shown on a rigging-only task (`RECONCILED` §3, §7) |
| SIL engine | Package 004 recognition (`SIL_RX4`, `silConceptsP4`); rules for H-RH records and the widened records; ranking (`silFocusP4`, `SIL_CONSEQ`); condition labels (`silP4Cond`); legacy phrase masks and supersession (`silLegacyTextP4`, `SIL_LEGACY_DROP`) |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.2`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.2-p1` |

**Unchanged:** legacy libraries (masked, not edited); drawer UI and Show More; storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding. The diff against `main` is the engine region, the version identifiers, `sw.js` `CACHE_NAME`, the tests and the records.

## 2. Counts as implemented

| Item | Count |
|---|---|
| Hazards in the app | 140 (101 before + 39 H-RH) |
| Controls in the app | 532 (412 before + 120) |
| Hazard IDs registered | 199 (H-RH-001 to H-RH-076: 39 active, 37 retired by consolidation) |
| Control IDs registered | C-000001 to C-000548 (C-000506 to C-000511 withheld; C-000536, C-000538, C-000546, C-000548 withdrawn) |
| Policies | unchanged (SIL PO Decision 007: none added) |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg004.js` (new; cases in `tests/sil-pkg004-cases.js`) — all 122 scenarios (A, N, M, D), W-1 to W-18, CX-1 to CX-44 (Codex reviews of `dbe3f7d` to `558c0cc`), AR-1a to AR-5 and AR2-1a to AR2-3b (Architect reviews of `c4d1736` and `41adb6d`), withheld and withdrawn absence, prior-wording aliases, counts | 1,114 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only as `SIL-PKG-004-REGRESSION.md` §F allows (P-3, P-4 on ED-1-9, FP-18, FP-19), the new counts, and the MSHA allowance (ED-P4-6) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`, `node --check`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's iPad and iPhone check covers loading, the update from p12c, saved JSAs and offline use. |

A side-by-side run of every task in the existing suites against p12c found 14 tasks whose hazard list changes. Each change is a Package 004 record replacing legacy lines it covers, H-DF-026 leaving positively identified hoist support (P-4), demolition lines leaving "Remove a pump…" (they never applied), or one of the decisions below.

## 4. Engineer decisions made during implementation (for Architect validation)

None adds a numeric limit or new user-facing wording. Each is an applicability or collision rule.

| # | Decision | Why |
|---|---|---|
| ED-P4-1 | The legacy "Dropped load" line is **not** superseded on crane and hoist tasks. It stays beside H-RH-002. | The existing `sil-regression` L-3 assertion keeps it, and §F does not list L-3 among the assertions that may change. |
| ED-P4-2 | "Sliding (fall protection / beam) anchor" is read as a fall-protection beam anchor, and "transfer between beams" is not a lift. | Keeps A-40 and FP cases from becoming lifting tasks. |
| ED-P4-3 | Outside structural steel erection, the legacy tag-line line (equivalent to C-000035) is presented as C-000458 instead of C-000035 (where MSHA applies, nothing is added for it: C-000519 comes through its own relationship). | T-15 makes C-000035 steel-erection only; without this the old tag-line line would bring it back on every crane task. |
| ED-P4-4 | H-RH-048 has the same wording as the legacy weather line. It is allowed in legacy wording matching and its Package 004 relationships are added beside the legacy ones. | Four existing tasks now show that same line under its canonical ID. Nothing the user reads changes. The line already appeared on a few non-weather tasks before this build (for example "Detension studs and remove heat exchanger channel cover"); that is pre-existing and not changed here. |
| ED-P4-5 | C-000005, C-000017 and C-000018 (deburring and wrench-force controls) are not shown when the task is rigging only. | T-17 and T-18 bring H-BT-007 and H-BT-002 onto rigging tasks; those three controls are about bolting and torque. |
| ED-P4-6 | The `sil-pkg003` "no citation" check allows the word "MSHA" in C-000519 and C-000533 only, with no part or section number. | Those two approved controls name the jurisdiction (rules common to every scenario in `SIL-PKG-004-REGRESSION.md`). |
| ED-P4-7 | "Replace" alone is not equipment removal, and a removal needs its object after the verb ("remove a pump", not "pump maintenance, replace coupling"). A beam trolley is hoist support only with a hoist, monorail, load or material named. | Keeps H-RH-071 and H-RH-060 off maintenance and fall-protection trolley tasks (ED-1-5 still passes). |
| ED-P4-8 | Codex review of `dbe3f7d` (four defects, fixed; cases CX-1 to CX-7): a lever hoist, chain hoist or come-along used to pull or drag is a pulling task (stored tension, support capacity); crane wiring masks only its own wording ("festoon power line"), so overhead power lines named in the same task still count; H-DF-026 stays on a hoist-support task when any anchor is named (for example a concrete lifting anchor); crane assembly and disassembly need the crane, boom, jib, counterweight or mast to be what is assembled, so "lift fabricated assembly" is a lift. Codex review of `e4e5159` (three more, fixed; CX-8 to CX-12): a "new" item elsewhere in the task no longer cancels the removal of the old equipment; the demolition lines are masked only when the removal is of rigging, lifting equipment or the equipment being lifted, so "remove roof decking" keeps them; "pick up" counts as a lift when lifting equipment is named, and a pick with non-crane equipment does not bring the legacy crane lines. Codex review of `6345702` (three more, fixed; CX-13 to CX-16): a mobile crane named beside an overhead crane keeps the mobile-crane records; an aerial lift named at the same location no longer cancels a crane-suspended personnel platform; installing the beam clamp or trolley counts as installation even when the lift follows in the same task (C-000346 in place of the existing-support checks). Codex review of `8d6ff5f` (three more, fixed; CX-17 to CX-22): setting up the crane no longer cancels a load the task also lands or places; any recognized load object (pump, motor, tank and so on) makes a crane move a loaded move, not unloaded travel; unhooking rigging from landed equipment is a release, and only removing the equipment itself is equipment removal. Codex review of `7fd9559` (two more, fixed; CX-23, CX-24): travel with a named suspended object ("suspended pump") is loaded travel; an inspection named beside a landing is not an inspection-only task. Codex review of `03172f5` (two more, fixed; CX-25, CX-26), with a sweep of the same pattern: suspended, rigged or hanging objects, load guidance, tag-line and snag cues now use the full load-object list, and unhooking any recognized hoist or puller is a release. Codex review of `970d709` (three more, fixed; CX-27 to CX-30): the steel-erection personnel-lift exception follows the people being hoisted, not erection crews named nearby (§7.11); installing, removing or stacking counterweights is crane assembly (§7.16); a transfer between two lever hoists, come-alongs or other supported devices is a multiple-device lift. | Each was a missed or wrong hazard on a task a foreman would write. |
| ED-P4-9 | Architect review of `c4d1736` (VERDICT: CHANGES, five findings, all fixed; cases AR-1a to AR-5): (1) a load on or hanging from the hook is suspended whatever it is called, so moving the crane with it is loaded travel (C-000485, C-000486), not unloaded travel (C-000530); (2) crane assembly no longer cancels a separate lift of another load in the same step; (3) straps or chains used to lift a load count as rigging, so the no-rigging-on-forks control C-000547 and the suspended-load records apply, while pallet moves and tie-downs stay out; (4) the steel-erection personnel-lift exception reads only the clause that hoists the people; (5) "with hoist" or "using hoist" names the device (the open Codex note). Codex review of `87ed906` (two more, fixed; CX-31 to CX-33): "lifting straps" or "lifting chains" named anywhere in a lift are rigging; a release named after a landing no longer cancels the landing. Architect review of `41adb6d` (VERDICT: CHANGES, three findings, all fixed; AR2-1a to AR2-3b): a crane or forklift move with a load described as suspended or hanging is loaded travel, without the word hook (suspended ceilings, scaffolds and platforms excluded); straps or chains count as rigging only when they are how the load is lifted, so a tie-down in another clause does not; the personnel-lift exception reads only the clause that hoists the people, split at "and" and commas as well. With the two optional Codex notes on `41adb6d` (CX-34 to CX-36): holding a load back with a come-along or hoist is pulling; a transfer from one lifting device to another is a multiple-device lift. Codex review of `6efae64` (CX-37, CX-38): no other activity named in the step (pulling, inspection, release, set-up, hoist installation) cancels a load the step also lands or places. Codex review of `fcc332a` (CX-39, CX-40): every recognized sling term (roundsling, choker, bridle and so on) makes a forklift or telehandler lift a suspended lift, not fork carry. Codex review of `558c0cc` (CX-41 to CX-44): the personnel-lift exception needs steel-erection evidence (connectors, ironworkers, or connection work on steel members), so generic "connections" keep C-000504; landing or placing a load with a forklift or telehandler and slings is a suspended-load landing. | Architect findings. |
