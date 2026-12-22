> **Repository Record (AD-008 §6):** Implementation record for build v1.4.4-p1 — SIL Package 006 (Rebar, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys, after his iPad and iPhone check.

# Safety Intelligence Library Engine — v1.4.4-p1

**Authority:** `SIL-PKG-006-RECONCILED.md` r2 (Architect review of `0575ae8`: APPROVE; merged by the PO as `fb602db`, December 22, 2026) · PO request of December 22, 2026 ("Merge PR 24 and build")
**Branch:** `feat/pkg006-build` · **Build:** `APP_VERSION 1.4.4`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.4-p1`
**Base:** v1.4.3-p1 (app as merged at `f8b200f`; `main` at `fb602db`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.3-p1` (`fb602db`, the v1.4.3-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 6 hazards H-RB-001 to H-RB-006 and 14 controls C-000631 to C-000644, with the conditions of `SIL-PKG-006-RECONCILED.md` §2 and §3. C-000376 on H-BT-001, C-000639 on H-BT-012, and C-000641, C-000642 and C-000031 on H-BT-013, and C-000054 on H-HW-032, each only for rebar. No approved control text changed |
| SIL engine | One name for the material (`silP6Norm`), what the crew does with it (`silConceptsP6`), the H-RB rules and the rebar rules for H-BT-001, 002, 008, 012, 013, 017 and 018, ranking (`silFocusP6`), conditions (`silP6Cond`), the controls those records keep on rebar (`silP6CtlOK`), misread words (`silLegacyTextP6`, `silP6CtlLine`) |
| Suggestion drawer | A conditional rebar line carries a "Confirm first" note, the same note the roofing torch and kettle lines already use (`silP6ConfirmNotes`) |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.4`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.4-p1` |

**Unchanged:** old libraries (masked, not edited); storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; lab and demo pages. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 165 | 171 |
| Controls in the app | 620 | 634 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg006.js` (new) — the 30 approved steps, the 7 pairs, the ordinary names, and the app's words and conditions compared with `SIL-PKG-006-RECONCILED.md` | 513 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — changed in the two library counts and in EX-33 (ED-P6-3) |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's iPad and iPhone check covers loading, the update from v1.4.3-p1, the "Confirm first" notes, saved JSAs and offline use |

A side-by-side run of the 2,729 quoted phrases in the existing suites against v1.4.3-p1 shows one that changes: "Install rebar in columns", which now shows rebar lines in place of steel erection lines.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P6-1 | The "Confirm first" notes are new crew-facing words: H-RB-001 "only if someone could fall onto exposed bar ends"; H-RB-002 "only if you walk on or around the bars"; H-RB-004 "only if the mesh comes in rolls"; H-BT-012 "only if heavy bars could shift"; H-BT-013 "only if the cage stands upright"; H-BT-017 "only if the crew is exposed to a fall to a lower level". | §4 says a conditional line shows as possible, not confirmed. The app already does that with this kind of note. Two notes use the Architect's wording (review of `088fc10`, finding 3). |
| ED-P6-2 | H-RB-006 also shows on "Install rebar in footings", "Tie rebar from scaffold" and "Tie rebar from scissor lift". | §2 ties it to bars being placed or tied, and E-8 gives the same work the same lines wherever it is done. |
| ED-P6-3 | "Install rebar in columns", "Install column rebar" and "Tie column rebar" all show H-BT-017 as possible. When the step says the crew is at or on the ground, it does not show. At height, or when the bars are climbed, it is definite. **Exact change to an approved check:** `tests/sil-pkg005.js` EX-33, "Install rebar in columns", went from `excH: ['H-BT-017']` to `inc: ['H-BT-017']`. No other earlier check changed. | Architect review of `088fc10`, finding 1. |
| ED-P6-4 | Drilling for dowels is read as drilling concrete unless wood or steel is named, so silica (H-DF-017) and concealed service (H-DF-013, H-DF-014) lines show. | Step 26 asks for them and the step doesn't say "concrete". |
| ED-P6-5 | On a step that carries rebar by hand, the old material handling hazards stay but bring up no equipment or suspended load controls. | Step 5. No old hazard is removed that the package didn't approve removing. |
| ED-P6-6 | Where rebar is cut with a saw, the old line "Flying debris / wood chips" leaves if "Flying particles, sparks and fragments" shows, and otherwise reads "Flying debris". | Step 6. |
| ED-P6-7 | The slab, footing, wall, column or deck is where the bars go: on a rebar step those words bring up no wet cement, silica, demolition or steel erection lines. If the step also pours, chips, drills, welds, bolts, demolishes or sets steel, that work keeps all its lines and controls. | §4 "Must not show" and the §5 pairs. When wording is unclear the hazards stay (PO decision, December 19, 2026). |
| ED-P6-8 | Everyday forms of the approved names also count: "rebar placement", "rebar inspection", "wall cage" and "column cage", "WWF", "remesh", "mesh sheets", "SOG", "equipment pad" (a slab), "uncap", and taking rebar off a truck (unloading, not demolition). | Ordinary foreman wording. Anything odder is logged in P6-U3, not built. |
| ED-P6-9 | Rebar or mesh work of any kind on an elevated deck, upper floor, roof or mezzanine, or "at height", shows H-BT-017 and H-BT-018. On a scaffold, ladder or lift, the Package 005 fall records cover it. | Codex review of `01ff040`, finding 1. |
| ED-P6-10 | A rebar hazard entered on a step that names no rebar still offers its always-on controls. H-RB-006 offers both of its controls, because the step can't say whether bars are carried or tied. | Codex review of `01ff040`, finding 2. |
| ED-P6-11 | Cutting rebar or mesh with bolt cutters is hand cutting: H-BT-002, H-HW-032 with C-000054, and H-BT-008 with C-000021. No bolting, fire, lockout or fall lines. If the step also names a torch, saw or grinder, those lines stay. Cutting bands with bolt cutters still shows H-RB-003. | Architect review of `088fc10`, finding 2. |
