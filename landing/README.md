# EnduNAD+ landing pages

German pages for EnduNAD+, written as plain HTML and CSS with two small scripts (no framework), then packaged as one WordPress theme.

| URL | Page | Source |
| --- | --- | --- |
| `/` | Landing page | `src/page.html` |
| `/magazin/energie-um-17-uhr/` | Advertorial (labelled "Anzeige") for cold traffic; links to the landing page | `src/advertorial.html`, `src/advertorial.css` |
| `/briefing/` | "Executive Briefing": a narrated presentation (VSL) with the offer below it | `src/briefing.html`, `src/briefing.css`, `src/briefing.js`, `src/vsl/` |

The two extra pages need no WordPress page: the theme answers their paths itself (`src/wp/functions.php`). They are `noindex`.

| Path | What it is |
| --- | --- |
| `src/styles.css` | Shared styles (inlined into every page at build time) |
| `src/app.js` | Scroll reveals, pointer tilt, sticky mobile CTA, click and reading-depth events |
| `src/partials/` | Parts shared by the pages: icon sprite, footer, reference list (`{{> name}}`) |
| `src/vsl/script.mjs` | The briefing's script: narration, captions and scene cues in one place |
| `src/vsl/timings.json` | Word timings of the recorded narration (one entry per chapter) |
| `src/audio/c1.mp3 … c9.mp3` | The narration, one file per chapter |
| `src/img/original/` | Source product photos |
| `src/wp/` | `functions.php`, `style.css` and `screenshot.png` of the theme |
| `build.mjs` | Builds everything into `wordpress-theme/endunad-performance/` |
| `tools/check.cjs` | Layout guard: overflow at 7 widths, console errors, failed requests |
| `tools/upload.sh` | Uploads the built theme through Hostinger's file API |
| `wordpress-theme/endunad-performance/` | **The built theme, ready to upload** |

## Change something

```bash
cd landing
npm install
npm run build      # rebuilds wordpress-theme/endunad-performance/
npm run serve      # http://127.0.0.1:8765/preview.html, preview-advertorial.html, preview-briefing.html
node tools/check.cjs http://127.0.0.1:8765/preview-briefing.html   # with the server running: "ok" for every width
```

- **Offer link**: `OFFER_URL` at the top of `build.mjs` (one place, used by every button).
- **Titles, descriptions and URLs**: the `PAGES` list in `build.mjs`.
- **Copy**: the page's `.html` file. Write `NAD+` normally; the build sets the superscript.
- **Product photos**: replace the PNGs in `src/img/original/` (transparent background) and rebuild. AVIF and WebP in several widths are generated automatically.
- **Share image and theme thumbnail**: `node tools/og-image.cjs` while `npm run serve` is running.

## The briefing (VSL)

The presentation is not a video file. It is 22 HTML scenes switched by `briefing.js` on the timings of the narration, so it loads with the page, stays sharp at any size and can be edited as text.

- **Change what is shown**: the scenes in `src/briefing.html` (`<div class="sc" id="sc-…">`). Inside a scene, `data-s="2"` means "appears with the scene's third line".
- **Change what is said**: edit `src/vsl/script.mjs`, record the changed chapter again and replace its file in `src/audio/` and its entry in `src/vsl/timings.json`. The build stops if script and timings do not have the same number of words.
- **No audio files?** The build still works: the player then runs on the same timings with captions only. With the nine chapter files present, the build joins them into `assets/audio/briefing.mp3` (needs `ffmpeg`).
- Captions are on by default; if the sound cannot be played, the player continues with captions.

Events pushed to `dataLayer` (and `gtag`/`fbq` when present): `cta_click` (`cta_position`), `read_depth` (25/50/75/100, advertorial), `vsl_play`, `vsl_progress` (25/50/75/95), `vsl_chapter`, `vsl_complete`, `vsl_sound_failed`.

## Put it on WordPress

Upload the folder `wordpress-theme/endunad-performance/` to `wp-content/themes/` (or zip it and use Appearance → Themes → Add → Upload), then activate **EnduNAD+ Performance**. The previous theme stays installed, so switching back is one click.

The `preview*.html` files inside the theme folder are the same pages as static files, for checking before activation. They are marked `noindex`.

Permalinks must not be set to "Plain" (Settings → Permalinks), otherwise `/briefing/` and `/magazin/…` never reach WordPress.

## Facts on the page and where they come from

- Ingredient amounts are transcribed from the Supplement Facts panel on the box photo (`product-3.png`). Check them against the physical label.
- Health claims are limited to the EU-authorised wording for niacin and vitamin B6 (Regulation (EU) No 432/2012).
- The advertorial and the briefing follow the same rule: effects only in that wording, everything else describes biology, the cited studies or the label. The advertorial is labelled "Anzeige" at the very top.
- The testimonials and the offer link are taken unchanged from the previous page.
