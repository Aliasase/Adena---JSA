#!/usr/bin/env bash
# One-time, pinned production deploy of the JSA app to Cloudflare (CLOUDFLARE.md, Step B).
# Deploys only when this checkout is clean and sits at exactly the authorized commit.
#
#   bash scripts/cf-deploy-pinned.sh <AUTHORIZED_FULL_SHA>            # real deploy
#   DRY_RUN=1 bash scripts/cf-deploy-pinned.sh <AUTHORIZED_FULL_SHA>  # check only, uploads nothing
#
# Refuses (exit 1, nothing uploaded) when:
#   - no SHA is given, or it is not a full 40-character SHA
#   - the checkout has any uncommitted, untracked or ignored-but-present change
#   - HEAD is not exactly the authorized SHA
set -euo pipefail

WRANGLER_VERSION="4.176.0"   # the version these settings were checked with
AUTH_SHA="${1:-}"

if [[ ! "$AUTH_SHA" =~ ^[0-9a-f]{40}$ ]]; then
  echo "REFUSED: give the authorized commit as a full 40-character SHA." >&2
  exit 1
fi

cd "$(git rev-parse --show-toplevel)"

if [[ -n "$(git status --porcelain --ignored)" ]]; then
  echo "REFUSED: this checkout is not clean. Use a fresh clone checked out at the authorized SHA." >&2
  git status --short --ignored >&2
  exit 1
fi

HEAD_SHA="$(git rev-parse HEAD)"
if [[ "$HEAD_SHA" != "$AUTH_SHA" ]]; then
  echo "REFUSED: HEAD is $HEAD_SHA, not the authorized $AUTH_SHA." >&2
  exit 1
fi

echo "Checkout is clean and at the authorized commit $AUTH_SHA."
ARGS=(deploy --tag "${AUTH_SHA:0:7}" --message "Authorized deploy of ${AUTH_SHA}")
if [[ "${DRY_RUN:-}" == "1" ]]; then
  ARGS=(deploy --dry-run)
  echo "DRY_RUN=1: checking only, nothing will be uploaded."
fi
npx --yes "wrangler@${WRANGLER_VERSION}" "${ARGS[@]}"
