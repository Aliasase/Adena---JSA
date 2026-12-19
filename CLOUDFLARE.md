# Serving the JSA app at jsa.sentriqsi.com (Cloudflare)

Added Dec 19, 2026 at Andrew's request, set up the same way as the job map (map.sentriqsi.com):
a Cloudflare Worker named `sentriq-jsa`, deployed on purpose from one authorized commit (from an iPad
through GitHub Actions, or from a computer). This lets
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
- Checked with Wrangler **4.176.0** (dry-run upload list and local serving). The deploy script
  pins that version.

## Three separate steps, each with its own authorization from Andrew

Each step below needs Andrew's own go-ahead for that step. Approval of one is not approval of the
next. **Merging to `main` never publishes anything to Cloudflare.** The repo is not connected to
Cloudflare Workers Builds, and the GitHub deploy workflow runs only when Run workflow is pressed,
so no push or merge can deploy.

### Step A. Merge these settings (this PR)

Merging changes nothing crews see: no Cloudflare Worker exists yet and GitHub Pages is unchanged.

### Step B. First production deploy, by hand, of one authorized commit

Andrew authorizes one exact full commit SHA for deployment (separately from the merge). Nothing
else may be deployed.

Before starting, **check for an existing `jsa` record.** In Cloudflare, sentriqsi.com > DNS >
Records, and Workers & Pages, look for anything already using `jsa.sentriqsi.com`. If something
exists, **stop.** Write down what it is (record type, target, proxy setting, or the Worker/Pages
project it belongs to) so it can be put back exactly, and get Andrew's separate authorization to
replace it before going on. Cloudflare will not create the custom domain over an existing record:
https://developers.cloudflare.com/workers/configuration/routing/custom-domains/

Then deploy one of two ways. Both run the same guard script and refuse any other commit.

#### B1. From an iPad or phone (GitHub Actions, no computer needed)

Two controls are enforced by `.github/workflows/cf-deploy-pinned.yml` before anything is published:

1. **Release record on `main`.** `deploy/RELEASE_AUTHORIZATION` names the one commit that may be
   deployed (`sha=<full SHA>`; `sha=none` means nothing). The real-deploy job refuses any other
   commit. Changing that line is a Lane 2 pull request, so it carries the Architect's APPROVE and
   Andrew's authorization of that exact SHA in the PR record. This works on every GitHub plan,
   public or private.
2. **Protected `production` environment.** The Cloudflare token and account ID are environment
   secrets of `production`, so only the real-deploy job can read them. The check job has no
   credentials at all.

The workflow runs only when someone presses Run workflow (never on a push or merge). It has two jobs:

- **Check** (always, no credentials): refuses a SHA that is not a full SHA or not on `main`, reports
  whether main's release record authorizes it, and runs a dry run that uploads nothing.
- **Deploy** (only with **Check only** unticked, only from `main`, only in `production`): repeats the
  SHA and `main` checks, refuses unless main's release record names exactly that SHA, then runs
  `scripts/cf-deploy-pinned.sh` (clean checkout, exact HEAD, Wrangler 4.176.0).

One-time setup, all in Safari, **only after this workflow is merged and Andrew says to add the
token**:

1. **Environment.** github.com > `Adena---JSA` > Settings > Environments > **New environment** >
   `production`. Under **Deployment branches and tags** choose **Selected branches and tags** and add
   `main`. Under **Required reviewers** add Andrew (leave **Prevent self-review** off, because Andrew
   both starts and approves the run). Save.
2. **Cloudflare API token.** Cloudflare dashboard > My Profile > API Tokens (or Manage Account >
   Account API Tokens) > **Create Token** > **Custom token**, with only:
   - Account > **Workers Scripts** > Edit (this account only)
   - Zone > **Workers Routes** > Edit, Zone Resources: Include > Specific zone > `sentriqsi.com`
   Optionally set an expiry date. Copy it once. Never paste it into a chat, message, issue or the repo.
3. **Account ID.** Workers & Pages overview, right side: **Account ID**.
4. **Environment secrets.** In the `production` environment page: **Add environment secret**, twice:
   `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Do not add them as repository secrets.

Each deploy:

1. A Lane 2 PR sets `sha=` in `deploy/RELEASE_AUTHORIZATION` to the commit to deploy (with the
   Architect's APPROVE and Andrew's authorization of that SHA) and is merged.
2. github.com > `Adena---JSA` > **Actions** > **Deploy pinned commit to Cloudflare** >
   **Run workflow** (branch `main`). Paste the same full SHA, leave **Check only** ticked, run. The
   check log must say the commit is authorized and list only the live app files as assets.
3. Run again with the same SHA and **Check only** unticked. GitHub pauses the deploy job and asks the
   required reviewer to **Review deployments** > **Approve and deploy**. Approve only if the SHA shown
   in the run's inputs is the authorized one.

If the real deploy stops with a Cloudflare permission error, the error names what is missing. Add
only that to the token and run again.

**When the repo goes private.** GitHub's docs say that on GitHub Free and Pro, private repositories
do not get environment required reviewers, and on GitHub Free they do not get environment secrets
either (https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments).
Before making the repo private, remove the two environment secrets and the Cloudflare token, so the
deploy job refuses. The release record still applies on every plan, but the credential protection
does not. Re-enable production deploys from GitHub only after Andrew decides how to protect the
credentials on the plan he has (for example a plan with environment protection for private repos,
or deploying from a computer with B2). Until then the workflow cannot deploy, because the deploy job
refuses when the secrets are missing.

#### B2. From a computer

On a computer with Node.js 22.19 or later, signed in to the Cloudflare account:

```
git clone https://github.com/Aliasase/Adena---JSA jsa-deploy
cd jsa-deploy
git checkout --detach <AUTHORIZED_FULL_SHA>
npx --yes wrangler@4.176.0 login
DRY_RUN=1 bash scripts/cf-deploy-pinned.sh <AUTHORIZED_FULL_SHA>
bash scripts/cf-deploy-pinned.sh <AUTHORIZED_FULL_SHA>
```

`scripts/cf-deploy-pinned.sh` refuses to upload anything unless Git confirms the checkout is clean
(all untracked and ignored files counted, whatever the local Git settings) and HEAD is exactly the
authorized SHA; any Git error also stops it. `bash tests/cf-deploy-pinned.test.sh` checks these
refusals with a stub in place of npx (it never deploys). It deploys with Wrangler 4.176.0 and labels the deployment with the SHA
(tag = first 7 characters, message = full SHA), so Workers & Pages > `sentriq-jsa` > Deployments
shows which commit is live. The dry run must list only `adena-jsa.html`, `sw.js`, `manifest.json`,
`icons/*.png` and `_redirects` being read as assets.

The first deploy creates the Worker `sentriq-jsa` and the custom domain `jsa.sentriqsi.com`.

Before anyone but Andrew uses the new address, check on the target iPhone and iPad:

- First install: open `https://jsa.sentriqsi.com`, footer shows the expected build, Add to Home
  Screen, open from the icon.
- Offline reopen: airplane mode, close the app fully, reopen from the icon; it loads and a JSA can
  be started and saved.
- Update: after the next authorized deploy, reopen online twice; the footer shows the new build.

Every later deploy is the same: a new authorized SHA (recorded in `deploy/RELEASE_AUTHORIZATION`
for B1), then B1 or B2.

### Step C. Connecting the repo to Cloudflare builds (only with separate authorization)

Not part of this setup. If Andrew later authorizes it, the exact-SHA gate must stay:

- Connect the repo in Workers & Pages with **Deploy command** `npx wrangler@4.176.0 versions upload`
  (never `wrangler deploy`). Builds then only upload versions; nothing goes live.
- Non-production branch builds stay off.
- Going live stays a separate, explicit act: in Deployments, promote only the version built from
  the authorized SHA (check the commit in its build), or run the Step B script instead.

References: https://developers.cloudflare.com/workers/ci-cd/builds/ and
https://developers.cloudflare.com/workers/versions-and-deployments/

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
- **Stop deploys from GitHub:** set `sha=none` in `deploy/RELEASE_AUTHORIZATION`, or delete the
  `production` environment's secrets in GitHub and the token in Cloudflare. Either way the deploy job
  refuses.
- **Remove the settings from the repo:** a PR that deletes `wrangler.toml`, `.assetsignore`,
  `_redirects`, `scripts/`, `deploy/`, `.github/workflows/cf-deploy-pinned.yml` and this file (disconnect Git first if Step C was
  ever done).
