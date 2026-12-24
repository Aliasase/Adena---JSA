> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 010, Confined Space. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 010 — Confined Space: Engineer Baseline

**Prepared:** December 24, 2026 (UTC) · **App checked:** v1.4.7-p1 (`73df756`)
**Scope:** On December 24, 2026 (01:28 UTC), after Package 009, the Product Owner picked "Confined space" from four gaps. The question described it this way: "the right hazards show, but rescue, access and entrapment bring up no controls when picked alone." That is **Part A**. The mapping also found wrong and missing lines on confined space steps. That is **Part B**. **Update, December 24, 2026 (01:35 UTC):** asked whether to add both, he said "Yes, add both". Part B is in scope; see `SIL-PKG-010-RECONCILED.md`. The baseline roles hold: the Architect drafts, the Engineer reviews and builds. His pick does not authorize a merge or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Permit forms, space classification paperwork, meter calibration, rescue team evaluation and training programs stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

## 2. What the app shows today on 36 ordinary steps

"Entry lines" means the eight lines of the old Confined Space group plus heat stress (H-HW-021). "Vessel lines" means the nine lines of the old Vessels group. "Mining lines" means haul road, rock face, blast flyrock, crusher, berm and similar.

| # | Step | Today |
|---|---|---|
| 1 | Confined space entry | Entry lines |
| 2 | Enter manhole | Entry lines |
| 3 | Enter vault | Entry lines |
| 4 | Enter tank | Entry and vessel lines, 18 in all, several saying the same thing twice |
| 5 | Enter vessel | Same as step 4 |
| 6 | Clean tank | Entry lines |
| 7 | Inspect inside of tank | Entry lines |
| 8 | Remove sludge from tank | Entry lines. Wrong: nine demolition lines, because of "remove" |
| 9 | Sandblast tank | Entry lines. Wrong: nine mining lines, because of "blast" |
| 10 | Paint inside tank | Entry and painting lines |
| 11 | Weld inside tank | Entry and hot work lines |
| 12 | Grind inside tank | Entry and grinding lines |
| 13 | Repair agitator in tank | Entry, vessel and maintenance lines |
| 14 | Pull cable in manhole | Entry and material handling lines |
| 15 | Pump water out of manhole | Entry and pump lines |
| 16 | Enter hopper | Chute, hopper and bin lines |
| 17 | Shovel material out of hopper | Same as step 16 |
| 18 | Enter silo | Nothing |
| 19 | Enter sump | Nothing |
| 20 | Enter lift station | Nothing |
| 21 | Work in crawl space | Nothing |
| 22 | Work inside duct | Nothing |
| 23 | Work inside box girder | Nothing |
| 24 | Work in elevator pit | Entry lines. Wrong: nine mining lines, because of "pit" |
| 25 | Install ride equipment in pit | Same as step 24 |
| 26 | Remove manhole cover | Entry lines. Wrong: nine demolition lines. Nothing on falling into the open hole |
| 27 | Open manway | Vessel lines |
| 28 | Test air before entry | Nothing |
| 29 | Set up blower at manhole | Entry lines |
| 30 | Set up tripod and winch at manhole | Entry and pulling lines. Wrong: housekeeping lines, because "tripod" contains "trip" |
| 31 | Lockout tank before entry | Entry and electrical lines |
| 32 | Blind lines before entry | Nothing |
| 33 | Attendant at confined space | Entry lines |
| 34 | Close out confined space permit | Entry lines |
| 35 | Set tank | Entry lines, though setting a tank may put nobody inside |
| 36 | Install manhole | Same as step 35 |

Eight of the 36 show nothing. Five show mining or demolition lines. "Hole watch", "Work inside boiler", "Work in wet well" and "Enter culvert" also show nothing.

# Part A — Lines that bring no controls

## 3. What happens when one line is picked alone

| Old line | Seen on | Controls when picked alone |
|---|---|---|
| Rescue difficulty | Every step with entry lines | None |
| Limited access and egress | Every step with entry lines | None |
| Engulfment from bulk material | Every step with entry lines | None |
| Entrapment from converging walls | Every step with entry lines | None |
| Engulfment from residual process material | Steps 4, 5, 13, 27 | None |
| Stored pressure or thermal energy | Steps 4, 5, 13, 27 | None |
| Engulfment from material flow if chute or bin is not isolated | Steps 16, 17 | None |
| Stored material above that could release during entry | Steps 16, 17 | None |
| Poor access and egress in confined chute areas | Steps 16, 17 | None |
| Heat from process material | Steps 16, 17 | None |
| Flammable atmosphere / ignition risk | Every step with entry lines | One: keep a charged fire extinguisher in the area. Nothing on testing the air, ventilating or keeping ignition sources out |
| Toxic / hazardous atmosphere (H2S, CO, ammonia, methane) | Every step with entry lines | Air monitoring, ventilation and chemical handling lines. Nothing on an attendant, getting out when the alarm sounds, or rescue |

The first four are on 25 of the 36 steps. The two atmosphere lines do bring controls, but the Engineer suggests the Architect look at them with the rest: a crew that picks only "Flammable atmosphere" is told about a fire extinguisher and nothing else.

"Oxygen deficiency or enrichment", "Communication failure in confined space" and "Rescue difficulty in permit-required confined space" each bring the full old set of nine controls, listed in §5.

**Cause.** The same fault as the trench lines in Package 009. The old library matches controls to words in the hazard line. The confined space controls look for "confined space", "permit space", "vessel", "tank", "pit", "manhole", "limited egress", "oxygen deficiency" or "toxic atmosphere". The first four lines have none of those words.

**Not in this package.** On some of these steps, lines from other trades also bring no control alone: "Strains and sprains from improper lifting", "Hand injury", "Poor body mechanics", the pump lines, "Skin irritation and sensitization", "Ventilation deficiency", "Unexpected energization" and "Improper grounding". They belong to those trades and stay in the register (P8-U2, P9-U2).

# Part B — Wrong and missing lines (added by the Product Owner)

When this was sent to the Architect, Part B was still waiting on the Product Owner. He added it on December 24, 2026 (01:35 UTC).

## 4. The gaps

1. **Spaces the app does not know.** Silo, sump, lift station, wet well, crawl space, duct, boiler, culvert, and the inside of a box girder show nothing.
2. **Getting ready to enter.** "Test air before entry", "Blind lines before entry" and "Hole watch" show nothing.
3. **Mining lines on pits.** Any "pit" reads as a mine pit, so an elevator pit or a ride pit shows haul roads and blast flyrock. This was logged as P7-U3. "Work in gravel pit" should keep them.
4. **Mining lines on tank blasting.** "Sandblast tank" reads as rock blasting. "Sandblast steel" has the same fault but is not confined space work.
5. **Demolition lines** on "Remove manhole cover" and "Remove sludge from tank".
6. **Housekeeping lines** on "Set up tripod and winch at manhole".
7. **Fall into the open manhole.** "Remove manhole cover" has no fall line. H-FP-003 with C-000551, C-000113 and C-000554 looks like it fits.

# Both parts

## 5. Approved records and old controls to reuse before adding new ones

**Old confined space controls** (no record number, plain text in the old library):

1. "Evaluate space and classify before entry"
2. "Test atmosphere for oxygen, combustible gases, and toxic substances before and continuously during entry"
3. "Use full confined space entry permit when required"
4. "Provide trained attendant at entry point at all times during entry"
5. "Establish and document rescue plan before anyone enters"
6. "Have rescue equipment immediately available at entry point"
7. "Maintain continuous communication with entrant"
8. "Blind and blank all inlets and outlets before entry into process equipment"
9. "Force ventilate continuously during manned entry"

| Exposure | Record |
|---|---|
| Bad air | C-000133 (test and keep monitoring), C-000134 (stop work and leave if the air becomes unsafe), C-000270 (no air-purifying respirator in low oxygen), C-000174 (ventilation) |
| Flammable air | C-000135 (no ordinary hot work in a flammable atmosphere), C-000133, C-000134 |
| Hot work in the space | H-HW-019 and H-HW-004 with C-000176, C-000177, C-000258, C-000259, C-000260. Already shown. No change proposed |
| Isolation | C-000242 ("Follow the approved isolation and energy-control procedure, and verify the safe state before work"), C-000243 (residual pressure, temperature and chemicals before opening) |
| Open manhole, hatch or manway | H-FP-003 with C-000113, C-000551, C-000552, C-000553, C-000554 |
| Ladders into the space | H-FP-007, H-FP-008 with their controls |
| Heat | H-HW-021 with its controls. Already shown |

C-000572 and C-000573 are worded for a worker hanging in a harness after a fall. C-000176 only says to follow the procedure, which gives a crew little for a rescue line. The Engineer found no approved control on not going in after someone, on a retrieval line and harness, or on engulfment.

Next available control: **C-000683**. Policy register: P-000001 to P-000010. The hazard prefix H-CS is unused.

## 6. References read by the Engineer, December 24, 2026

Read through a tool that returns extracts, not the full page. Some copies were stored earlier, the oldest from October 2026. Check the exact text before relying on it.

### OSHA requirements (construction, 29 CFR 1926 Subpart AA)

| Rule | What it says |
|---|---|
| 1926.1201(a) note | Lists places where confined spaces are found, among them bins, boilers, pits (elevator, pump, valve), manholes, tanks, sewers, transformer vaults, HVAC ducts, storm drains, drilled shafts, enclosed beams, vessels, lift stations and silos |
| 1926.1201(b) | Does not apply to construction work regulated by Subpart P (excavations), Subpart S (underground construction) or Subpart Y (diving) |
| 1926.1202 | A confined space is big enough to enter bodily, has limited or restricted entry and exit, and is not designed for continuous occupancy. A permit space also has a hazard such as bad air, engulfment, or inward converging walls or a sloped floor. Entry starts when any part of the body breaks the plane of the opening |
| 1926.1203(a) | A competent person identifies the confined spaces, and which are permit spaces, before work begins |
| 1926.1203(e)(2) | **Alternate procedures only.** Make cover removal safe, guard the opening at once, test oxygen, then flammable gas, then toxics, keep forced air running until everyone is out, monitor continuously, leave at once if a hazard is found, and give a safe way in and out |
| 1926.1204(c), (d) | **Permit entry.** Isolate the space, purge or ventilate as needed, barriers against outside hazards, ladders or other safe way in and out, lighting, communication, rescue equipment |
| 1926.1204(e) | Test before entry and monitor continuously, with stated exceptions. Same test order. Early warning for engulfment hazards that can't be isolated |
| 1926.1204(f), 1926.1209 | At least one attendant outside for the whole permit entry. The attendant keeps count, stays in contact, orders people out, calls for rescue, keeps others away, and does nothing that interferes with that duty |
| 1926.1204(i) | Procedures for rescue, and for keeping unauthorized people from attempting one |
| 1926.1211(c) | Non-entry rescue is required unless retrieval equipment would add risk or not help. Harness with a retrieval line to a device or fixed point outside. A mechanical device for vertical permit spaces deeper than 5 feet |

**These duties are not all universal.** Attendant, retrieval and most of 1926.1204 apply to permit spaces. A control labeled an OSHA requirement should say so in the registry and not claim the duty for every confined space.

**Trenches and open excavations** are under Subpart P, so the Package 009 trench lines stay as they are.

### OSHA guidance

- OSHA 3788, *Confined Spaces in Construction: Pits*: a pit can be a confined space even if it is open on top. Elevator pits and sump pits are named.
- OSHA 3849, *Is 911 your Confined Space Rescue Plan?*: local emergency services can be used only if the employer has met 1926.1211, which includes checking that they are equipped and can respond in time.

### Mine sites

**30 CFR 56.16002(c)** covers entry to bins, hoppers, silos and tanks holding loose material: stop supply and discharge, lock out the equipment, wear a harness or belt with a lifeline, and have a second person tend the line. Subpart AA is an OSHA rule, and MSHA rules govern work at a mine. The Engineer did not read any other MSHA confined space rule.

### General industry

29 CFR 1910.146 was not read for this package. Maintenance work on a client's existing vessel may fall under it. The Engineer did not settle that, and crew wording doesn't need it.

### Incident data

- **Key Largo, Florida, January 16, 2017** (OSHA news release, July 18, 2017). A pipe layer went into a manhole and was overcome. A laborer went in after him, then an equipment operator went in after both. All three died. Two more employees and a volunteer firefighter were exposed to the gas during the rescue attempts. Tests afterward found lethal hydrogen sulfide and carbon monoxide. OSHA cited no purging or ventilation, no rescue equipment, no air test, no permit, and no guardrail at the opening.
- **NIOSH 86-110:** more than 60 percent of confined space deaths were would-be rescuers. The publication is from 1986.
- **Bureau of Labor Statistics, 2011 to 2018:** 1,030 deaths involving confined spaces, which this count takes to include trenches. They include 156 falls to a lower level, 126 from inhaling a harmful substance and 39 from lack of oxygen.

### Best practice, no authoritative source read

- Clear sludge and loose material from outside the space where possible.
- Break up bridged or hung-up material from above or outside, never from below.

### Not read

ANSI/ASSP Z117.1, NFPA 350, API 2015 and vessel owner procedures. No control should cite them.

## 7. Gaps for the Architect to consider, most serious first

1. Going in after someone who is down. This is what killed two of the three in Key Largo.
2. Getting an entrant out without going in: harness, retrieval line, tripod or winch set before entry.
3. Leaving at once when the alarm sounds, the air changes, the blower stops or contact is lost.
4. Engulfment: material or liquid that flows, falls or comes in while people are inside. Stop and lock out what feeds and empties the space, and stay off the material.
5. Getting in and out: ladder or other safe way, opening kept clear of hoses and cords, no more people inside than can get out.
6. Walls or floors that slope in and trap a person.
7. Flammable air: test, ventilate, and keep ignition sources out before anyone enters.
8. Pressure, heat or product left in a vessel when it is opened.

## 8. Proposed boundary

**In:** getting ready to enter, entering, working in and closing out confined spaces on construction and industrial jobs, for the steps in §2.

**Out:** classifying the space, permit forms, meter calibration and bump tests, rescue team evaluation, training, trench and tunnel work, and the hot work, painting, pump and electrical lines, which are not reopened.

**Ambiguous steps for the Architect to decide:**

- "Set tank", "Install manhole", "Set precast vault": nobody may go inside. The Engineer proposes the entry lines stay but show as Confirm first ("only if someone goes inside").
- "Work in elevator pit", "Install ride equipment in pit": the pit may or may not be a confined space. The Engineer proposes the same treatment, with the mining lines gone.
- "Entrapment from converging walls" on a manhole or a vault: it fits a hopper, bin or silo. The Engineer proposes Confirm first everywhere else.
- "Engulfment from bulk material" on a manhole: the real exposure there is water or sewage coming in. The Architect should say whether the control covers both, or the line needs its own wording for liquids.
- "Enter tank" shows two oxygen lines, two rescue lines and two engulfment lines. The Architect should say whether one of each is enough.
- "Work inside duct" and "Install duct" must stay apart. The same goes for "Work in crawl space" and "Install crawl space vapor barrier" only if the Architect sees a difference.
- "Test air before entry", "Blind lines before entry" and "Hole watch" name no space. The Engineer proposes the entry lines, because a crew writes them for nothing else.

## 9. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-010`:

1. **Part A:** controls in crew wording for each line in §3, so that every one brings something useful when picked alone. Reuse the records and old controls in §5 where they fit.
2. **Part B, as its own section:** the steps that should show the entry lines, and the wrong lines to remove.
3. A label on each control: OSHA requirement (and whether it is for permit spaces only), best practice or company policy.
4. A decision on each ambiguous step in §8.
5. Pairs of ordinary steps to test, one that should show a line and one that should not.

Please keep it about the size of Package 009 (4 new hazards, 11 new controls) or smaller. New hazards may not be needed for Part A, because the lines exist and only the controls are missing.

The Engineer will save it word for word as `SIL-PKG-010.md`, check it against the live app and the registries, and send any problem back for review.
