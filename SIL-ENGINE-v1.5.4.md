> **Repository Record (AD-008 §6):** Implementation record for build v1.5.4-p1 — SIL Package 016 (Heavy Equipment and Material Handling, r3) built into the suggestion engine. Lane 2: needs the Architect's APPROVE on the exact head SHA and the Product Owner's authorization of that SHA before merge. Merging publishes to GitHub Pages; the Cloudflare site (jsa.sentriqsi.com) changes only when the Product Owner deploys. The Product Owner checks it there on iPad and iPhone after the deploy, and rolls back if it fails (rule of December 23, 2026).

# Safety Intelligence Library Engine — v1.5.4-p1

**Authority:** `SIL-PKG-016-RECONCILED.md` r3 (Architect review of `32d9448`: APPROVE; merged by the PO's authorization as `1598420`, December 29, 2026) · PO answer of December 29, 2026 ("Yes" to "Should I merge PR 64 and start the build?", recorded in PR #64)
**Branch:** `feat/pkg016-build` · **Build:** `APP_VERSION 1.5.4`, `APP_BUILD p1`, `CACHE_NAME adena-jsa-v1.5.4-p1`
**Base:** v1.5.3-p1 (app as merged at `45e78c1`; `main` at `1598420`). The earlier engine records still apply unless changed below.
**Rollback:** branch `rollback/v1.5.3-p1` (`45e78c1`, the v1.5.3-p1 app).

## 1. What changed in the application

| Area | Change |
|---|---|
| SIL data (`SIL_DATA`) | 4 hazards, H-HE-001 to H-HE-004, and 11 controls, C-000752 to C-000762, word for word from `SIL-PKG-016-RECONCILED.md` §2 and §3. No existing control text changed |
| SIL engine | A new layer in front of the earlier packages. It reads a step for the jobs of §5 (`silP16Read`), for overhead power lines (`silP16Power`) and for the places of §6 (`silP16Place`). If it finds one, it shows that step's lines, keeps every other line the step showed before unless §7 names it, and sets what each line brings when picked alone (§4). If it finds none, the answer of the Package 015 layer goes out unchanged, apart from controls added to an empty "Tip-over" line (E-14, `silP16TipOnly`). That layer is unchanged under `silHazards15` and `silControls15` |
| Suggestion drawer | A conditional line carries a "Confirm first" note that states its own condition (`silP16ConfirmNotes`), worded as in §5 |
| Version identifiers | Header comment, `<meta application-version>`, `APP_VERSION 1.5.4`, `APP_BUILD p1`; `sw.js` `CACHE_NAME adena-jsa-v1.5.4-p1` |

**Unchanged:** storage and saved JSAs; signatures and revision acknowledgment; PDF, print and sharing; branding; the HIGH RISK banner; the lab page, the demo page and the library export. A saved JSA keeps its text.

## 2. Counts as implemented

| Item | Before | Now |
|---|---|---|
| Hazards in the app | 205 | 209 |
| Controls in the app | 741 | 752 |
| Policies | 10 | 10 |

## 3. Tests

| Suite | Result |
|---|---|
| `tests/sil-pkg016.js` (new) — every step of §5 and every wording under it, with every line, every note, definite lines first and nothing extra; every line of §4 picked alone, with its controls in order, for forks, for a hook and for a lift that doesn't say; the pairs of §8; 91 kinds of steps near overhead power lines; places; conditions named in the step; two jobs in one step; the steps §7 says don't change, with lines, notes and controls compared with the layer under this one; the app's words compared with the approved file. The step names, lines, notes and controls are read from the approved file, not from the app | 40,437 pass, 0 fail |
| `tests/sil-regression.js` | 447 pass, 0 fail (unchanged) |
| `tests/sil-next-cycle.js` | 2,051 pass, 0 fail (unchanged) |
| `tests/sil-pkg003.js`, `sil-pkg005.js`, `sil-pkg006.js`, `sil-pkg007.js`, `sil-pkg010.js` | 1,174, 4,958, 515, 1,610 and 3,181 pass, 0 fail — two library counts each |
| `tests/sil-pkg004.js`, `sil-pkg008.js`, `sil-pkg009.js`, `sil-pkg011.js` to `sil-pkg015.js` | 1,411, 3,896, 7,238, 8,163, 4,834, 6,327, 22,399 and 20,472 pass, 0 fail — library counts (except 004) and the steps below. 013 to 015 name this package's notes in their drawer check, and 015 no longer names version 1.5.3 |
| `tests/cf-deploy-pinned.test.sh` | 19 pass, 0 fail |
| Script syntax (every inline script and `sw.js`) | pass |
| `tests/browser-functional.js`, `tests/browser-update-path.js` | **not run** — no browser in the Engineer's environment. The PO's check on the live app covers loading, the update from v1.5.3-p1, the "Confirm first" notes, saved JSAs and offline use |

**Older expectations that changed, each because the approved r3 says so.** The older suites used some equipment and handling steps as examples of "keeps what it showed before", and r3 rewrites those steps. No check was deleted or loosened. Near its top, each suite below names exactly the steps r3 rewrites and checks those on the layer under this one (`silHazards15`, `silControls15`), where they still pass word for word. Every other step in every older suite runs on the finished app.

| Suite | Steps checked on the layer below | From |
|---|---|---|
| 004 | "Work from forklift-mounted work platform" | §5, step 62 (C-000760, H-RH-073) |
| 008 | "Load spoils into dump truck"; "Auger holes for foundations by excavator"; a drilling step joined with "operate forklift" or "run excavator" | §5, dump trucks, the auger attachment and running machines; E-3 takes "Blind spots around equipment" off |
| 009 | "Recover stuck truck"; "Carry material on ride track before testing" | §5, steps 40 and 66 |
| 011 | "Install pipe piles"; "Unload pipe with forklift" | §5, steps 34 and 35, and unloading with a forklift |
| 012 | "Operate loader", "Operate forklift", "Move equipment with forklift", "Move furniture", "Drive piles", fueling, loading equipment on and off a trailer; "Clear trees", "Push over trees", "Clear brush", "Haul dirt" and "Load dumpster" with a machine (E-14); "Mow grass near pond", "Site walk near open edge", "Set up barricades in traffic", "Install fence near trench" (places). The 600 random word orders check that nothing breaks on the finished app, and check today's lines on the layer below | §5; E-14; §6, places |
| 013 | "Drive forklift", "Unload" materials, rebar, pipe, steel pipe, lumber, and steel and pipe. The 500 random word orders skip a step this package reads | §5 |
| 014 | "Operate", "Drive" and "Move forklift", "Unload truck with forklift", "Change bucket teeth", "Fuel equipment", "Inspect excavator", "Set", "Unload" and "Operate equipment", "Change oil, then operate forklift", "Raise dump bed" | §5; H-SW-004 as Confirm first on a raised bed (§6) |
| 015 | "Break down pallets", "Unload equipment", "Run excavator" | §5 |

**Side by side with v1.5.3-p1.** The 5,093 phrases used for Package 015 were run through the v1.5.3-p1 app and this one. 4,955 are not read by this package, and for them the lines, their order, the notes, the controls of each line alone and the controls of all lines together are the same (E-14 only adds). The other 138 keep every old line that §6 and §7 don't take off. Another 2,580 made-up equipment and handling steps, and 500 joined pairs of them, were run the same way to look for lines lost and for lines with no control. What was left is in P16-U3.

**Joined steps.** 1,956 random pairs with a step of this package in them were checked for lines lost, or softened to "Confirm first", by joining them. None was flagged. Another 1,087 pairs were checked for lost controls too, with five odd ones left. **Second jobs.** 1,008 second jobs, 168 verbs with six materials, were joined after a step of this package, and none lost a line or a control. **Power lines and places.** 1,488 steps, this package's and other packages', each with a power line, place or weather after it, keep every line, certainty and control of the plain step. **Named conditions.** 2,590 steps of this package with a condition after them ("with leaking hydraulic hose", "near welding", "on ladder") were checked against v1.5.3-p1. What a condition adds there still shows, with its controls, apart from crane and steel setting lines, and drywall lines from the word "track", which §7 takes off.

## 4. Engineer decisions made during implementation (for Architect validation)

| # | Decision | Why |
|---|---|---|
| ED-P16-1 | The version is 1.5.4 | One package, one patch number |
| ED-P16-2 | Where §5 gives a line a condition and the step's own words already meet it, the line is definite: "Use electric pallet jack" shows Equip and Between, and "Stage material with telehandler" shows Stack | The condition is stated in the step |
| ED-P16-3 | A hydraulic hammer (step 49) reads the same as "Use hoe ram" (step 9). The five hose and pressure lines that came from the word "hydraulic" come off, unless the step names a hose or a leak | The hose lines belong to hooking the hammer up, where §5 shows them |
| ED-P16-4 | H-RH-029 and H-RH-032 stay on a telehandler or forklift lift where they show today. The other crane and rigging lines come off. When a hook, jib or lifting attachment is named (step 60), today's crane lines all stay | E-11; Package 004 requires them |
| ED-P16-5 | Dozers, graders and scrapers have no "Dropped load" line. A loader or skid steer moving dirt shows it as definite | They push or cut. A bucket carries |
| ED-P16-6 | A strap that ties goods to a pallet, a truck or each other is not a hook. A load hanging somewhere else is not either. "Unload pallets with forklift and straps" reads as forks | Package 004's reading, and the Product Owner's rule that slings never go on or around forks |
| ED-P16-7 | Not read, so today's lines stay: "Move equipment by hand" and the other steps of Package 012; steel that Package 013 reads; ride parts; "Change auger" and auger teeth (008); "Pull wire" and "Pull cable" (011); "Roll out carpet"; an attachment on a boom or scissor lift; and any step with a crane named beside it | "These do not change" in §7; the Product Owner's rule of December 19, 2026 on ambiguous wording |
| ED-P16-8 | **Power lines.** A step that already shows one of the four overhead lines keeps it with its order and controls. A step whose own words show two of them today ("Drive lift under power lines to trim trees") keeps both. A boom truck gets the crane line, H-RH-044 | §6: "A step that already shows one of the four keeps it" |
| ED-P16-9 | Near power lines, the panel lines, "Overhead load exposure" and dropped tools come off when only the words that name the line bring them. They stay when the plain step shows them, or when a load is called suspended, hanging, overhead or on the hook | §6 |
| ED-P16-10 | "Near live wires" on a demolition step keeps Shock and Arc as definite. H-FP-023 stays beside lifts and scaffolds near energized lines. Electrical work near electrical lines ("Install conduit", "Install solar panels") is unchanged | ED-P15-21; E-15 |
| ED-P16-11 | On the steps of Package 012, the words for road and night keep Package 012's own reading, "in the heat" adds only H-HW-021, and "with spotter" adds nothing | §6, places |
| ED-P16-12 | Other work joined to a step of this package keeps the lines, certainty and controls it shows by itself, also when it names a trench, traffic or a place of its own ("Load excavator on trailer, clean up debris near trench") | Two jobs in one step both show |
| ED-P16-13 | "Work from forklift-mounted work platform" reads as step 62, and "Load spoils into dump truck" as loading dump trucks | Ordinary wordings of the listed steps |
| ED-P16-14 | "Auger holes with skid steer" and "with excavator" show their machine lines from §5 and keep the drilling lines and controls of Package 008 | §5, step 10; Package 008 stays in force for the hole and the shaft |
| ED-P16-15 | "Tip-over" on a step outside the package (E-14) gains the controls at the end of the list when several lines are picked together, so nothing that shows today changes place | E-14 adds only |
| ED-P16-16 | A line this package shows that would come up empty brings what it brings in v1.5.3-p1. "Raised equipment" picked by hand on a step that doesn't show it brings its Package 014 controls | §4, "No line in this table comes up empty" |
| ED-P16-17 | A lift gate, duct lift, material lift, material hoist or vacuum lifter named as the way the goods move reads as that machine's own step: "Unload boxes with lift gate", "Raise duct with duct lift". "Install duct with duct lift" stays with Package 011 | §5, "A machine does the work when it is named with 'with'" |
| ED-P16-18 | More ordinary wordings read as the listed step: "Spotter for excavator", "Back up forklift" (as driving it), "Manual material handling", "Dump gravel with dump truck", "Move pallets with skid steer forks", portable toilets and storage containers as goods. A generator moved with a forklift brings no electrical panel lines | §5, ordinary equivalents and "Handling any other material" |
| ED-P16-19 | A condition the step names keeps every line and control it adds to the plain step in v1.5.3-p1, whatever §7 takes off, on a parked machine too: "Inspect loader with leaking hydraulic hose", "Change bucket near exposed rebar", "Drive piles near welding". The old machine and hand lists, crane lines and the drywall and layout lines still come off as §7 says | "What the step names stays" (§5, rule 1); Codex on `e114f01` |
| ED-P16-20 | Two or more jobs outside §5, one of them at a power line or a place of §6 ("Site walk near open edge, then service equipment"), show what each part shows by itself. In a joined step a lift outside this package keeps its E-14 controls on "Tip-over" | §5, rule 7; E-14 |
| ED-P16-21 | A second job after "and" or a comma is a job of its own, whatever its verb: "Unload truck and saw concrete" keeps every line and control of "Saw concrete". Where the first word could also describe goods, both readings show what the step shows today. "Forklift to unload truck" and "Forklift unloading truck" read as "Unload truck with forklift" | §5, rule 7; the PO's rule of December 19, 2026; Codex on `767ed61` |
| ED-P16-22 | Lifting straps, slings, chains or a hook named with a forklift or telehandler carry the load when loading and unloading too: Tip and Load bring the hook controls, not C-000752, and Hung is definite. "With forklift and straps" when loading or unloading doesn't say which, so both show. Straps on a pallet or a truck are still ties (ED-P16-6) | §4, how the load is carried; Codex on `197aea3` |
| ED-P16-23 | A power line or a place of §6 on a step outside §5 keeps the E-14 controls on "Tip-over" too | E-14; Codex on `197aea3` |
| ED-P16-24 | ED-P16-22 holds on every job a forklift or telehandler does, piles and floors or roofs too. A machine named on a step that unloads, stages or moves piles is the machine of the job. A forklift or telehandler named on a step that sets, drives or pulls piles is that machine, with the load hanging or not stated, not an excavator. Any other machine but a crane with rigging named carries the load hanging | §4, how the load is carried; Codex on `292260c` and `9184a92` |
| ED-P16-25 | A man basket, work platform or safety cage, a jib, a hook or slings used with or on a forklift or telehandler reads the same whichever is named first: "Use telehandler with man basket", "Use man basket on telehandler", "Work from man basket on forklift". Rigging with an excavator, loader or skid steer, and forks on a skid steer or loader, read the same way round too | §5 people on a forklift, §4; Codex on `4b5f816` |
| ED-P16-26 | "Electric" before a machine or a tool ("electric forklift", "electric pallet jack") is its power source, not the electrical work of E-15 | E-15; Codex on `4b5f816` |
| ED-P16-27 | A load in the air beside a step ("near suspended load", "under hanging load", "near steel erection") keeps the lines and controls it adds in v1.5.3 on every job, sheet piles too | Stated exposures stay; Codex on `c6a47c8` |
| ED-P16-28 | Equipment beside the step that brings its own exposure ("near energized equipment", "near running machinery", "near hot equipment") is a stated exposure like "near energized panel", so what it adds in v1.5.3 stays, on parked machines too. H-BT-014 that comes only from the word "equipment" beside a delivery or a hoist stays off | Stated exposures stay; Codex on `e94f454` |
| ED-P16-29 | A skid steer that loads, unloads or moves goods carries them on forks, however the step names it. A pallet jack, cart or hand truck named first ("Pallet jack to unload pallets") reads as the tool, and "by hand truck" is the truck, not work by hand | §4; own check of 5,481 rewordings |
| ED-P16-30 | Forks named with a forklift or telehandler are how the load is carried, in any order: "with telehandler using forks", "with forks on telehandler", "on the forklift forks", "use telehandler forks to". Fork controls only, no hanging load, and near overhead power lines the machine line only. A jib, truss boom, hook, lug or slings named in any order hang the load the same way. "Lift material with telehandler" still doesn't say, so both show | E-11, §4, §5 step 56, §6; Architect review of `d271afe`, finding 1 |
| ED-P16-31 | E-14 reads a step in either order too: "Use forklift to set HVAC unit" as "Set HVAC unit with forklift". Forks named there bring the fork controls. A skid steer or loader lifting on forks stays outside §5: "Tip-over" gains the fork controls and nothing else changes | E-14 |
| ED-P16-32 | What is nearby can be said before how the crew does it: "Unload pipe with forklift near energized equipment using slings" reads as "Unload pipe with forklift using slings near energized equipment". The same for a man basket, a work platform, an attachment, a cart, a lift gate or a machine | §4, §5, §6; Codex on `4bc4246` and `ba1ba61` |
| ED-P16-33 | A vacuum lifter used with a forklift or telehandler keeps the machine. Some hang from it and some mount on the carriage, so Tip and Load bring both kinds of control | §4, §5; Codex on `1e552b0` |
| ED-P16-34 | A word before the verb of a second job doesn't hide it: "Unload truck and dry cut concrete" is two jobs, like "Unload truck and saw concrete" | ED-P16-7; Codex on `63b81f7` |
| ED-P16-35 | A listed job with no machine of its own, done with one, shows both: "Use vacuum lifter on forklift", "Tow trailer with forklift", "Move cart with forklift", "Swap bucket with forklift" | §5, own-row jobs; Codex on `63b81f7` |
| ED-P16-36 | Slings, a hook, a lug or a vacuum lifter on, attached to or hung from an excavator, backhoe, loader or skid steer reads like the same gear with that machine: a rigged lift, with its controls | ED-P16-32 for forklifts; Codex on `7095030` |
| ED-P16-37 | A hanging, suspended or slung load is a hanging load with no rigging named: "Operate forklift with hanging load", "Drive telehandler with load suspended", "Move load hanging from forklift". "Drive forklift carrying pallets" is on the forks | §4; Codex on `84fc1cc` |
| ED-P16-38 | "Tip-over" gains its controls (E-14) on a step that drives the machine too, not only one done with it: "Drive forklift near suspended load" | E-14 |
| ED-P16-39 | A load in the air beside a step ("near suspended load", "under hanging load", "near steel erection") is read like a place of §6: the job keeps its own lines and controls, and the load's lines from v1.5.3 are added, the first of them first as today. A step near a crane is a crane step and stays as it is today | §6; ED-P16-27; Codex on `524a48e` |
| ED-P16-40 | Other work or a condition named beside a step doesn't switch its job off: "Move heavy equipment near demolition", "Swap bucket near concrete pour", "Stack pipe in high winds". What the words add in v1.5.3 stays | §6; ED-P16-19; own check |
| ED-P16-41 | A small job (cart, pallet jack, skates, bucket change) or a truck loaded with a machine that carries by slings, a hook, a jib or chains is a rigged lift, with those controls and not the fork one: "Move cart with forklift using slings", "Load truck with excavator using slings". Chains or straps that tow a trailer only pull it | §4, step 60; ED-P16-35; Codex on `e241c6c` |
| ED-P16-42 | On a step that lifts people on a forklift or telehandler, "Tip-over" brings the platform control and never the load controls, on another trade's step too (E-14 only adds): "Use lull and work platform", "Install lights from man basket on telehandler". The other lines of that trade's step stay as today, P16-U3 | §5 steps 61 and 62; E-14; own check |
| ED-P16-43 | Near overhead power lines, a load that hangs from an excavator, backhoe, loader or skid steer (a hook, slings, a vacuum lifter, or a lift, set or hoist of goods with one, the reading E-14 already uses) shows `H-RH-044` with `C-000476` to `C-000480`, `C-000516` and `C-000706`. `C-000529` stays with a crane, and with a jib or hook on a forklift or telehandler. When a crane works on the same step, its controls stay | §4 `PowerL`, §6; Architect finding on `6e2c85c` |
| ED-P16-44 | A crane or boom truck step that also names a truck or a vacuum lifter keeps, near power lines, every control v1.5.3 gives `H-RH-044`: "Use vacuum lifter on crane", "Unload pipe with boom truck using a hook". The build had dropped five of the six there | §7, nothing v1.5.3 gives a crane step is lost; own check while fixing the finding |
| ED-P16-45 | "Electrical work" in E-15 is what the step works on. Running, fueling or moving a generator or light tower, driving a machine, handling goods (a transformer, conduit, wire spools), and a step beside energized equipment are not electrical work, so near live wires they show the overhead line as Confirm first and the wire clearance controls. Every line and control the plain step has stays. Connecting, wiring, testing or repairing a generator is electrical work | E-15; Codex on `e8f9442` |

## 5. Still open

`SIL-UNRESOLVED-REGISTER.md`: P16-U1 and P16-U2 stay open, and P16-U3 is new. The overhead power line part of P15-U3 is closed by this build.
