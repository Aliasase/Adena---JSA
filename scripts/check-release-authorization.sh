#!/usr/bin/env bash
# Refuses (exit 1) unless deploy/RELEASE_AUTHORIZATION, as it reads on origin/main, authorizes
# exactly the given full SHA. Any Git or parsing error also refuses. Used by the deploy workflow
# before a real deploy. Tests: bash tests/cf-deploy-pinned.test.sh
#
#   bash scripts/check-release-authorization.sh <FULL_SHA>
set -euo pipefail

refuse() { echo "REFUSED: $*" >&2; exit 1; }

SHA="${1:-}"
[[ "$SHA" =~ ^[0-9a-f]{40}$ ]] || refuse "give the commit as a full 40-character SHA."

git rev-parse --verify --quiet origin/main >/dev/null || refuse "could not find main."
if ! RECORD="$(git show origin/main:deploy/RELEASE_AUTHORIZATION)"; then
  refuse "no release authorization record on main."
fi

# Exactly one sha= line, and it must be a full SHA equal to the requested one.
if ! LINES="$(printf '%s\n' "$RECORD" | grep -E '^sha=')"; then
  refuse "the release authorization record has no sha= line."
fi
[[ "$(printf '%s\n' "$LINES" | wc -l)" -eq 1 ]] || refuse "the release authorization record has more than one sha= line."
AUTH="${LINES#sha=}"
[[ "$AUTH" =~ ^[0-9a-f]{40}$ ]] || refuse "no deploy is authorized on main (sha=$AUTH)."
[[ "$AUTH" == "$SHA" ]] || refuse "main authorizes $AUTH, not $SHA."

echo "Release authorization on main matches $SHA."
