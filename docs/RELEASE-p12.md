# Release plan — build p12 (PR #4: A3-U1, P3-U17 to P3-U19)

**Build p12b (PR #8).** PR #4 merged as 4010bc8 on December 20, 2026 with build p12, which GitHub Pages then served.
PR #8 corrects a defect in it (a torch or kettle exclusion could drop the work context after it, such as a
flammable-atmosphere hazard) and bumps `APP_BUILD` and `CACHE_NAME` together to **p12b**, so a device that loaded p12
receives the correction. Every gate and step below applies to p12b, with two different commits:
- **Before merge:** the device evidence (gate 3) is taken on the exact head SHA of PR #8, the candidate, built into
  the isolated upgrade copy. The footer to look for on the devices is `v1.4.1-p12b`.
- **After merge:** only the resulting merge commit, once that device evidence is recorded on the PR, may be named by
  the separate Cloudflare release record (`deploy/RELEASE_AUTHORIZATION`).
Commit 4010bc8 is never deployed to jsa.sentriqsi.com.

**Build p12c (PR #10). This section governs PR #10.** PR #8 merged on December 20, 2026 as `1d3729b` (build p12b),
which GitHub Pages now serves; jsa.sentriqsi.com (Cloudflare) still serves p11 (`8f5721b`) under its own release record.
By the Product Owner's decision of December 20, 2026, a step that names torch work or hot work ("torch work on the roof",
"hot work") is hot work: it gets the hot work fire hazard, a new hazard "Flammable or combustible materials near the hot
work" (H-HW-043), and the hot work permit, fire watch, extinguisher and 35-foot controls, with the 35-foot control
worded "Remove flammable and combustible materials within 35 feet of hot work". `APP_BUILD` and `CACHE_NAME` move
together to **p12c**. For PR #10:
- **Device evidence (gate 3)** is taken on PR #10's exact head SHA, built into the isolated upgrade copy, before merge.
  It is not taken on the merge commit and is not inherited from PR #8. The footer to look for is `v1.4.1-p12c`.
- **GitHub Pages rollback** for this change is `rollback/v1.4.1-p12b` (`1d3729b`, build p12b, verified below).
- **Cloudflare** is separate: only the merge commit of PR #10, once its device evidence is recorded, may be named by
  the Cloudflare release record (`deploy/RELEASE_AUTHORIZATION`). Its rollback stays p11 (`8f5721b`) until then.
The p12b text above is the record for PR #8.

Lane 2. Nothing here authorizes a merge or release (GOVERNANCE.md §4, §4A; PO-012).

## 1. Before production (gates)

1. Architect `VERDICT: APPROVE` on the PR's exact head SHA.
2. Product Owner authorization of that same SHA, recorded in the PR.
3. **Device evidence before merge, on the exact candidate SHA (iPad and phone, Safari), recorded in the PR.** Merging
   to `main` publishes the app, so the upgrade is never tested by publishing to crews first. The iPad and iPhone
   install, offline and save checks that passed on December 20, 2026 at jsa.sentriqsi.com were run on production p11
   and do not count for this gate: the p12 upgrade is tested separately, on the candidate SHA. It is tested in an
   isolated copy on the same origin:
   - **Build:** `python3 tests/build_upgrade_harness.py` writes `upgrade-test/` from `rollback/v1.4.1-p11` (before) and
     the candidate's `adena-jsa.html` and `sw.js` (after). The copy uses its own storage keys (`upgtest_`), its own
     service workers and cache prefix (`jsa-upgtest-`, which the live worker's cleanup never touches) and a red TEST bar
     on every page. It shares nothing with the live app's saved JSAs, logo or brand color.
   - **Publish:** the `upgrade-test/` folder only, in separate test PRs that change no live file, each with the Product
     Owner's yes. It is served at `https://aliasase.github.io/Adena---JSA/upgrade-test/` and removed after release.
     Two publishes are needed for the installed-app check (steps 8 to 10): test PR 1 publishes the folder built with
     `--installed p11`; test PR 2 changes only `upgrade-test/installed/`, rebuilt with `--installed candidate`.
   - **Check (iPad and phone; add the launcher to the Home Screen on one device so installed-app storage is tested).**
     Upgrade from p11:
     1. Open **Before (p11)**. Fill in a JSA, have the supervisor and one crew member sign it.
     2. Back on the launcher, open **After (candidate)**. Confirm the footer shows the candidate build and the JSA,
        signatures and timestamps are unchanged.
     3. Change a task step (material edit). Confirm each signer shows Re-ack required and re-acknowledges on their
        own; change only the job phone (administrative edit) and confirm no re-acknowledgment is asked.
     Pre-A-3 JSA (p11 always writes signing records, so the legacy case is loaded by the launcher):
     4. On the launcher, tap **Load a pre-A-3 signed JSA**, then open **After**. Confirm Supervisor and Crew show
        "Signed before Revision A-3 … baseline … not verified" for the three signers, with their original names and
        times. Make a material edit and confirm each of the three re-acknowledges on their own.
     5. Save as PDF. Confirm the pre-A-3 note, the re-acknowledgment entries and the original signatures and times.
     Suggestions (in **After**):
     6. "Fabricate new pipe spool in shop" shows no line-break or process-fluid lines; "Install modified bitumen
        roofing" shows torch and kettle lines marked "Confirm first: only if a torch or kettle is used";
        "Install torch-applied modified bitumen roofing" shows them with no note; a "no torch" or "no kettle" note
        changes nothing: "Apply modified bitumen on Roof A; no torch or kettle" shows exactly what "Apply modified
        bitumen on Roof A" shows; "Install TPO membrane on roof" shows none; "Bolt pre-cut parts" shows no cutting-tool controls.
     Prior day:
     7. The next day (or with the device date moved forward), open **After** and confirm yesterday's JSA is not
        restored.
     Installed app updating at the same address (Architect review of 6226dd5, finding 3). The page
     (`upgrade-test/installed/adena-jsa.html`) and its worker (`upgrade-test/installed/sw.js`) keep the same addresses
     in both stages, as the live app does for crews; only the build inside them changes:
     8. With test PR 1 published, open the installed-app test in Safari and add it to the Home Screen. Launch it from
        the Home Screen; the TEST bar says "INSTALLED-APP STAGE 1: production p11". Fill in a JSA and have the
        supervisor and one crew member sign it. Turn on Airplane Mode, close and reopen it from the Home Screen, and
        confirm it opens with the signed JSA. Turn Airplane Mode off.
     9. After test PR 2 is published, launch the same Home Screen icon while online, wait a few seconds, close it and
        launch it again. The TEST bar must say "INSTALLED-APP STAGE 2: candidate" with the candidate id and commit, and
        the footer must show the candidate build: the new worker took control and replaced the p11 copy.
     10. Turn on Airplane Mode, close the app fully and reopen it from the Home Screen. It must open as the candidate,
        with the same JSA, signatures and times, and no Re-ack required. Turn Airplane Mode off.
     The automated suite runs the same sequence with each stage's real worker against a simulated browser
     (`tests/sil-next-cycle.js`, A3U1-40 to A3U1-50: same addresses, old test cache replaced, offline reopen is the
     candidate, a JSA signed with p11's own code opens unchanged with no re-acknowledgment, and a stale copy of the
     stage-1 page in the live app's cache is never served). Test workers read only their own cache, because the test
     folder sits inside the live app's worker scope. That simulation does not replace the device result.
   - The candidate page's name, worker and cache carry an id made from the candidate's own content, and the TEST bar
     shows that id and the git commit it was built from, so a rebuilt candidate can never be shown under an older
     one's name. Build from a clean checkout of the exact candidate SHA (the bar must not say "uncommitted changes").
   - Record device, iOS version, candidate SHA, the id on the TEST bar and pass or fail for each step in the PR. A new commit voids the
     evidence, as it voids approvals.
4. Rollback refs verified (section 2).

## 2. Rollback refs (verified December 19, 2026)

| Ref | Commit | Build | Use |
|---|---|---|---|
| `rollback/v1.4.1-p11` | `1555388` | p11 (current production) | Full rollback |
| `rollback/v1.4.1-p12b` | `1d3729b` | p12b (GitHub Pages since PR #8 merged; verified December 20, 2026: `APP_BUILD` p12b, `CACHE_NAME` adena-jsa-v1.4.1-p12b) | GitHub Pages rollback for PR #10 (p12c) |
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
