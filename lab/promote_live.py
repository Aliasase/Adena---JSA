#!/usr/bin/env python3
"""Moves the Design Lab look into the live app (owner's go-ahead, Dec 19 2026: "make that live").

    python3 lab/promote_live.py

Applies to adena-jsa.html exactly what the lab adds on top of the live file: the lab
stylesheet (lab/lab.css), the iOS press-feedback listener, and the Save as PDF file-name
step. It does NOT carry over the lab-only parts: storage keys, title, TEST chip, icon paths.
Bumps APP_BUILD to the given build and sw.js CACHE_NAME to match (PO-006).
"""
import importlib.util, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
spec = importlib.util.spec_from_file_location('build_lab', os.path.join(HERE, 'build_lab.py'))
bl = importlib.util.module_from_spec(spec); spec.loader.exec_module(bl)
once = bl.once
BUILD = sys.argv[1] if len(sys.argv) > 1 else 'p9'

p = os.path.join(ROOT, 'adena-jsa.html')
t = open(p, encoding='utf-8').read()
if 'SENTRIQ DESIGN LAB' in t:
    sys.exit('promote_live: live file is a lab build')
css = open(os.path.join(HERE, 'lab.css'), encoding='utf-8').read().replace('/*ICONS*/', bl.icon_css())
css = css.replace('SENTRIQ DESIGN LAB (test build) — visual layer only.\n   Inlined after the live stylesheet by lab/build_lab.py.',
                  'SENTRIQ VISUAL LAYER (build ' + BUILD + ', from the Design Lab) — visual layer only.')
if 'SENTRIQ VISUAL LAYER (build' not in css:
    sys.exit('promote_live: lab.css header comment changed; update the replace above')

if 'openPdfNameModal' in t:
    # Already promoted (p9 onward): swap the embedded visual layer for the current lab.css and add
    # whichever later lab features the live file lacks. Owner's go-aheads, Dec 19 2026:
    # p10 brand color ("Push that live"), p11 scrolling danger bands with beacons ("Put it live").
    added = []
    k = t.index('SENTRIQ VISUAL LAYER (build')
    start = t.rindex('/* ====', 0, k); end = t.index('</style>', k)
    t = t[:start] + css + '\n' + t[end:]
    if 'renderAccentSwatches' not in t:
        t = bl.add_brand_accent(t, 'jsa_brand_accent', BUILD)
        added.append(('Brand color in About & Company (presets + custom). One color drives every\n'
                      '    accent; safety red, amber and green stay fixed; red brand colors refused; saved per device. Screen only.',
                      'Brand color palette in About & Company, saved per device'))
    if 'function hrBody(' not in t:
        t = bl.add_beacon_bands(t, BUILD)
        added.append(('High-risk banner: striped edges replaced by translucent red bands with DANGER, STAY ALERT\n'
                      '    scrolling (top right to left, bottom left to right), each phrase led by the triangle and a spinning\n'
                      '    beacon. Still with Reduce Motion. Fatal-four item tape unchanged. Screen only.',
                      'Scrolling DANGER, STAY ALERT bands with spinning beacons on the high-risk banner'))
    if not added:
        sys.exit('promote_live: live file already has every lab feature')
    t = re.sub(r"var APP_BUILD   = '[^']*';", "var APP_BUILD   = '" + BUILD + "';", t, count=1)
    m = re.search(r"  Build p\d+ \(December 19, 2026\):[^\n]*\n(?:    [^\n]*\n)*(?=\S|\n)", t)
    last = None
    for m in re.finditer(r"  Build p\d+ \(December 19, 2026\):[^\n]*\n(?:    [^\n]*\n)*", t[:5000]):
        last = m
    if not last: sys.exit('promote_live: header comment not found')
    note = "  Build " + BUILD + " (December 19, 2026): " + " ".join(x[0] for x in added) + "\n"
    t = t[:last.end()] + note + t[last.end():]
    open(p, 'w', encoding='utf-8').write(t)
    s = os.path.join(ROOT, 'sw.js'); w = open(s, encoding='utf-8').read()
    w = re.sub(r"var CACHE_NAME = 'adena-jsa-v1\.4\.1-p\d+'; /\* APP_BUILD = 'p\d+' in adena-jsa\.html \*/",
               "var CACHE_NAME = 'adena-jsa-v1.4.1-" + BUILD + "'; /* APP_BUILD = '" + BUILD + "' in adena-jsa.html */", w)
    hist = list(re.finditer(r" \*   adena-jsa-v1\.4\.1-p\d+ +— [^\n]*\n", w))
    if not hist: sys.exit('promote_live: sw.js history not found')
    line = " *   adena-jsa-v1.4.1-" + BUILD + "  — " + "; ".join(x[1] for x in added) + " (Dec 19 2026)\n"
    w = w[:hist[-1].end()] + line + w[hist[-1].end():]
    if ("var CACHE_NAME = 'adena-jsa-v1.4.1-" + BUILD + "'") not in w:
        sys.exit('promote_live: sw.js not updated')
    open(s, 'w', encoding='utf-8').write(w)
    print('live adena-jsa.html + sw.js updated to', BUILD, [x[1] for x in added])
    sys.exit(0)
pdf_js = bl.PDF_JS.replace('/* LAB: ', '/* ' + BUILD + ': ')
pdf_modal = bl.PDF_MODAL.replace('<!-- LAB: ', '<!-- ' + BUILD + ': ')

t = re.sub(r"var APP_BUILD   = '[^']*';", "var APP_BUILD   = '" + BUILD + "';", t, count=1)
t = once(t, "async function handleSaveAsPdf(){\n  if(pdfGenerating) return;\n",
         "function handleSaveAsPdf(){ if(pdfGenerating) return; openPdfNameModal(); } /* " + BUILD + ": file name first */\n"
         "async function runSaveAsPdf(filename){\n  if(pdfGenerating) return;\n", 'handleSaveAsPdf')
t = once(t, "  if(!canShareFiles){\n    openPrintPreview();\n    return;\n  }",
         "  if(!canShareFiles){\n    setPrintTitle(filename);\n    openPrintPreview();\n    return;\n  }", 'no-share path')
t = once(t, "    var filename = buildPdfFilename();\n", "", 'filename line')
t = once(t, "function closePrintPreview(){\n", "function closePrintPreview(){\n  restorePrintTitle();\n", 'closePrintPreview')
t = once(t, "<!-- PRINT PREVIEW OVERLAY -->", pdf_modal + "\n<!-- PRINT PREVIEW OVERLAY -->", 'pdf modal')
t = once(t, "// Bind version + build footer display", pdf_js + "\n// Bind version + build footer display", 'pdf js')
i = t.index('</style>'); t = t[:i] + '\n' + css + '\n' + t[i:]
t = once(t, "if('serviceWorker' in navigator){",
         "document.addEventListener('touchstart', function(){}, {passive:true}); /* " + BUILD + ": enables :active press feedback on iOS */\n"
         "if('serviceWorker' in navigator){", 'sw block')
t = once(t, "  Build p4 (December 19, 2026): sentriqsi.com opening animation as the launch screen; Option D Sentriq logos.\n",
         "  Build p4 (December 19, 2026): sentriqsi.com opening animation as the launch screen; Option D Sentriq logos.\n"
         "  Build " + BUILD + " (December 19, 2026): Design Lab look (lab/lab.css), red danger tape on fatal-four items and the\n"
         "    high-risk banner, Save as PDF asks for a file name (default: JSA + the JSA's date). No library or engine change.\n", 'header comment')
open(p, 'w', encoding='utf-8').write(t)

s = os.path.join(ROOT, 'sw.js'); w = open(s, encoding='utf-8').read()
w = re.sub(r"var CACHE_NAME = 'adena-jsa-v1\.4\.1-p\d+'; /\* APP_BUILD = 'p\d+' in adena-jsa\.html \*/",
           "var CACHE_NAME = 'adena-jsa-v1.4.1-" + BUILD + "'; /* APP_BUILD = '" + BUILD + "' in adena-jsa.html */", w)
w = w.replace(" *   adena-jsa-v1.4.1-p8   — Sentriq logo removed from the top header (company only up top); Powered by tag and ghost stay (Dec 19 2026)\n",
              " *   adena-jsa-v1.4.1-p8   — Sentriq logo removed from the top header (company only up top); Powered by tag and ghost stay (Dec 19 2026)\n"
              " *   adena-jsa-v1.4.1-" + BUILD + "   — Design Lab look, red danger tape on fatal-four items, PDF file-name step (Dec 19 2026)\n")
if ("adena-jsa-v1.4.1-" + BUILD) not in w: sys.exit('promote_live: sw.js not updated')
open(s, 'w', encoding='utf-8').write(w)
print('live adena-jsa.html + sw.js updated to', BUILD)
