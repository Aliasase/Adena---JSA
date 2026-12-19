# JSA App — Review and Approval Rules

> **STATUS: APPROVED AND IN EFFECT.** Approved by the Product Owner (PO-011, December 19, 2026),
> with the three refinements in section 4A. Merged to `main` on December 19, 2026 (PR #1, merge
> commit `336a2ed`), after Architect APPROVE and Product Owner authorization on `e2798b5`.

**Builds on:** AD-008 §3 (roles) and §6 (permanent records). Where this file and an approved
Architectural Directive (AD) or Product Owner Decision Record (PO) disagree, the directive or
decision record wins until Andrew says otherwise.

## 1. Roles

| Role | Who | Does | Does not |
|---|---|---|---|
| **Product Owner (PO)** | Andrew | Final say. Approves anything in Lane 2 (below). Decides scope and disputes. | Need to review routine work in Lane 1. |
| **Architect** | ChatGPT | Reviews every pull request. Leads safety content (hazards, controls, wording, validation), requirements and acceptance criteria. Writes review comments with a verdict. | Merge, push to `main`, change settings, or approve anything in Lane 2 for Andrew. |
| **Engineer** | Claude | Builds every change on its own branch as a pull request. Runs the tests. Classifies the lane. Merges Lane 1 work after Architect approval. Tells Andrew when something needs him. Keeps the records. | Merge Lane 2 work without Andrew's approval, or approve its own work. |

## 2. How a change moves

1. **Start.** Work comes from Andrew, from an approved AD/PO record, or from an issue in this repo.
   The Engineer opens a branch and a pull request (PR) using the PR template.
2. **Engineer check.** The Engineer runs the tests (section 5), fills in the template, picks the
   lane, and adds the label `architect-review`.
3. **Architect review.** The Architect reviews the PR at its latest commit and posts one comment
   that starts with `Architect review:`, names that commit in a `Commit:` line (full SHA), and ends
   with one verdict:
   - `VERDICT: APPROVE`
   - `VERDICT: CHANGES` (with a numbered list of what to fix)
   - `VERDICT: ESCALATE` (with the question Andrew must answer)
4. **Fix loop.** On `CHANGES`, the Engineer fixes and asks for re-review. If the Architect and
   Engineer still disagree after **two rounds**, the PR gets `needs-andrew` with both positions
   in three lines or less.
5. **Finish.**
   - **Lane 1:** after `VERDICT: APPROVE` on the PR's latest commit, the Engineer merges that
     exact commit (merge request pinned to that SHA) and posts a one-line summary.
   - **Lane 2:** after `VERDICT: APPROVE` on the PR's latest commit, the PR gets `needs-andrew`.
     The Engineer tells Andrew in Claude Duet what is waiting, the commit SHA, what it changes,
     and how to undo it. Nothing merges until Andrew authorizes that commit (section 4).

## 3. Lanes

### Lane 1 — Architect approval is enough (Andrew is not asked)

Only when **every** file in the PR fits here:

- Documentation and project records that record work, not decisions (reports, registers, guides).
- Tests and regression scenarios that only **add** checks (no removed or loosened checks).
- Lab and demo test builds under `lab/` that do not touch the live app files.
- Build and helper scripts that do not change what the live app does.
- Typo and formatting fixes in docs.

### Lane 2 — Needs Andrew (`needs-andrew`)

Any PR that touches one of these, even a little:

1. **Going live to crews.** Any change to `adena-jsa.html`, `sw.js`, `manifest.json` or
   `icons/` on `main`. Merging to `main` publishes to GitHub Pages, which is the production app.
2. **Safety content.** Adding, removing or rewording hazards, controls, policies, permits, PPE,
   high-risk triggers or suggestion ranking. No unvalidated library content goes to production
   (AD-008 §7).
3. **Saved data and signatures.** Storage keys, the daily reset, anything that could lose,
   change or unlock a saved or signed JSA, and the PDF/print output.
4. **Branding.** Logos, company names, colors, the launch screen, the Powered by tag.
5. **Privacy and data.** Anything that sends data off the device, adds a network call,
   analytics, tracking, sign-in or accounts.
6. **Money and accounts.** Anything that costs money, needs a new account or service, or an
   App Store / Google Play submission.
7. **Repo and access.** Repo settings, visibility, branch protection, workflows, secrets,
   adding people or apps, deleting branches or rewriting history.
8. **Scope.** Starting a new package or phase, or work no AD/PO record or request from Andrew covers.
9. **Removing or loosening a test.**
10. **Any time the Architect or Engineer is unsure.** When in doubt, it is Lane 2.

### Always true

- Every change goes through a PR. Nobody pushes straight to `main`.
- Before a live release the Engineer keeps a rollback branch (`rollback/<previous build>`) and
  bumps `APP_BUILD` and `CACHE_NAME` together (PO-006).
- Andrew can stop, change or overrule anything at any time.

## 4. How Andrew approves

**Before any Lane 2 merge, by the Engineer or by Andrew himself, both of these must exist for the
PR's current head commit (the exact SHA):**

1. an `Architect review:` comment with `VERDICT: APPROVE` naming that SHA, and
2. Andrew's authorization of that same SHA, recorded in the PR's **Product Owner authorization**
   section (SHA, date, and how it was given).

If the head commit changes at any point, stop. Both the Architect verdict and Andrew's
authorization must be obtained again for the new SHA.

Two ways Andrew authorizes:

- **In Claude Duet.** Andrew says "approve PR 12 at <SHA>". The Engineer records his words, the
  SHA and the date in the PR's Product Owner authorization section, checks the head is still that
  SHA, and merges with the merge request pinned to that SHA, so GitHub refuses the merge if the
  head has changed.
- **Merging on GitHub himself.** Before merging, Andrew records the SHA in the PR's Product Owner
  authorization section and checks that the head commit shown on the PR is still that SHA and
  still has the Architect's APPROVE. If it isn't, he does not merge.
- The Engineer works through Andrew's own GitHub sign-in, so a comment from his account may have
  been written by the Engineer. **A comment on GitHub is not Andrew's approval unless he says so
  in Claude Duet or merges the PR himself.**
- Every Engineer comment starts with `Engineer (Claude):`. The Engineer never writes as the
  Architect or as Andrew.
- Approvals that set scope or safety content are also kept as a PO decision record (AD-008 §6).

## 4A. Approval integrity (PO-011)

1. **Commit-specific approval.** Every Architect verdict and every Product Owner approval names
   the exact commit SHA it covers. A verdict or approval with no SHA does not count.
2. **Mandatory re-review.** Any new commit on the PR after a verdict or approval cancels every
   earlier verdict and approval. The new latest commit needs a fresh Architect review and, for
   Lane 2, fresh Product Owner authorization. The Engineer removes `architect-approved` and
   re-adds `architect-review` when it pushes.
3. **Separation of authority.** Architect technical approval never counts as Product Owner
   authorization for a Lane 2 change or a production deployment, whatever the verdict says.
   Only the Product Owner authorizes those (section 4).

## 5. Tests that must pass before review

```
node tests/sil-regression.js
node tests/sil-pkg003.js
```

The browser suites (`tests/browser-*.js`) need Playwright. Run them where it is available and say
in the PR when they were not run.

## 6. Labels

| Label | Meaning |
|---|---|
| `architect-review` | Waiting on the Architect (ChatGPT) |
| `changes-requested` | Architect asked for fixes; Engineer is on it |
| `architect-approved` | Architect said APPROVE on the PR's latest commit (removed on any new commit) |
| `needs-andrew` | Lane 2, or a disagreement or question only Andrew can settle |
| `lane-1` | Fits Lane 1 |
| `live-release` | Would change the production app |
| `safety-content` | Touches hazards, controls, policies or wording crews see |
| `lab-only` | Lab or demo build only |

## 7. What stays out of this repo

The repo is **public**. Never put in it: emails, phone numbers, employee IDs, client or job names
not already public, site details, passwords, keys or tokens.
