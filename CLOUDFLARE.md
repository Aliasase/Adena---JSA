# Serving the JSA app at jsa.sentriqsi.com (Cloudflare)

Added Dec 19, 2026 at Andrew's request, set up the same way as the job map (map.sentriqsi.com):
a Cloudflare Worker named `sentriq-jsa` that Cloudflare Workers Builds deploys from this repo on
every push to `main`. This lets the repo go private later without taking the app down.
GitHub Pages keeps serving the same files at the old address until Andrew decides otherwise.

Hosting only. The app files are served exactly as they are; nothing in the app changes.

## What gets served

Only the live app files (`.assetsignore` blocks everything else):
`adena-jsa.html`, `sw.js`, `manifest.json`, `icons/*.png` (and `_redirects`).
Docs, records, tests, `lab/` and `branding/` are never uploaded.

- `https://jsa.sentriqsi.com/` redirects to `/adena-jsa.html` (`_redirects`).
- `html_handling = "none"` in `wrangler.toml` keeps `/adena-jsa.html` at exactly that address.
  Cloudflare's default would redirect it to `/adena-jsa`, and a redirected page breaks the offline
  service worker on iPad and iPhone.
- All app paths are relative (`./sw.js`, `./manifest.json`, `./icons/...`), so the service worker
  scope is the whole site and offline install works the same as on GitHub Pages.
- No Cloudflare Access sign-in in front of it (the job map has one). The files are the same ones
  GitHub Pages already serves publicly. Add Access later in the dashboard if wanted.

## One-time setup in the Cloudflare dashboard (Andrew)

Do this only after this file and `wrangler.toml` are on `main`. Connecting the repo before that
would build `main` without these settings.

1. Workers & Pages > **Create application** > **Import a repository** (From Git) > **GitHub**.
2. If `Adena---JSA` is not in the list, choose **Configure GitHub app** and add `Adena---JSA` to
   the repositories Cloudflare may see (keep **Only select repositories**).
3. Select `Adena---JSA` and fill in:
   - **Project / Worker name:** `sentriq-jsa` (must match `name` in wrangler.toml)
   - **Build command:** leave empty
   - **Deploy command:** `npx wrangler deploy` (the default)
   - **Root directory:** leave as is (the repo root)
   - **Production branch:** `main`
   - **Preview builds:** off
4. **Deploy**. The build creates the custom domain `jsa.sentriqsi.com` on its own (sentriqsi.com is
   already in the account). If it says a DNS record for `jsa` already exists, delete that record
   in DNS and retry the build.

## Updates

Every merge to `main` deploys to both GitHub Pages and jsa.sentriqsi.com. The `CACHE_NAME` /
`APP_BUILD` rule (PO-006) covers both.

## Moving devices to the new address

The new address is a different site to the browser. Saved JSAs, brand color, logo and other
settings stay with the old address on each device. Add the app to the home screen again from
`https://jsa.sentriqsi.com`.

## Undo

- Take the new address down: Workers & Pages > `sentriq-jsa` > Settings > **Delete**. This removes
  jsa.sentriqsi.com and the workers.dev address. GitHub Pages is not affected.
- Or remove the hosting files with a PR that deletes `wrangler.toml`, `.assetsignore`,
  `_redirects` and this file (disconnect the Worker from Git first).
