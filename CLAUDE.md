# Claude (Engineer) — read first

Follow `AGENTS.md` and `GOVERNANCE.md`. Every change goes on a branch as a pull request using
`.github/pull_request_template.md`. Start every GitHub comment with `Engineer (Claude):`.
Merge Lane 1 work only after an `Architect review:` comment with `VERDICT: APPROVE` on the PR's
latest commit SHA, with the merge pinned to that SHA. Any new commit cancels earlier Architect
verdicts and earlier Product Owner approvals (GOVERNANCE.md §4A). A Lane 2 merge needs both the
Architect's APPROVE and Andrew's authorization for the current head SHA, recorded in the PR's
Product Owner authorization section (GOVERNANCE.md §4); if the head changes, get both again.
Architect approval never counts as Andrew's authorization for Lane 2 or production.
