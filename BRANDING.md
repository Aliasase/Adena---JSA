# Branding — Sentriq product brand + customer company placeholder

**Build:** v1.4.1-p8 (December 19, 2026; p3 December 16, p2 December 11) · **Scope:** branding and UI only. No hazard/control library data, suggestion engine logic, signature, acknowledgment or document-integrity behavior was changed.

## Two brands, two places

| Brand | What it is | Where it appears | Changeable? |
|---|---|---|---|
| **Sentriq** (product owner) | The product's own brand | App icon, launch screen, About screen, faint shield behind the form, shield + SENTRIQ in the header beside the company logo (p3), "Powered by SENTRIQ" tag at the bottom right of every screen (p3), "Powered by SENTRIQ" footer on each PDF page | Fixed (`PRODUCT_BRAND` in `adena-jsa.html`) |
| **Company** (customer) | The company using the app | App header (top-left) and PDF header | Per deployment (`COMPANY_BRAND_DEFAULT`) and per device (About & Company) |

Since p8 the top header is company-only (company logo and the app line): a customer using the app under its own name won't want Sentriq up top. Sentriq stays in the "Powered by" tag, the ghost background, the launch screen, the icons and the PDF footer. (p3 to p7 showed the Sentriq shield beside the company logo.) The PDF header stays company-only; Sentriq stays in the PDF footer.

## Design rules

- **Ghost background:** shield only, no words, 5% opacity (`.brand-ghost`). It never takes taps (`pointer-events:none`) and is never printed or included in the PDF.
- **PDF:** no watermark across the body of the signed JSA. A watermark can read as "draft" to a GC, carrier or OSHA, and blurs on copies. Sentriq appears only as the small footer mark.
- **Launch screen (p4):** the sentriqsi.com opening animation, same drawing and timings (network burst, shield draws in, orb ignites and sends signal rings, SENTRIQ / SAFETY INTELLIGENCE / Intelligence That Protects. rise in). It ends on the hero frame the owner picked (without the site's Under Construction badge), holds briefly and fades into the app at 4.2 s. Once per app session, from the home screen or the browser; a tap skips it. Inter is embedded as a small subset so it looks the same offline. With Reduce Motion on, the finished frame shows for 1.5 s. Code: `#brandSplash` markup and the inline script right after it in `adena-jsa.html`.

## Swapping the company for a customer deployment

Edit `COMPANY_BRAND_DEFAULT` in `adena-jsa.html`:

```js
var COMPANY_BRAND_DEFAULT = {
  name: 'ADENA CORPORATION',  // header + PDF header text
  markColor: '#C8102E',       // square behind the letter mark when no logo is set
  logo: COMPANY_LOGO_ADENA,   // image URL or data URL; empty = letter mark
  wordmark: true              // logo already carries the company name
};
```

With no logo, the mark is the first letter of the company name on `markColor`. With `wordmark: true`, the logo stands alone (on a white plate in the black header) and the name text is hidden in the header and PDF header; the name is still used elsewhere. Since p3 the Adena default is the full Adena Corporation logo, embedded as `COMPANY_LOGO_ADENA` (source: `branding/adena-corporation-logo.png`, trimmed from the owner's file) so it works offline and in the PDF. Then bump `CACHE_NAME` (sw.js) and `APP_BUILD` together, as for any deploy.

On a single device: **ⓘ → About & Company** (or tap the version number in the footer). Set the company name and upload a logo (scaled to 240 px PNG; a logo at least 1.8 times wider than tall is treated as a wordmark). It is saved in `localStorage` under `jsa_company_brand`, separate from the JSA (`adena_jsa_current`), so New JSA and the daily reset leave it alone. **Reset to Default** returns to `COMPANY_BRAND_DEFAULT`. A device record only overrides the default logo if a logo was uploaded or removed there (`logoSet`); p2 records that saved only a name keep the default logo.

## Assets (`branding/`)

- `adena-corporation-logo.png` — Adena Corporation full logo (company default since p3), 390x142, transparent.

Since p4 every Sentriq still logo is the owner's **Option D** mark (shield, S, the i, two signal rings and the glowing orb), matching sentriqsi.com. The p2/p3 shield-only SVGs were removed.

- `sentriq-mark.svg` — Option D still mark, transparent, for dark backgrounds (same drawing as `sentriqShieldSvg()` in the app: header, About, ghost background).
- `sentriq-mark-still-rings-transparent.png` — owner's Option D transparent PNG (816x1000), for light backgrounds.
- `sentriq-mark-96.png` — the same, trimmed to 75x96; embedded as `SENTRIQ_SHIELD_PNG` for the Powered by tag and the PDF footer.
- `sentriq-app-icon-1024.png` — owner's Option D app icon; source of `icons/icon-192.png`, `icons/icon-512.png`, `icons/apple-touch-icon.png` (180).

Icons are marked `any maskable`; the shield sits inside the Android safe zone.
