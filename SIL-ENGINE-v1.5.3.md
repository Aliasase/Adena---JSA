> **Repository Record (AD-008 §6):** Implementation record for build v1.5.3-p1 — SIL Package 015 (Demolition, r3) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.3-p1

**Authority:** `SIL-PKG-015-RECONCILED.md` r3 (Architect review of `91589ff45569d1d9f2bac24d97f42620e7ca85f6`: APPROVE, comment 8130268283; merged by the PO's authorization as `492c745`, December 27, 2026) · PO request of December 27, 2026 ("Merge PR 60 and build", recorded in PR #60)
**Branch:** `feat/pkg015-build` · **Build:** `APP_VERSION 1.5.3`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.3-p1`
**Base:** v1.5.2-p1 (app as merged at `0f69b6a`; `main` at `492c745`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.5.2-p1` (`0f69b6a`, the v1.5.2-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 4 hazards, H-DM-001 to H-DM-004, and 10 controls, C-000742 to C-000751, with the conditions of `SIL-PKG-015-RECONCILED.md` §2. No existing control text changed |
| SIL engine | A new layer in front of the earlier packages. It reads a step for the jobs of §5 (`silP15Read`). If it finds one, it shows that step's lines, keeps every other line the step showed before unless §6 names it, and sets what each line brings when picked alone (`silP15Build`, `silP15Own`, §4). If it finds none, the answer of the Package 014 layer goes out unchanged. That layer is unchanged under `silHazards14` and `silControls14` |
| Suggestion drawer | A conditional line carries a "Confirm first" note that states its own condition (`silP15ConfirmNotes`), worded as in §5 |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.3`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.3-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the HIGH RISK banner; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 201 | 205 |
| Controls in the app | 731 | 741 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg015.js` (new) — every step of §5 and every wording under "The same reading covers", with every line, every note, definite lines first and nothing extra; the ordinary items; the words that change a step; every line of §4 picked alone, with its controls in order; lines kept from an older JSA; the pairs of §7; two jobs in one step; tools, machines, access and places named in a step; the steps named in §6 and others that must not change, with lines, notes and controls compared with the layer under this one; and the app's words compared with the approved file. The step names, sets, notes, short names and wordings are read from the approved file | 20,472 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js`, `sil-pkg005.js` | 1,174 and 4,958 pass, 0 fail — two library counts each |
| `tests/sil-pkg004.js`, `sil-pkg006.js` to `sil-pkg014.js` | 1,411, 515, 1,610, 3,896, 7,238, 3,181, 8,163, 4,834, 6,327 and 22,394 pass, 0 fail — library counts (except 004) and the demolition steps below. 009 to 011, 013 and 014 also read this package's notes, and 013 and 014 name them in their drawer check, and 014 no longer names version 1.5.2 |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.5.2-p1, the "Confirm first" notes, saved JSAs and offline use |

**Older expectations that changed, each because the approved r3 says so.** The older suites used some demolition and removal steps as examples of "keeps what it showed before", and r3 rewrites those steps. No check was deleted or loosened. Near its top, each suite below names exactly the steps r3 rewrites and checks those on the layer under this one (`silHazards14`, `silControls14`), where they still pass word for word. **Every other step in every older suite runs on the finished app, with this package's notes, and that includes demolition beside those packages' own work** ("Set valve and demolish wall"). A few of the named steps mix demolition with other work, such as "Place concrete in wall forms and jackhammer old curb". `sil-pkg015.js` checks on the finished app that the other work in each keeps its lines, certainty and controls. Suites 003, 005, 008 and 009 send no step to the lower layer.

| Suite | Steps checked on the layer below | From |
|---|---|---|
| 004 | "Demolish roof slab and remove debris with crane", "Remove roof decking and lift debris with crane" | §5, steps 30, 39 and 50 |
| 006 | "Demo reinforced concrete" | §5, step 30 |
| 007 | "Jackhammer concrete", "Place concrete in wall forms and jackhammer old curb" | §5, step 33; E-22 |
| 010 | "Demolish concrete wall"; "Demolish tank", "Remove tank" (alone and with a crane); concrete, debris, asbestos, sludge, a vault wall or a roof slab taken out of a space; "Install trash chute" | §5, steps 30, 43, 50, 53 and 57 |
| 011 | "Demolish wall" (not in the paired steps, which run on the finished app), "Demo pipe", "Demo duct", "Demo conduit", "Remove valve"; "Remove pipe insulation, ceiling tile and conduit"; "Remove duct and wall panels" | §5, step 46, the ordinary items and UNCLEAR |
| 012 | "Remove trees" and its variants, stumps, brush, fence and barricades; "Demobilize" | §5, steps 58, 59 and 62; E-14 |
| 013 | "Demo steel", "Demo steel beams", "Remove beams", "Remove steel stairs", "Demo concrete columns", a block wall beside steel columns, "Remove trees" | §5, steps 39, 40 and 58 |
| 014 | "Remove wall", "Demo wall", "Demo equipment", "Demolish concrete" and the word "demolition" | §5, steps 23, 24, 30 and 42 |

**Side by side with v1.5.2-p1.** 5,093 phrases, taken from the earlier suites and the Engineer's step lists, were run through the v1.5.2-p1 app and this one. 4,994 are not read by this package, and for them the lines, their order, the notes, the controls of each line alone and the controls of all lines together are the same. The other 99 are demolition and removal steps: each keeps every old line that §6 doesn't take off, and every line this package adds brings a control.

**Joined steps.** 4,352 random pairs with a step of this package in them ("Demo wall and haul debris") were checked for lines, certainty, and controls the live app still shows, lost by joining them. Twelve more pairs show that same glove change. Twelve were flagged, odd pairings such as "Tear out drywall, then lower boom and block". All 6,642 pairs of 82 of this package's own steps keep every line, its certainty and every control of both, except that C-000112 takes the place of the ordinary glove on the debris of a demolition job (E-24).

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P15-1 | The version is 1.5.3 | One package, one patch number |
| ED-P15-2 | **Ordinary ways of writing the listed steps are read too**, with no new words shown: "Wall demo", "Ceiling removal", "Demo existing walls", "Selective demo of ceiling", "Rip out bathroom", "Take apart equipment", "Break and remove concrete", "Load rubble", "Demo prep" (as "Set up demo area"), "Demo cleanup" (as "Clean up after demo"), "Set up barricades for demo", "Mark demo area", "Throw debris down chute" (as "Use debris chute"). A place, a size or an ordinary describing word in front of the thing is skipped | "The rule" in r3 |
| ED-P15-3 | Not read, so today's lines stay: "Demo platform", "Demo handrail", "Demo scaffold", "Demo utilities", "Demo ramp", "Demo soffit", "Strip floor", "Remove temporary structure", "Remove rebar mat" and other wordings §5 doesn't name. The UNCLEAR things are read with "remove" only | "These only" in §5; §6 |
| ED-P15-4 | "Cut deck openings" and "Cut hole in deck" are not read. "Cut opening in roof" is not read either | They are steel erection and roofing steps (Packages 013 and 005), and §5 names a floor and a wall |
| ED-P15-5 | **Two jobs in one step both show**, definite over Confirm first. A verb covers the things listed after it ("Demo walls, ceiling and floor"), and "remove and replace door" covers the door twice. "Demo and haul off concrete" reads as the concrete and its debris. Work that isn't in this package keeps the lines, certainty and controls it brings by itself. Debris named after an actual demolition job is that job's debris, also when it is lifted by crane: it reads as step 52, so its cuts line leads with C-000112 and its housekeeping lines bring §4 (Architect review of `a9677c0`, finding 2). Debris beside ordinary work stays ordinary. Where both jobs show one line as Confirm first for different reasons, the note gives both conditions. A line picked alone brings the controls of every job and of the other work it comes from | §5, "Two named services"; the mixed steps of Packages 007 to 014 |
| ED-P15-6 | A tool, machine, access method or place in the step keeps the lines it brings today, with their certainty: "Demo wall on roof" shows the fall line as definite, "Load debris with forklift" shows Machine nearby and the forklift lines as definite. What stands beside the work keeps its lines too, whatever §6 takes off the thing being removed: "Remove metal roof panels next to energized electrical panel" keeps the electrical lines | "The rule" in r3; an exposure the step names is definite |
| ED-P15-7 | Work that gets a place ready ("Shut off power for demo", "Lock out power before demo", "Cover floor openings before demolition") shows what the same step shows without "for demo". The demolition lines come off, and C-000747 leads on Hidden, Buried, Shock, Pressure and Gas | §5, "Before demo"; §4, "Before demolition" |
| ED-P15-8 | A listed step with demolition going on beside it ("Remove tools during demolition", "Remove trash near demolition") shows its own lines, Below as definite and Collapse as Confirm first (weak), as step 54 words it. None of the fourteen old demolition lines shows but Below, and C-000112 doesn't come from "during demolition" | Architect review of `a9677c0`, finding 1. It replaces the first version, which kept all fourteen |
| ED-P15-9 | The eleven ordinary removals of E-14 read as the approved step with the rest of the words kept: "Remove trees with chainsaw" reads as "Clear trees with chainsaw", and the plain "Clear trees" lines stay too. "Tear down fence" and "Dismantle fence" read as "Take down fence"; "Take down fence" itself is untouched | E-14 |
| ED-P15-10 | C-000701 comes on the asbestos line when the step names insulation and when the line's own note is "only if it is insulated" (equipment, pipe, duct, conduit) | §4, "C-000701 *(insulation)*". It also keeps the control "Demo pipe" brought on that line |
| ED-P15-11 | C-000695 comes on Contents on demolishing pipe, where Pressure is definite. On a tank it comes only when pressure is named | §2 and the pair in §7 |
| ED-P15-12 | "Disconnect gas line", "Disconnect water and gas" and "Demo water line" are read. The electrical lines come off when only gas, water or steam is named, and stay when the step names electrical work or wiring anywhere ("Disconnect gas line near electrical wiring") | §5, "Water, steam or air", "Gas" |
| ED-P15-13 | "Demo roof deck" shows H-FP-001 as its edge line. It showed no fall line before | §5, step 39, needs an edge line, and §5 gives it "Remove roof decking" as its reading |
| ED-P15-14 | The eight electrical panel lines also come off "roof panels" and "metal roof panels", which read as roofing. The seven drywall lines also come off "Tape off demo area" | The same reasons as §6 gives |
| ED-P15-15 | H-DF-022 and the two pouring lines come off every step that only takes something out ("Remove plaster", "Load concrete debris", "Demo tile with chipping hammer"). They stay when the step names pouring or grouting | §5, "Hardened concrete never brings wet cement burns" |
| ED-P15-16 | "Remove steel beam with crane" and "Remove rooftop unit with crane" are read, and keep their rigging lines. "Rig and remove equipment" and "Remove and lift equipment" are not | §6 names "Rig and remove equipment" |
| ED-P15-17 | "Slab on grade forms", "finish slab", drill steel, guy wires, manhole and manway covers, a lift hill chain and an electrical panel are not the thing being demolished | §6 |
| ED-P15-18 | A roof, deck, mezzanine, balcony, structural or elevated slab coming out ("Demo roof slab") shows Collapse, Falling piece, Floor and Silica as definite | §5, step 30: a slab above grade; the floor itself is what comes out |
| ED-P15-19 | A second thing with no verb of its own is something else to demolish ("Demo wall and floor"). If its first word means work of its own ("Demo drywall and detail steel"), that work's lines show too | The PO's rule of December 19, 2026: when wording is ambiguous, keep the lines |
| ED-P15-20 | A step that lists two or more tools ("Demo block wall with excavator and sledgehammer") is read as the job done with each tool, and shows the lines and controls of each | "The rule" in r3; an exposure the step names always shows |
| ED-P15-21 | "Cut and cap power lines" and "Cap power line" read as step 47 with Shock and Start definite. "Demo power lines", "Demo electrical lines" and "Remove power lines" read as "Demo wiring" and "Remove wire". Live wires or energized equipment named in a demolition step show Shock and Arc as definite. "Shut off", "Cap", "Cut and cap" and "Disconnect" with two named services show both | §5: "Power" makes Shock and Start definite, and two named services show the lines of both |
| ED-P15-22 | "Demo wood framing" takes off the seven drywall finishing lines. "Demo framing" and "Remove metal studs" name no wood, so they keep today's lines as r3 lists them | Architect review of `a9677c0`, finding 1 |
| ED-P15-23 | Debris handled "from ground" shows "Falls from elevated unprotected surfaces" as Confirm first (climb). A step that names a bed, roof, ladder, platform or scaffold keeps it definite | Finding 2 |
| ED-P15-24 | "Remove hydraulic hose": "Eye injury from pressure spray" brings what "Replace hydraulic hose" brings on it (Package 014). A tank or equipment with an agitator: the agitator line brings C-000732, C-000734, C-000733 and C-000698, and the entry controls only when someone goes in | Finding 3 |
| ED-P15-25 | A line of §4 that would come up empty when picked alone brings its §4 controls. Lines of the old library that §4 doesn't name and that bring nothing in v1.5.2-p1, such as "Ventilation deficiency", still bring nothing | §4, "No line in this table comes up empty" |
| ED-P15-26 | A list with a tool in it is also read part by part. "Demo drywall with hand tools and HVAC equipment" is read as "demo drywall with hand tools" and "demo HVAC equipment" too, so the order of the words hides no line, certainty or control of either. A name that is only ever a tool, a machine or gear ("Sawzall", "water", "helpers", "equipment" by itself) stays a tool. A name that can be either, such as "hoses" or "generator", is read both ways. The fourteen old lines are never added this way. | §5, PO rule on ambiguous wording |
| ED-P15-27 | Step 43: a tank being removed, demolished or dismantled keeps the ten entry lines of "Remove tank", Confirm first with their own conditions and controls, when it is called old or existing or has a named agitator. "Demo tank with powered agitator" keeps the nine it shows in v1.5.2-p1: Package 010 leaves "Engulfment from bulk material" off it. Actual entry stays definite. "Remove tank" itself and the tank steps outside step 43 are unchanged | ChatGPT's review of `2fe67b5`; §5, step 43 |
| ED-P15-28 | A word for the shape a thing is in ("old", "existing", "damaged", "abandoned", "rusted") takes no line or control off a step this package reads. "Remove old equipment" stays as Package 004 has it (§7) | §5; the same cause as ED-P15-27 |
| ED-P15-29 | The lines §6 takes off hardened concrete stay where the step names concrete that is wet, fresh or uncured, or may be ("excess", "spilled", "leftover"). Removing wet or fresh concrete without demolition words is cleanup and shows what it shows in v1.5.2-p1. "While pouring concrete" and "in excavation" keep their lines too | §6 is about hardened concrete; PO rule on ambiguous wording |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P15-U1 and P15-U2 stay open.
