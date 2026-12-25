> **Repository Record (AD-008 §6):** Package 013, Steel Erection, r2. Engineer reconciliation of the Architect candidate (`SIL-PKG-013.md`) with the app (v1.5.0-p1) and the registries. **Approved:** Architect review of `8b7b7f8`: APPROVE; merged by the PO as `43e62b1`, December 25, 2026. Implemented in build v1.5.1-p1 (`SIL-ENGINE-v1.5.1.md`). The text below is the approved r2 with the corrections B-1 to B-5, which the Architect asked for in the build review.

# SIL Package 013 — Steel Erection: Reconciled, r2

The Architect's hazards, controls and step mapping are kept, apart from the Engineer's changes in §1. Totals: **2 new hazards, 10 new controls, no new policy, no change to the text of any existing control.**

**Scope.** On December 25, 2026 (13:49 UTC) the Product Owner answered "Start steel erection". That covers steel erection steps that show nothing, show wrong hazards, or bring up hazards with no controls. It does not authorize a merge, a build or a release.

**r2 answers the Architect's review of r1** (`f6447b1`, December 25, 2026, 15:39 UTC, VERDICT: CHANGES, comment 8070120972). E-4 to E-7, E-9, E-10, E-13, E-15, E-18 and E-19 were accepted. The four findings are answered in E-20 to E-23, and the rows they touch in §1 to §7 are corrected.

**Corrections from the build review** (Architect review of `f67e5d1`, December 25, 2026, VERDICT: CHANGES, comment 8073712422). They are marked where they apply.

- **B-1, "Cut steel" (§6).** Its trench controls come off the collapse line. Its lines, notes and other controls stay. This is the Architect's ruling.
- **B-2, steel beside other work (§4).** Collapse and Joint also bring the controls of the part that isn't steel, such as C-000645 for wall forms. Trench controls still show only when the step digs, and the fire extinguisher only when it names hot work.
- **B-3, one stay-clear rule (§4).** On a step that sets steel, C-000545 takes the place of C-000033, C-000034 and the older "Never work under" and "Never stand or work under a suspended load" on every line. It also takes the place of C-000457. A step with another load keeps C-000457 and what that part brings by itself. Yard steps keep C-000033.
- **B-4, steel riding on the forks (§5).** "On forks" takes Load and Release off the yard and unloading steps, unless the step names slings, rigging, a hoist or a crane.
- **B-5, steel moved by hand near a crane (§5).** A step done by hand, with a crane named only as nearby, doesn't show the piece as hoisted.

**The rule.** Only the steel steps in §5 change. On those steps:

- The lines in §5 show, most serious first.
- Any other line the step shows today stays, unless §6 names it as removed.
- A tool, machine or access method named in the step ("with crane", "from lift", "weld", "bolt up") keeps the lines it brings today.
- An exposure the step names always shows. A word like "at ground level" or "by hand" never takes off a line for something else the step names (§5).

Every other step shows exactly what it shows in v1.5.0-p1, with one exception: the trench controls come off the collapse line where the step is about steel (§6).

**Fall protection stays at 6 feet**, for connectors and deckers too. Policy P-000003 already says there is no steel erection exception.

## 1. Engineer changes for the Architect to accept or correct

| # | Change | Why |
|---|---|---|
| E-1 | The new controls are reworded for the crew (§3). Each keeps the Architect's instruction unless a row below says otherwise | Shorter sentences and field words |
| E-2 | The group codes become single lines, and lines that say the same thing on a step are dropped. H-RH-069 (blocking) is folded into H-SE-001. "Fitting" is left off steps that only set or land steel, where "Between" and "Landing" cover the hands. "Landing" is left off the yard steps, because H-SE-001 brings C-000470 and C-000471 itself. On deck steps the edge line shows and the general fall line does not, except when the step shows it today | The full groups would put more than 15 lines on "Set beams" and "Spread deck" |
| E-3 | "Joint" (H-BT-031) shows on connecting and bracing steps, and not on steps that set columns, beams, joists, trusses or frames | On a setting step, C-000037 and the release line already cover the first bolts. "Bolt up steel" is its own step. **r2:** steps that say "connect" show it: "Connect beams", "Connect steel", "Connect iron" and "Connect beams with crane" |
| E-4 | Tensioned guys and cables use the approved line H-RH-023, "Struck by tensioned rigging, rope or a pulling device releasing its energy". It is definite on guy wires, and Confirm first on plumbing, bracing and safety cable | The candidate asks for a tension release line and gives no record. This one fits as written and brings C-000460 and C-000473 |
| E-5 | "Touch up steel" uses the paint lines the app shows on "Paint steel", not H-DF-023. It leaves out the interior confined space and spill lines | H-DF-023 is "Skin, eye or respiratory exposure to anchor adhesives and their components" |
| E-6 | The shared bolt part of C-000729 is dropped. Girts and eave struts use the approved double connection line, H-BT-016 with C-000038 and C-000105 | Those two controls already say it |
| E-7 | C-000729 says "at least half the bolts, or more if the manufacturer calls for it" | 1926.758(c) sets the minimum at half. "The required bolts" alone could be read as the manufacturer's number when that is lower. It is one plain fact, not a table |
| E-8 | C-000723 leaves out taking guys down | C-000031, on the same line, already says to leave them until removal is authorized. **r2:** the competent person's clearance before they come out is back in, and C-000031 shows wherever temporary bracing or guys may be in, frames and columns included |
| E-9 | C-000731 is labeled OSHA requirement only for the capacity part | 1926.602(c)(1)(i) covers rated capacity. Paragraph (c) says nothing on belts or on how a load travels |
| E-10 | "Strains and sprains from improper lifting" brings C-000655, not C-000697 | Same as Package 012, E-9: C-000697 talks about wire pulls. C-000655 covers awkward pieces and wind |
| E-11 | "Load" (H-BT-014) brings C-000545 in place of C-000033 and C-000034 on erection steps, and C-000033 on yard steps | C-000545 says both. The candidate asks for it in place of the conflicting absolute wording |
| E-12 | "Shoot studs" shows four welding lines and five powder-actuated lines as Confirm first, not the full sets. Naming the method brings the full set, as today | The full sets would add more than 20 lines to a two-word step. **r2:** the misfire line (H-DF-030) and the powder and fuel cell fire line (H-DF-031) are in |
| E-13 | "Make connections" reads as steel when the step names steel, iron, beams, columns or joists, or names nothing. "Make pipe connections", "Make electrical connections" and "Make hose connections" do not change | A pipefitter or electrician writes it too |
| E-14 | "Collapse" and "Release" are Confirm first on "Install crane rail", only if the rail isn't secured yet | **r2:** corrected. r1 left Collapse off |
| E-15 | "Set steel with crane" follows step 42: it gains Collapse and Between, and loses "Dropped load" and the two overhead lines | It is the same work as "Connect beams with crane". H-RH-002 is the approved line for a dropped load |
| E-16 | "Unload beams", "Unload columns", "Unload joists" and "Unload decking" read as step 32 and lose today's edge fall and dropped tools lines | Those lines come from the words "beam", "column", "joist" and "decking", not from unloading. **r2:** they come off only when nothing else in the step brings them. "Unload decking to roof" keeps the edge line, and a step that names work overhead keeps Drop |
| E-17 | Confirm first lines dropped: Truck on yard steps that don't unload, and Wind on yard steps | Nobody is on a truck bed while shaking out. Wind shows on the steps that set steel. **r2:** a step that names a truck bed or wind shows the line |
| E-18 | On lintels and platforms, Collapse brings C-000037 and C-000032, not the guying control | C-000723 is about a frame. These need holding until they are connected |
| E-19 | "Unload steel with forklift", Load picked alone, also brings C-000499 and C-000547 | The Product Owner's rule: never sling or strap around the forks. It is Confirm first, for a load that hangs. Steel carried on the forks brings no rigging lines |
| E-20 | **Finding 1, joists and bundles.** C-000725 no longer says "unless the erection plan allows it". Only a deck bundle can go on early, and only under an approved exception with every condition checked. C-000724 and C-000725 say that on a metal building both ends of a joist are fully fastened first. C-000725 shows on Release as well as Collapse when bundles are landed. C-000722 stops the work for a bad anchor bolt and names the structural engineer | The Architect's correction. 1926.757(e)(2) to (e)(4), 1926.758(f), 1926.754(d)(3), 1926.755(b) |
| E-21 | **Finding 2, named exposures.** "At ground level" takes off only the lines about the worker's own height. "By hand" takes off only the Confirm first lines that come with no hoist or machine named. A truck named in the step shows Truck as Confirm first, and definite when the step puts someone on the bed. The trench controls come off only where the collapse line is about steel | The Architect's correction. Today "Unload steel from truck" shows the truck line as definite |
| E-22 | **Finding 3, landing.** Landing picked alone brings C-000545 on erection steps and C-000033 on yard steps. The approved mine site tag line controls (C-000519, C-000533) stay on Load under their own conditions | The Architect's correction |
| E-23 | **Finding 4, controls spelled out.** The fall, edge, opening, cable and gear rows in §4 now list their controls instead of "today's", because half of these steps show nothing today. C-000055 joins C-000054 when bands are cut. C-000728 keeps deck-first work on composite floors, roofs and bridge decks, and says no studs go on before there is a surface to work from. Welding fumes show when a weld is named, as today | The Architect's correction. 1926.754(c) |

**Checked:** every reused control number exists and is in the app, apart from C-000087, which the candidate names under JOINT and the app withholds. It is not used here. Each short name in §4 was checked against what the app brings today.

## 2. New hazards

| ID | Hazard (what the crew sees) | Controls, in order |
|---|---|---|
| H-SE-001 | Steel rolling, tipping, shifting or springing when it is stacked, moved or unbanded | C-000726; C-000634; C-000470; C-000471; C-000643 *(if bundles are lifted)*; C-000054 and C-000055 *(if bands are cut)* |
| H-SE-002 | Loose deck or sheets catching the wind, sliding or falling | C-000727; C-000108; C-000047 *(both left off only when the sheets are stacked or handled on the ground)*; C-000655 |

## 3. New controls

References stay out of crew wording.

| ID | Control (what the crew sees) | Basis |
|---|---|---|
| C-000722 | Before you stand a column, confirm the concrete is cleared for steel. Set the base on solid, level support, tighten the anchor nuts, and put in the guys or bracing the competent person calls for before you unhook. If an anchor bolt is damaged, missing or altered, stop until it is resolved. Never repair or change one without the structural engineer's approval. | OSHA requirement: 1926.752(a), (b); 1926.755(a), (b); 1926.758(b) for metal buildings. Best practice for the check before standing |
| C-000723 | Put guys and bracing in as the frame goes up, before you load it, and keep them tight. They come out only when the competent person clears it. If steel leans, bows or shifts, or a guy goes slack or breaks, stop, get everyone clear and report it. | OSHA requirement for stability and plumbing-up equipment: 1926.754(a), (d). Best practice for stopping and clearing |
| C-000724 | Set joists only on steel that is stable. Fasten each joist as soon as it is in place, before you set the next one. Don't unhook until the end connections and bridging the plan calls for are in. On a metal building, fasten both ends all the way before you unhook or get on them. Stay off the joists until the person in charge says who can be on them. | OSHA requirement: 1926.757(a) to (d); 1926.758(f) for metal buildings. Best practice for the word from the person in charge |
| C-000725 | Land bundles only on framing that is cleared for the load. Don't load joists until the ends are attached and the bridging is in and anchored. On a metal building, both ends are fully fastened first. Landing a deck bundle any earlier takes a specifically approved exception, with every condition checked. No other load goes on early. Support and secure the bundle before you cut the bands. | OSHA requirement: 1926.754(e)(1), 1926.757(e), 1926.758(d), (f). The conditions for an early deck bundle are in 1926.757(e)(4) and (e)(5), and an erection plan alone is not permission. Best practice for the rest |
| C-000726 | Set steel on firm, level blocking so it can't roll or slide. Never stand between loose pieces or in the path of a piece being rolled. Before you cut a band, make sure the steel will stay put, stand to the side and keep others clear. While a truck is being unloaded, keep everyone off the far side. | OSHA requirement for stored steel: 1926.250(a)(1), (b)(9). Best practice for unloading and shakeout |
| C-000727 | Fasten deck sheets as they go down. Secure open bundles and loose sheets before breaks, before the wind picks up and at the end of the shift. Stop handling sheets when you can't control them in the wind. | OSHA requirement: 1926.754(e)(1), (e)(5). Best practice for wind |
| C-000728 | On composite floors, roofs and bridge decks, put shear studs in after the deck is down, and work from the deck. Don't put studs on a beam anywhere else until there is a surface to walk and work on. Keep a clear path around studs and leads. | OSHA requirement: 1926.754(c). Best practice for the clear path |
| C-000729 | Don't unhook a rigid frame until at least half the bolts, or more if the manufacturer calls for it, are in and tight on both sides of the web at each flange. Brace it the way the erection plan shows. Don't load the frame until it is secured. | OSHA requirement: 1926.758(c), (d). Manufacturer |
| C-000730 | Don't tie off to a joist, joist girder, purlin or girt unless a qualified person has approved it in writing. Don't use purlins as a walkway. | OSHA requirement: 1926.757(a)(9), 1926.758(g), (h) |
| C-000731 | Carry steel centered and low on the forks, within what the machine can handle at that reach. Go slow on firm ground, stay back from edges, and don't turn with the load up. Use the seat belt as the manufacturer requires. | OSHA requirement for rated capacity: 1926.602(c)(1)(i). Manufacturer; best practice for the rest |

## 4. What each line brings on these steps when picked alone

"Old" is a control from the old library. "Today's" means what the line brings in v1.5.0-p1 on a step that shows it, such as "Set steel with crane". A step that shows nothing today gets the same set. No line in this table comes up empty.

| Short name | Line | Controls |
|---|---|---|
| Roll | H-SE-001 | §2 |
| Loose deck | H-SE-002 | §2 |
| Collapse | H-BT-013 | C-000722 *(columns, base plates and metal buildings)*; C-000729 *(rigid frames and metal buildings)*; C-000724 *(joists and bridging)*; C-000725 *(bundles, deck and joists)*; C-000517 *(trusses)*; C-000037 *(lintels and platforms)*; C-000723 *(not on base plates, deck, lintels or platforms)*; C-000031 *(everywhere but base plates, deck, lintels and platforms)*; C-000032. No trench controls |
| Load | H-BT-014 | Erection steps: C-000545; C-000035; C-000036; C-000464. Yard steps: C-000033; C-000458; C-000464. With a forklift or telehandler named, also C-000499 and C-000547, first. Named crane or lifting gear: today's, apart from the wordings C-000545 replaces *(B-3)*. C-000519 and C-000533 stay under their approved mine site conditions |
| Release | H-BT-015 | C-000722, C-000729 or C-000724 *(as Collapse)*; C-000725 *(landing deck, joist or bridging bundles)*; C-000037 *(erection steps)*; C-000472 *(yard steps and bundles)*; C-000473; C-000474 |
| Landing | H-RH-018 | C-000471; C-000470; C-000545 *(erection steps)*; C-000033 *(yard steps)*; C-000473. Named crane: today's *(B-3)* |
| Between | H-BT-012 | Erection steps: C-000029; C-000030. Yard steps: C-000726; old "Keep body parts out of all crush zones" |
| Fitting | H-BT-001 | C-000002; C-000003; C-000376 |
| Joint | H-BT-031 | Bolted: C-000080; C-000028; C-000027; C-000255. Welded: today's. No fire extinguisher unless the step names hot work |
| Double | H-BT-016 | C-000038; C-000105 |
| Tension | H-RH-023 | C-000460; C-000473 |
| Fall | H-BT-017 | C-000039; C-000613; C-000730 *(joists, girts and purlins)*; C-000042; C-000043; C-000044; then any other control it brings today |
| Edge | H-FP-001 | C-000039; C-000557; C-000556 and C-000555 *(deck)*; C-000621 *(deck)*; C-000730 *(joists, girts and purlins)*; C-000042; C-000043; C-000044; C-000108; C-000609; C-000601 |
| Opening | H-FP-003 | C-000556; C-000555; C-000551; C-000552; C-000553; C-000039; C-000042; C-000043; C-000044 |
| Cable | H-FP-004 | C-000559; C-000039; C-000558 *(perimeter cable)*; C-000569 *(static lines)*; C-000561; C-000042; C-000043; C-000044; C-000047. The new line is not an anchor until it is finished and approved. C-000559, C-000042 and C-000569 carry this: tied off before the first line goes in, to an approved anchor |
| Gear | H-FP-005 | C-000043; C-000564; C-000565; C-000042; C-000561; C-000568; C-000569; C-000566; C-000570; C-000571 |
| Drop | H-BT-018 | C-000047; C-000108; C-000045 *(not on deck steps)*; C-000046; C-000609 *(deck steps)* |
| Wind | H-RH-046 | Today's |
| Cuts | H-BT-002 | Today's, without the six cutting tool controls unless the step cuts |
| Strain | "Strains and sprains from improper lifting" | C-000655 |
| Trips | "Slip and trip from material in path" | C-000728 *(studs)*; old "Keep all walkways and access routes clear of debris, cords, and materials"; old "Wear proper slip-resistant footwear for conditions"; old "Maintain adequate lighting in all work areas" |
| Truck | H-FP-020 | Today's: C-000610; C-000611; C-000612 |
| Equipment | "Struck-by from equipment" | Today's seven vehicle controls |
| Tip | "Tip-over" on a forklift or telehandler | C-000731; C-000423; C-000448; C-000452 |
| Stud weld | H-HW-001; H-HW-009; H-HW-011; H-HW-006 | Today's on "Weld shear studs" |
| Pins | H-DF-027; H-DF-028; H-DF-029; H-DF-030; H-DF-031 | Today's on "Shoot down deck with Hilti" |
| Paint | "Chemical exposure from coating materials" | Old "Review SDS before handling any chemical or process material"; old "Provide adequate ventilation — forced air if in enclosed space"; old "Wear chemical-resistant gloves appropriate for the chemical"; old "Wear eye and face protection for splash or mist exposure"; old "Use correct respiratory protection as specified in SDS or site plan" |
| Paint fire | "Flammable vapor and fire hazard" | Old "Control all ignition sources if working with flammable chemicals"; old "Provide adequate ventilation — forced air if in enclosed space"; old "Maintain charged fire extinguisher in the work area at all times"; old "Review SDS before handling any chemical or process material" |
| *(an older JSA may still hold these two)* | "Struck-by from overhead steel"; "Overhead work exposure" | On the steps in §5: C-000047; C-000108; C-000046; and on erection steps C-000545 |

## 5. What the steps show

"CF" means Confirm first: the app shows the line as possible, with a short note that states its own condition.

| Condition | Note the crew sees |
|---|---|
| hoist | only if you hoist it |
| hook | only if the piece is still on the hook |
| height | only if you work off the ground |
| machine | only if equipment is working nearby |
| windy | only if it is windy |
| shared | only if two members share the same bolts |
| tension | only if you pull a cable or come-along tight |

### Part A — steps that show nothing today

| # | Step | Shows |
|---|---|---|
| 1 to 6 | Shake out steel; Sort steel; Stage steel; Stack steel; Lay out steel; Move steel | Roll; Between; Cuts; Strain; Trips; Load and Release (CF, hoist); Equipment (CF, machine) |
| 7, 8 | Set base plates; Level base plates | Collapse; Between; Fitting; Cuts; Strain; Load (CF, hoist) |
| 9 | Install guy wires | Collapse; Tension; Fitting; Cuts; Trips; Fall and Drop (CF, height) |
| 10 | Plumb up building | Collapse; Between; Fitting; Cuts; Trips; Tension (CF, tension); Fall and Drop (CF, height) |
| 11 | Rack steel | Between; Fitting; Cuts; Strain; Collapse (CF, only if you are pulling the frame plumb); Roll (CF, only if you are putting steel on racks); Load (CF, hoist); Fall and Drop (CF, height) |
| 12 | Install cross bracing | Collapse; Between; Fitting; Joint; Cuts; Load and Release (CF, hoist); Tension (CF, tension); Fall and Drop (CF, height) |
| 13 | Make connections | Between; Collapse; Fitting; Joint; Cuts; Load and Release (CF, hook); Double (CF, shared); Fall and Drop (CF, height) |
| 14 | Make double connection | As 13, with Double definite and first |
| 15, 16, 17 | Install moment frame; Erect metal building; Set rigid frames | Load; Release; Collapse; Fall; Between; Landing; Drop; Fitting; Cuts; Wind (CF, windy) |
| 18, 19, 20 | Install girts; Install sag rods; Install eave strut | Collapse; Between; Fitting; Joint; Cuts; Load and Release (CF, hoist; not on sag rods); Double (CF, shared; not on sag rods); Fall and Drop (CF, height); Wind (CF, windy; not on sag rods) |
| 21 | Land deck bundles | Load; Release; Collapse; Roll; Loose deck; Landing; Cuts; Edge and Drop (CF, height); Opening (CF, only if there are openings in the deck or floor); Wind (CF, windy); Equipment (CF, machine) |
| 22 | Spread deck | Edge; Opening; Loose deck; Collapse; Drop; Cuts; Strain; Trips; Load (CF, hoist) |
| 23, 24 | Install pour stop; Install edge angle | Edge; Drop; Fitting; Cuts; Strain; Opening (CF, as 21); Load (CF, hoist) |
| 25 | Shoot studs | Trips; Cuts; Stud weld (CF, only if you weld the studs); Pins (CF, only if you use a powder-actuated tool); Edge and Drop (CF, height) |
| 26, 27 | Install lintels; Install platform | Collapse; Between; Fitting; Cuts; Strain; Load and Release (CF, hoist); Fall and Drop (CF, height); on 27, Joint, and Opening (CF, as 21) |
| 28 | Install static lines | Cable; Gear; Drop; Fitting; Cuts; Tension (CF, tension) |
| 29, 30 | Detail steel; Punch list steel | Trips; Cuts; Fitting (CF, only if you fix or replace a connection); Fall and Drop (CF, height) |
| 31 | Touch up steel | Paint; Trips; Paint fire (CF, only if the paint or solvent can burn); Fall and Drop (CF, height) |

### Part B — steps that show something today

| # | Step | Shows |
|---|---|---|
| 32 | Unload steel; Unload steel from truck | Roll; Between; Cuts; Strain; Trips; Truck (CF, only if you climb on the truck; definite when the step says "on truck", "on trailer" or "truck bed"); Load and Release (CF, hoist); Equipment (CF, machine) |
| 33 | Unload steel with crane | As 32, with Load and Release definite, and the approved crane lines |
| 34 | Unload steel with forklift, or with telehandler | As 32, with today's nine equipment lines definite, and Load (CF, only if the load hangs from the machine) |
| 35 | Erect columns; Set columns; Stand columns | Load; Release; Collapse; Fall; Edge; Between; Landing; Drop; Cuts; Wind (CF, windy) |
| 36 | Plumb columns | Collapse; Fall; Edge; Between; Drop; Fitting; Cuts; Tension (CF, tension) |
| 37 | Plumb and align steel; Plumb steel | Collapse; Fall; Between; Fitting; Cuts; Tension (CF, tension); Drop (CF, height) |
| 38 | Guy columns; Install temporary bracing | Collapse; Edge; Between; Drop; Fitting; Cuts; Tension (definite on guying, CF on bracing); Load (CF, hoist); Fall (CF, height) |
| 39 | Remove temporary bracing | Collapse; Between; Edge; Drop; Fitting; Cuts; Tension (CF, tension); Load (CF, hoist); Fall (CF, height) |
| 40, 41 | Set beams; Install beams; Connect beams; Erect steel; Hang iron; Set iron; Set girders; Connect steel | Load; Release; Fall; Edge *(where it shows today)*; Collapse; Between; Landing; Drop; Cuts; Joint *(on the "connect" steps)*; Double (CF, shared); Wind (CF, windy) |
| 42 | Connect beams with crane; Erect columns with crane; Set steel with crane | As 40 or 35, and the approved crane lines |
| 43 | Set joists; Set bar joists; Set joist girders | Load; Release; Collapse; Fall; Edge; Between; Landing; Drop; Cuts; Wind (CF, windy) |
| 44 | Land joist bundles; Spread joists | Collapse; Roll; Fall; Edge; Between; Drop; Cuts; Load, Release and Landing (definite on landing; on spreading, Load and Release CF, hoist) |
| 45 | Install bridging; Install joist bridging | Collapse; Fall; Edge; Drop; Fitting; Joint; Cuts; Load (CF, hoist) |
| 46 | Set trusses; Erect trusses; Set roof trusses | Load; Release; Collapse; Fall; Between; Landing; Drop; Cuts; Wind (CF, windy) |
| 46 | Assemble trusses on ground | Roll; Between; Fitting; Joint; Cuts; Strain; Load (CF, hoist) |
| 47 | Install metal decking; Lay deck; Install roof deck; Screw down decking | Edge; Drop; Loose deck; Opening; Collapse; Cuts; Strain; Trips; Load (CF, hoist) |
| 48 | Shoot down decking | As 47, and Pins (CF, only if you use a powder-actuated tool) |
| 49 | Install shear studs; Install shear connectors | Edge; Drop; Trips; Cuts; Stud weld (CF, only if you weld the studs) |
| 50 | Install purlins; Install canopy steel; Install misc steel | Fall; Collapse; Between; Fitting; Joint; Cuts; Load and Release (CF, hoist); Drop (CF, height); Double (CF, shared); Wind (CF, windy) |
| 51 | Install flange braces | As 12 |
| 52 | Install crane rail | Between; Fitting; Joint; Cuts; Strain; Load (CF, hoist); Collapse and Release (CF, only if the rail isn't secured yet); Fall and Drop (CF, height) |
| 53 | Install perimeter cable; Install safety cable | Cable; Edge; Drop; Fitting; Cuts; Tension (CF, tension) |
| 54 | Bolt up steel; Bolt up connections | Today's lines. Collapse and Joint bring the controls in §4 |

**The approved crane lines** are the ones "Set steel with crane" shows today: H-RH-002, 003, 006, 007, 011, 016, 018, 020, 029, 030, 032, 035, 038, 041, 042, 044, 046 and 050.

**Words that change a step:**

- "At ground level", "on ground" or "on the ground" takes off Fall and Edge, the lines about the worker's own height. It takes off Drop and Opening only when they would be Confirm first. **Drop stays on the setting and connecting steps** (15 to 17, 35, 40 to 43, 46), because the steel and the connectors can be above the ground crew. An edge, hole, opening or overhead work named in the step always shows its line.
- "By hand" takes off Load, Release and Equipment only where they would be Confirm first. "Hand-guide beam with crane", "Move steel by hand near forklift" and a step that names a load being hoisted keep them, definite.
- "By hand" with a crane named only as nearby ("near", "beside", "under"): Equipment and what that crane can do to people around it are definite (H-RH-002, H-RH-020, H-RH-029, H-RH-038, H-RH-042 and H-RH-044). Load is CF, only if the crane has a load in the air near you. Release, Landing and the lines about rigging your own lift come off. "Move steel with crane" and "Move steel near crane" keep the full set *(B-5)*.
- "On forks" ("Unload steel on forks", "Move steel on forks") takes off Load and Release on the yard and unloading steps. "With forklift" keeps them as CF, and a named sling, hoist or crane keeps them definite *(B-4)*.
- "Truck bed", "on truck", "on trailer", "wind" or "windy" makes Truck or Wind definite on any step in §5.
- "With crane" on any step in §5 makes Load, Release and Landing definite and brings the approved crane lines. "With forklift" or "with telehandler" brings today's nine equipment lines.
- "Metal building" or "rigid frame" brings C-000729. "Ride columns", "ride steel" and "ride beams" read like columns, steel and beams.
- "Weld" keeps today's welding lines. "Hilti" or "powder-actuated" brings the full pin set, as today. "Stud gun" or "weld" makes Stud weld definite on 25 and 49.
- "Lighting", "stage", "show", "audio", "video", "scenic" or "set piece" with a truss keeps today's stage show lines.

**The same reading covers:**

| Reads as step | Other ways a crew writes it |
|---|---|
| 1 | "Shake out iron", "Shakeout", "Shake out beams", "Shake out joists", "Shake out decking" |
| 3, 6 | "Stage beams", "Move bundles", "Land bundles" (as 21 when deck is named) |
| 7, 8 | "Shim base plates", "Install leveling nuts" |
| 9 | "Tighten guy wires" |
| 10 | "Plumb building", "Rack building" |
| 12 | "Install X bracing", "Install cable bracing" and "Install rod bracing" (Tension definite), "Install kickers" |
| 13 | "Connecting", "Connect iron" (as 41) |
| 17 | "Erect rigid frames", "Stand frames" |
| 18 | "Hang girts" |
| 24 | "Install rake angle", "Install relief angle" |
| 26 | "Install hanger rods" |
| 32 | "Offload steel", "Receive steel delivery" (today's lifting lines stay), "Unload beams", "Unload columns", "Unload joists", "Unload decking" (E-16) |
| 41 | "Steel erection", "Erect structural steel", "Work on steel" |
| 47 | "Install decking", "Install deck", "Install floor deck", "Decking", "Land decking" (as 21) |

## 6. What comes off, and what does not change

**Lines that come off, only on the steps in §5:**

| Line today | Comes off | Why, and what covers it |
|---|---|---|
| "Struck-by from overhead steel"; "Overhead work exposure" | Every step in §5 | Load covers hoisted steel. Drop covers tools and material from above |
| "Crush hazard from dropped material"; "Struck-by from shifting material"; "Pinch points from material handling"; "Hand injury"; "Poor body mechanics"; and on "Unload beams", "Unload columns", "Unload joists" and "Unload decking", the edge fall and dropped tools lines (E-16) | 32 to 34 | Roll, Between, Cuts and Strain say the same thing about steel, and bring controls that fit. The edge and dropped tools lines stay when the step names a roof, floor, edge or overhead work |
| The nine old crane lines | 33, 42, 52, and any step in §5 that names a crane | The approved crane lines. On 52 the crane is the thing being built |
| "Dropped load" | "Set steel with crane" and the like | H-RH-002 |
| Nine demolition lines | 39 | Nothing is being demolished |
| Nine stage show lines | 46 | It is a building truss |
| Eight process pipe lines | 51 | The flange is on a beam |

**Controls that come off:**

- **Trench controls on the collapse line (H-BT-013).** The eight old excavation controls come off this line only where the step is about structural steel: the steps in §5, and steps that cut, demolish or remove steel, beams, columns, joists, girders, deck, bracing or steel stairs, such as "Demo steel beams", "Torch cut beam", "Cut joist" and "Cut steel" *(B-1)*. Every other step that shows the line keeps what it brings today. A step that also names digging, a trench, an excavation or a footing keeps them.
- **The fire extinguisher on Joint (H-BT-031)** when the step only bolts.
- **The cutting tool controls on Cuts (H-BT-002)** when the only cutting word is "shear" in "shear stud" or "shear connector".

**These do not change:**

- Every "Demo", "Dismantle" and "Remove" step except step 39, apart from the trench controls.
- "Torque bolts", "Tighten anchor bolts", "Set anchor bolts", "Cut steel" (apart from its trench controls, B-1), "Cut deck openings", "Cover floor openings", "Install stairs", "Install handrail", "Install grating", "Install ladders" and "Paint steel".
- Rebar, rebar columns and cages, column and deck forms, concrete columns and beams, precast, wood and glulam beams, joists and trusses with "wood" named, joist hangers, composite and pool decks, metal studs, metal roofing, steel pipe, steel doors, tanks, and steel plate over a trench.
- "Set steel on dunnage", "Climb column", "Walk steel", "Work from beams", "Install ride track", "Hang lighting truss", "Rig stage truss" and "Bolt up flange".

## 7. Checks for the build

The 54 steps, the wordings under them, every line in §4 picked alone, every step named under "These do not change" against v1.5.0-p1 (lines, notes and controls), plus these pairs, and nothing else unless an ordinary step fails:

| Shows the hazard or control | Does not |
|---|---|
| Shake out steel (Roll, definite) | Shake out steel (Load, definite; it shows as CF) |
| Shake out steel (Load, CF) | Sort steel by hand (Load) |
| Unload steel, Roll alone (C-000726) | Unload materials (Roll; unchanged) |
| Unload steel with crane (H-RH-044, definite) | Unload steel with crane ("Power line contact") |
| Unload steel with forklift, tip alone (C-000731) | Drive forklift, tip alone (any control; none, as today) |
| Unload steel with forklift, load alone (C-000499, C-000547) | Set beams, load alone (C-000547) |
| Unload steel with slings on forklift (H-RH-066; alone brings C-000547) | Unload steel with forklift (Load, definite; it shows as CF) |
| Erect columns, collapse alone (C-000722) | Set beams, collapse alone (C-000722) |
| Erect columns, release alone (C-000722, C-000037) | Level base plates (Release) |
| Set beams (Load and Release, definite) | Bolt up steel (Load; unchanged) |
| Bolt up steel, collapse alone (C-000031, C-000723) | Bolt up steel, collapse alone (any trench control) |
| Bolt up steel, joint alone (C-000080) | Bolt up steel, joint alone (the fire extinguisher) |
| Weld beam connections, joint alone (today's, with the extinguisher) | Weld beam connections (any change in its welding lines) |
| Demo steel beams (its demolition lines) | Demo steel beams, collapse alone (any trench control) |
| Dig trench, cave-in alone (the excavation controls) | Remove temporary bracing, collapse alone (the excavation controls) |
| Make double connection (Double, definite) | Make connections (Double, definite; it shows as CF) |
| Make connections (Joint) | Make pipe connections, and Make electrical connections (Joint; unchanged) |
| Set joists, collapse alone (C-000724) | Set beams, collapse alone (C-000724) |
| Set joists, fall alone (C-000730) | Set beams, fall alone (C-000730) |
| Install purlins, fall alone (C-000730) | Install canopy steel, fall alone (C-000730) |
| Land deck bundles, collapse alone (C-000725) | Set beams, collapse alone (C-000725) |
| Spread deck (Loose deck, Edge, Opening) | Stack deck on ground (Edge, Opening) |
| Install bridging, collapse alone (C-000724, C-000723) | Remove temporary bracing (the demolition lines) |
| Set trusses (Load, Collapse) | Hang lighting truss, and Rig stage truss (any change from today) |
| Set trusses (no "Pyrotechnic and fire hazard") | Set wood trusses (any change from today) |
| Install flange braces (Collapse, Joint) | Bolt up flange (any change from today) |
| Install crane rail (Fitting, Between) | Install crane rail (H-RH-020, or any old crane line) |
| Set crane rail with crane (today's approved crane lines, with Between and Fitting) | Set crane rail with crane ("Dropped load") |
| Install shear studs, cuts alone (C-000004) | Install shear studs, cuts alone (the cutting tool controls) |
| Cut steel with shears, cuts alone (today's) | Install shear studs (Stud weld, definite; it shows as CF) |
| Shoot studs with stud gun (Stud weld, definite) | Shoot studs with stud gun (Pins) |
| Shoot down decking (Pins, CF) | Screw down decking (Pins) |
| Shoot down decking with Hilti (today's full pin set) | Shoot down decking with Hilti (Stud weld) |
| Install perimeter cable (Cable, Edge) | Install perimeter cable ("Overhead work exposure") |
| Install guy wires (Tension, definite) | Install electrical wire (Tension; unchanged) |
| Install girts from lift (today's lift lines; alone brings C-000040) | Install girts at ground level (Fall) |
| Rack steel (Collapse and Roll, CF) | Set conduit rack (Collapse, Roll; unchanged) |
| Touch up steel (Paint) | Touch up steel (any hot work or confined space line) |
| Erect metal building, collapse alone (C-000722, C-000729) | Set beams, collapse alone (C-000729) |
| Erect ride columns (as Erect columns) | Install ride track (any change from today) |
| Set steel with crane (Collapse, Between) | Set steel plate over trench (any change from today) |
| Set beams, load alone (C-000545) | Shake out steel, load alone (C-000545; it brings C-000033) |
| Set beams, landing alone (C-000545, C-000471) | Unload steel with crane, landing alone (C-000545 as the only stay-clear control; it also brings C-000033 or today's crane controls) |
| Hand-guide beam with crane at ground level (Load, Landing and Drop, definite) | Hand-guide beam with crane at ground level (Fall) |
| Set beams at ground level (Drop, definite) | Set beams at ground level (Fall, Edge) |
| Move steel by hand near forklift (Equipment, definite) | Move steel by hand (Equipment, Load) |
| Unload steel from truck (Truck, CF) | Unload steel from truck (Truck, definite) |
| Unhook steel on truck bed (Truck, definite) | Shake out steel (Truck) |
| Unload decking to roof (Edge) | Unload decking (Edge) |
| Land deck bundles, collapse and release each alone (C-000725) | Unload joists (Collapse) |
| Land joist bundles, release alone (C-000725, C-000724) | Spread deck, release (the line does not show) |
| Connect beams, and Connect steel (Joint, definite) | Set beams (Joint) |
| Connect beams with crane, joint alone (C-000080) | Connect beams with crane, joint alone (the fire extinguisher) |
| Install crane rail (Collapse and Release, CF) | Install crane rail (Collapse, definite) |
| Shoot studs (H-DF-030 and H-DF-031, CF) | Shoot studs with stud gun (H-DF-030) |
| Shoot down decking, misfire alone (C-000365, C-000366) | Screw down decking (H-DF-030) |
| Erect metal building, fall alone (C-000039, C-000042, C-000043, C-000044, C-000613) | Erect metal building, fall alone (nothing) |
| Install static lines, cable alone (C-000559, C-000569, C-000042) | Install static lines, gear alone (nothing) |
| Spread deck, edge alone (C-000556, C-000555, C-000039) | Spread deck, edge alone (C-000613) |
| Plumb columns, collapse alone (C-000723, C-000031) | Level base plates, collapse alone (C-000031) |
| Shake out steel and cut bands, roll alone (C-000054, C-000055) | Stack steel, roll alone (C-000054) |
| Demo steel beams near excavation, collapse alone (the excavation controls) | Set rebar cage, collapse alone (any change from today) |

## 8. Still open

- **P13-U1:** 1926.751, 1926.761 and the Subpart R appendices, the Steel Joist Institute and Steel Deck Institute manuals, AISC 303 and the AISC erection guides, ANSI/ASSP A10.13, AWS D1.1, metal building manuals, the BCSI truss bracing guide and forklift manuals have not been read. No control cites them. The OSHA text was read through a tool that returns summaries, so check exact wording before relying on it.
- **P13-U2:** outside this package. "Struck-by from overhead steel" and "Overhead work exposure" still show with no controls, or with vehicle controls, on steps not in §5, such as "Pour concrete columns", "Set steel tank" and "Set precast beams". "Cut bands on steel bundles" shows hot work lines. "Remove beams", "Remove columns" and "Dismantle steel" keep the demolition lines. "Set wood trusses" keeps the stage show lines, which are wrong for it too; carpentry is not in this package.
- "Tip-over" gets controls here only where a steel step names a forklift or telehandler. The rest waits for the heavy equipment package.
