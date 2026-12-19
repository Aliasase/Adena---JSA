# Serving the JSA app at jsa.sentriqsi.com (Cloudflare)

Added Dec 19, 2026 at Andrew's request, set up the same way as the job map (map.sentriqsi.com):
a Cloudflare Worker named `sentriq-jsa` built by Cloudflare Workers Builds from this repo. This lets
the repo go private later without taking the app down. GitHub Pages keeps serving the same files at
the old address through the whole change, until Andrew decides otherwise.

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
  scope is the whole site.
- No Cloudflare Access sign-in in front of it (the job map has one). The files are the same ones
  GitHub Pages already serves publicly. Add Access later in the dashboard if wanted.
- Checked with Wrangler **4.176.0** (dry-run upload list and local serving). The deploy command
  pins that version so the first build uses the same one.

## Three separate steps, each with its own authorization from Andrew

Each step below needs Andrew's own go-ahead for that step. Approval of one is not approval of the
next.

### Step A. Merge these settings (this PR)

Merging changes nothing that crews see. No Cloudflare Worker exists yet and GitHub Pages is
unchanged. Record the merge commit SHA on `main`: that is the approved revision for Step B.

### Step B. First production deploy (Andrew, in the Cloudflare dashboard)

Before starting:

1. Check that `main` is still at the merge commit recorded in Step A. If `main` has moved, stop:
   the first build would serve a different revision. Get the newer `main` approved first.
2. **Check for an existing `jsa` record.** In Cloudflare, sentriqsi.com > DNS > Records, and
   Workers & Pages, look for anything already using `jsa.sentriqsi.com`. If something exists,
   **stop.** Write down what it is (record type, target, proxy setting, or the Worker/Pages project
   it belongs to) so it can be put back exactly, and get Andrew's separate authorization to replace
   it before going on. Cloudflare will not create the custom domain over an existing record:
   https://developers.cloudflare.com/workers/configuration/routing/custom-domains/

Then:

1. Workers & Pages > **Create application** > **Import a repository** (From Git) > **GitHub**.
2. If `Adena---JSA` is not in the list, choose **Configure GitHub app** and add `Adena---JSA` to
   the repositories Cloudflare may see (keep **Only select repositories**).
3. Select `Adena---JSA` and fill in:
   - **Project / Worker name:** `sentriq-jsa` (must match `name` in wrangler.toml)
   - **Build command:** leave empty
   - **Deploy command:** `npx wrangler@4.176.0 deploy`
   - **Root directory:** leave as is (the repo root)
   - **Production branch:** `main`
   - **Preview / non-production branch builds:** off
4. **Deploy**. In the build log, check the commit SHA it built matches Step A. The build creates the
   custom domain `jsa.sentriqsi.com`.

Before anyone but Andrew uses the new address, check on the target iPhone and iPad:

- First install: open `https://jsa.sentriqsi.com`, footer shows the expected build, Add to Home
  Screen, open from the icon.
- Offline reopen: airplane mode, close the app fully, reopen from the icon; it loads and a JSA can
  be started and saved.
- Update: after the next approved build, reopen online twice; the footer shows the new build.

### Step C. Keep automatic builds on (separate authorization)

Connecting the repo in Step B turns on builds for every push to `main`. If Andrew has not
authorized recurring builds, turn them off after the first deploy is checked: Workers & Pages >
`sentriq-jsa` > Settings > Build > disconnect the Git repository. The Worker keeps serving the
deployed revision. Reconnect only when automatic builds are authorized.

## Moving devices to the new address

The new address is a different site to the browser. Saved JSAs, brand color, logo and other
settings stay with the old address on each device and do not move.

- Before switching a device, finish or export (Save as PDF) every open JSA on the old address.
- GitHub Pages stays available during and after the switch.
- The `*.workers.dev` address is a third, separate site with its own storage. It is for checking a
  deploy only, never a fallback for a JSA in progress.

## Undo

- **Back to a known-good revision on the new address:** Workers & Pages > `sentriq-jsa` >
  Deployments, choose the earlier deployment, **Rollback**. Reversible the same way.
- **Take the new address down:** Workers & Pages > `sentriq-jsa` > Settings > Domains & Routes,
  remove `jsa.sentriqsi.com` (or delete the Worker). If a `jsa` record was replaced in Step B, put
  back the record written down there. Crews go back to the GitHub Pages address, which never
  stopped serving.
- **Remove the settings from the repo:** disconnect Git first, then a PR that deletes
  `wrangler.toml`, `.assetsignore`, `_redirects` and this file.
