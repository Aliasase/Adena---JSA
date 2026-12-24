> **Repository Record (AD-008 §6):** Implementation record for build v1.4.8-p1 — SIL Package 010 (Confined space, r2) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.4.8-p1

**Authority:** `SIL-PKG-010-RECONCILED.md` r2 (Architect review of `0a421cf`: APPROVE; merged by the PO as `dcb3f67`, December 24, 2026) · PO request of December 24, 2026 ("Merge PR 40 and build")
**Branch:** `feat/pkg010-build` · **Build:** `APP_VERSION 1.4.8`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.4.8-p1`
**Base:** v1.4.7-p1 (app as merged at `73df756`; `main` at `dcb3f67`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.4.7-p1` (`dcb3f67`, the v1.4.7-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 1 hazard, H-CS-001, and 10 controls, C-000683 to C-000692, with the condition of `SIL-PKG-010-RECONCILED.md` §2. No existing control text changed |
| SIL engine, confined space steps | A new layer in front of the earlier packages. It reads which space a step names and what the crew does there (`silP10Read`), then sets the confined space, vessel and hopper lines of §5 and §6 (`silP10Build`) and what each brings when picked alone (`silP10Own`, §4). Everything else the earlier packages show on the step stays. A step with no confined space work goes to the earlier code unchanged. `silHazards` and `silControls` are now that layer; the Package 009 layer is unchanged under `silHazards9` and `silControls9` |
| Old library word matching | A building pit no longer reads as a mine, blasting a tank no longer reads as blasting rock, taking off a manhole cover or taking sludge out of a tank no longer reads as demolition, and a tripod no longer reads as a trip hazard (`silP10LegacyText`, §5) |
| Suggestion drawer | A conditional line carries a "Confirm first" note that states its own condition (`silP10ConfirmNotes`) |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.4.8`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.4.8-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 185 | 186 |
| Controls in the app | 672 | 682 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg010.js` (new) — the 36 approved steps with the note on each conditional line, the wordings under the table, every line of §4 picked alone on every step that shows it, the pairs of §7, other names for the same work, words that only look like a confined space, 10 of the steps joined with 11 other jobs, and the app's words and conditions compared with `SIL-PKG-010-RECONCILED.md`. It also checks that no line lost a control it brought before | 3,180 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js` | 1,174 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg004.js` | 1,410 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg005.js` | 4,958 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg006.js` | 513 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg007.js` | 1,606 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg008.js` | 3,896 pass, 0 fail — changed only in the two library counts |
| `tests/sil-pkg009.js` | 7,240 pass, 0 fail — changed in the two library counts, and its version check no longer names 1.4.7 |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.4.7-p1, the "Confirm first" notes, saved JSAs and offline use |

No approved check changed except the library counts and the version number.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P10-1 | The "Confirm first" notes are new crew-facing words. Each starts "Confirm first: only if" and ends with the condition from §6: "someone goes inside", "someone is still inside", "it is a confined space", "it is for a confined space", "it is a confined space watch", "it holds loose material", "water, sewage or product could come in", "the walls or floor slope or narrow", "the cover is off", "the opening is not closed yet", "the opening is uncovered", "the pit edge is open", "the blast media or the coating contains silica", "the line held a hazardous product". | §6 asks for a short note that states its own condition. |
| ED-P10-2 | "Going in" is read from enter, entry, exit, inside, climb or go in or down, or work "in" the space. "Before entry", "for entry" and "after entry" are not going in. "Pull cable in manhole" is in the space; "Set steel tank in place" is not. Testing the air in a tank or standing watch at one is not going in, but work named beside it is, as in "Work in tank and monitor air" (Codex review of `56c61e1`). Solids taken out of any of these spaces show the bulk material line as definite whatever the crew uses, as in "Pump sludge out of manhole" and "Shovel sand out of culvert" (Codex reviews of `c2d7283` and `cc13298`); soil placed around or under one does not. | E-6. |
| ED-P10-3 | Tank and vessel duplicates (§5) leave wherever the app would show both sets, also when entry is only possible, such as "Weld nozzle on vessel". The lines that stay are then Confirm first, and the nine old entry controls go with "Rescue difficulty". | §5 lists the entry steps. Showing the pair on the others would put a Confirm first line beside its own definite duplicate. |
| ED-P10-4 | Demolition lines leave only where "remove" takes off a cover, lid, hatch or grating, or takes loose contents (sludge, sand, water, debris and similar) out of a tank, manhole, sump, pit, bin or other space. "Remove manhole cover and steel bracing", "Remove sludge and tank insulation", "Remove water line from tank", "Remove asbestos material from tank", "Remove concrete from tank", "Remove tank" and "Demolish tank" keep them. | §5. When something else is removed too, the lines stay. A part of the space is not its contents (Codex review of `dc5bdd1`). |
| ED-P10-5 | Hopper and bin steps with no entry, cleaning or isolation named ("Install hopper", "Replace belt at hopper") show the lines they show today. The old lines bring their §4 controls there too. | §6 covers entry and shoveling. The lines were already right. |
| ED-P10-6 | A step that is plainly outside ("outside", "exterior", or a nameplate) shows no entry or vessel interior lines. If another part of the step names the space without saying outside, such as "Paint outside tank and clean tank", the entry lines stay. Opening, isolating, ventilating or watching a space from outside, such as "Open manway from outside", shows everything it shows without those words (Codex review of `552ec06`). | §6, "No entry lines on work that is plainly outside". |
| ED-P10-7 | "Set tank with crane" shows today's lifting lines and the entry lines as Confirm first. "Lift vessel using two cranes" and "Remove tank with crane" show what they show today. | Row 35 for setting. The lift step has an approved check from Package 004 that keeps the entry lines off. |
| ED-P10-8 | "Enter storm drain" gains the entry lines but keeps the weather lines the app shows today for the word "storm", so heat stays definite there. | Taking them off is not in §5. Logged as P10-U3. |
| ED-P10-9 | "Work in gravel pit" and "Work near open pit" are read as before, so the entry lines there stay definite as in the live app. | §5 keeps the mining lines and does not change these steps. Logged as P10-U3. |
| ED-P10-10 | Ordinary steps next to the 36 follow the closest one: "Replace pump in lift station" is step 20; "Remove grating over sump" is step 26; "Barricade open manhole" shows the opening as definite; "Isolate hopper before entry" shows the entry lines as Confirm first; "Remove manway cover" is step 27 with C-000552 and C-000553. "Enter water tank" is step 4. "Enter coal storage bin" and "Climb into scrap bin" are "Enter bin"; bins and chutes used for trash, bolts or parts are not read as spaces until someone goes in one (Codex review of `4e62a44`). | They showed nothing or the wrong work. No new words except the notes. |
| ED-P10-11 | In a step with two jobs, the part that names the space is also read by itself, so "Clean tank and set steel column with crane" shows the entry lines the crane hides today. Nothing leaves the other job. | Mixed steps must not lose lines. |
| ED-P10-12 | On a lockout, "Improper grounding" leaves only when the lockout is on the tank or vessel and no other electrical work is named. "Lockout tank and check grounding on panel" keeps it. | E-13. |
| ED-P10-13 | The spellings of lockout ("Lock out", "Lock-out", "Lock and tag out", "Tag out") are read as "Lockout" on a step that locks out a space, so they bring the same electrical lines and controls. On other work they are read as before. | Architect review of `f1ea85f`, finding 4. The old library knows only the joined word. |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P10-U1 stays open. P10-U2 is updated, and P10-U3 is new. The Architect accepted ED-P10-1 to ED-P10-12 in principle, and ED-P10-8 and ED-P10-9 as logged, unchanged behavior, not as approval of those weather and mining lines on other work.

## 6. Changes since the review of `f1ea85f`

| Finding | Done |
|---|---|
| 1. Opening a manway and entering it | The vessel fall line keeps C-000113, C-000551, C-000554 and C-000559, with C-000552 and C-000553 when a cover is named, also when the step goes on to entry. C-000039 stays |
| 2. Sump pits | "Work in sump pit" and "Enter sump pit" read as a building pit: entry lines and the open edge Confirm first, no mining lines. H-CS-001 keeps its five controls there. "Enter sump" stays definite |
| 3. Liquid named in a hopper | "Enter hopper with incoming water" shows H-CS-001 as definite with C-000686, C-000685, C-000683 and C-000684, beside the hopper lines. The same for a bin or silo. A dry hopper, or one with incoming material, shows no liquid line |
| 4. "Lock out tank before entry" | Shows the same lines, notes and controls as "Lockout tank before entry", as do nine other spellings (ED-P10-13) |
