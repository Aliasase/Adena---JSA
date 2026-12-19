#!/usr/bin/env python3
"""Builds the Sentriq Design Lab test page from the live app.

    python3 lab/build_lab.py

Reads adena-jsa.html (the live app, never changed) and writes lab/sentriq-jsa.html:
same markup and JavaScript, plus the lab stylesheet (lab/lab.css) and these few
changes so the test page can't touch the live app or its saved JSAs:
  - its own storage keys (separate JSA in progress, company setting, launch-screen flag)
  - its own service worker (lab/sw.js) and home-screen manifest (lab/manifest.json)
  - build tag lab1, title "Sentriq JSA Lab", a TEST chip in the header
Each change must match exactly once, so a change in the live file stops the build
instead of producing a broken copy.
"""
import os, re, sys, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LAB_BUILD = 'lab5'

def svg(body, fill=False):
    attrs = ('fill="#000" stroke="none"' if fill else
             'fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" %s>%s</svg>' % (attrs, body)
    return 'url("data:image/svg+xml,%s")' % urllib.parse.quote(s, safe='')

ICONS = {
    'jobinfo':    svg('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2.8h6v3.4H9z"/><path d="M8.5 11h7M8.5 15h5"/>'),
    'hazards':    svg('<path d="M12 3.2 2.6 19.8h18.8z"/><path d="M12 9.8v4.6M12 17.2v.1"/>'),
    'ppe':        svg('<path d="M2.8 18.6h18.4"/><path d="M5 18.6V15a7 7 0 0 1 14 0v3.6"/><path d="M10 8.4V6.2h4v2.2"/><path d="M12 8.4v4"/>'),
    'permits':    svg('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="m9.6 14.2 2 2 3.6-4.2"/>'),
    'steps':      svg('<path d="M10 6h10M10 12h10M10 18h10"/><circle cx="5" cy="6" r="1.4"/><circle cx="5" cy="12" r="1.4"/><circle cx="5" cy="18" r="1.4"/>'),
    'conditions': svg('<circle cx="9" cy="9" r="3.3"/><path d="M9 2.6v1.3M2.6 9h1.3M4.5 4.5l.9.9M13.5 4.5l-.9.9"/><path d="M8.3 20.4h9.4a3.4 3.4 0 0 0 0-6.8 5 5 0 0 0-9.3 1.4 2.7 2.7 0 0 0-.1 5.4z"/>'),
    'supervisor': svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/><path d="M14 20h6"/>'),
    'crew':       svg('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.2 14.2c2.8 0 4.8 2.1 4.8 5.3"/>'),
}
SPARK = svg('<path d="M12 2.5c.7 4.6 3 6.9 7.5 7.5-4.5.7-6.8 3-7.5 7.5-.7-4.5-3-6.8-7.5-7.5 4.5-.6 6.8-2.9 7.5-7.5zM19 15.5c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3z"/>', fill=True)

PDF_MODAL = """<!-- LAB: PDF FILE NAME (asked before Save as PDF) -->
<div id="pdfNameModal" class="modal-overlay" style="display:none">
  <div class="modal modal-sm">
    <div class="modal-header"><h3>Save as PDF</h3><button type="button" class="modal-x" onclick="closePdfNameModal()">&times;</button></div>
    <div class="modal-body">
      <label class="field-label" for="pdfNameInput">File name</label>
      <div class="pdfname-row"><input type="text" id="pdfNameInput" class="text-input" maxlength="80" autocomplete="off" autocapitalize="words" enterkeyhint="done" onkeydown="if(event.key==='Enter'){event.preventDefault();confirmPdfName();}"><span class="pdfname-ext">.pdf</span></div>
      <div class="pdfname-hint">Filled in as JSA and the date on this JSA. Change it if you like.</div>
    </div>
    <div class="modal-footer modal-footer-row">
      <button type="button" class="btn btn-light" onclick="closePdfNameModal()">Cancel</button>
      <button type="button" class="btn btn-red" onclick="confirmPdfName()">Save PDF</button>
    </div>
  </div>
</div>"""

PDF_JS = r"""/* LAB: PDF file name. Default is "JSA " + the date stamped on the JSA at creation (state.job.date). */
function defaultPdfName(){
  var d = (state && state.job && state.job.date) ? state.job.date : toDateStr(new Date(state.created));
  return 'JSA ' + d;
}
function cleanPdfName(s){
  return (s || '').replace(/\.pdf$/i, '').replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 80);
}
function openPdfNameModal(){
  document.getElementById('pdfNameInput').value = defaultPdfName();
  document.getElementById('pdfNameModal').style.display = 'flex';
}
function closePdfNameModal(){ document.getElementById('pdfNameModal').style.display = 'none'; }
function confirmPdfName(){
  var input = document.getElementById('pdfNameInput');
  input.blur();
  var name = cleanPdfName(input.value) || defaultPdfName();
  closePdfNameModal();
  runSaveAsPdf(name + '.pdf');
}
/* Print-preview fallback: the browser's Save as PDF takes the page title as the file name */
var labSavedTitle = null;
function setPrintTitle(filename){ if(labSavedTitle === null) labSavedTitle = document.title; document.title = filename.replace(/\.pdf$/i, ''); }
function restorePrintTitle(){ if(labSavedTitle !== null){ document.title = labSavedTitle; labSavedTitle = null; } }
"""

ACCENT_HTML = """<label class="field-label" style="margin-top:16px;">Brand color</label>
      <div class="ac-swatches" id="acSwatches"></div>
      <div class="ac-name" id="acName"></div>
      <div class="ac-warn" id="acWarn" style="display:none"></div>
      """

ACCENT_JS = r"""/* Brand color: one color drives every accent (keys, tabs, focus rings, icons, readouts).
   Safety colors (red danger tape, high-risk red, hazard amber, green signed) never change.
   Saved on this device only, like the logo. Reset to Default in About & Company clears it. */
var ACCENT_KEY = '__ACCENT_KEY__';
var ACCENT_PRESETS = [
  {name:'Sentriq Teal', hex:'#3A8395', def:true},
  {name:'Steel Blue',   hex:'#2F6FA8'},
  {name:'Navy',         hex:'#1F3F73'},
  {name:'Forest Green', hex:'#2E7D4F'},
  {name:'Slate',        hex:'#4A5866'},
  {name:'Purple',       hex:'#5B4B9A'},
  {name:'Bronze',       hex:'#7A5A3A'}
];
var ACCENT_VARS = ['--ac-1','--ac-2','--ac-3','--ac-edge','--ac-ink','--ac-led','--ac-led2','--ac-paletext','--ac-line','--ac-line2',
  '--ac-tint1','--ac-tint2','--ac-soft','--ac-border','--ac-dash','--ac-deep','--ac-rgb','--ac-glow-rgb','--ac-led-rgb','--ac-edge-rgb','--ac-led2-rgb','--ac-ink-rgb'];
function acHexToRgb(h){ h = String(h||'').replace('#',''); if(h.length===3) h = h.replace(/(.)/g,'$1$1');
  var n = parseInt(h,16); return isNaN(n) || h.length!==6 ? null : [(n>>16)&255,(n>>8)&255,n&255]; }
function acRgbToHex(c){ return '#' + c.map(function(v){ v = Math.max(0,Math.min(255,Math.round(v))); return (v<16?'0':'')+v.toString(16); }).join('').toUpperCase(); }
function acMix(c, to, t){ return [c[0]+(to[0]-c[0])*t, c[1]+(to[1]-c[1])*t, c[2]+(to[2]-c[2])*t]; }
function acLum(c){ var a = c.map(function(v){ v/=255; return v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); }); return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2]; }
function acContrast(a, b){ var x = acLum(a), y = acLum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
/* Red is kept for danger items, so a red brand color is refused (hue near 0 with real saturation). */
function acIsRed(c){ var r=c[0]/255,g=c[1]/255,b=c[2]/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn;
  if(d < 0.18) return false; var h; if(mx===r) h = ((g-b)/d)%6; else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4; h*=60; if(h<0) h+=360;
  return (h >= 340 || h <= 18); }
function acPalette(hex){
  var W=[255,255,255], K=[0,0,0], DOCK=[10,14,16], c = acHexToRgb(hex); if(!c) return null;
  var n = 0; while(acContrast(c, W) < 4.6 && n++ < 40) c = acMix(c, K, 0.05);  /* white text on keys stays readable */
  var led = acMix(c, W, 0.42); n = 0; while(acContrast(led, DOCK) < 6 && n++ < 40) led = acMix(led, W, 0.08);  /* counts on the dark tab bar */
  var led2 = acMix(led, W, 0.35), glow = acMix(c, W, 0.3), edge = acMix(c, K, 0.55), ink = acMix(c, K, 0.3);
  var deep = acMix(c, K, 0.45); n = 0; while(acContrast(deep, [238,245,247]) < 7 && n++ < 40) deep = acMix(deep, K, 0.08);
  function rgb(x){ return x.map(Math.round).join(','); }
  return {'--ac-1':acRgbToHex(acMix(c,W,0.2)), '--ac-2':acRgbToHex(c), '--ac-3':acRgbToHex(acMix(c,K,0.2)), '--ac-edge':acRgbToHex(edge),
    '--ac-ink':acRgbToHex(ink), '--ac-led':acRgbToHex(led), '--ac-led2':acRgbToHex(led2), '--ac-paletext':acRgbToHex(acMix(c,W,0.8)),
    '--ac-line':acRgbToHex(acMix(c,W,0.55)), '--ac-line2':acRgbToHex(acMix(c,W,0.65)), '--ac-tint1':acRgbToHex(acMix(c,W,0.92)),
    '--ac-tint2':acRgbToHex(acMix(c,W,0.86)), '--ac-soft':acRgbToHex(acMix(c,W,0.95)), '--ac-border':acRgbToHex(acMix(c,W,0.78)),
    '--ac-dash':acRgbToHex(acMix(c,W,0.45)), '--ac-deep':acRgbToHex(deep), '--ac-rgb':rgb(acMix(c,W,0.1)), '--ac-glow-rgb':rgb(glow),
    '--ac-led-rgb':rgb(led), '--ac-edge-rgb':rgb(edge), '--ac-led2-rgb':rgb(led2), '--ac-ink-rgb':rgb(ink)};
}
function getBrandAccent(){ try{ return localStorage.getItem(ACCENT_KEY) || ''; }catch(e){ return ''; } }
function applyBrandAccent(){
  var hex = getBrandAccent(), root = document.documentElement, pal = hex ? acPalette(hex) : null;
  ACCENT_VARS.forEach(function(v){ if(pal) root.style.setProperty(v, pal[v]); else root.style.removeProperty(v); });
}
function setBrandAccent(hex){
  var warn = document.getElementById('acWarn'), c = acHexToRgb(hex);
  if(!c) return;
  if(acIsRed(c)){ warn.textContent = 'Red is kept for danger and high-risk items, so it can\'t be a brand color. Pick another color.'; warn.style.display = 'block'; return; }
  warn.style.display = 'none';
  var def = ACCENT_PRESETS[0].hex.toUpperCase() === acRgbToHex(c);
  try{ if(def) localStorage.removeItem(ACCENT_KEY); else localStorage.setItem(ACCENT_KEY, acRgbToHex(c)); }catch(e){}
  applyBrandAccent(); renderAccentSwatches();
}
function clearBrandAccent(){ try{ localStorage.removeItem(ACCENT_KEY); }catch(e){} applyBrandAccent(); renderAccentSwatches(); }
function renderAccentSwatches(){
  var box = document.getElementById('acSwatches'); if(!box) return;
  var cur = (getBrandAccent() || ACCENT_PRESETS[0].hex).toUpperCase(), name = 'Custom color';
  var html = ACCENT_PRESETS.map(function(p){
    var on = p.hex.toUpperCase() === cur; if(on) name = p.name + (p.def ? ' (default)' : '');
    return '<button type="button" class="ac-swatch' + (on ? ' on' : '') + '" style="background:' + p.hex + '" title="' + p.name + '" aria-label="' + p.name + '" onclick="setBrandAccent(\'' + p.hex + '\')"></button>';
  }).join('');
  var custom = !ACCENT_PRESETS.some(function(p){ return p.hex.toUpperCase() === cur; });
  html += '<label class="ac-swatch ac-custom' + (custom ? ' on' : '') + '" title="Custom color" aria-label="Custom color"' + (custom ? ' style="background:' + cur + '"' : '') + '>' +
          '<input type="color" value="' + cur.toLowerCase() + '" onchange="setBrandAccent(this.value)"></label>';
  box.innerHTML = html;
  document.getElementById('acName').textContent = custom ? 'Custom color ' + cur : name;
}
applyBrandAccent();
"""

BEACON_JS = r"""
/* __TAG__: high-risk banner bands — DANGER, STAY ALERT tickers with a spinning beacon before each phrase.
   The bands are built once and kept, so ticking items does not restart the scroll; only .hr-body is redrawn. */
var HR_UNIT = '<span class="hr-u"><span class="hr-tri">&#9888;&#xFE0E;</span><span class="hr-beacon"><i></i></span>DANGER, STAY ALERT</span>';
function hrBandHtml(pos){ var u=''; for(var i=0;i<16;i++) u+=HR_UNIT; return '<div class="hr-band hr-band-'+pos+'" aria-hidden="true"><div class="hr-track">'+u+'</div></div>'; }
function hrBody(el){
  var b = el.querySelector('.hr-body');
  if(!b){ el.innerHTML = hrBandHtml('top') + '<div class="hr-body"></div>' + hrBandHtml('bot'); b = el.querySelector('.hr-body'); }
  return b;
}
"""

def add_beacon_bands(t, tag):
    t = once(t, "  el.classList.add('show');\n  el.innerHTML =\n    '<div class=\"hr-banner-title\">",
             "  el.classList.add('show');\n  hrBody(el).innerHTML = /* " + tag + ": bands kept */\n    '<div class=\"hr-banner-title\">", 'hr banner body')
    t = once(t, "function updateHighRiskBanner(){\n", BEACON_JS.replace('__TAG__', tag) + "\nfunction updateHighRiskBanner(){\n", 'hr beacon js')
    return t

def add_brand_accent(t, key, tag):
    t = once(t, '<div class="co-note">Saved on this device only.', ACCENT_HTML + '<div class="co-note">Saved on this device only.', 'accent html')
    t = once(t, "function refreshAboutCompany(){\n", "function refreshAboutCompany(){\n  renderAccentSwatches(); /* " + tag + " */\n", 'accent refresh')
    t = once(t, "function resetCompanyBrand(){\n", "function resetCompanyBrand(){\n  clearBrandAccent(); /* " + tag + " */\n", 'accent reset')
    t = once(t, "// Bind version + build footer display", ACCENT_JS.replace('__ACCENT_KEY__', key) + "\n// Bind version + build footer display", 'accent js')
    return t

def icon_css():
    out = [':root{--ic-spark:%s;}' % SPARK]
    for tab, url in ICONS.items():
        out.append('.tab-btn[data-tab="%s"],#panel-%s .card-icon{--ic:%s;}' % (tab, tab, url))
    return '\n'.join(out)

def once(text, old, new, label):
    n = text.count(old)
    if n != 1:
        sys.exit('build_lab: expected 1 match for %s, found %d' % (label, n))
    return text.replace(old, new)

def main():
    src = open(os.path.join(ROOT, 'adena-jsa.html'), encoding='utf-8').read()
    css = open(os.path.join(HERE, 'lab.css'), encoding='utf-8').read().replace('/*ICONS*/', icon_css())
    t = src
    # Separate storage so the test page never reads or writes the live app's JSA or settings
    t = once(t, "var STORAGE_KEY = 'adena_jsa_current';", "var STORAGE_KEY = 'sentriq_lab_jsa_current'; /* LAB: own key */", 'STORAGE_KEY')
    t = once(t, "var COMPANY_BRAND_KEY = 'jsa_company_brand';", "var COMPANY_BRAND_KEY = 'sentriq_lab_company_brand'; /* LAB: own key */", 'COMPANY_BRAND_KEY')
    n = t.count("'jsa_splash_seen'")
    if n < 1: sys.exit('build_lab: splash key not found')
    t = t.replace("'jsa_splash_seen'", "'sentriq_lab_splash_seen'")
    # Build tag, titles
    t = re.sub(r"var APP_BUILD   = '[^']*';", "var APP_BUILD   = '" + LAB_BUILD + "';", t, count=1)
    if "var APP_BUILD   = '" + LAB_BUILD + "';" not in t: sys.exit('build_lab: APP_BUILD not found')
    t = once(t, '<title>Sentriq JSA / PTP</title>', '<title>Sentriq JSA Lab (test)</title>', 'title')
    t = once(t, '<meta name="apple-mobile-web-app-title" content="Sentriq JSA">', '<meta name="apple-mobile-web-app-title" content="JSA Lab">', 'apple title')
    t = once(t, '<meta name="theme-color" content="#111111">', '<meta name="theme-color" content="#0A0E10">', 'theme-color')
    # Icons live one folder up; manifest and sw.js resolve to lab/ on their own
    t = t.replace('href="./icons/', 'href="../icons/')
    # TEST chip in the header so it can't be mistaken for the live app
    t = once(t, '<div class="logo-mark" id="coLogoMark">A</div>',
             '<div class="logo-mark" id="coLogoMark">A</div>\n    <span class="lab-chip">Test</span>', 'header chip')
    # The live app took the lab layer in p9 (lab/promote_live.py). If it is there, swap the embedded
    # visual layer for the current lab.css; otherwise add everything as before.
    promoted = 'SENTRIQ VISUAL LAYER (build' in t
    if promoted:
        k = t.index('SENTRIQ VISUAL LAYER (build')
        start = t.rindex('/* ====', 0, k)
        end = t.index('</style>', k)
        t = t[:start] + css + '\n' + t[end:]
    else:
        # --- PDF file name (his ask, Dec 19): Save as PDF first shows a File name field, filled in with
        #     "JSA " + the date stamped on the JSA at creation; the person can change it before saving.
        t = once(t, "async function handleSaveAsPdf(){\n  if(pdfGenerating) return;\n",
                 "function handleSaveAsPdf(){ if(pdfGenerating) return; openPdfNameModal(); } /* LAB: name first */\n"
                 "async function runSaveAsPdf(filename){\n  if(pdfGenerating) return;\n", 'handleSaveAsPdf')
        t = once(t, "  if(!canShareFiles){\n    openPrintPreview();\n    return;\n  }",
                 "  if(!canShareFiles){\n    setPrintTitle(filename);\n    openPrintPreview();\n    return;\n  }", 'no-share path')
        t = once(t, "    var filename = buildPdfFilename();\n", "", 'filename line')
        t = once(t, "function closePrintPreview(){\n", "function closePrintPreview(){\n  restorePrintTitle(); /* LAB */\n", 'closePrintPreview')
        t = once(t, "<!-- PRINT PREVIEW OVERLAY -->", PDF_MODAL + "\n<!-- PRINT PREVIEW OVERLAY -->", 'pdf modal')
        t = once(t, "// Bind version + build footer display", PDF_JS + "\n// Bind version + build footer display", 'pdf js')
        # Lab stylesheet after the live one (first </style> closes the app stylesheet)
        i = t.index('</style>')
        t = t[:i] + '\n' + css + '\n' + t[i:]
        # iOS Safari only shows :active press states when a touch listener exists
        t = once(t, "if('serviceWorker' in navigator){",
                 "document.addEventListener('touchstart', function(){}, {passive:true}); /* LAB: enables :active press feedback on iOS */\n"
                 "if('serviceWorker' in navigator){", 'sw block')
    # --- Brand color (his ask, Dec 19): About & Company gets a palette; one color drives every accent.
    if 'function hrBody(' not in t:
        t = add_beacon_bands(t, 'LAB')
    if 'renderAccentSwatches' in t:
        # Live took brand color in p10: just give the lab its own key
        t = once(t, "var ACCENT_KEY = 'jsa_brand_accent';", "var ACCENT_KEY = 'sentriq_lab_brand_accent'; /* LAB: own key */", 'accent key')
    else:
        t = add_brand_accent(t, 'sentriq_lab_brand_accent', 'LAB')
    t = re.sub(r'<!--\s*\n\s*Adena JSA / PTP Application',
               '<!--\n  SENTRIQ DESIGN LAB (TEST BUILD) — generated by lab/build_lab.py from adena-jsa.html. Do not edit by hand.\n  Adena JSA / PTP Application', t, count=1)
    open(os.path.join(HERE, 'sentriq-jsa.html'), 'w', encoding='utf-8').write(t)
    print('wrote lab/sentriq-jsa.html (%d bytes)' % len(t))
    build_demo(t)

def build_demo(t):
    """Marketing copy (his ask, Dec 19): Sentriq logo where the company logo sits, no Adena.
    Buyers still replace it with their own logo in About & Company. Separate storage keys again,
    so the lab and the live app never share a JSA or a company setting with it."""
    import base64
    png = open(os.path.join(ROOT, 'branding', 'sentriq-wordmark-on-white.png'), 'rb').read()
    url = 'data:image/png;base64,' + base64.b64encode(png).decode('ascii')
    t = once(t, "var COMPANY_BRAND_DEFAULT = {",
             "/* DEMO: Sentriq wordmark for the white header plate (branding/sentriq-wordmark-on-white.png) */\n"
             "var COMPANY_LOGO_SENTRIQ = '" + url + "';\nvar COMPANY_BRAND_DEFAULT = {", 'demo logo var')
    t = once(t, "  name: 'ADENA CORPORATION',", "  name: 'SENTRIQ SAFETY INTELLIGENCE',", 'demo name')
    t = once(t, "  markColor: '#C8102E', ", "  markColor: '#41889A', ", 'demo color')
    t = once(t, "  logo: COMPANY_LOGO_ADENA,", "  logo: COMPANY_LOGO_SENTRIQ,", 'demo logo')
    for a, b in (("'sentriq_lab_jsa_current'", "'sentriq_demo_jsa_current'"),
                 ("'sentriq_lab_company_brand'", "'sentriq_demo_company_brand'"),
                 ("'sentriq_lab_splash_seen'", "'sentriq_demo_splash_seen'"),
                 ("'sentriq_lab_brand_accent'", "'sentriq_demo_brand_accent'")):
        if a not in t: sys.exit('build_lab: demo key missing ' + a)
        t = t.replace(a, b)
    t = re.sub(r"var APP_BUILD   = '[^']*';", "var APP_BUILD   = '" + LAB_BUILD + "-demo';", t, count=1)
    t = once(t, '<title>Sentriq JSA Lab (test)</title>', '<title>Sentriq JSA (demo)</title>', 'demo title')
    t = once(t, '<meta name="apple-mobile-web-app-title" content="JSA Lab">', '<meta name="apple-mobile-web-app-title" content="Sentriq JSA Demo">', 'demo apple title')
    t = once(t, 'href="./manifest.json"', 'href="./manifest-demo.json"', 'demo manifest')
    t = once(t, '<span class="lab-chip">Test</span>', '<span class="lab-chip">Demo</span>', 'demo chip')
    t = once(t, '<div class="brand-name" id="coBrandName">ADENA CORPORATION</div>', '<div class="brand-name" id="coBrandName">SENTRIQ SAFETY INTELLIGENCE</div>', 'demo header text')
    # PDF header rule in Sentriq teal instead of Adena red (applies on screen, in print and in the PDF)
    i = t.index('</style>')
    t = t[:i] + "\n/* DEMO: Sentriq teal header rule on PDF pages */\n.ph-header{border-bottom-color:#41889A;}\n" + t[i:]
    t = t.replace('SENTRIQ DESIGN LAB (TEST BUILD)', 'SENTRIQ MARKETING DEMO (Sentriq logo in the company spot)', 1)
    open(os.path.join(HERE, 'sentriq-jsa-demo.html'), 'w', encoding='utf-8').write(t)
    print('wrote lab/sentriq-jsa-demo.html (%d bytes)' % len(t))

if __name__ == '__main__':
    main()
