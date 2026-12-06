// Build: src/ -> wordpress-theme/endunad-performance/ (WordPress theme + static previews)
// Usage: node build.mjs
import { readFile, writeFile, mkdir, rm, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import sharp from 'sharp';
import { transform } from 'esbuild';
import { chapters } from './src/vsl/script.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const SLUG = 'endunad-performance';
const OUT = path.join(ROOT, 'wordpress-theme', SLUG);
const VERSION = '2.1.0';

// Single source of truth for the outbound offer link.
const OFFER_URL = 'https://nplink.net/8d72ob0g';
const TITLE = 'EnduNAD+ – Executive Performance Protokoll | Höchstleistung ohne Burnout';
const DESCRIPTION =
  'Das 3-Säulen-Protokoll für Führungskräfte und Gründer: Schlaf, Bewegung und gezielte NAD+-Unterstützung mit EnduNAD+. 250 mg Niacin, 200 mg L-Tryptophan, 60 mg EGCG pro Tagesdosis.';

// Pages. `route` is the public path served by the theme (see src/wp/functions.php).
const PAGES = [
  { id: 'home', src: 'page.html', php: 'index.php', preview: 'preview.html', css: ['styles.css'], title: TITLE, description: DESCRIPTION, bodyClass: 'lp', preloadImage: true },
  {
    id: 'advertorial',
    route: 'magazin/energie-um-17-uhr',
    src: 'advertorial.html',
    php: 'tpl-advertorial.php',
    preview: 'preview-advertorial.html',
    css: ['styles.css', 'advertorial.css'],
    title: 'Warum viele lange Arbeitstage um 17 Uhr kippen | Anzeige',
    description: 'Was hinter dem Nachmittagstief steckt, was die EU über Niacin und Vitamin B6 sagen lässt und warum ein Supplement nur die dritte Säule sein kann.',
    bodyClass: 'lp lp--adv',
  },
  {
    id: 'briefing',
    route: 'briefing',
    src: 'briefing.html',
    php: 'tpl-briefing.php',
    preview: 'preview-briefing.html',
    css: ['styles.css', 'briefing.css'],
    title: 'Executive Briefing: Warum um 17 Uhr die Energie fehlt | EnduNAD+',
    description: 'Das Briefing in fünf Minuten: das Muster hinter dem Nachmittagstief, der NAD+-Mechanismus, die in der EU zugelassenen Aussagen und das 3-Säulen-Protokoll.',
    bodyClass: 'lp lp--bf',
  },
];
const SCRIPTS = ['app.js', 'briefing.js'];

// Product photos (1000x1000 transparent PNG) -> trimmed, responsive AVIF + WebP.
const IMAGES = {
  bottle: { file: 'product-1.png', widths: [160, 240, 320, 422] },
  box: { file: 'product-2.png', widths: [200, 394] },
  boxside: { file: 'product-3.png', widths: [220, 360, 524] },
  duo: { file: 'product-4.png', widths: [300, 435, 640, 870] },
  duoside: { file: 'product-5.png', widths: [300, 420, 640, 833] },
};

const FONTS = {
  'geist.woff2': '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  'geist-mono.woff2': '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2',
  'instrument-serif-italic.woff2': '@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2',
};

const kb = (n) => (n / 1024).toFixed(1) + ' kB';
const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function buildImages() {
  const dir = path.join(OUT, 'assets', 'img');
  await mkdir(dir, { recursive: true });
  const manifest = {};
  let total = 0;
  for (const [name, { file, widths }] of Object.entries(IMAGES)) {
    const trimmed = await sharp(path.join(SRC, 'img', 'original', file)).trim({ threshold: 1 }).png().toBuffer();
    const meta = await sharp(trimmed).metadata();
    manifest[name] = { width: meta.width, height: meta.height, widths: [] };
    for (const w of widths.filter((x) => x <= meta.width)) {
      const base = sharp(trimmed).resize({ width: w, kernel: 'lanczos3' });
      const avif = await base.clone().avif({ quality: 62, effort: 7 }).toBuffer();
      const webp = await base.clone().webp({ quality: 84, alphaQuality: 92, effort: 6 }).toBuffer();
      await writeFile(path.join(dir, `${name}-${w}.avif`), avif);
      await writeFile(path.join(dir, `${name}-${w}.webp`), webp);
      manifest[name].widths.push(w);
      total += avif.length + webp.length;
    }
  }
  return { manifest, total };
}

async function buildFonts() {
  const dir = path.join(OUT, 'assets', 'fonts');
  await mkdir(dir, { recursive: true });
  for (const [out, src] of Object.entries(FONTS)) {
    await copyFile(path.join(ROOT, 'node_modules', src), path.join(dir, out));
  }
}

// ── Briefing (narrated presentation) ───────────────────────────────────────────────
// Narration lives in src/audio/c1.mp3 … c9.mp3 (one file per chapter) and word timings in
// src/vsl/timings.json. Cues are taken from the first word of every script line, so captions
// and scene changes follow the voice exactly. Without the audio files the page still builds:
// the player then runs on the same timings as a captioned, silent presentation.
const CHAPTER_GAP = 0.5; // seconds of silence between chapters
const CAP_MAX = 78; // longest caption, in characters, before a line is split
const CUT = /(?<=[.?!:,])\s+|(?<=\s–)\s+/; // after sentence punctuation, a comma or a dash
const words = (s) => s.split(/\s+/).length;

async function buildBriefing() {
  const timings = JSON.parse(await readFile(path.join(SRC, 'vsl', 'timings.json'), 'utf8'));
  const audioFiles = chapters.map((c) => path.join(SRC, 'audio', `${c.id}.mp3`));
  const hasAudio = audioFiles.every((f) => existsSync(f));
  const probe = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

  let t = 0;
  const caps = [];
  const chaps = [];
  const transcript = [];
  let productAt = 0;
  chapters.forEach((ch, ci) => {
    const tm = timings[ch.id];
    // Offsets come from the timings, not from ffprobe: a file's reported length includes MP3
    // padding (about 0.04 s per chapter) that is trimmed when the chapters are joined, and
    // adding it up would let captions drift behind the voice. The probe is only a sanity check.
    const dur = tm.duration;
    if (hasAudio && Math.abs(probe(audioFiles[ci]) - dur) > 0.4) console.warn(`! ${ch.id}: audio is ${probe(audioFiles[ci]).toFixed(2)}s, timings say ${dur}s`);
    chaps.push({ title: ch.title, at: t, n: ci + 1 });
    if (ch.product) productAt = t;
    let wi = 0;
    const text = [];
    for (const scene of ch.scenes) {
      scene.lines.forEach((line, li) => {
        // A long line becomes several captions, cut at punctuation. The written and the spoken
        // form have the same punctuation, so each cut maps to an exact word in the timings.
        const written = line.t.split(CUT);
        const spoken = line.say.split(CUT);
        let groups = [{ text: line.t, word: 0 }];
        if (line.t.length > CAP_MAX && written.length === spoken.length) {
          groups = [];
          let word = 0;
          written.forEach((piece, i) => {
            const g = groups[groups.length - 1];
            if (g && g.text.length + 1 + piece.length <= CAP_MAX) g.text += ' ' + piece;
            else groups.push({ text: piece, word });
            word += words(spoken[i]);
          });
        }
        for (const g of groups) {
          const first = tm.words[wi + g.word];
          if (!first) throw new Error(`timings for ${ch.id} are shorter than the script`);
          caps.push({ at: Math.max(t, t + first[1] - 0.06), scene: scene.id, step: li, text: g.text });
        }
        text.push(line.t);
        wi += words(line.say);
      });
    }
    if (wi !== tm.words.length) throw new Error(`${ch.id}: script has ${wi} words, timings have ${tm.words.length}`);
    transcript.push(`<h3>${ci + 1} · ${esc(ch.title)}</h3>\n<p>${text.map(esc).join(' ')}</p>`);
    t += dur + (ci < chapters.length - 1 ? CHAPTER_GAP : 0);
  });
  const total = t;

  if (hasAudio) {
    const dir = path.join(OUT, 'assets', 'audio');
    await mkdir(dir, { recursive: true });
    const inputs = audioFiles.flatMap((f) => ['-i', f]);
    const chain = audioFiles.map((_, i) => `[${i}:a]aresample=44100,aformat=channel_layouts=mono${i < audioFiles.length - 1 ? `,apad=pad_dur=${CHAPTER_GAP}` : ''}[a${i}]`).join(';');
    const concat = audioFiles.map((_, i) => `[a${i}]`).join('') + `concat=n=${audioFiles.length}:v=0:a=1[out]`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', `${chain};${concat}`, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '64k', '-ar', '44100', '-ac', '1', path.join(dir, 'briefing.mp3')]);
  }

  return {
    hasAudio,
    total,
    tokens: {
      '{{VSL_CAPTIONS}}': caps.map((c) => `<p class="cap" data-t="${c.at.toFixed(2)}" data-sc="${c.scene}" data-st="${c.step}">${esc(c.text)}</p>`).join('\n'),
      '{{VSL_CHAPTERS}}': chaps.map((c) => `<li><button type="button" class="chap" data-ch data-t="${c.at.toFixed(2)}"><span class="chap__n">${c.n}</span><span class="chap__t">${esc(c.title)}</span><span class="chap__d">${mmss(c.at)}</span></button></li>`).join('\n'),
      '{{VSL_TRANSCRIPT}}': transcript.join('\n'),
      '{{VSL_DURATION}}': total.toFixed(2),
      '{{VSL_MMSS}}': mmss(total),
      '{{VSL_PRODUCT_AT}}': productAt.toFixed(2),
      '{{VSL_AUDIO}}': hasAudio ? '{{ASSETS}}/audio/briefing.mp3?v={{VERSION}}' : '',
    },
  };
}

// <x-img name="bottle" sizes="..." alt="..." class="..." eager> -> <picture>
function expandImages(html, manifest) {
  return html.replace(/<x-img\s+([^>]*?)\/?>/g, (_, raw) => {
    const attrs = {};
    raw.replace(/([\w-]+)(?:="([^"]*)")?/g, (__, k, v) => ((attrs[k] = v ?? true), ''));
    const m = manifest[attrs.name];
    if (!m) throw new Error(`unknown image: ${attrs.name}`);
    const set = (ext) => m.widths.map((w) => `{{ASSETS}}/img/${attrs.name}-${w}.${ext} ${w}w`).join(', ');
    const largest = m.widths[m.widths.length - 1];
    const eager = attrs.eager === true;
    const cls = attrs.class ? ` class="${attrs.class}"` : '';
    const sizes = attrs.sizes || '100vw';
    return (
      `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">` +
      `<source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">` +
      `<img src="{{ASSETS}}/img/${attrs.name}-${largest}.webp" width="${m.width}" height="${m.height}" alt="${attrs.alt ?? ''}"${cls} ` +
      (eager ? 'loading="eager" fetchpriority="high" data-no-lazy="1"' : 'loading="lazy"') +
      ' decoding="async"></picture>'
    );
  });
}

// {{> name}} -> src/partials/name.html
async function includePartials(html) {
  const names = [...new Set([...html.matchAll(/\{\{> ([\w-]+)\}\}/g)].map((m) => m[1]))];
  for (const name of names) {
    const part = (await readFile(path.join(SRC, 'partials', `${name}.html`), 'utf8')).replace(/\n$/, '');
    html = html.replaceAll(`{{> ${name}}}`, part);
  }
  return html;
}

// "NAD+" -> NAD<sup>+</sup> in text nodes only (never inside tags, <style>, <script> or <svg>).
function supPlus(html) {
  let skip = false;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        if (/^<(style|script|title|svg)\b/i.test(part)) skip = true;
        if (/^<\/(style|script|title|svg)>/i.test(part)) skip = false;
        return part;
      }
      return skip ? part : part.replace(/NAD\+/g, 'NAD<sup>+</sup>');
    })
    .join('');
}

function squeeze(html) {
  return html
    .replace(/<!--(?!\[)[\s\S]*?-->/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n');
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(path.join(OUT, 'assets', 'js'), { recursive: true });

  const [{ manifest, total: imgBytes }] = await Promise.all([buildImages(), buildFonts()]);
  const briefing = await buildBriefing();

  for (const file of SCRIPTS) {
    const js = (await transform(await readFile(path.join(SRC, file), 'utf8'), { loader: 'js', minify: true, target: 'es2019' })).code.trim();
    await writeFile(path.join(OUT, 'assets', 'js', file), js);
  }

  const minCss = {};
  const css = async (file) => (minCss[file] ??= (await transform(await readFile(path.join(SRC, file), 'utf8'), { loader: 'css', minify: true })).code.trim());

  const bottle = manifest.bottle.widths;
  const preload = (assets, page) =>
    `<link rel="preload" as="font" type="font/woff2" href="${assets}/fonts/geist.woff2" crossorigin>\n` +
    `<link rel="preload" as="font" type="font/woff2" href="${assets}/fonts/instrument-serif-italic.woff2" crossorigin>` +
    (page.preloadImage
      ? `\n<link rel="preload" as="image" type="image/avif" imagesrcset="${bottle.map((w) => `${assets}/img/bottle-${w}.avif ${w}w`).join(', ')}" imagesizes="(min-width: 980px) 250px, 130px" fetchpriority="high">`
      : '');

  const A = '<?php echo esc_url( $endunad_assets ); ?>';
  const phpUrl = (p) => `<?php echo esc_url( home_url( '${p}' ) ); ?>`;
  const byId = Object.fromEntries(PAGES.map((p) => [p.id, p]));

  for (const page of PAGES) {
    let html = await includePartials(await readFile(path.join(SRC, page.src), 'utf8'));
    if (page.id === 'briefing') for (const [k, v] of Object.entries(briefing.tokens)) html = html.replaceAll(k, v);
    html = expandImages(html, manifest);
    html = supPlus(html);
    html = squeeze(html);
    const styles = (await Promise.all(page.css.map(css))).join('');
    html = html
      .replaceAll('{{CSS}}', styles)
      .replaceAll('{{OFFER}}', OFFER_URL)
      .replaceAll('{{VERSION}}', VERSION)
      .replaceAll('{{DESCRIPTION}}', page.description);

    // 1) Static preview (also what gets screenshotted and measured).
    const preview = html
      .replaceAll('{{HTML_ATTRS}}', 'lang="de-DE"')
      .replaceAll('{{HEAD_START}}', `<title>${page.title}</title>\n<meta name="robots" content="noindex, nofollow">`)
      .replaceAll('{{PRELOAD}}', preload('assets', page))
      .replaceAll('{{HEAD_END}}', '')
      .replaceAll('{{BODY_CLASS}}', `class="${page.bodyClass}"`)
      .replaceAll('{{BODY_OPEN}}', '')
      .replaceAll('{{BODY_END}}', '')
      .replaceAll('{{HOME}}', byId.home.preview)
      .replaceAll('{{URL_BRIEFING}}', byId.briefing.preview)
      .replaceAll('{{URL_ADVERTORIAL}}', byId.advertorial.preview)
      .replaceAll('{{ASSETS}}', 'assets');
    await writeFile(path.join(OUT, page.preview), preview);

    // 2) WordPress template.
    const php =
      `<?php\n/**\n * EnduNAD+ Performance – ${page.id === 'home' ? 'single landing page template' : `template for /${page.route}/`}.\n * Generated by landing/build.mjs. Edit landing/src/${page.src} and rebuild.\n *\n * @package EnduNAD_Performance\n */\n\nif ( ! defined( 'ABSPATH' ) ) {\n\texit;\n}\n\n$endunad_assets = get_template_directory_uri() . '/assets';\n?>` +
      html
        .replaceAll('{{HTML_ATTRS}}', 'lang="de-DE"')
        .replaceAll('{{HEAD_START}}', '')
        .replaceAll('{{PRELOAD}}', preload(A, page))
        .replaceAll('{{HEAD_END}}', '<?php wp_head(); ?>')
        .replaceAll('{{BODY_CLASS}}', `<?php body_class( '${page.bodyClass}' ); ?>`)
        .replaceAll('{{BODY_OPEN}}', '<?php wp_body_open(); ?>')
        .replaceAll('{{BODY_END}}', '<?php wp_footer(); ?>')
        .replaceAll('{{HOME}}', phpUrl('/'))
        .replaceAll('{{URL_BRIEFING}}', phpUrl(`/${byId.briefing.route}/`))
        .replaceAll('{{URL_ADVERTORIAL}}', phpUrl(`/${byId.advertorial.route}/`))
        .replaceAll('{{ASSETS}}', A) +
      '\n';
    if ((php.match(/<\?(?!php)/g) || []).length) throw new Error(`stray "<?" in ${page.php}`);
    const left = php.match(/\{\{[A-Z_> a-z-]+\}\}/);
    if (left) throw new Error(`unresolved token ${left[0]} in ${page.php}`);
    await writeFile(path.join(OUT, page.php), php);

    const gz = gzipSync(Buffer.from(preview)).length;
    console.log(`${page.id.padEnd(12)} html ${kb(preview.length).padStart(9)}  (gzip ${kb(gz)})`);
  }

  // Static extras: favicon, share image, theme thumbnail.
  await copyFile(path.join(SRC, 'img', 'favicon.svg'), path.join(OUT, 'assets', 'img', 'favicon.svg'));
  await copyFile(path.join(SRC, 'img', 'og.jpg'), path.join(OUT, 'assets', 'img', 'og.jpg')).catch(() => {});
  await copyFile(path.join(SRC, 'wp', 'screenshot.png'), path.join(OUT, 'screenshot.png')).catch(() => {});

  const routes = PAGES.filter((p) => p.route).map((p) => `\t\t'${p.route}' => array( '${p.php}', '${p.title.replace(/'/g, "\\'")}' ),`).join('\n');
  for (const f of ['functions.php', 'style.css']) {
    const txt = (await readFile(path.join(SRC, 'wp', f), 'utf8')).replaceAll('{{VERSION}}', VERSION).replaceAll('{{TITLE}}', TITLE).replaceAll('{{ROUTES}}', routes);
    await writeFile(path.join(OUT, f), txt);
  }

  console.log(`briefing     ${mmss(briefing.total)} · audio ${briefing.hasAudio ? 'built' : 'MISSING (silent, captioned mode)'}`);
  console.log(`img          ${kb(imgBytes)} total across all formats and widths`);
  console.log(`out          ${path.relative(ROOT, OUT)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
