# EnduNAD+ landing page

German single-page landing for EnduNAD+, written as plain HTML, CSS and a 1.3 kB script (no framework), then packaged as a WordPress theme.

| Path | What it is |
| --- | --- |
| `src/page.html` | The page: all copy and markup |
| `src/styles.css` | All styles (inlined into the page at build time) |
| `src/app.js` | Scroll reveals, pointer tilt, sticky mobile CTA, click events |
| `src/img/original/` | Source product photos |
| `src/wp/` | `functions.php`, `style.css` and `screenshot.png` of the theme |
| `build.mjs` | Builds everything into `wordpress-theme/endunad-performance/` |
| `tools/check.cjs` | Layout guard: overflow at 7 widths, console errors, failed requests |
| `tools/upload.sh` | Uploads the built theme through Hostinger's file API (does not activate it) |
| `wordpress-theme/endunad-performance/` | **The built theme, ready to upload** |

## Change something

```bash
cd landing
npm install
npm run build      # rebuilds wordpress-theme/endunad-performance/
npm run serve      # http://127.0.0.1:8765/preview.html
node tools/check.cjs   # with the server running: must print "ok" for every width
```

- **Offer link**: `OFFER_URL` at the top of `build.mjs` (one place, used by every button).
- **Title and description**: `TITLE` and `DESCRIPTION` in `build.mjs`.
- **Copy**: `src/page.html`. Write `NAD+` normally; the build sets the superscript.
- **Product photos**: replace the PNGs in `src/img/original/` (transparent background) and rebuild. AVIF and WebP in several widths are generated automatically.
- **Share image and theme thumbnail**: `node tools/og-image.cjs` while `npm run serve` is running.

## Put it on WordPress

Upload the folder `wordpress-theme/endunad-performance/` to `wp-content/themes/` (or zip it and use Appearance → Themes → Add → Upload), then activate **EnduNAD+ Performance**. The previous theme stays installed, so switching back is one click.

`preview.html` inside the theme folder is the same page as a static file, for checking before activation. It is marked `noindex`.

## Facts on the page and where they come from

- Ingredient amounts are transcribed from the Supplement Facts panel on the box photo (`product-3.png`). Check them against the physical label.
- Health claims are limited to the EU-authorised wording for niacin and vitamin B6 (Regulation (EU) No 432/2012).
- The testimonials and the offer link are taken unchanged from the previous page.
