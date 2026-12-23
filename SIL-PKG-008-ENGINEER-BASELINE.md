> **Repository Record (AD-008 §6):** Engineer pre-package baseline for Package 008, Drill Rigs. **Not candidate safety content.** Under AD-008 §3 and GOVERNANCE.md §1 the Architect leads hazard and control development. This record gives what the live app shows today, the approved records to reuse, and the references read so far.

# SIL Package 008 — Drill Rigs: Engineer Baseline

**Prepared:** December 23, 2026 (UTC) · **App checked:** v1.4.5-p1 (`0aeb881`)
**Scope:** On December 23, 2026 (01:08 UTC), after Package 007, the Product Owner picked this package: "Drill rigs next". That opens P3-U16, which the Architect recorded on November 26, 2026 as deferred and not authorized. The baseline roles hold: the Architect drafts, the Engineer reviews and builds. His pick does not authorize a merge or a release.

## 1. Direction for this package

From the Product Owner:

- Only steps a real person would write on a JSA. No odd phrasings or invented combinations.
- Keep it small. He does not want an overbuilt tool. Reuse an approved record wherever one fits, and add a new one only for a real gap.
- The rules in `AGENTS.md` apply: one JSA per crew location, only the work being done, field level, no regulation citations in crew-facing text. Rig inspection programs and operator certification stay out of crew wording.
- When task wording is ambiguous, keep the hazards and controls rather than dropping them (decision of December 19, 2026).

Engineer's working approach, **not a Product Owner decision:** one round of wording fixes, then odd phrasings are logged in `SIL-UNRESOLVED-REGISTER.md`. An ordinary step that misses a hazard or shows a wrong one still gets fixed. He approved this rule for Package 006 only.

## 2. What the app shows today on 30 ordinary drill rig steps

"Hand drill lines" below means the Package 003 set for drills held or mounted by hand: kickback, chuck and bit contact, workpiece moving, electric shock from the tool, hand-arm vibration and similar (11 hazards, 85 controls).

| # | Step | Today |
|---|---|---|
| 1 | Unload drill rig from trailer | Trailer fall line fits. The rest is hand material handling. Nothing on the rig tipping or rolling off the ramps |
| 2 | Walk drill rig to hole location | Nothing |
| 3 | Move drill rig to next hole | Nothing |
| 4 | Set up drill rig | Nothing |
| 5 | Set mats for drill rig | Nothing |
| 6 | Raise mast | Wrong: suspended load and rigging lines. Nothing on power lines |
| 7 | Lower mast | Wrong: same as step 6 |
| 8 | Call in utility locates | Utility strike line fits. The other ten lines are for being in a trench |
| 9 | Operate drill rig | Nothing |
| 10 | Drill holes with drill rig | Nothing |
| 11 | Drill piers | Wrong: hand drill lines, plus structural collapse |
| 12 | Drill foundation holes | Wrong: hand drill lines, plus concrete pump hose, wet cement and jackhammer lines |
| 13 | Auger holes for foundations | Wrong: concrete pour lines. Nothing on the auger |
| 14 | Drill auger cast piles | Wrong: hand drill lines. "Install auger cast piles" shows nothing |
| 15 | Drill soil borings | Wrong: hand drill lines |
| 16 | Take soil samples | Nothing |
| 17 | Drill post holes with skid steer auger | Mobile equipment lines fit. Hand drill lines are wrong. Nothing written for the auger |
| 18 | Add drill rods | Wrong: hand drill lines |
| 19 | Add auger sections | Nothing. "Remove auger sections" shows demolition lines |
| 20 | Change auger | Nothing |
| 21 | Clean auger | Nothing |
| 22 | Shovel spoils away from hole | Nothing. This is the task in both entanglement deaths in §5 |
| 23 | Remove spoils | Wrong: demolition lines (lead or asbestos, hidden utilities in walls) |
| 24 | Load spoils into dump truck | Mobile equipment lines fit |
| 25 | Set casing | Nothing |
| 26 | Set rebar cage in hole | Cage tipping and crush lines fit. Nothing on the open hole. "Lower rebar cage into drilled hole" adds hand drill lines, which are wrong |
| 27 | Place concrete in drilled shaft | Most pour lines fit. Jackhammer vibration is wrong (P7-U2). "Pour drilled shafts" shows nothing |
| 28 | Cover open holes | Fits: H-FP-003 and H-FP-004 |
| 29 | Drill blast holes | Old mining lines fit in general. Nothing on rotating drill steel or the mast |
| 30 | Fuel drill rig | Chemical lines, more than the work needs. The flammable line fits |

Twelve of the 30 show nothing. None shows a line written for the rotating auger or drill rods, the rig tipping over, or the mast reaching a power line. The pattern: a step that says "drill rig" or "auger" is mostly blank, and a step that says only "drill" is read as a hand drill.

## 3. Gaps for the Architect to consider

1. Caught in the rotating auger, drill rods or drive head, above all while shoveling spoils, cleaning the auger or handling rods beside it.
2. The rig tipping over on soft, sloped or backfilled ground, while it travels, sets up or drills.
3. The mast touching an overhead power line while it is raised, or while the rig travels.
4. The auger striking a buried utility.
5. People struck or run over while the rig moves, or caught by it as it swings.
6. Hands crushed and people struck while rods, augers, casing or bits are added, removed or changed, including the tool turning or dropping unexpectedly.
7. Falling or stepping into an open drilled hole, and spoils or tools falling in.
8. Soil and rock thrown or dropped from the auger as it is raised and cleaned.
9. Noise, and silica dust when the drilling is in rock or concrete.
10. Strain from handling rods, augers and samples.

## 4. Approved records to reuse before adding new ones

| Exposure | Record |
|---|---|
| Ground under the equipment | C-000448, C-000449, C-000450, C-000452. Their hazards are H-RH-029 (crane or lifting equipment overturning) and H-RH-030 (outrigger, track or support failure). H-RH-030 fits a rig as written |
| Overhead power lines | C-000585 ("Look for overhead power lines before you set up, raise or move…") names ladders, scaffold parts, lifts and long material. C-000478, C-000479, C-000480 fit as written. C-000476, C-000477 and C-000530 are worded for a boom and load. The hazards H-RH-044 (crane) and H-FP-019 (ladder, scaffold, lift, long material) do not name a drill mast |
| Buried utilities | Old library line "Underground utility strike (gas, electric, water, communications)" with "Call 811 and verify all utilities located before any digging" and "Hand dig or hydrovac within 18 inches of marked utilities" |
| Open hole | H-FP-003 with C-000551, C-000552, C-000553, C-000113, C-000618 (don't drive over an unapproved cover) |
| Installing or pulling a cover | H-FP-004 with C-000559 |
| Rebar cage | H-BT-013 with C-000641, C-000642; H-BT-012 with C-000029 |
| Crane, rigging and fall zone, when a crane or hoist line lifts the cage or casing | H-RH records with C-000457, C-000471, C-000472, C-000512 |
| Slings and forks (Product Owner rule) | C-000547 |
| Rotating tool | H-BT-010 and its controls are written for hand tools, chucks and sockets. C-000275 (jewelry and long hair) fits as written |
| Hydraulic hoses | H-BT-023, H-BT-024 with C-000058, C-000060 |
| Trucks and trailers | H-FP-020 with C-000610, C-000611, C-000612 |
| Travel and backing | Old library mobile equipment lines and controls (backing, blind spots, spotters, high-visibility clothing) |
| Noise and eyes | H-BT-019 with C-000049 (P-000005); C-000054 |
| Silica in rock or concrete | H-DF-017 with C-000315, C-000316 |
| Slips on mud, water and slurry | H-DF-021 with C-000065 |
| Wet concrete in the shaft | H-DF-022 |
| Lightning | H-RH-048 with C-000483 |

**Gloves need care.** P-000001 requires work gloves when handling steel, which includes rods and casing. C-000276 (no gloves at an exposed rotating spindle) was approved for drill presses and stationary machines only (SIL PO Decision 006 §1). Telling a rig crew to take gloves off would change the scope of a company policy, and only the Product Owner does that. The Engineer suggests wording that keeps people away from the turning steel and stops it before hands go near, with no new glove rule.

Next available control: **C-000658**. Policy register: P-000001 to P-000010. The hazard prefix H-DR is unused.

## 5. References read by the Engineer, December 23, 2026

Read on osha.gov, ecfr.gov, cdc.gov and the other sites named, through a tool that returns extracts, not the full page. Check the exact text before relying on it.

### OSHA requirements (construction)

| Rule | What it says |
|---|---|
| 1926.1400(c)(11) | The crane rules (Subpart CC) do not cover dedicated drilling rigs. 1926.1400(b) keeps them on a crane fitted with an auger or drill. So the crane rules behind C-000448 to C-000450 and C-000476 to C-000480 can't be cited as the requirement for a dedicated rig |
| 1926.600(a)(6) | Equipment near power lines: 10 feet of clearance up to 50 kV and more above that, a person to watch clearance where the operator can't judge it, and treat every overhead wire as live until its owner says otherwise and it is visibly grounded. The text speaks of a "crane or load". OSHA's auger bulletin below cites it for augers |
| 1926.651(b)(1) to (b)(3) | Find the estimated location of buried utilities before opening an excavation, contact the owners, and find the exact location by safe means when getting close. The same bulletin cites (b)(1) and (b)(2) for augering |
| 1926.651(e), (f) | No one under loads handled by digging equipment. A warning system where equipment works at an edge the operator can't see clearly |
| 1926.651(j)(2) | Keep spoils and equipment at least 2 feet from the edge, or use retaining devices |
| 1926.501(b)(7)(ii) | At the edge of a well, pit, shaft or similar excavation 6 feet or deeper: guardrails, fences, barricades or covers |
| 1926.300(b)(2) | Exposed rotating or moving parts of equipment must be guarded where employees can contact them. The Engineer found no OSHA interpretation applying it to a foundation auger |
| 1926.1153 Table 1 (ix) | Vehicle-mounted drilling rigs for rock and concrete: dust collection with a shroud and a water spray at the discharge, or an enclosed cab with water on the bit. Table 1 does not name soil drilling |

### MSHA requirements (surface metal and nonmetal mines only)

| Rule | What it says |
|---|---|
| 30 CFR 56.7003 | Inspect the drilling area for hazards before starting |
| 30 CFR 56.7004 | No one on the mast while the bit is in operation, unless on a safe platform with fall protection |
| 30 CFR 56.7005 | Stay clear of augers or drill stems in motion. Never pass under or step over one |
| 30 CFR 56.7008, 56.7009 | When moving between drilling areas, secure steel and tools and put the mast in a safe position. A helper stays in the operator's sight or in communication |
| 30 CFR 56.7012 | Drills are attended at all times while operating |
| 30 CFR 56.7013 | Cover or guard drill holes large enough to be a hazard |
| 30 CFR 56.7018 | Don't hold the drill steel while collaring, or rest hands on the chuck or centralizer while drilling |
| 30 CFR 56.7051 | No loose tools on the mast or drill platform |

These bind on a mine site. On a construction site the same steps are best practice.

### Company policy

P-000003 requires fall protection at 6 feet, or lower where required, which matches the OSHA height at a shaft edge. P-000001 (gloves) and P-000005 (hearing) apply as written. No company policy names drill rigs.

### Guidance

- **OSHA bulletin SHIB 04-16-2008, powered auger drilling.** Keep everyone except the operator away from the running auger, with helpers at least 10 feet back. Operate from the operator's station and never disable safety controls. The 10 feet is guidance, not a requirement.
- **NIOSH, 2023, drill rig safety.** 25 deaths involving drilling machines and augers from 2017 to 2021. Soft soil, poor backfill, buried voids and slopes cause overturns. A drill rig is not a crane.
- **ADSC foundation drilling training deck, hosted by Oregon OSHA.** Most piling rig overturns happen while the rig travels on a poor working surface.

### Incident reports

- **Massachusetts, May 1993 (state FACE 93MA007).** A laborer shoveling soil away from a turning auger was caught by the sleeve and killed. The operator had stepped away from the controls.
- **OSHA accident 745406, December 1988.** A driller shoveling cuttings beside a turning auger on a soil boring was caught by the coat and killed. The rig's emergency shut-off line was missing.
- **Pennsylvania (OSHA bulletin above).** A fence post auger tangled landscape fabric and pulled the operator in. He died.
- **Alaska, June 1999 (state FACE 99AK019).** The mast of a truck-mounted auger touched a 7,200-volt line while it was being raised. The helper on the ground was killed.
- **Victoria, Australia, May 2026 (WorkSafe Victoria).** A worker covering a piling hole about 18 inches wide fell about 11 feet into it and was trapped overnight.

### Best practice, no authoritative source read

- Lower the mast before moving the rig, unless the manufacturer allows it up for a short move.
- Turn off and lock out the rotation before cleaning the auger or changing tools by hand.
- Use a long-handled shovel. (The Massachusetts report recommends one, but stopping the rotation comes first.)

### Not verified

- ANSI/ASSP A10.19, A10.23 and A10.30, the ADSC working platform guidance, the National Drilling Association guide and rig manufacturer manuals were not read.

## 6. Proposed boundary

**In:** truck and track mounted drill rigs, and auger attachments on other equipment, for foundation holes (piers, drilled shafts, auger cast piles, light pole and sign bases), post holes and soil borings. Unloading, moving, setting up, raising the mast, drilling, adding and changing rods, augers and bits, clearing spoils, setting casing, setting the cage and covering holes. On a mine site, the drilling step itself.

**Out:** people entering a shaft; working platform, shaft and pile design; rig inspection programs and operator certification; driven piles and sheet piles; helical piles; directional drilling, jack and bore and tunneling; oil and gas rigs; loading holes and blasting; tieback testing. Handheld, core and magnetic drills stay with Package 003. General concrete pour lines are not reopened.

**Ambiguous steps:**

- "Drill piers", "Drill drilled shafts", "Drill auger cast piles", "Drill soil borings" and "Auger holes" don't say drill rig, but a hand drill doesn't make those holes. The Engineer proposes the drill rig lines, with no hand drill lines.
- "Drill holes" and "Change drill bit" alone stay with Package 003, as today.
- "Drill rock" and "Drill post holes" could be either. Under the Product Owner's rule they keep the hand drill lines and gain the drill rig lines.
- "Raise mast" alone could be another machine. The Architect should say whether it keeps today's rigging lines beside the new ones.
- "Remove spoils" is earth, not demolition. The demolition lines should leave.

## 7. What the Engineer needs back

A short candidate package, posted as one comment on this pull request that starts with `Architect candidate: SIL-PKG-008`:

1. Hazards and controls in crew wording, with reused record numbers where they fit.
2. The ordinary steps that should show each one, starting from the 30 above.
3. Wrong lines to remove from those steps.
4. A label on each control: OSHA requirement, MSHA requirement (mine sites only), best practice or company policy.
5. A decision on each ambiguous step in §6.

Please keep it no larger than Package 007 (5 new hazards, 13 new controls), and smaller if the reused records cover it.

The Engineer will save it word for word as `SIL-PKG-008.md`, check it against the live app and the registries, and send any problem back for review.
