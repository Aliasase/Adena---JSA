#!/usr/bin/env python3
"""Builds the isolated p11 -> candidate upgrade test (docs/RELEASE-p12.md, gate 3).

    python3 tests/build_upgrade_harness.py [--p11-ref origin/rollback/v1.4.1-p11] [--out upgrade-test]

Writes a self-contained test folder on the same origin as the live app, so iPad and phone Safari behave exactly as
they will for crews, but with nothing shared with the live app:
  - p11.html     production p11, read from the given git ref (never edited in place)
  - cand-<id>.html   the candidate, read from the working tree's adena-jsa.html; <id> is a hash of the candidate's
                 page and worker, so every rebuild gets a new page address and cache and a device can never keep
                 showing an older candidate under the same name (the TEST bar shows the id and the git commit)
  - sw-p11.js / sw-cand-<id>.js   each build's own service worker, cache prefix 'jsa-upgtest-' (the live worker's
                 cleanup only deletes 'adena-jsa-' caches, and these never touch them); registering the candidate's
                 worker at the same scope replaces sw-p11.js, which is the upgrade being tested
  - index.html   launcher: "Before (p11)" and "After (candidate)", remembers the phase; add this page to the Home
                 Screen so the installed-app storage is tested too. It can also load a pre-A-3 signed JSA (signatures
                 with no signing records, as v1.2.0-p1 saved them) into test storage, because p11 itself always
                 writes signing records and so cannot produce the legacy case A3-U1 recovers.
  - manifest.json  start_url index.html, scope ./ , name "JSA Upgrade Test"
  - installed/   the installed-app update test (Architect review of 6226dd5, finding 3): the app at a fixed page
                 address (installed/adena-jsa.html) with a fixed worker address (installed/sw.js), as crews have it on
                 the Home Screen. --installed p11 writes production p11 there; --installed candidate writes the
                 candidate at the same two addresses. Publish the p11 stage first, install it and sign a test JSA, then
                 publish the candidate stage over it: the installed app must pick up the new build, drop the p11 test
                 cache, keep the signed JSA and reopen offline. Storage keys 'upginst_', cache prefix 'jsa-upginst-'.
Storage keys get the prefix 'upgtest_' so the test never reads or writes a live JSA, company logo or brand color.
A red bar on every page says TEST, NOT FOR FIELD USE. Each edit must match exactly once, so a change in either
build stops the script instead of producing a broken copy. Publishing the folder is a separate step that needs
the Product Owner's yes; this script only writes files.
"""
import argparse, glob, hashlib, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BAR = ('<div style="position:sticky;top:0;z-index:99999;background:#b00020;color:#fff;font:bold 13px/1.3 '
       '-apple-system,sans-serif;text-align:center;padding:6px">UPGRADE TEST %s, NOT FOR FIELD USE</div>')


def git_show(ref, path):
    try:
        return subprocess.check_output(['git', '-C', ROOT, 'show', '%s:%s' % (ref, path)]).decode('utf-8')
    except subprocess.CalledProcessError:
        sys.exit('build_upgrade_harness: cannot read %s from %s' % (path, ref))


def once(text, old, new, what):
    n = text.count(old)
    if n != 1:
        sys.exit('build_upgrade_harness: %s matched %d times (expected 1)' % (what, n))
    return text.replace(old, new)


def app(html, tag, sw, key='upgtest_', icons='../icons/'):
    t = html
    t = once(t, "var STORAGE_KEY = 'adena_jsa_current';", "var STORAGE_KEY = '%sjsa_current';" % key, 'STORAGE_KEY')
    t = once(t, "var COMPANY_BRAND_KEY = 'jsa_company_brand';", "var COMPANY_BRAND_KEY = '%scompany_brand';" % key,
             'COMPANY_BRAND_KEY')
    if "var ACCENT_KEY = 'jsa_brand_accent';" in t:
        t = once(t, "var ACCENT_KEY = 'jsa_brand_accent';", "var ACCENT_KEY = '%sbrand_accent';" % key, 'ACCENT_KEY')
    t = t.replace("'jsa_splash_seen'", "'%ssplash_seen'" % key)
    t = once(t, "navigator.serviceWorker.register('./sw.js')", "navigator.serviceWorker.register('./%s')" % sw,
             'sw register')
    t = once(t, '<link rel="manifest" href="./manifest.json">', '<link rel="manifest" href="./manifest.json">',
             'manifest link')
    t = t.replace('href="./icons/', 'href="%s' % icons)
    body = t.index('<body')
    body_end = t.index('>', body) + 1
    t = t[:body_end] + BAR % tag + t[body_end:]
    if any(k in t for k in ("'adena_jsa_current'", "'jsa_company_brand'", "'jsa_brand_accent'")):
        sys.exit('build_upgrade_harness: a live storage key is still present in ' + tag)
    return t


def worker(sw, page, tag, prefix='jsa-upgtest-', icons='../icons/', launcher=True):
    t = sw
    t = once(t, "var CACHE_PREFIX = 'adena-jsa-';", "var CACHE_PREFIX = '%s';" % prefix, 'CACHE_PREFIX ' + tag)
    i = t.index("var CACHE_NAME = '") + len("var CACHE_NAME = '")
    j = t.index("'", i)
    t = t[:i] + prefix + tag + t[j:]
    t = once(t, "'./adena-jsa.html',", "'./%s'," % page, 'precache page ' + tag)
    # A test worker reads only its own cache. Its folder sits inside the scope of the live app's worker (and the
    # installed test inside the launcher's), and those workers cache any page they fetch; an origin-wide lookup could
    # keep serving a copy of the old test page from one of their caches after the new test worker takes over (Codex
    # review of fe27d2c). The live app's worker is at the top of its scope, so its origin-wide lookup is unchanged.
    t = once(t, "    caches.match(event.request).then(function(cached) {",
             "    caches.open(CACHE_NAME).then(function(own) { return own.match(event.request); }).then(function(cached) {",
             'own-cache lookup ' + tag)
    if not launcher:
        t = t.replace("'./icons/", "'%s" % icons)
        if "var CACHE_PREFIX = 'adena-jsa-" in t or "var CACHE_NAME = 'adena-jsa-" in t:
            sys.exit('build_upgrade_harness: live cache prefix still present in sw ' + tag)
        return t
    # The launcher is never served from a cache while the network is up, so a rebuilt candidate's new page name is
    # always reached; offline, the last copy is used.
    t = once(t, "  // Only handle same-origin requests\n  var url = new URL(event.request.url);\n  if (url.origin !== location.origin) return;\n",
             "  // Only handle same-origin requests\n  var url = new URL(event.request.url);\n  if (url.origin !== location.origin) return;\n"
             "  if (/\\/(index\\.html)?$/.test(url.pathname)) {\n"
             "    event.respondWith(fetch(event.request, {cache: 'no-store'}).then(function(r) {\n"
             "      var c = r.clone(); caches.open(CACHE_NAME).then(function(cache) { cache.put(event.request, c); }); return r;\n"
             "    }).catch(function() { return caches.open(CACHE_NAME).then(function(own) { return own.match(event.request); }); }));\n"
             "    return;\n  }\n", 'launcher network-first ' + tag)
    t = t.replace("'./icons/", "'../icons/")
    if "var CACHE_PREFIX = 'adena-jsa-" in t or "var CACHE_NAME = 'adena-jsa-" in t:
        sys.exit('build_upgrade_harness: live cache prefix still present in sw ' + tag)
    return t


LAUNCHER = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="manifest" href="./manifest.json">
<link rel="apple-touch-icon" href="../icons/apple-touch-icon.png">
<title>JSA Upgrade Test</title>
<style>body{font:16px/1.4 -apple-system,sans-serif;margin:0;padding:24px;background:#f4f5f7}
a{display:block;margin:14px 0;padding:18px;border-radius:12px;background:#fff;color:#111;text-decoration:none;
font-weight:bold;box-shadow:0 1px 3px rgba(0,0,0,.15)}.on{outline:3px solid #0a84ff}
.bar{background:#b00020;color:#fff;font-weight:bold;padding:8px;border-radius:8px;text-align:center}</style></head>
<body><div class="bar">UPGRADE TEST, NOT FOR FIELD USE</div>
<p>Step 1: open <b>Before</b>, make and sign the test JSA. Step 2: come back here and open <b>After</b>.</p>
<a id="b" href="./p11.html" onclick="setPhase('p11')">Before: production p11</a>
<a id="a" href="./__CANDPAGE__" onclick="setPhase('p12')">After: candidate __CAND__</a>
<p>Pre-A-3 check: tap below to load a JSA dated today that was signed before Revision A-3 (supervisor and two crew
signatures, no signing records, as a v1.2.0-p1 JSA was saved; the signature images are placeholders). Then open
<b>After</b>.</p>
<a id="seed" href="#" onclick="seedLegacy();return false;">Load a pre-A-3 signed JSA (test storage only)</a>
<p id="msg"></p>
<p>Installed-app update check: open <a id="inst" href="./installed/adena-jsa.html">the installed-app test</a> in Safari
and add it to the Home Screen. Its page and worker addresses never change between builds.</p>
<script>
function setPhase(p){ try{ localStorage.setItem('upgtest_phase', p); }catch(e){} }
function pad(n){ return (n < 10 ? '0' : '') + n; }
function seedLegacy(){
  if(localStorage.getItem('upgtest_jsa_current') && !confirm('Replace the test JSA in progress?')) return;
  var d = new Date(), day = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  var t0 = new Date(d.getTime() - 3600000).toISOString(), t1 = new Date(d.getTime() - 3000000).toISOString();
  var sig = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  var rec = {id: 'JSA-PREA3-TEST', created: t0, revised: t1,
    job: {project: 'Upgrade test', jobNumber: 'TEST', location: 'Test', date: day, startTime: '', finishTime: '', trade: '',
          crewSize: '', description: 'Pre-A-3 test JSA'},
    hazards: {fall: true}, hazardsOther: '', ppe: {hardhat: true}, ppeOther: '', permits: {}, permitsOther: '',
    steps: [{id: 1, desc: 'Rig and set pump', hazard: 'Suspended load', control: 'Tag lines'}],
    conditions: {highHeat: null, coldStress: null, heatIndex: '', weather: '', notes: ''},
    supervisor: {name: 'Test Supervisor', phone: '555-0100', sig: sig, timestamp: t0},
    crew: [{id: 1, name: 'Test Crew A', sig: sig, timestamp: t1}, {id: 2, name: 'Test Crew B', sig: sig, timestamp: t1}],
    nextStepId: 2, nextCrewId: 3};
  localStorage.setItem('upgtest_jsa_current', JSON.stringify(rec));
  document.getElementById('msg').textContent = 'Loaded a pre-A-3 signed JSA dated ' + day + '. Open After.';
}
var p = ''; try{ p = localStorage.getItem('upgtest_phase') || ''; }catch(e){}
if(p === 'p11') document.getElementById('b').className = 'on';
if(p === 'p12') document.getElementById('a').className = 'on';
</script></body></html>
"""

INSTALLED_MANIFEST = """{
  "name": "JSA Install Test",
  "short_name": "JSA Inst Test",
  "start_url": "./adena-jsa.html",
  "scope": "./",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#b00020",
  "icons": [
    {"src": "../../icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "../../icons/icon-512.png", "sizes": "512x512", "type": "image/png"}
  ]
}
"""

MANIFEST = """{
  "name": "JSA Upgrade Test",
  "short_name": "JSA Upg Test",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#b00020",
  "icons": [
    {"src": "../icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "../icons/icon-512.png", "sizes": "512x512", "type": "image/png"}
  ]
}
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--p11-ref', default='origin/rollback/v1.4.1-p11')
    ap.add_argument('--out', default='upgrade-test')
    ap.add_argument('--installed', choices=['p11', 'candidate'], default='p11',
                    help='which build the installed-app test serves at its fixed addresses')
    a = ap.parse_args()
    p11_html = git_show(a.p11_ref, 'adena-jsa.html')
    p11_sw = git_show(a.p11_ref, 'sw.js')
    cand_html = open(os.path.join(ROOT, 'adena-jsa.html'), encoding='utf-8').read()
    cand_sw = open(os.path.join(ROOT, 'sw.js'), encoding='utf-8').read()
    cand = cand_html.split("var APP_BUILD   = '", 1)[1].split("'", 1)[0]
    ident = hashlib.sha256((cand_html + '\n' + cand_sw).encode('utf-8')).hexdigest()[:10]
    try:
        head = subprocess.check_output(['git', '-C', ROOT, 'rev-parse', '--short', 'HEAD']).decode().strip()
        dirty = subprocess.call(['git', '-C', ROOT, 'diff', '--quiet', 'HEAD', '--', 'adena-jsa.html', 'sw.js'])
        commit = head + (' + uncommitted changes' if dirty else '')
    except Exception:
        commit = 'unknown commit'
    label = '%s %s (commit %s)' % (cand, ident, commit)
    page, sw_name = 'cand-%s.html' % ident, 'sw-cand-%s.js' % ident
    if "'p11'" not in p11_html.split('var APP_BUILD', 1)[1][:40]:
        sys.exit('build_upgrade_harness: %s is not build p11' % a.p11_ref)
    out = os.path.join(ROOT, a.out)
    os.makedirs(out, exist_ok=True)
    for old in glob.glob(os.path.join(out, 'cand-*.html')) + glob.glob(os.path.join(out, 'sw-cand-*.js')):
        os.remove(old)  # only this script's own earlier candidate files
    files = {
        'p11.html': app(p11_html, 'p11', 'sw-p11.js'),
        page: app(cand_html, label, sw_name),
        'sw-p11.js': worker(p11_sw, 'p11.html', 'p11'),
        sw_name: worker(cand_sw, page, cand + '-' + ident),
        'index.html': LAUNCHER.replace('__CANDPAGE__', page).replace('__CAND__', label),
        'manifest.json': MANIFEST,
    }
    # installed-app update test: same page and worker address for both stages; only the build inside changes
    if a.installed == 'p11':
        inst_tag, inst_html, inst_sw, inst_cache = 'INSTALLED-APP STAGE 1: production p11', p11_html, p11_sw, 'p11'
    else:
        inst_tag, inst_html, inst_sw, inst_cache = 'INSTALLED-APP STAGE 2: candidate ' + label, cand_html, cand_sw, cand + '-' + ident
    files['installed/adena-jsa.html'] = app(inst_html, inst_tag, 'sw.js', key='upginst_', icons='../../icons/')
    files['installed/sw.js'] = worker(inst_sw, 'adena-jsa.html', inst_cache, prefix='jsa-upginst-',
                                      icons='../../icons/', launcher=False)
    files['installed/manifest.json'] = INSTALLED_MANIFEST
    os.makedirs(os.path.join(out, 'installed'), exist_ok=True)
    for name, text in files.items():
        with open(os.path.join(out, name), 'w', encoding='utf-8') as f:
            f.write(text)
    print('wrote %s: %s (candidate %s; installed-app stage %s)' % (a.out, ', '.join(sorted(files)), label, a.installed))


if __name__ == '__main__':
    main()
