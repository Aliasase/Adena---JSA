# Adena JSA / PTP — Protected Baseline

**Version:** 1.1.0
**Status:** Revision A-1 — Foundation (authorized November 24, 2026)
**Established:** Revision 001, Phase 1 — Existing JSA Stabilization and Refinement
**Latest revision:** Revision A-1, authorized by Product Owner Decision Record 003
**Implementation file:** `adena-jsa.html` (single-file, offline, no external dependencies)

## What "Protected Baseline" Means

This version is the formal starting point for all Phase 1 development. Every future
revision is implemented as an incremental, approved change against this baseline —
not a redesign of it. Unrelated changes, refactors, or improvements are out of scope
unless a specific revision package calls for them.

## Collaboration Framework

- **Andrew** — Product Owner / SME, final approval on all revisions
- **ChatGPT** — Architect: workflow design, safety content, requirements, validation,
  acceptance criteria, UI critique, documentation
- **Claude Code** — Engineer: HTML/CSS/JS implementation, bug fixes, refactoring,
  optimization, integration, strictly within approved revision packages

**Review and approval framework (PO-011, December 19, 2026):** the Product Owner approved
`GOVERNANCE.md` (pull requests, Architect review, Lane 1 / Lane 2, `needs-andrew`) with three
mandatory refinements: every Architect verdict and PO approval names the exact commit SHA; any
later commit cancels earlier approvals and needs fresh review; Architect approval never counts as
PO authorization for Lane 2 or production. Final merge authorization pending. No production,
repository-setting or automation change. See `ADENA_JSA_PO-011.md`.

## Protected Baseline Behaviors

The following capabilities are established as-is at v1.0.0 and must remain unchanged
unless a revision package specifically directs otherwise:

- Offline single-file operation
- Same-day saved-data restoration (does not restore prior-day JSAs)
- New JSA creation (with in-app confirmation)
- Unique JSA identification number
- Created and revised timestamps
- Job-information entry
- Hazard selection (30 items, 4 high-risk triggers)
- PPE selection (15 items)
- Permit selection (14 items, 7 high-risk triggers)
- Task-step entry
- Offline hazard and control suggestions (keyword-matched, no network dependency)
- Site-condition entry
- High-risk notification behavior (banner, top-bar badge, footer risk level)
- Supervisor signature and acknowledgment, locked on confirmation
- Crew signatures, locked permanently on entry
- Print preview
- PDF and print output

## Revision History

| Revision | Summary | Version |
|---|---|---|
| 001 | Established protected baseline; added discreet in-app version identifier and this document. No functional or visual changes. | 1.0.0 |
| 002 | iPad/smartphone field compatibility: fixed auto-zoom on field focus, enlarged touch targets to ~44px minimum, fixed fixed-footer overlap risk on narrow phones, added orientation-safe signature canvas resizing, kept keyboard-covered fields/buttons reachable, improved tab-switch scroll behavior, added defensive overflow guards. No safety content, workflow, or print-output changes. | 1.0.0 |
| 003 | Fixed Finish Time field overflowing into the Crew Size column on iPad (Safari-specific `input[type=time]` sizing quirk), and matched its height to Crew Size for consistent row alignment. No labels, fields, data behavior, or print output changed. | 1.0.0 |
| 004 | (Sent as "Revision 003" — renumbered here to avoid colliding with the entry above.) Job Information now uses one shared grid across Job#/Trade, Location, Date/Start Time, and Finish/Crew Size rows instead of three independent grids, guaranteeing column alignment by construction rather than by coincidence. Renamed "Print / PDF" to "Save as PDF." Save as PDF now generates a real offline PDF client-side and opens the native Share Sheet on supported devices (Files, Mail, AirDrop, etc.), falling back to the existing print-preview workflow unchanged on desktop or unsupported browsers. No safety content, data behavior, or print-page layout changed. | 1.0.0 |
| A-1 | PWA infrastructure added: Service Worker (`sw.js`, cache-first strategy, install/activate/fetch handlers with logging), Web App Manifest (`manifest.json`, `"orientation": "any"`), and app icons (`icons/icon-192.png`, `icons/icon-512.png`, solid #C8102E). Added `APP_VERSION = '1.1.0'` JS variable with live footer binding. Established offline suggestion engine boundary: `getSuggestions(kind, text, context)` with full JSDoc; `context` parameter reserved for Track B (A-2). Added startup diagnostic console log and `<meta name="application-version">` tag. Authorized by PO-003, November 24, 2026. No changes to safety content, workflow, data behavior, PDF/print output, or any Protected Baseline behaviors. | 1.1.0 |
| A-4 dev1 | **Interim test build only (not production).** Safety Intelligence Library engine (Packages 001–002) integrated into `getSuggestions`; legacy library retained; respirator correction (PO-approved); CACHE_NAME `adena-jsa-v1.4.0-dev1`. Deployed to the Netlify test environment under AD-009. See `SIL-ENGINE-v1.4.0.md`. Production remains v1.3.0-p1. | 1.4.0-dev1 |
| A-4 p1 | **Interim Phase A-4 production release** (PO-008). The v1.4.0-dev1 build was promoted unchanged after PO physical testing. Only the release identifiers changed: APP_BUILD `p1`, CACHE_NAME `adena-jsa-v1.4.0-p1`. Six RCSC controls remain withheld. Phase A-4 is still open; see `A4-INTERIM-CHECKPOINT.md`. | 1.4.0-p1 |
| A-4 dev v1.4.1-dev1 | **Test build only (not production)** (AD-010). SIL Package 003 r2 implemented: 97 active hazards, 399 controls in the app (6 RCSC withheld), 10 policies; defects F-1 to F-16 corrected. CACHE_NAME `adena-jsa-v1.4.1-dev1`. Deployed to the `revision-a4` Netlify branch preview only. See `SIL-ENGINE-v1.4.1.md`. Production remains v1.4.0-p1. | 1.4.1-dev1 |
| A-4 dev v1.4.1-dev2 | **Test build only (not production).** Field-testing corrections: clamp-type anchor recognition (ED-1, PO direction) and contextual hot tap classification (ED-3); controls C-000406 and C-000407 added (401 in the app). CACHE_NAME `adena-jsa-v1.4.1-dev2`. Deployed to the `revision-a4` Netlify branch preview only. See `SIL-ENGINE-v1.4.1.md` §7. Production remains v1.4.0-p1. | 1.4.1-dev2 |
| A-4 dev v1.4.1-dev3 | **Test build only (not production).** Architect disposition of dev2: C-000406 revised, C-000407 accepted; process-system controls gated on process-system context (PD-1); roof location vs. roofing work (PD-2). CACHE_NAME `adena-jsa-v1.4.1-dev3`. Deployed to the `revision-a4` Netlify branch preview only. See `SIL-ENGINE-v1.4.1.md` §8. Production remains v1.4.0-p1. | 1.4.1-dev3 |
| A-4 dev v1.4.1-dev4 | **Test build only (not production).** Approved by the Architect disposition of dev4; deployed to the `revision-a4` Netlify branch preview only. Architect supplemental directive: temporary fall protection anchorage connectors — new hazards H-DF-042 to H-DF-044 (100 active), new controls C-000408 to C-000418 (412 in the app). CACHE_NAME `adena-jsa-v1.4.1-dev4`. See `SIL-ENGINE-v1.4.1.md` §9. Production remains v1.4.0-p1. | 1.4.1-dev4 |
| A-4 p1 v1.4.1-p1 | **Phase A-4 production release — Package 003** (PO-009). The PO-accepted v1.4.1-dev4 build (`5c53b81`) was promoted unchanged. Only the release identifiers changed: APP_BUILD `p1`, CACHE_NAME `adena-jsa-v1.4.1-p1`, header status comment. Library: 122 hazard IDs (100 active, 22 retired), 418 controls (412 in the app; six RCSC withheld), 10 policies. Package 003 implementation and field acceptance complete; Phase A-4 remains open. Rollback baseline v1.4.0-p1 (`76ac7c7`). See `SIL-ENGINE-v1.4.1.md` §10. | 1.4.1-p1 |
| Branding p2 v1.4.1-p2 | **Production release — branding and UI only** (Product Owner request, December 11, 2026; no foremen in the field were using the app yet). Sentriq product branding: shield app icons (192, 512, apple-touch 180), launch screen and About screen with the full Sentriq logo, faint shield-only background at 5% opacity (screen only, never printed), and a small "Powered by Sentriq" footer on every PDF/print page (no watermark across the signed JSA body). The app header and PDF header became a swappable company placeholder (`COMPANY_BRAND_DEFAULT`, default ADENA CORPORATION with the red "A", so output looks as before); a device can set its own company name and logo under About & Company, saved separately from JSA data. Manifest and home-screen title now "Sentriq JSA". No library data, engine logic, signature or integrity behavior changed. APP_BUILD `p2`, CACHE_NAME `adena-jsa-v1.4.1-p2`. See BRANDING.md. | 1.4.1 |
| Branding p4 v1.4.1-p4 | **Production release — branding and UI only** (Product Owner request, December 19, 2026). Launch screen replaced with the sentriqsi.com opening animation (same drawing and timings), ending on the owner's reference frame without the Under Construction badge; plays once per app session from the home screen or browser, tap skips, works offline. Every Sentriq still logo replaced with the owner's Option D mark: header, About, ghost background, Powered by tag, PDF footer, app icons (192, 512, apple-touch 180). Adena logo unchanged. No library data, engine logic, signature or integrity behavior changed. APP_BUILD `p4`, CACHE_NAME `adena-jsa-v1.4.1-p4`. Rollback: branch `rollback/v1.4.1-p3`. See BRANDING.md. | 1.4.1 |
| Fix p5 v1.4.1-p5 | **Production fix, service worker only** (December 19, 2026). The Product Owner's device still showed the old logos after p4. Install now fetches every precached file with `cache: 'reload'`, so a new CACHE_NAME can't be filled from the browser's short-term HTTP copy of the previous build. App content is the same as p4. APP_BUILD `p5`, CACHE_NAME `adena-jsa-v1.4.1-p5`. Rollback: branch `rollback/v1.4.1-p4` (or `rollback/v1.4.1-p3`). | 1.4.1 |
| Branding p6 v1.4.1-p6 | Header Sentriq mark enlarged (32x40, 26x33 on phones) so Option D reads at phone size (PO, December 19, 2026). Rollback: `rollback/v1.4.1-p5`. | 1.4.1 |
| Branding p7 v1.4.1-p7 | Rings faded on every still Sentriq logo (header, About, ghost, Powered by tag, PDF footer, app icons) so the S reads first (PO, December 19, 2026). Opening animation unchanged. Icons now rendered from `branding/sentriq-mark.svg`. Rollback: `rollback/v1.4.1-p6`. | 1.4.1 |
| Branding p8 v1.4.1-p8 | Sentriq logo and SENTRIQ name removed from the top header (PO, December 19, 2026: a company using the app for its own purposes won't want Sentriq up top). Header shows the company logo and the app line only. "Powered by Sentriq" tag, ghost background, launch animation, icons and PDF footer unchanged. Rollback: `rollback/v1.4.1-p7`. | 1.4.1 |
| Design p9 v1.4.1-p9 | Design Lab look made live (PO, December 19, 2026: "make that live"): dark instrument header, tab dock and footer, pressable keys, drawn panel icons, red/white danger tape on fatal-four items and around the high-risk banner. Save as PDF now asks for a file name, filled in as "JSA " + the date stamped on the JSA. Applied by `lab/promote_live.py` from `lab/lab.css`; screen only, printed/PDF page layout unchanged. No library or engine change (sil-regression 447/0, sil-pkg003 1162/0). Rollback: `rollback/v1.4.1-p8`. | 1.4.1 |
| Brand color p10 v1.4.1-p10 | Brand color palette in About & Company (PO, December 19, 2026: "Push that live for both the JSA Lab and the other JSA app"): 7 presets (Sentriq Teal default) plus a custom color; one color drives every accent on screen; danger red, high-risk red, hazard amber and signed green stay fixed; red brand colors are refused; contrast is enforced; saved per device (`jsa_brand_accent`); Reset to Default clears it. Applied by `lab/promote_live.py p10`; screen only, PDF unchanged. No library or engine change (sil-regression 447/0, sil-pkg003 1162/0). Rollback: `rollback/v1.4.1-p9`. | 1.4.1 |
| Danger bands p11 v1.4.1-p11 | High-risk banner edges (PO, December 19, 2026: "Put it live"): the red/white striped top and bottom edges are replaced by translucent red bands with DANGER, STAY ALERT scrolling (top right to left, bottom left to right), each phrase led by the red triangle and a spinning, flashing beacon (flash about once a second, under 3 per second). Bands are built once so checking items does not restart the scroll. Reduce Motion stops all movement. Fatal-four item tape unchanged. Applied by `lab/promote_live.py p11`; screen only, PDF unchanged. No library or engine change (sil-regression 447/0, sil-pkg003 1162/0). Rollback: `rollback/v1.4.1-p10`. | 1.4.1 |
| Corrections p12 v1.4.1-p12 | **Pending Architect review and PO authorization (Lane 2).** Next-cycle corrections requested by the PO on December 19, 2026 (`SIL-UNRESOLVED-REGISTER.md`, revision-a4). **P3-U17:** fabricating, fitting up, lifting or pressure-testing a new pipe spool or new piping, with no process-system context or existing-line cue, no longer brings in-service process-fluid hazards or line-break / depressurization controls; stored-pressure hazards stay when a pressure test or any pressurization, flushing or purging is named; any process-system, in-service or existing-line cue (including connecting to a pump, header, valve, vessel or line) in the same task restores them; the task must tie a new, shop-built, fabrication, fit-up or fab-shop cue to the piping itself for a spool to read as new work, every piping item named in the task must carry its own new-work cue (welding alone is not enough; old, used or spent items stay in service), existing-line, in-service, contents and opening cues count in every clause except one whose work is plainly on a different, non-piping object (so "disconnect the portable saw" says nothing about the spool, but "drain contents" or "drain contents into truck" stays with it, since the object is read before the first preposition); repair cues (leak, corrosion, damage, patch) and in-service settings (running, energized, refinery, pipeline, stations) keep it in service, and named contents (residual, filled, charged, containing, or a named fluid such as gas, fuel, oil, steam, acid or chemical) always keep the process-fluid hazards; energy isolation on existing non-process equipment is unchanged. **P3-U18:** the cutting-tool lines of legacy control entry 3 (line of cut, guards, securing material, blades, safety devices, cutting zone) need a cutting activity in the task or another hazard line that calls for them; sharp-metal exposure (H-BT-002) alone keeps its handling and glove controls; generic fabrication, pre-cut stock and stated non-use ("no cutting") are not cutting, unless a separate cutting action follows ("without cutting and cut steel plate"); beveling and named cold-cut tools (nibbler, band saw, portaband, shears, snips, cold saw, reciprocating saw, pipe cutter) count as cutting. **P3-U19:** legacy roofing torch/kettle hazards and H-HW-007 need a hot method named in the roofing operation itself (torch-applied, torch, hot-mopped, built-up, kettle, molten, open flame or burner); torch-cutting and other-trade clauses do not count and the method is read per roofing operation (a hot-mopped operation does not state a separate cap sheet's method), stated non-use ("no torch or kettle") is honored for its own operation, or for every operation when it names no roofing product of its own, while a method joined by "and" that starts its own action ("without torch and torch apply cap sheet") is not negated; a named roofing heat source (torch, kettle, hot mop or asphalt, molten or heated bitumen, open flame, burner) is hot work, the system name alone (built-up roof) is not; each roofing operation is judged on its own method, so a cold operation does not settle a separate one; a bituminous system with no named method (modified bitumen, asphalt, tar, pitch) in a roofing operation (asphalt paving is not roofing) offers the torch/kettle and hot-work fire hazards (including flammable-atmosphere explosion where flammables are named) as conditional, to confirm, after the definite hazards, without sparks/molten-metal/slag hazards; hot-air or induction seam welding of a membrane adds H-HW-008 (burns from heated material). **A3-U1:** a JSA signed before Revision A-3 gets one prospective document baseline (`legacy_baseline`, recovered, not verified, no signer) when opened; later material changes require individual re-acknowledgment; screen and PDF say the signature predates A-3 and that the baseline is not the originally signed content; signatures, names, timestamps and prior-day rejection unchanged. No library records added, removed or reworded. New suite `tests/sil-next-cycle.js` (696 checks). APP_BUILD `p12`, CACHE_NAME `adena-jsa-v1.4.1-p12`. Rollback: `rollback/v1.4.1-p11` (to be created from `main` before merge). Recovery plan, gates and verified rollback refs: `docs/RELEASE-p12.md` (engine problem: release the prepared p13 from `revert-ready/p13-a3u1-only`, keeping A3-U1; full rollback to p11: hold affected same-day work until the supervisor re-briefs and every affected signer re-acknowledges). Scope decision: PO-012 (not release authorization). | 1.4.1 |

## Production Baseline Tags

| Tag | Commit | Release | Status |
|---|---|---|---|
| `production-baseline-v1.2.0` | `958c7ca` | Revision A-2 — Suggestion Intelligence v1.2.0 (PO-006) | Tag exists locally; push to remote **deferred, non-blocking** per PO direction, November 25, 2026. Cloud environment tag push returned HTTP 403. Commit reference retained here as the permanent record. |
| *(untagged)* | `8318ddb` | v1.3.0-p1 — Acknowledgment Workflow (PO-007, AD-008 §1) | Previous production baseline. This is the rollback point for v1.4.0-p1. |
| *(untagged)* | `76ac7c7` | v1.4.0-p1 — interim Phase A-4 production baseline (PO-008) | Previous production baseline. This is the rollback point for v1.4.1-p1 (PO-009). |
| branch `rollback/v1.4.1-p1` (tag pushes are refused from the engineering session; create tag `production-baseline-v1.4.1-p1` from this branch if wanted) | `6557a04` | v1.4.1-p1 — Phase A-4 production release, Package 003 (PO-009) | Previous production baseline. This is the rollback point for v1.4.1-p2 (branding). |
| branch `rollback/v1.4.1-p2` | `1a1f7ff` | v1.4.1-p2 — Sentriq branding + company placeholder | Rollback point for v1.4.1-p3. |
| branch `rollback/v1.4.1-p3` | `b6d5ddf` | v1.4.1-p3 — Adena logo + Sentriq in header, Powered by tag | Rollback point for v1.4.1-p4. |
| branch `rollback/v1.4.1-p4` | `27d3d5f` | v1.4.1-p4 — opening animation + Option D logos | Rollback point for v1.4.1-p5. |
| branch `rollback/v1.4.1-p5` | `35b69a6` | v1.4.1-p5 | Rollback point for p6. |
| branch `rollback/v1.4.1-p6` | `d5d3d3b` | v1.4.1-p6 | Rollback point for p7. |
| branch `rollback/v1.4.1-p7` | `f1d0d1b` | v1.4.1-p7 | Rollback point for p8. |
| branch `rollback/v1.4.1-p8` | `e350f64` | v1.4.1-p8 | Rollback point for p9. |
| branch `rollback/v1.4.1-p9` | `48e8384` | v1.4.1-p9 | Rollback point for p10. |
| branch `rollback/v1.4.1-p10` | `c404b4d` | v1.4.1-p10 | Rollback point for p11. |
| *(untagged)* | *(main commit — see `git log main`)* | v1.4.1-p11 — Scrolling danger bands with beacons | Active production baseline. |
