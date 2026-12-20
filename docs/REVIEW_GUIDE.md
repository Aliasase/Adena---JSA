# Pull request review guide (Architect)

Use this for every PR. Keep the review short: findings first, then the verdict.

## 0. Commit (GOVERNANCE.md §4A)
- Review the PR's latest commit and name its full SHA in the `Commit:` line.
- Any commit pushed after your verdict cancels it, and cancels any earlier Product Owner
  approval too; the new latest commit needs a fresh review and, for Lane 2, fresh authorization.
- APPROVE is technical approval only. It never authorizes a Lane 2 change or a production
  deployment; only Andrew does, for the exact SHA, recorded in the PR's Product Owner
  authorization section (GOVERNANCE.md §4).
- If the PR shows a Product Owner authorization for a SHA other than the current head, flag it.

## 1. Lane check
- Does the PR's lane match GOVERNANCE.md §3? If any file touches a Lane 2 item, the PR is
  Lane 2, whatever it says.
- Merging to `main` changes the live app if it touches `adena-jsa.html`, `sw.js`,
  `manifest.json` or `icons/`.

## 2. Safety content (when hazards, controls, policies or suggestions change)
- Is each hazard and control accurate, specific and practical for a foreman in the field?
- Is anything removed, weakened or no longer suggested where it used to apply?
- Do the relationships hold (activity, object, condition, context)? Are there false positives
  (wrong hazards for a task) or misses?
- Crew-facing wording: plain language, no regulation citations, no padding to fill a count.
- Internal references stay in the registries for validation.
- Are regression scenarios added for each fix, including mixed activities?
- Test against JSAs a foreman would write (owner rules, Dec 20 2026): one JSA per crew
  location (never "go to Roof A and do this, go to Roof B and do that"; the same scope at
  separate locations, such as decking on three roofs of three buildings, is separate JSAs), and
  only the work being done, step by step, each step with hazards then controls. Do not raise
  findings that depend on combining separate locations in one JSA or on work the crew says it is
  not doing ("no torch", "torch and kettle prohibited"). Everything about the written work stays
  in review and can block approval: its hazards, missing or ineffective controls, a stated
  condition of that work ("weld the steel curb with no ventilation"), an exposure next to the
  stated location, and regressions on supported tasks.
- Keep it at field level (owner rule, Dec 20 2026). A JSA is a crew brief for the work at one
  location, not a crane inspection checklist or a regulatory classification exercise. For
  crew-facing safety suggestions, judge whether a realistic work step gets the right hazards and
  controls. Leave
  equipment inspection programs, test procedures and their timing (brake tests, limit tests,
  thresholds, repetition rules), operator and rigger qualification programs, and which rules
  cover a machine to equipment guidance and the registries; do not ask for that detail in
  crew-facing wording. Power lines and fall zones stay in the JSA, short and specific to the
  task: where the crew can travel or stand, when to stop, when a spotter is needed. Don't block
  on the absence of equipment-program detail; block a suggestion only when it is missing,
  misleading or unsafe. All other baseline and governance checks in this guide still apply
  (§0, §1, §3 to §5). Technical references stay in the background; the protected baseline and
  the Lane 2 gates are unchanged.

## 3. Function and data
- Do saved JSAs, signatures and the daily reset behave as before?
- Is anything new sent off the device, or a network call added? (The app is offline.)
- PDF and print output unchanged unless the PR says so.
- Tests pass (`node tests/sil-regression.js`, `node tests/sil-pkg003.js`); no test removed or
  loosened.

## 4. Release hygiene (live releases)
- `APP_BUILD` and `sw.js` `CACHE_NAME` bumped together.
- Rollback branch named. BASELINE.md row added.

## 5. Public repo
- No emails, phone numbers, ID numbers, keys, passwords or private site details.

## Comment format

```
Architect review:
Commit: <full SHA reviewed>
Lane: 1 or 2 (reason)
Findings:
1. ...
2. ...
VERDICT: APPROVE | CHANGES | ESCALATE
```

For `ESCALATE`, end with the one question Andrew needs to answer.
