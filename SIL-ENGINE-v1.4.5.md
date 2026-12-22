> **Repository Record (AD-008 §6):** Implementation record for build v1.4.5-p1 — SIL Package 007 (Formwork, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys, after his iPad and iPhone check.

# Safety Intelligence Library Engine — v1.4.5-p1

**Authority:** `SIL-PKG-007-RECONCILED.md` r2 (Architect review of `1c5c0cd`: APPROVE; merged by the PO as `9658587`, December 22, 2026) · PO request of December 22, 2026 ("Merge PR 28 and build")
**Branch:** `feat/pkg007-build` · **Build:** `APP_VERSION 1.4.5`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.5-p1`
**Base:** v1.4.4-p1 (app as merged at `98c2820`; `main` at `9658587`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.4-p1` (`9658587`, the v1.4.4-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 5 hazards H-FW-001 to H-FW-005 and 13 controls C-000645 to C-000657, with the conditions of `SIL-PKG-007-RECONCILED.md` §2 and §3. On formwork steps only: C-000645, 646, 649, 650 and 031 on H-BT-013; C-000376 on H-BT-001; C-000656 on H-BT-030; C-000042 and C-000044 on H-BT-017; C-000609 on H-BT-018. No approved control text changed |
| SIL engine | The step in formwork words (`silP7Norm`), what the crew does with the forms (`silConceptsP7`), the H-FW rules and the formwork rules for ten approved records, ranking (`silFocusP7`), conditions (`silP7Cond`), the controls those records keep on formwork (`silP7CtlOK`), misread words (`silLegacyTextP7`, `silP7Lower`, `silP7CtlLine`), and the two reused old lines (`silP7CtlExact`) |
| Suggestion drawer | A conditional formwork line carries a "Confirm first" note that states its own condition (`silP7ConfirmNotes`) |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.5`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.5-p1` |

**Unchanged:** old libraries (masked, not edited); storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; lab and demo pages. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 171 | 176 |
| Controls in the app | 634 | 647 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg007.js` (new) — the 32 approved steps, the 11 pairs, the ordinary names, height, ground and mixed steps, steps that also inspect or name other work, two formwork jobs in one step, steps that name a place, the steps of the Architect's review of `2479dcf`, and the app's words and conditions compared with `SIL-PKG-007-RECONCILED.md` | 1,606 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg006.js` | 513 pass, 0 fail — changed only in the two library counts and the range of its own control numbers |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's iPad and iPhone check covers loading, the update from v1.4.4-p1, the "Confirm first" notes, saved JSAs and offline use |

No approved check changed its expectation. A side-by-side run of the 2,910 quoted phrases in the earlier suites against v1.4.4-p1 shows three that change, all formwork: "Strip slab edge forms on second floor", "Form slab edge on grade" and "Strip slab edge forms at foundation". They now show formwork lines in place of concrete pour lines.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P7-1 | The "Confirm first" notes are new crew-facing words. H-BT-017 "only if someone could fall to a lower level"; H-BT-018 "only if people work below"; H-FP-009 "only if the crew works up on the forms"; H-FP-001 "only if the edge is open above a lower level"; H-FP-003 "only if there are open bays or gaps in the deck"; H-FW-001 "only if material or concrete will load the forms"; deck shoring lines "only if the shoring holds up a deck, slab or beam"; trench lines "only if the shoring holds back a trench or excavation", or for footings "only if the forms are in a trench or excavation"; utilities "only if stakes go into ground that could have utilities"; form release "only if the form-release product is flammable; check its SDS". That last line is definite when the step says the product is flammable, and absent when it says non-flammable (Architect review of `2479dcf`, finding 4). | §4: each note states its own condition. The last one is the Architect's wording. |
| ED-P7-2 | Falls are definite when the step says "at height", gives 6 feet or more, or names an upper floor, elevated deck, roof, mezzanine or open edge. They don't show at ground level or on footings, curbs and pads. Deck forms set or stripped from ground level show no fall line, and keep H-BT-018 for dropped pieces. Steel or metal forms are a material, not a height or steel erection (finding 2). On a scaffold, ladder or lift, the Package 005 records cover the fall. | §4, and the Architect's decision on E-7. |
| ED-P7-3 | When the crew names the forms ("wall forms", "deck forms"), another part in the step is only the place. "Set wall forms on elevated deck" is not deck forming, but its fall lines are definite, and "Set wall forms near slab edge" also shows the open edge (Codex review of `8e5f3ca`). "Slab forms on second floor" are deck forms, the same as "elevated slab forms" (Codex review of `b2a7159`). | Wall and column forms keep their own lines. |
| ED-P7-4 | "Oil forms" and "Apply form release" always offer C-000331 (goggles for splash). C-000336 (ventilation) shows when the step says spray, indoors or enclosed. | Oil can splash however it is put on, and the step rarely says so. |
| ED-P7-5 | C-000055 (face shield) shows when deck or overhead forms are stripped, or form ties are broken off. | The two ordinary steps where fragments reach the face. |
| ED-P7-6 | "Inspect forms" and "Check shoring before pour" show H-FW-001 as possible, with C-000647. | They are the check that C-000647 describes. The old library gave them nothing or trench lines. "Inspect and strip wall forms" is both, so the stripping lines stay (Codex review of `f0ae7a4`). |
| ED-P7-7 | "Lower shoring" and "set form panels" are not read as crane picks unless the step names lifting gear. | Without this they brought up load and rigging lines. |
| ED-P7-8 | Removing braces from forms counts as stripping: C-000649, C-000031 and C-000651, not C-000645. | The form loses its support. |
| ED-P7-9 | "Set shores", "shoring towers", "post shores" and any step that names forms, a deck, slab, beam, floor or pour mean deck shoring. "Shoring" alone keeps both sets. Shores beside an excavation keep both too (Codex review of `4d2dfa0`). | §1 and §4. |
| ED-P7-10 | On a step that names other work (rebar, steel, welding, drilling, demolition, a pour), that work keeps all its lines and controls beside the formwork lines, and the formwork keeps its own, fall lines included (Codex review of `f0ae7a4`). A step that joins two formwork jobs ("Strip deck forms and shores", "Strip wall forms and set edge forms") is read whole and job by job, so neither job takes a line from the other (`silConceptsP7`; Codex review of `163b714`). Words are read as formwork words only in the part of the step that names formwork, so "Patch concrete wall and set wall forms" keeps the wet cement lines (`silP7OtherWork`; Codex review of `5b1f8a0`). | When wording is unclear the hazards stay (PO decision, December 19, 2026). |
| ED-P7-11 | Everyday forms of the approved names also count: "form footings", "form up walls", "gang forms", "sonotubes", "snap ties", "box outs", "walers", "falsework", "shore deck", and the crew's verbs for the same work, such as "knock down", "pry off", "line up", "clamp" and "coat with release agent" (Codex review of `f54219d`). Paper forms ("fill out permit forms") don't. | Ordinary foreman wording. |
| ED-P7-12 | "Pull nails from form lumber" and "Carry form panels" keep the old material handling lines, without the equipment and suspended load controls. | The approved table keeps the fitting lines, and ED-P6-5 did the same for rebar. |
| ED-P7-13 | C-000649 is left off only for slab on grade forms. Wall, column or deck forms standing on a slab on grade keep it (Codex review of `163b714`). | E-1 as approved: the exception covers those forms only. |
| ED-P7-14 | Taking the ties off standing forms ("Remove ties from wall forms", "Loosen form ties") and hammering forms loose count as stripping. Breaking off tie ends ("Break off tie ends", "Snap ties", or any tie work after stripping) shows only H-FW-003 with C-000654, 054 and 055. "Hammer forms loose" and "Strip wall forms with hammer" keep H-BT-030 with C-000079 (Architect review of `c9b80cc`). | Architect review of `2479dcf`, finding 1. "Break form ties" with nothing more is read as the ends, because crews break ties after the forms are off. Accepted in the Architect review of `c9b80cc`. |
| ED-P7-15 | Steps that name steel or metal forms show H-BT-002 with C-000004 (work gloves for steel), without the plate and gasket controls. | Finding 2: keep the steel glove requirement (P-000001). |
| ED-P7-16 | Stripping forms with a crane shows the Package 004 lift lines, the same as setting them with one. Stripping by hand shows none. | Finding 3. |
