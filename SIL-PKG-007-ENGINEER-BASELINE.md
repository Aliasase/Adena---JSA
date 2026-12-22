> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 007, Formwork. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 007 — Formwork: Engineer Baseline

**Prepared:** December 22, 2026 · **App checked:** v1.4.4-p1 (`98c2820`)
**Scope:** On December 22, 2026, after Package 006, the Product Owner said: "Continue, you do not need to ask just grab the next one". Formwork was the first gap on the Engineer's list. The baseline roles hold: the Architect drafts, the Engineer reviews and builds.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

## 2. What the app shows today on 30 ordinary formwork steps

| # | Step | Today |
|---|---|---|
| 1 | Set wall forms | Nothing |
| 2 | Brace wall forms | Nothing |
| 3 | Plumb and align wall forms | Nothing |
| 4 | Install form ties | Nothing |
| 5 | Set wall forms with crane | Crane and rigging lines fit, including H-BT-015 for a load tipping when released. Nothing for formwork |
| 6 | Set column forms | Wrong: structural steel lines (overhead steel, leading edge) |
| 7 | Set footing forms | Trench lines fit. Concrete pump hose, wet cement, silica and jackhammer lines are wrong |
| 8 | Set edge forms | Nothing |
| 9 | Install slab edge forms | Edge fall line fits an elevated slab. Pump hose, wet cement, silica and jackhammer lines are wrong |
| 10 | Drive form stakes | Nothing |
| 11 | Install shoring | Trench lines only. The step could mean a trench or a deck |
| 12 | Install shoring under deck | Wrong: trench cave-in lines. Nothing on the shoring |
| 13 | Set shores under beam | Wrong: structural steel lines. Nothing on the shoring |
| 14 | Install deck forms | Edge fall and dropped object lines fit. Nothing on the deck or shoring giving way |
| 15 | Set stringers and joists | Fall and dropped object lines fit. Structural steel lines are wrong |
| 16 | Lay plywood on deck forms | Nothing |
| 17 | Install reshores | Nothing. "Set reshoring" shows trench lines |
| 18 | Strip wall forms | Nothing |
| 19 | Strip column forms | Wrong: structural steel lines. Nothing on the form coming loose |
| 20 | Strip deck forms | Nothing |
| 21 | Remove forms | Wrong: demolition lines (lead or asbestos, hidden utilities) |
| 22 | Remove shoring | Wrong for a deck: trench lines and demolition lines together |
| 23 | Pull nails from form lumber | Handling lines fit. Nothing on the nails |
| 24 | Clean and stack forms | Nothing |
| 25 | Carry form panels | Handling lines fit. Electrical shock and arc flash lines are wrong ("panels") |
| 26 | Oil forms | Chemical lines, more than the work needs. "Apply form release" shows nothing |
| 27 | Cut plywood for forms | Saw, dust and noise lines fit |
| 28 | Watch forms during pour | Nothing |
| 29 | Place concrete in wall forms | Most pour lines fit. Jackhammer vibration is wrong. Nothing on the form failing |
| 30 | Strip forms from scaffold | Scaffold lines fit. Nothing on the form coming loose |

Twelve of the 30 show nothing. None shows a line written for forms or shoring collapsing. "Install blockouts" is also wrong: it shows electrical lines.

## 3. Gaps for the Architect to consider

1. Wall or column forms tipping over before they are braced, or when the crane releases them.
2. Shoring or a deck form giving way: missing braces, poor footing, or material stacked on it too early.
3. Forms failing during the pour, with people beside or under them.
4. Forms, shores or plywood falling on the people stripping them, or coming loose all at once.
5. Forms or shores coming out before the concrete can carry itself.
6. Falls from the face of wall forms, and from open deck edges and unsecured plywood while a deck is being formed or stripped.
7. Stepping on or getting cut by nails, stakes and tie ends.
8. Hands caught between panels, and strain from handling panels and lumber.

## 4. Approved records to reuse before adding new ones

| Exposure | Record |
|---|---|
| Instability or collapse | H-BT-013. C-000031 (leave bracing in place) fits forms. Its rebar controls C-000641 and C-000642 name cages and don't fit as written |
| Form or load moving when the crane releases it | H-BT-015 with C-000472 |
| Crane, rigging and fall zone | H-RH records with C-000457, C-000471, C-000512 |
| Slings and forks (Product Owner rule) | C-000547 |
| Fall from height | H-BT-017 and H-FP-001 with C-000039 (P-000003), C-000042, C-000044, C-000557 |
| Climbing the forms | H-FP-009 with C-000586, which already says never climb formwork |
| Dropped tools and material | H-BT-018 with C-000047, C-000609 |
| Pinch points between panels | H-BT-001 with C-000376 |
| Eye protection when stripping | C-000054 |
| Nail guns | H-DF-028, H-DF-029, H-DF-032 |
| Wet cement and splash during a pour | H-DF-022 |
| Exposed rebar or dowels beside the forms, when the step names them | H-RB-001 with C-000631 |
| Ladder, scaffold and lift access | H-FP records |

H-BT-002 names sharp metal, so it does not describe nails in lumber. H-RB-006 names bars, so it does not describe handling panels.

Next available control: **C-000645**. Policy register: P-000001 to P-000010. The hazard prefix H-FW is unused.

## 5. References read by the Engineer, December 22, 2026

Read on osha.gov, elcosh.org and worksafebc.com through a tool that returns extracts, not the full page. Check the exact text before relying on it.

### OSHA requirements

| Rule | What it says |
|---|---|
| 1926.703(a)(1) | Formwork must be designed, fabricated, erected, supported, braced and maintained to carry the vertical and lateral loads that can reasonably be expected, without failure |
| 1926.703(b)(1) to (b)(4) | Shoring equipment is inspected before erection, and again immediately before, during and immediately after the pour. Damaged equipment is not used, and shoring found weakened after erection is reinforced immediately |
| 1926.703(b)(5), (b)(6) | Sills must be sound and rigid. Base plates, shore heads and screws must be in firm contact and secured where necessary |
| 1926.703(b)(10) | Reshoring goes in as the original forms and shores come out, whenever the concrete has to carry more than it can hold |
| 1926.703(e)(1) | Forms and shores, other than for slabs on grade and slip forms, stay in until the employer determines the concrete is strong enough, by the plans' conditions or by testing |
| 1926.703(e)(2) | Reshoring stays in until the concrete it supports is strong enough |
| 1926.701(a) | No construction loads on a concrete structure unless the employer determines, from someone qualified in structural design, that it can carry them |
| 1926.501(b)(5) | Fall protection at 6 feet or more on the face of formwork: personal fall arrest, safety nets or positioning devices |
| 1926.501(b)(1), (b)(2) | Fall protection at 6 feet or more at open sides and at a leading edge under construction |
| 1926.25(a) | Form and scrap lumber with protruding nails is kept cleared from work areas, passageways and stairs |

### Company policy

P-000003 requires fall protection at 6 feet, or lower where required. It matches the OSHA height for work on the face of formwork.

### Incident reports

- **New York, December 2013 (NY FACE).** Buttress formwork collapsed during a pour and killed two workers. Specified braces were never installed, anchors were changed without the engineer's approval, and the form was seen moving during the pour.
- **British Columbia, published December 2010 (WorkSafeBC).** A wall form just flown in and braced fell and killed a carpenter nearby. The braces were poorly attached, and a worker was climbing the walers.
- **West Palm Beach, Florida, September 2016 (OSHA report, February 2017).** Wind lifted a deck form table that was not properly anchored. It caught a worker's lifeline and the worker fell to the ground and was killed.

### Best practice, no authoritative source read

- Stay out from under and beside a form while it is being stripped, and control each panel before its last tie or brace comes off.
- Spread plywood and lumber out on a deck form instead of stacking it in one place.
- Keep people who are not needed away from the forms during a pour.

### Not verified

- ACI 347 and ANSI/ASSP A10.9 were not read.

## 6. Proposed boundary

**In:** wall, column, footing, slab edge and deck forms; shoring and reshoring for decks and beams; stripping, cleaning and moving forms; watching forms during a pour.

**Out:** shoring and formwork design, load calculations and drawings; slip forms and jump forms; trench shoring (its lines stay as they are); tilt-up and masonry wall bracing; post-tensioning. General concrete pour lines are not reopened, except where they show on a step that isn't a pour.

**Ambiguous step:** "Install shoring" and "Remove shoring" don't say trench or deck. Under the Product Owner's rule they should keep the trench lines and gain the deck shoring lines. A step that names a deck, slab, beam or reshoring should lose the trench lines.

## 7. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-007`:

1. Hazards and controls in crew wording, with reused record numbers where they fit.
2. The ordinary steps that should show each one, starting from the 30 above.
3. Wrong lines to remove from those steps.
4. A label on each control: OSHA requirement, best practice or company policy.

Please keep it no larger than Package 006 (6 new hazards, 14 new controls), and smaller if the reused records cover it.

The Engineer will save it word for word as `SIL-PKG-007.md`, check it against the live app and the registries, and send any problem back for review.
