> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 013, Steel Erection. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 013 — Steel Erection: Engineer Baseline

**Prepared:** December 25, 2026 (UTC) · **App checked:** v1.5.0-p1 (`06a836b`)
**Scope:** On December 25, 2026 (13:49 UTC), after Package 012, the Product Owner answered "Start steel erection" to the question "should I start steel erection as Package 013?". The package list he was given at 13:43 UTC said the packages left take in three things: everyday steps that show nothing, steps that show wrong hazards, and hazards that bring no controls. All three are in scope here, for steel erection steps only. His pick does not authorize a merge, a build or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Joist span tables, weld and bolt sizes for joist seats, bundle weight limits, anchor rod load ratings, erection plan contents, connector training, crane inspection lists and rigger qualification stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).
- Slings and straps never go on or around forks. Use a lifting lug or an approved attachment.
- In a lift, 100% tie-off to the manufacturer's approved anchor stays as built in Package 005, with its transfer rule (C-000625).
- **Fall protection starts at 6 feet on steel too.** Policy P-000003 says "No less protective steel-erection exception is introduced." OSHA's steel erection rules allow more height for general steel work, connectors and controlled decking zones (§7). Those allowances do not go in crew wording, and this package does not reopen the policy.

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

## 2. What the app shows today

### Part A — Steps that show nothing

| Group | Steps |
|---|---|
| In the yard | 1 Shake out steel; 2 Sort steel; 3 Stage steel; 4 Stack steel; 5 Lay out steel; 6 Move steel |
| Columns | 7 Set base plates; 8 Level base plates; 9 Install guy wires |
| Plumbing and bracing | 10 Plumb up building; 11 Rack steel; 12 Install cross bracing |
| Connecting | 13 Make connections; 14 Make double connection; 15 Install moment frame |
| Metal buildings | 16 Erect metal building; 17 Set rigid frames; 18 Install girts; 19 Install sag rods; 20 Install eave strut |
| Deck | 21 Land deck bundles; 22 Spread deck; 23 Install pour stop; 24 Install edge angle; 25 Shoot studs |
| Smaller steel | 26 Install lintels; 27 Install platform; 28 Install static lines |
| Finishing up | 29 Detail steel; 30 Punch list steel; 31 Touch up steel |

"Shake out iron", "Shakeout", "Shim base plates", "Install X bracing", "Install cable bracing", "Install rod bracing", "Connecting", "Hang girts", "Erect rigid frames", "Stand frames", "Land bundles", "Move bundles", "Install rake angle", "Install relief angle", "Install kickers", "Install hanger rods" and "Work on steel" also show nothing.

### Part B — Steps that show something

"No controls" means the line brings none when a crew picks it alone.

| # | Step | Today |
|---|---|---|
| 32 | Unload steel; Unload steel from truck | The hand carrying lines. Three bring no controls. "Struck-by from shifting material" shows and brings equipment controls: spotters, high-visibility clothing, swing radius. Nothing on steel rolling off the far side of the truck or springing when the bands are cut |
| 33 | Unload steel with crane | 16 old lines, six with no controls. None of the approved rigging and lifting lines |
| 34 | Unload steel with forklift | 16 old lines, four with no controls, "Tip-over" among them |
| 35 | Erect columns; Set columns; Stand columns | Fall lines, "Struck-by from overhead steel", dropped tools, cuts, and "Overhead work exposure" with no controls. Nothing on the column tipping over, the anchor bolts, or the load on the hook |
| 36 | Plumb columns | Same as 35. Nothing on the column or frame moving |
| 37 | Plumb and align steel; Plumb steel | One line, the fall |
| 38 | Guy columns; Install temporary bracing | Edge fall, overhead steel, dropped tools, cuts, and one line with no controls. Nothing on collapse |
| 39 | Remove temporary bracing | **Wrong:** nine demolition lines, "Lead or asbestos in older structures" among them. The collapse line is there |
| 40 | Set beams; Install beams; Connect beams | Same as 35. Nothing on the load on the hook, letting go of the load too early, or getting caught between members |
| 41 | Erect steel; Hang iron; Set iron; Set girders; Connect steel | One line, the fall |
| 42 | Connect beams with crane; Erect columns with crane | Nine old crane lines, three with no controls. "Set steel with crane" shows the approved rigging and lifting lines instead |
| 43 | Set joists; Set bar joists; Set joist girders | Same as 35. Nothing on joists rolling over or collapsing |
| 44 | Land joist bundles; Spread joists | Same lines, less the general fall line on "Spread joists". Nothing on a bundle overloading or rolling the steel under it |
| 45 | Install bridging; Install joist bridging | Edge fall, overhead steel, dropped tools, cuts. Nothing on collapse |
| 46 | Set trusses; Erect trusses; Assemble trusses on ground; Set roof trusses | **Wrong:** nine stage show lines, "Pyrotechnic and fire hazard" and "Electrical shock from show power systems" among them. Nothing on the truss tipping or collapsing |
| 47 | Install metal decking; Lay deck; Install roof deck; Screw down decking | Edge fall and dropped material, both with good controls. Steps that say "decking" also show "Struck-by from overhead steel" and "Overhead work exposure", which bring no controls. Nothing on a loose sheet catching the wind |
| 48 | Shoot down decking | As 47. None of the powder-actuated tool lines, which do show on "Shoot down deck with Hilti" |
| 49 | Install shear studs; Install shear connectors | As 38. Nothing on tripping over the studs. The app reads "shear" as a cutting tool, so the cuts line brings blade and tool guard controls |
| 50 | Install purlins; Install canopy steel; Install misc steel | One line, the fall |
| 51 | Install flange braces | **Wrong:** eight process pipe lines, "Toxic atmosphere from process fluid vapor" among them |
| 52 | Install crane rail | **Wrong:** nine crane operating lines, because of the word "crane". Nothing on the fall |
| 53 | Install perimeter cable; Install safety cable | Fall lines fit. "Struck-by from overhead steel" and "Overhead work exposure" bring no controls |
| 54 | Bolt up steel; Bolt up connections | The right hazards. **Wrong controls:** see §4, item 1 |

"Set steel with crane", "Bolt double connection", "Torque bolts", "Weld beam connections", "Cut deck openings", "Install stairs and handrail" and "Cover floor openings" show the right hazards. They are not reopened, apart from the lines in §4 and §5.

## 3. Cause

The old library knows "beam", "column", "joist", "decking", "metal deck", "bridging", "temporary bracing", "perimeter cable" and "shear stud". It does not know "shake out", "girt", "sag rod", "strut", "moment frame", "guy wire", "base plate", "plumb up building", "rack", "pour stop" or "deck bundle". It reads "truss" as stage rigging, "flange" as pipe, "crane rail" as a crane, "remove" as demolition and "shear" as a cutting tool.

The approved collapse, suspended load, release and double connection lines were built in Package 001 for bolting, and in Package 004 for steps that name a crane or a lift. Plain erection steps never reach them.

## 4. Wrong controls and wrong hazards

1. **Trench controls on the steel collapse line.** H-BT-013 "Structural instability or collapse during erection, modification or removal" brings C-000031 and C-000032, and then old trench controls: "Inspect excavation at start of each shift", "Keep spoil piles minimum 2 feet from the edge", "Call 811" and five more. The old library matches the word "collapse". Seen on 15 of the 19 steps checked that show the line, "Bolt up steel", "Remove temporary bracing", "Torch cut beam" and "Cut joist" among them.
2. **Fire extinguisher control on the bolted connection line.** H-BT-031 brings "Maintain charged fire extinguisher in the work area" on bolting steps with no hot work. It fits on welding steps.
3. **Cutting tool controls on "Install shear studs"** and "Install shear connectors".
4. **Stage show lines on building trusses** (step 46). "Hang lighting truss", "Rig stage truss" and "Install truss for lighting" should keep them.
5. **Demolition lines on "Remove temporary bracing"** (step 39). "Demo steel" should keep them.
6. **Process pipe lines on "Install flange braces"** (step 51). "Bolt up flange" should keep them.
7. **Crane operating lines on "Install crane rail"** (step 52). "Set crane rail with crane" should bring the approved lifting lines.

## 5. Lines that bring no controls when picked alone

| Line | Seen on |
|---|---|
| Struck-by from overhead steel | 15 deck, perimeter cable and lift steps. On other steel steps it brings seven equipment controls, and none says to stay out from under the steel |
| Overhead work exposure | Every steel step that shows it |
| Strains and sprains from improper lifting; Hand injury; Poor body mechanics | "Unload steel" and the other unloading steps |
| Tip-over | Every steel step that names a forklift or telehandler |
| Power line contact; Communication failure between operator and rigger; Ground bearing failure under outriggers | "Connect beams with crane", "Unload steel with crane" and "Install crane rail". H-RH-044, H-RH-050 and H-RH-030 are the approved lines for the same hazards, and they bring controls |

## 6. Gaps for the Architect to consider, most serious first

1. **Steel falling over or collapsing before it is braced:** columns, frames, joists and trusses. H-BT-013 fits. C-000031 (leave bracing and guying in place) and C-000032 (follow the plan) fit. **No approved control says to have the anchor bolts tight before the column is let go, to put in guys or bracing before going on, or to stop when the steel leans, bows or a cable goes slack.**
2. **Joists rolling over, or a bundle landed on joists that are not fastened and bridged.** No approved control. This is what happened in four of the reports in §7.
3. **Struck by or caught under the load** while setting, landing and connecting. H-BT-014 and H-BT-015 with C-000033 to C-000037 and C-000545 fit. Plain erection steps do not bring them.
4. **Letting go of a member too early, and the double connection.** H-BT-015 and H-BT-016 with C-000037, C-000038 and C-000105 fit.
5. **Steel rolling, tipping or springing in the yard:** shakeout, sorting, stacking, unloading. H-RB-003 is worded for rebar. C-000634 (land bundles on stable blocking, secure against rolling) and C-000470 (prepare the landing area) fit in part. **No approved control says to stay off the far side of the truck, stand clear when bands are cut, or never stand between pieces while one is being rolled.**
6. **Caught between members.** H-BT-012 with C-000029 and C-000030 fits.
7. **Loose deck:** a sheet or an open bundle taken by the wind, and stepping on a sheet that is not fastened. C-000555 and C-000556 fit the second. C-000108 is general. Nothing on securing an open bundle at the end of the shift.
8. **Deck bundles hung by their banding.** C-000643 is worded for bundles in general and fits as it is.
9. **Studs and shear connectors as a trip hazard** on beams, and the arc, shock and burns from the stud gun. The welding lines fit "Shoot studs".
10. **Drift pins, bolts and tools dropped from above.** H-BT-018 with C-000045 to C-000047 and C-000108. Already shown on most steps.
11. **Wind on long, light steel and deck.** H-RH-046 and C-000601 exist.

## 7. References read by the Engineer, December 25, 2026

Read through a tool that returns extracts and summaries, not the full page. Some copies were stored earlier. Check the exact text before relying on it.

### OSHA requirements (construction, 29 CFR 1926)

| Rule | What it says |
|---|---|
| 1926.750 | Scope of Subpart R. Covers hoisting, laying out, connecting, guying, bracing, bolting, plumbing and rigging structural steel, joists and metal buildings, metal decking, and moving point to point while doing it. The rule calls these steel erection. The OSHA directive CPL 02-01-034 raises band failures while unloading trucks. The Engineer did not find it saying whether unloading a truck is itself steel erection |
| 1926.752 | No steel goes up until the erector has written notice that the concrete has enough strength. Firm, graded, drained laydown area |
| 1926.753(c)(2), (d) | Qualified rigger inspects rigging each shift. Plan hoisting so nobody works under a load, except connectors making the initial connection and workers hooking or unhooking |
| 1926.753(e) | Multiple lifts. Already built as H-RH-076 |
| 1926.754(a), (d) | Keep the structure stable at all times. Plumbing-up equipment goes in before the structure is loaded and comes out only with a competent person's approval |
| 1926.754(c) | Shear connectors and similar items don't go on top of beams until the deck or another walking surface is in |
| 1926.754(e)(1) | Bundle bands are not used for hoisting unless designed for it. Loose items on a bundle are secured. Land bundles so they can be unbanded without coming off the supports. Secure deck at the end of the shift or when wind requires it |
| 1926.754(e)(2), (e)(5) | Holes and openings are decked over, covered or protected. Deck is laid tight and secured right away |
| 1926.755 | Columns: at least four anchor rods. Set on level floors, leveling plates, leveling nuts or shims. A competent person decides whether guys or bracing are needed, and they go in if so. No repair or change to anchor rods without the engineer of record |
| 1926.756(a) to (c) | At least two wrench-tight bolts per connection before the load is released, one for solid web diagonal bracing, more on cantilevers if the competent person says so. Double connections keep one wrench-tight bolt or a seat |
| 1926.757 | Joists: not placed on steel that is not stable. Fastened at least at one end on both sides of the seat as soon as each is in its final position. Limits on how many people may be on a joist before bridging. No loads until bridging is in and anchored and the ends are attached, with a narrow exception for deck bundles that needs a site-specific erection plan. Bridging bundles have their own limits. Joists are not fall arrest anchors without a qualified person's written approval |
| 1926.758 | Metal buildings: at least half the bolts on each side of the web by each flange, or the manufacturer's number if higher, before the frame is released. No loads until the frame is secured. Shared girt and eave strut bolts keep one wrench-tight. Purlins and girts are not fall arrest anchors without written approval. Purlins are a walking surface only for putting in safety systems, with bridging in and fall protection on |
| 1926.759 | Secure loose items aloft. Other trades stay out from below steel erection unless there is overhead protection |
| 1926.760 | Fall protection above 15 feet for general steel work. Different rules for connectors and controlled decking zones between 15 and 30 feet. **Company policy P-000003 is stricter and governs here: 6 feet** |
| 1926.250(a)(1), (b)(9) | Stored steel is stacked and blocked so it can't spread, tilt, slide or fall |

### Incident reports

- **Deck bundles on unbraced joists, August 18, 1994:** joists about 23 feet up bowed and tipped after two bundles of about 4,000 pounds were landed on them. One killed (OSHA accident 695353).
- **Joists with no bridging or end bolts, 1988 inspection:** they rolled under a worker aligning a deck panel. One killed (660308).
- **Joists rolling while bundles were landed, April 2, 1987:** six joists fell. One killed, one hospitalized (693705).
- **Bridging bundle set on loose joists, November 20, 2008:** joists, deck and two workers fell about 22 feet. Both hospitalized (201321353).
- **Hangar collapse, Boise, Idaho, January 2024:** three killed, at least eight injured. OSHA said there was not enough bracing or tensioned guy wire, and that bent beams, unbalanced columns and snapped cables were ignored (US Department of Labor release, July 29, 2024).
- **Four-story frame, Ohio, May 22, 1990:** three killed. The crew was leveling a floor by lifting on a beam held by three temporary bolts instead of the eight in the design (NIOSH FACE 90-33).
- **Beams off a flatbed, 1997 inspection:** a forklift was unloading. Bundles tipped and one fell on a worker standing on the other side of the truck. One killed (898619).
- **Beam rolled by a hook, 1991 inspection, fabrication shop:** the hook caught the flange as it was raised and rolled a 6,000-pound beam onto the worker. One killed (565531).

### Industry and agency guidance

- **OSHA steel erection eTool, structural stability:** OSHA's analysis found more than half of ironworker collapse deaths involved joists.
- **Toolbox talks, steel chapter (Master Builders' Association of Western Pennsylvania):** keep people out from under steel being connected; studs go in after the deck is down.

### Not read

1926.751 (definitions), 1926.761 (training) and the Subpart R appendices, the Steel Joist Institute and Steel Deck Institute manuals, AISC 303 and the AISC erection guides, ANSI/ASSP A10.13 (steel erection), stud welding rules in AWS D1.1, metal building manufacturer manuals, and the truss industry's bracing guide (BCSI). No approved source was found that covers shakeout by name. No control should cite them. Label shakeout controls best practice unless the Architect verifies more.

## 8. Approved records to reuse before adding new ones

| Exposure | Record |
|---|---|
| Collapse, tipping over | H-BT-013 with C-000031, C-000032, C-000253; C-000517 (temporary bracing for long or flexible loads); H-RH-059 |
| Load on the hook | H-BT-014 with C-000033 to C-000036, C-000458, C-000545; H-RH-018 with C-000470, C-000471; the rest of the rigging lines when a crane or lift is named |
| Letting go of the load | H-BT-015 with C-000037, C-000473, C-000474 |
| Double connection | H-BT-016 with C-000038, C-000105 |
| Caught between members | H-BT-012 with C-000029, C-000030 |
| Bundles and stacked steel | C-000634, C-000643, C-000470; H-RH-069 |
| Falls | H-BT-017 with C-000613; H-FP-001; H-FP-003 with C-000555, C-000556; H-FP-004; H-DF-042 to H-DF-044 when a beam anchor is named |
| Truck beds | H-FP-020 with its three controls |
| Dropped tools and material | H-BT-018 with C-000045, C-000047, C-000108, C-000609 |
| Deck fasteners and studs | H-DF-027 to H-DF-031 for powder-actuated tools; H-HW-001, H-HW-006, H-HW-009, H-HW-011 for stud welding |
| Bolting | The Package 001 bolting lines, already shown when "bolt" is named |
| Cuts and strain | H-BT-002 with C-000004; C-000697 (cart, lift or help) |
| Weather | H-RH-046; C-000601 |

Next available control: **C-000722**. Policy register: P-000001 to P-000010. The hazard prefix H-SE is unused.

## 9. Proposed boundary

**In:** receiving, shakeout, columns, beams, joists, trusses, bridging, bracing, plumbing, connecting, metal building frames and secondary steel, metal deck, studs, edge angle and pour stop, safety cable, and detailing, for the steps in §2, with the wrong lines in §4 and the no-control lines in §5 on those steps.

**Out:** the "Demo" and "Dismantle" steel steps, and "Remove beams" and "Remove columns" (demolition package); forklift and telehandler driving, "Tip-over" included, beyond the lines a steel unloading step needs (heavy equipment package); siding, wall panels and glass (finishes package); stage rigging; precast; rebar, except that "steel" in a footing or slab stays logged as P6-U3; welding, torque and lifting content already approved. One exception: the trench controls in §4, item 1, are one fault, so the Engineer proposes removing them wherever H-BT-013 is about steel, demolition steps included. Trench steps keep them.

**Ambiguous steps for the Architect to decide:**

- "Set beams", "Erect columns" and "Set joists" do not name a crane, and steel is nearly always set with one. The Engineer proposes the load, release and collapse lines as definite. The full crane set (two-blocking, outriggers, power lines) would show only when a crane is named.
- "Shake out steel" does not say crane, forklift or by hand. The Engineer proposes the rolling steel and caught-between lines as definite, and the suspended load as Confirm first.
- "Unload steel" is the same.
- "Set trusses" may mean building trusses or show trusses. The Engineer proposes building trusses by default, and stage show lines only when the step names lighting, stage, show, audio or a set.
- "Install platform" may mean a steel platform or a work platform.
- "Rack steel" may mean pulling the frame plumb or putting steel on racks. The Engineer proposes the collapse and rolling steel lines as Confirm first.
- "Shoot studs" may mean welded shear studs or powder-actuated pins. SIL PO Decision 006 §3 reads "shoot pins" as powder-actuated.
- "Shoot down decking" may mean powder-actuated pins, pneumatic pins or screws. The Engineer proposes the powder-actuated lines as Confirm first.
- "Touch up steel" is hand painting, and often from a lift.
- "Erect ride columns" and "Install ride steel" show the same lines as "Erect columns" and "Erect steel". The Engineer proposes they follow the same rules, because it is the same work.

## 10. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-013`:

1. **Part A:** the lines each of steps 1 to 31 should show, and the controls for each, in crew wording. Reuse the records in §8 where they fit.
2. **Part B:** what steps 32 to 54 should show, the wrong lines and wrong controls in §4 to remove with the steps that must keep them, and controls for each line in §5 that stays.
3. A label on each control: OSHA requirement, manufacturer, best practice or company policy.
4. A decision on each ambiguous step in §9.
5. Pairs of ordinary steps to test, one that should show a line and one that should not.

Most of this is approved lines that don't reach the right steps. Please aim for about 2 to 4 new hazards and 6 to 10 new controls, and say so if it needs to be split.

The Engineer will save it word for word as `SIL-PKG-013.md`, check it against the live app and the registries, and send any problem back for review.
