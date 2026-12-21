> **Repository Record (AD-008 §6):** Closeout of the Package 004 open items P4-U2 to P4-U5, P4-U8 and P4-U9, requested by the Product Owner on December 21, 2026 ("Close out 004 items"). Takes effect only with Architect `VERDICT: APPROVE` on this PR's head and Product Owner merge authorization (Lane 2: safety content and the live app change). Build 1.4.2-p2.

# SIL Package 004 — Closeout of open items

All regulation text was read on www.osha.gov on December 21, 2026. The section-by-section check is in `SIL-PKG-004-REFERENCE-CHECK.md`. "Verified" below is the Engineer's check of the source, not Architect validation; the Architect's review of this PR is the validation.

Scope rule applied throughout (PO, December 20, 2026): field-level hazards and controls only. Inspection programs, operator qualification detail and equipment test thresholds stay out of JSA wording.

## Summary

| Item | Proposed disposition | Changes the app? |
|---|---|---|
| P4-U2 | **Close.** Record-level validation done by the Architect's reviews of the r2.2 records and the build. | No |
| P4-U3 | **Close.** Changes to approved records P-1 to P-5 approved by the Architect and authorized by the PO at merge. | No |
| P4-U4 | **Close.** 1926.1431 paragraphs verified; the six withheld personnel-hoisting controls are released, reworded to the rule. | **Yes** — C-000506 to C-000511 |
| P4-U5 | **Close.** All listed references read on osha.gov (ASME B30 not freely readable). Two wording conflicts fixed; one control relabeled as PO policy; four citations corrected. | **Yes** — C-000465, C-000529 |
| P4-U8 | **Close.** 1926.753(a) and (c)(3)–(4) verified: in steel erection all of 1926.1431 applies except (a). C-000528 already says this. | No |
| P4-U9 | **Close.** Subpart CC has no general multiple-lift rule. Outside confirmed steel erection, C-000531 stays the control. | No |

## P4-U2 — Record-level validation of r2.2

Evidence: Architect review of `804f686` (PR #12, comment 7891442910, `VERDICT: APPROVE`, findings none) covered the r2.2 records: hazard IDs, controls C-000419 to C-000548, applicability rules, the crosswalk and the regression library. The PO merged it as `3ea4048`. Architect review of `d3db6fb` (PR #14, comment 7894340781, `VERDICT: APPROVE`) covered the implementation; the PO merged it as `c62fbc5`, and it is in production as v1.4.2-p1 (PR #15, deploy run #7, PO device checks passed).

Disposition: close. No open record-level question remains in the review threads of PR #12 or PR #14.

## P4-U3 — Changes to approved records P-1 to P-5

Evidence: T-15 to T-19 (old wording kept as aliases), steel-erection control scoping, the legacy supersessions, overhead beam clamp and trolley identification (ED-P4-7) and equipment lifting points are all in the records approved at `804f686` and the build approved at `d3db6fb`, both merged at the PO's word. The assertions that changed are those `SIL-PKG-004-REGRESSION.md` §F lists; `sil-regression` and `sil-pkg003` pass.

Disposition: close.

## P4-U4 — Personnel hoisting (C-000506 to C-000511)

Rule read: 1926.1431. (b)(1) personnel platform; (h)(1) trial lift with the unoccupied platform loaded at least to the anticipated lift weight; (h)(4) competent person's inspection right after the trial lift; (h)(5) before each lift, hoist the occupied platform a few inches and inspect it; (j)(1) proof test to 125 percent of rated capacity; (k)(1) slow, controlled movement with no sudden movements; (k)(8)(i) wind over 20 mph at the platform needs a qualified person's determination, (k)(8)(ii) the same for other dangerous weather; (k)(9) direct communication with the signal person or operator; (k)(10)(i) personal fall arrest for occupants (over water, 1926.106 governs); (m)(1)–(3) pre-lift meeting, its attendees, and when it is held. 1926.1431 has no paragraph on rescue or emergency lowering of occupants.

The controls were withheld only until this check (Architect Response 001). They are field-level: a crew can act on each one at the lift. They are released, presented with H-RH-073 and H-RH-074 on personnel lifts only.

| Control | Released wording | Source |
|---|---|---|
| C-000506 | Hold a pre-lift meeting with the operator, the signal person if one is used, the workers to be hoisted and the person responsible for the task, before the trial lift at each new location and again for anyone newly assigned. | R (1926.1431(m)(1)–(3), verified) |
| C-000507 | Before anyone is hoisted, complete the required proof test, the trial lift with the empty platform loaded to the planned weight, and the inspection after it. Before each lift, raise the platform a few inches with the crew aboard and check that it is secure and level. | R (1926.1431(h)(1), (h)(4), (h)(5), (j)(1), verified) |
| C-000508 | Platform occupants wear and use a personal fall arrest system. | R (1926.1431(k)(10)(i), verified) |
| C-000509 | Keep the occupants in direct contact with the operator or signal person, and move the platform slowly and under control with no sudden movements. | R (1926.1431(k)(1), (k)(9), verified) |
| C-000510 | Don't start or continue a personnel lift in lightning. In high wind or other dangerous weather, a qualified person decides whether it is safe to start or continue the lift. | R (1926.1431(k)(8), verified); lightning stop is BP (the rule says dangerous weather) |
| C-000511 | Have emergency lowering and rescue arrangements in place before personnel are hoisted. | BP (no 1926.1431 paragraph) |

Wording notes: C-000506 now names the attendees as (m)(2) does ("signal person if one is used"). C-000510 gives no wind number. The rule's 20 mph trigger is verified, but PO decision 3 (C-000481) keeps single wind-speed limits out of user-facing text and W-9 limits numbers to C-000522, C-000523 and C-000525. If the PO wants "over 20 mph" on the JSA, that is a one-line change.

C-000504, C-000505, C-000528 and C-000532 are unchanged. C-000532 (confirm the governing requirements when unclear) stays; its note no longer points at open items.

## P4-U5 — Unverified references

Every section the item lists was read on osha.gov except ASME B30, which is not freely readable and stays "not verified" (consensus-standard source only; no control depends on it alone for a requirement). Results, by control (details in `SIL-PKG-004-REFERENCE-CHECK.md`, Table 2):

**Wording conflicts, fixed in the app:**
- **C-000529** (lifting near power lines). 1926.1408(b)(3): when the operator can't see the warning line, the dedicated spotter is "in addition to implementing one of the measures described in §§ 1926.1408(b)(4)(i), (iii), (iv) and (v)", which are not spotters. The old ending, "in addition to the other protection", let the other protection be a second spotter. New ending: "that spotter is in addition to a proximity alarm, range control warning device, range limiter or insulating link."
- **C-000465** (signals). 1926.1419(c)(1): when hand signals are used, the Standard Method must be used; non-standard hand signals only where the Standard Method can't be used, agreed in advance. "Or an agreed communication method" could read as a free choice. New wording: "Use standard hand signals. Use voice or radio signals, or non-standard hand signals where standard ones can't be used, only as agreed before the lift, and confirm radios work before lifting where they are used." (1926.1419(b)–(c), 1926.1420(a), 1926.1421(a))

**Stricter than OSHA, relabeled (records only):**
- **C-000515** (anti-two-block). The device is a Category I operational aid in 1926.1416(d)(3), not 1926.1415. 1926.1416(b) lets work continue for up to 7 days while it is repaired, with temporary measures that include a spotter. "Watching the block does not replace a required device" is stricter. The wording stays (PO rule of December 19, 2026: keep hazards and controls when in doubt); its source is now PO policy / BP, not an OSHA requirement. The JSA shows no citation, so nothing a user reads changes.

**Citations corrected (records only):**
- **C-000427** — 1926.753(d)(2)(iii) "All loads shall be rigged by a qualified rigger" (753(c)(2) is the per-shift rigging inspection).
- **C-000438** — 1926.251(c)(9) pads wire rope slings at sharp edges; 251(e) has no padding rule. For other slings the control is BP.
- **C-000481** — 1926.1417(n) (adjust for wind, ice and snow) added beside 1417(h).
- **C-000513** — 1926.1403 (manufacturer or employer procedure) added beside 1404(a); the control's competent-and-qualified director is stricter than 1404(a)(1), which also allows a competent person assisted by qualified persons.

**Consistent with the rule:** C-000428, C-000429, C-000480, C-000530 (1926.1411(b)(4), dedicated spotter when closer than 20 ft while traveling; Table T values stay behind the scenes), C-000534, C-000535, C-000537, C-000545. **Stricter, fine:** C-000454, C-000514.

**Other questions in the item:** 1926.1438 — permanently installed overhead and gantry cranes follow 1910.179; others follow the listed Subpart CC sections. Brake-test and limit-test detail stays out of JSA wording (Reconciled §16). The fork rule (C-000547) is PO policy; 1926.602(c)(1)(ii) and 1910.178(a)(4) (no changes affecting capacity without the manufacturer's written approval) support it but do not state it.

## P4-U8 — Steel-erection personnel hoisting

Rule read: 1926.753(a) "All the provisions of subpart CC apply to hoisting and rigging with the exception of § 1926.1431(a)." 1926.753(c)(3): the headache ball, hook or load is not used to transport personnel, except as (c)(4) allows. 1926.753(c)(4): cranes or derricks may hoist employees on a personnel platform during steel erection when all of 1926.1431 except 1926.1431(a) is met.

Disposition: close. The remaining steel-erection provisions add nothing beyond 1926.1431(b) onward. C-000528 already says the exception removes only the conventional-access restriction; its source now also cites 753(c)(3)–(4). With C-000506 to C-000511 released, the same platform controls show for steel-erection personnel lifts.

## P4-U9 — Multiple-lift rigging outside steel erection

Rule read: 1926.1425 (keeping clear of the load) has no provision on multiple lifts or more than one load on the hook, and refers to no 1926.753(e) equivalent. The multiple-lift criteria exist only in 1926.753(e) (steel erection). The text of former 1926.550(a)(19) was not re-read; Subpart CC replaced 1926.550, so the question of an "equivalent" is answered by Subpart CC having none.

Disposition: close. The five-member limit, 5 to 1 factor and 7-foot spacing stay limited to confirmed structural steel erection (C-000522 to C-000527). Outside it, C-000531 (confirm the requirements, the crane and rigging manufacturers' approval and the lift plan before a multiple lift, and don't proceed until they are confirmed) stays the control. Its note no longer points at an open item.

## Build 1.4.2-p2

- `adena-jsa.html`: C-000506 to C-000511 added to the library and to H-RH-073 (C-000506, C-000507) and H-RH-074 (C-000508 to C-000511); C-000465 and C-000529 reworded; `APP_BUILD` `p2`. `sw.js`: `CACHE_NAME` `adena-jsa-v1.4.2-p2`.
- Controls: 532 → 538 (126 selectable Package 004 controls). Hazards unchanged.
- Compared with v1.4.2-p1 over 650 test tasks: control suggestions change on 11 tasks, all personnel lifts, and only by the six released controls; no hazard changes.
- Tests: `sil-pkg004` 1,294 (withheld checks replaced by CL-1 to CL-4: released controls show on personnel lifts and on no other work, attendees and fall arrest follow the rule, no wind number, standard hand signals first); W-4 now requires the non-spotter measures; `sil-pkg003` 1,174 (count 532 → 538); `sil-regression` 447; `sil-next-cycle` 2,051; deploy gate 19.
- Rollback: `rollback/v1.4.2-p1` (`1e67ebd`, created before merge).
