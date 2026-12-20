> **Repository Record (AD-008 §6):** Product Owner decision to advance the four scheduled next-cycle corrections (A3-U1, P3-U17, P3-U18, P3-U19) now, as their own pull request, separately from SIL Package 004. Recorded by the Engineer at the Architect's request (review of PR #4 at `59b0ec4`, finding 4). **This is a scope decision only. It is not release authorization**: PR #4 still needs the Architect's APPROVE and the Product Owner's authorization of the exact head SHA (GOVERNANCE.md §4, §4A).

PO-012 — Advance the next-cycle corrections separately from Package 004

**Decision (December 19, 2026, given by voice in Claude Duet):** asked whether to fix the four defects logged for the next development cycle now, bundle them into one pull request, and send it for Architect review, the Product Owner answered "Yes" (21:20 UTC).

**Scope**

- In: A3-U1 (legacy signed JSA document integrity) and P3-U17 to P3-U19 (recognition corrections), with the acceptance evidence set by the Architect's Package 004 r2.1 review (findings 13 and 17) and the Architect's review of PR #4.
- Out: every other Package 004 finding. Package 004 r2.2 waits for a separate Product Owner decision.

**Relationship to earlier dispositions.** The Architect's A3-U1 disposition (PO-010 closure) scheduled the correction "for the next authorized development cycle" and said "Await SIL-PKG-004". This decision starts that cycle for these four items only, ahead of Package 004.

**Not authorized by this record:** merging, deploying, or releasing to crews.

## Addendum, December 19, 2026: unclear task wording

Product Owner decision, in his words when asked whether the app should keep hazards when task wording is unclear: "Yes, keep hazards". Applied in PR #4: where a roofing method is not stated, the method-specific hazards stay in the drawer, marked "Confirm first: only if a torch or kettle is used" (proposed wording, for Architect review); stated methods and stated exclusions are followed as written. This is a scope decision, not release authorization.


## Addendum, December 20, 2026: method wording and place-named restrictions

Method wording. Asked whether to change the method-worded roofing lines ("Thermal burns from hot kettle", "Fume inhalation from hot asphalt"), the Product Owner wrote: "I would not change wording."

Place-named restrictions. After the Architect's review of 8343dd3, the Product Owner agreed ("Sounds good") to this rule: when a job names more than one roof or area, a "no torch" or "no kettle" note removes no hazard and the hazards stay marked to confirm; a note removes hazards only when the job names a single place and the note names that place, or when the note clearly covers the whole job. Applied in PR #4. Scope decisions, not release authorization.

Flag, don't remove. After the Architect's review of 0f9c0eb, the Product Owner chose "Flag, don't remove". This replaces the place-named rule above: a "no torch" or "no kettle" note never removes a hazard, in any wording, place or time limit. It only marks the hazard to confirm, and the foreman deletes it by hand if it does not apply. Words inside an exclusion ("no torch or kettle use") never count as evidence that a method is used. Applied in PR #4. Scope decision, not release authorization.

Drop the feature. After the Architect's review of 68b4cac, the Product Owner first chose "No kettle, no hazard", then corrected it within a minute to "Sorry, 2", choosing to drop the feature: a "no torch" or "no kettle" note has no effect on the suggestions. It removes, rewords and adds nothing, and the foreman deletes any line that does not apply. This replaces "Flag, don't remove". The Product Owner also wrote "Merge without review", waiving the Architect review of the resulting commit. Applied in PR #4. Scope decision; the waiver covers the Architect review only.
