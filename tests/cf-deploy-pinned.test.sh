#!/usr/bin/env bash
# Tests for scripts/cf-deploy-pinned.sh. A stub replaces npx, so nothing is ever deployed:
# the stub only records that it was called and with which arguments.
# Run: bash tests/cf-deploy-pinned.test.sh
set -uo pipefail

SCRIPT="$(cd "$(dirname "$0")/.." && pwd)/scripts/cf-deploy-pinned.sh"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
STUB="$WORK/stub"; mkdir -p "$STUB"
CALLS="$WORK/npx-calls"
cat > "$STUB/npx" <<STUBEOF
#!/usr/bin/env bash
echo "\$*" >> "$CALLS"
exit 0
STUBEOF
chmod +x "$STUB/npx"
export PATH="$STUB:$PATH"
[[ "$(command -v npx)" == "$STUB/npx" ]] || { echo "FATAL: npx stub not first on PATH"; exit 2; }
export GIT_CONFIG_GLOBAL="$WORK/gitconfig" GIT_CONFIG_NOSYSTEM=1
git config --global user.name test; git config --global user.email test@example.invalid
git config --global init.defaultBranch main

PASS=0; FAIL=0
ok()  { PASS=$((PASS+1)); echo "ok   - $1"; }
bad() { FAIL=$((FAIL+1)); echo "FAIL - $1"; }

# A fresh disposable repo with the script, an icon and a .gitignore; prints its HEAD SHA.
newrepo() {
  local d="$WORK/$1"; rm -rf "$d"; mkdir -p "$d/scripts" "$d/icons"
  cp "$SCRIPT" "$d/scripts/"; printf 'png' > "$d/icons/icon-192.png"; printf 'node_modules/\n' > "$d/.gitignore"
  (cd "$d" && git init -q && git add -A && git commit -qm init && git rev-parse HEAD)
}

# expect_refused NAME DIR SHA : script must exit non-zero and npx must not be called.
expect_refused() {
  rm -f "$CALLS"
  (cd "$2" && bash scripts/cf-deploy-pinned.sh "$3") >"$WORK/out" 2>&1; local rc=$?
  if [[ $rc -ne 0 && ! -e "$CALLS" ]] && grep -q REFUSED "$WORK/out"; then ok "$1"; else bad "$1 (rc=$rc, npx called: $([[ -e $CALLS ]] && echo yes || echo no))"; sed 's/^/     /' "$WORK/out"; fi
}

R="$WORK/r"; SHA="$(newrepo r)"

expect_refused "no SHA given"          "$R" ""
expect_refused "short SHA"             "$R" "${SHA:0:7}"
expect_refused "wrong full SHA"        "$R" "0000000000000000000000000000000000000000"

echo x >> "$R/icons/icon-192.png"
expect_refused "modified tracked file" "$R" "$SHA"
(cd "$R" && git checkout -q -- icons/icon-192.png)

mkdir -p "$R/icons/extra"; echo x > "$R/icons/extra/new.png"
(cd "$R" && git config status.showUntrackedFiles no)
expect_refused "untracked asset hidden by status.showUntrackedFiles=no" "$R" "$SHA"
rm -rf "$R/icons/extra"; (cd "$R" && git config --unset status.showUntrackedFiles)

mkdir -p "$R/node_modules"; echo x > "$R/node_modules/a.js"
expect_refused "ignored file present"  "$R" "$SHA"
rm -rf "$R/node_modules"

C="$WORK/c"; SHA_C="$(newrepo c)"
printf 'garbage, not an index' > "$C/.git/index"
expect_refused "git status fails (corrupt index)" "$C" "$SHA_C"

N="$WORK/n"; mkdir -p "$N/scripts"; cp "$SCRIPT" "$N/scripts/"
expect_refused "not a git repository"  "$N" "$SHA"

# Clean checkout at the authorized SHA: the stub is called with the pinned version.
rm -f "$CALLS"
(cd "$R" && DRY_RUN=1 bash scripts/cf-deploy-pinned.sh "$SHA") >"$WORK/out" 2>&1; rc=$?
if [[ $rc -eq 0 && "$(cat "$CALLS" 2>/dev/null)" == "--yes wrangler@4.176.0 deploy --dry-run" ]]; then ok "clean + authorized SHA, DRY_RUN=1 -> dry run only"; else bad "dry run call (rc=$rc): $(cat "$CALLS" 2>/dev/null)"; fi

rm -f "$CALLS"
(cd "$R" && bash scripts/cf-deploy-pinned.sh "$SHA") >"$WORK/out" 2>&1; rc=$?
if [[ $rc -eq 0 && "$(cat "$CALLS" 2>/dev/null)" == "--yes wrangler@4.176.0 deploy --tag ${SHA:0:7} --message Authorized deploy of $SHA" ]]; then ok "clean + authorized SHA -> deploy tagged with the SHA"; else bad "deploy call (rc=$rc): $(cat "$CALLS" 2>/dev/null)"; fi

echo "PASS $PASS FAIL $FAIL"
[[ $FAIL -eq 0 ]]
