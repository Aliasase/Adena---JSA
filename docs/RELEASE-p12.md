# Release plan — build p12 (PR #4: A3-U1, P3-U17 to P3-U19)

Lane 2. Nothing here authorizes a merge or release (GOVERNANCE.md §4, §4A; PO-012).

## 1. Before production (gates)

1. Architect `VERDICT: APPROVE` on the PR's exact head SHA.
2. Product Owner authorization of that same SHA, recorded in the PR.
3. **Device evidence on a supported device (iPad and phone, Safari)**, recorded in the PR:
   - Upgrade: with p11 installed from the home screen, open the app after p12 is served; confirm the footer shows `v1.4.1-p12` after reload and the active JSA is intact.
   - A3-U1: open a same-day JSA that carries a signature without a signing snapshot (simulated legacy record); confirm the "Signed before Revision A-3 … baseline … not verified" note on Supervisor and Crew tabs; make a material edit; confirm each legacy signer shows Re-ack required and acknowledges individually; confirm an administrative edit does not.
   - PDF: Save as PDF and confirm the legacy note, the re-acknowledgment entries and the unchanged original signatures and timestamps.
   - Prior-day rejection: a JSA dated yesterday is not restored.
4. Rollback refs verified (section 2).

## 2. Rollback refs (verified December 19, 2026)

| Ref | Commit | Build | Use |
|---|---|---|---|
| `rollback/v1.4.1-p11` | `1555388` | p11 (current production) | Full rollback |
| `revert-ready/p13-a3u1-only` | `a2fa535` | p13 (prepared, not released) | Suggestion-engine problem in p12 |

`revert-ready/p13-a3u1-only` is p12 with the suggestion engine section returned byte-for-byte to p11 and A3-U1 left as in p12. Tested: sil-regression 447/0, sil-pkg003 1162/0, all A3-U1 checks in `tests/sil-next-cycle.js` pass (the P3 checks fail by design). It must be rebuilt from the final approved p12 head before use.

## 3. Recovery plan

**A problem in the hazard or control suggestions (P3-U17 to P3-U19):** do not roll back to p11. Open a PR from `revert-ready/p13-a3u1-only` (rebuilt on the released p12), get Architect APPROVE and PO authorization for its SHA, and release p13. A3-U1 stays in place, so no legacy re-acknowledgment warning is lost.

**A problem in A3-U1 itself (full rollback to p11):** p11 does not read the A3-U1 baseline, so a same-day JSA with pre-A-3 signatures that is waiting on re-acknowledgment loses that warning. Before crews continue that day's work:
1. Hold affected same-day work.
2. The supervisor re-briefs the crew on the current JSA.
3. Every affected signer re-acknowledges individually.
Saved JSAs are not altered by the rollback; the baseline entry stays in the saved record and is read again if a later build with A3-U1 is released.

**Exposure:** only a JSA signed on v1.2.0-p1 or earlier and reopened the same day; prior-day JSAs are rejected on load.
