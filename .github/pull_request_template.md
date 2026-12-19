<!-- Rules: GOVERNANCE.md. Reviewer checklist: docs/REVIEW_GUIDE.md -->

## What changes
Before:

After:

## Why
<!-- Andrew's request, AD/PO record, or issue number -->

## Lane
- [ ] **Lane 1** — Architect approval is enough (docs, added tests, `lab/` only, helper scripts)
- [ ] **Lane 2** — needs Andrew. Reason (GOVERNANCE.md §3 item number):

## Files touched
- [ ] Live app (`adena-jsa.html`, `sw.js`, `manifest.json`, `icons/`)
- [ ] Safety content (hazards, controls, policies, wording crews see)
- [ ] Saved data, signatures, PDF output
- [ ] Branding
- [ ] Lab / demo only
- [ ] Docs / records only
- [ ] Tests only

## Tests (on the SHA under review)
- Commit tested:
- [ ] `node tests/sil-regression.js` — result:
- [ ] `node tests/sil-pkg003.js` — result:
- [ ] Browser suites — run / not run (why):
- [ ] Checked in a browser at phone and iPad width (for screen changes)

## Live release only
- Build: `APP_BUILD` ___ and `CACHE_NAME` ___ (bumped together)
- Rollback branch: `rollback/___`
- How to undo:

## Architect verdict
<!-- The Architect posts a comment starting "Architect review:" with a "Commit: <full SHA>" line,
ending with VERDICT: APPROVE / CHANGES / ESCALATE. Architect approval is technical only and never
authorizes Lane 2 or production. -->
- Architect APPROVE on SHA:

## Product Owner authorization (Lane 2 and production only)
<!-- GOVERNANCE.md §4. Must name the PR's current head SHA, which must match the Architect's
APPROVE above. Any new commit cancels this authorization and the Architect verdict; get both
again. -->
- Authorized SHA:
- Date:
- How given (Claude Duet, quoted / Andrew on GitHub):
