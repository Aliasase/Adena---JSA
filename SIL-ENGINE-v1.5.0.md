> **Repository Record (AD-008 §6):** Implementation record for build v1.5.0-p1 — SIL Package 012 (Site work and general steps, r6) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.0-p1

**Authority:** `SIL-PKG-012-RECONCILED.md` r6 (Architect review of `2b2f1e2`: APPROVE; merged by the PO's authorization as `e39614d`, December 25, 2026) · PO request of December 25, 2026 ("Yes" to "Should I merge PR 48 at 2b2f1e2 and start the build?", recorded in PR #48)
**Branch:** `feat/pkg012-build` · **Build:** `APP_VERSION 1.5.0`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.0-p1`
**Base:** v1.4.9-p1 (app as merged at `ccbc20b`; `main` at `e39614d`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.9-p1` (`e39614d`, the v1.4.9-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 6 hazards, H-SW-001 to H-SW-006, and 18 controls, C-000704 to C-000721, with the conditions of `SIL-PKG-012-RECONCILED.md` §2. No existing control text changed |
| SIL engine | A new layer in front of the earlier packages. It first asks the Package 011 layer what the step shows. If that is anything, the answer goes out unchanged, and only a tree step gains lines. If it is nothing, the step is read for the 29 jobs of §5 (`silP12Read`, `silP12Build`), and `silP12Own` sets what each line brings when picked alone (§4). `silHazards` and `silControls` are now that layer; the Package 011 layer is unchanged under `silHazards11` and `silControls11` |
| Suggestion drawer | A conditional line carries a "Confirm first" note that states its own condition (`silP12ConfirmNotes`), worded as in §5 |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.0`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.0-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 189 | 195 |
| Controls in the app | 693 | 711 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg012.js` (new) — the 29 approved steps with every line, every note and nothing extra; every wording under "The same reading covers"; words that make a line definite; steps with two jobs; every line of §4 picked alone on all of those steps; the pairs of §7; the 24 tree steps, with the lines, notes and controls of today compared with the layer under it; the 19 named steps of §6 and 40 others that must not change; 22 steps that show nothing before and after; 600 odd word orders; and the app's words, conditions and notes compared with `SIL-PKG-012-RECONCILED.md` | 4,827 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg006.js` | 513 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg007.js` | 1,606 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg008.js` | 3,896 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg009.js` | 7,240 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg010.js` | 3,181 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg011.js` | 8,163 pass, 0 fail — changed in the two library counts, and its version check no longer names 1.4.9 |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.4.9-p1, the "Confirm first" notes, saved JSAs and offline use |

**No approved expectation changed.**

**Side by side with v1.4.9-p1.** 5,157 phrases, taken from the earlier suites and the Engineer's step lists, were run through the v1.4.9-p1 app and this one. For every phrase that showed any line before, the lines, their order, the notes, the controls of each line alone and the controls of all lines together are the same. The only exceptions are tree steps, which gain H-SW-001, H-SW-002 and H-SW-004 and keep the rest.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P12-1 | The version is 1.5.0, not 1.4.10 | "v1.4.10-p1" reads like "v1.4.1-p10", which is a real rollback branch |
| ED-P12-2 | Ordinary names next to the approved wordings follow the same step: "Chain down equipment" is step 8, "Gas up truck" is step 10's lines, "Set out cones" is step 23, "Tour jobsite" is step 19, "Place asphalt" is step 18, "Move dirt" is "Spread gravel", and "Night shift" is step 24. "Crew will" or "Employees will" in front changes nothing | They showed nothing. No new words |
| ED-P12-3 | A step with two jobs shows the lines of both. Definite wins over Confirm first, and two different conditions for one line are joined with "or" | "Clear trees and brush" must not lose lines |
| ED-P12-4 | "Compact soil with ride-on roller" reads as steps 1 and 2 together, without the vibration line | §7: no vibration line with a roller |
| ED-P12-5 | "Road", "highway" or "street" makes Traffic definite, and "at night" makes Night definite, on any of these steps except driving. Fueling at night shows Night, and fueling beside a road shows Traffic (Architect review of `cd88442`, finding 2). A step that names a power line shows H-SW-004 as definite where a machine, truck, mast or long piece is part of the work, driving included. "Road base" and "road rock" are materials and don't count. "Pave parking area" shows Traffic as Confirm first | §5 gives the words without limiting the step |
| ED-P12-6 | "Move machinery" and "Relocate machine" read like "Move equipment", so Equipment stays Confirm first. On other steps a named machine makes it definite | E-14 |
| ED-P12-7 | A sign hung on a post or fence that is already there keeps Buried lines as Confirm first. "Install sign posts" is step 27 | Nothing is dug |
| ED-P12-8 | A tree is a real tree, limb or branch. Christmas, artificial, fake, plastic, fiberglass, scenic, show and steel trees, limbs and branches, limbs cut off one, column trees, tree stumps, roots and protection, branch pipe and branch circuits, and branches cleared from a drain or gutter do not count. They come out of the text before the step is read, so a real tree named beside one still counts, as in "Cut tree limbs and artificial branches" (Architect review of `cd88442`, finding 1). Artificial grass, vines and rocks don't count as yard or dirt work either | §5, "Not tree steps" |
| ED-P12-9 | The new layer asks the older ones first, so a step with one part they know and one they don't, such as "Compact backfill and set up cones", keeps today's lines and gains none | The one rule |
| ED-P12-10 | Named metals follow the Package 011 list. Copper, brass, bronze, titanium, tin, iron, ductwork, aluminum and sheet metal make Metal cuts definite and bring C-000286. Steel, stainless, galvanized, rebar and angle iron bring C-000004. Chain link, T-posts and barbed wire are steel unless the step says what else they are, so "Install aluminum chain link fence" brings C-000286 only. A step that names both kinds brings both, as in "Install chain link fence with aluminum gate". "Metal" alone brings neither. A plastic T-post shows no metal line | Architect review of `cd88442`, finding 3 |
| ED-P12-11 | C-000530 shows with the power line hazard when equipment travels: moving or mobilizing it, moving a light tower, or a truck, roller or paver working under a named line, such as "Haul dirt under power lines". On a tree step it shows when the step also moves a machine, as in "Move bucket truck under power lines and trim trees". Setting up a tower, trimming from a bucket truck, clearing trees with an excavator, and "Haul dirt" with no line named do not bring it | Architect review of `cd88442`, finding 4 |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P12-U1 and P12-U2 stay open, and P12-U3 is new. It lists wordings that still show nothing, such as "Load equipment" and "Trim palms".
