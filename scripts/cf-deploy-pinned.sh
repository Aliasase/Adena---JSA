#!/usr/bin/env bash
# One-time, pinned production deploy of the JSA app to Cloudflare (CLOUDFLARE.md, Step B).
# Deploys only when this checkout is clean and sits at exactly the authorized commit.
#
#   bash scripts/cf-deploy-pinned.sh <AUTHORIZED_FULL_SHA>            # real deploy
#   DRY_RUN=1 bash scripts/cf-deploy-pinned.sh <AUTHORIZED_FULL_SHA>  # check only, uploads nothing
#
# Refuses (exit 1, nothing uploaded) when:
#   - no SHA is given, or it is not a full 40-character SHA
#   - Git cannot report the checkout's state (any git error stops the deploy)
#   - the checkout has any uncommitted, untracked (all files, whatever the Git defaults) or
#     ignored-but-present change
#   - HEAD is not exactly the authorized SHA
# Tests: bash tests/cf-deploy-pinned.test.sh (uses a stub in place of npx; never deploys).
set -euo pipefail

WRANGLER_VERSION="4.176.0"   # the version these settings were checked with
AUTH_SHA="${1:-}"

if [[ ! "$AUTH_SHA" =~ ^[0-9a-f]{40}$ ]]; then
  echo "REFUSED: give the authorized commit as a full 40-character SHA." >&2
  exit 1
fi

refuse() { echo "REFUSED: $*" >&2; exit 1; }

# Each Git call is checked on its own exit status, so a Git error can never read as "clean".
if ! TOP="$(git rev-parse --show-toplevel)" || [[ -z "$TOP" ]]; then
  refuse "Git could not find the repository."
fi
cd "$TOP" || refuse "could not open $TOP."

if ! STATUS="$(git status --porcelain --ignored --untracked-files=all)"; then
  refuse "Git could not check that this checkout is clean."
fi
if [[ -n "$STATUS" ]]; then
  echo "$STATUS" >&2
  refuse "this checkout is not clean. Use a fresh clone checked out at the authorized SHA."
fi

if ! HEAD_SHA="$(git rev-parse --verify HEAD)"; then
  refuse "Git could not read HEAD."
fi
if [[ "$HEAD_SHA" != "$AUTH_SHA" ]]; then
  refuse "HEAD is $HEAD_SHA, not the authorized $AUTH_SHA."
fi

echo "Checkout is clean and at the authorized commit $AUTH_SHA."
ARGS=(deploy --tag "${AUTH_SHA:0:7}" --message "Authorized deploy of ${AUTH_SHA}")
if [[ "${DRY_RUN:-}" == "1" ]]; then
  ARGS=(deploy --dry-run)
  echo "DRY_RUN=1: checking only, nothing will be uploaded."
fi
npx --yes "wrangler@${WRANGLER_VERSION}" "${ARGS[@]}"
