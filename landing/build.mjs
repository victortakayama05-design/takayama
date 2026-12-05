// Build: src/ -> wordpress-theme/endunad-performance/ (WordPress theme + static preview.html)
// Usage: node build.mjs
import { readFile, writeFile, mkdir, rm, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import sharp from 'sharp';
import { transform } from 'esbuild';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const SLUG = 'endunad-performance';
const OUT = path.join(ROOT, 'wordpress-theme', SLUG);
const VERSION = '2.0.0';

// Single source of truth for the outbound offer link.
const OFFER_URL = 'https://nplink.net/8d72ob0g';
const TITLE = 'EnduNAD+ – Executive Performance Protokoll | Höchstleistung ohne Burnout';
const DESCRIPTION =
  'Das 3-Säulen-Protokoll für Führungskräfte und Gründer: Schlaf, Bewegung und gezielte NAD+-Unterstützung mit EnduNAD+. 250 mg Niacin, 200 mg L-Tryptophan, 60 mg EGCG pro Tagesdosis.';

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

// "NAD+" -> NAD<sup>+</sup> in text nodes only (never inside tags, <style> or <script>).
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

  const css = (await transform(await readFile(path.join(SRC, 'styles.css'), 'utf8'), { loader: 'css', minify: true })).code.trim();
  const js = (await transform(await readFile(path.join(SRC, 'app.js'), 'utf8'), { loader: 'js', minify: true, target: 'es2019' })).code.trim();
  await writeFile(path.join(OUT, 'assets', 'js', 'app.js'), js);

  let page = await readFile(path.join(SRC, 'page.html'), 'utf8');
  page = expandImages(page, manifest);
  page = supPlus(page);
  page = squeeze(page);
  page = page
    .replaceAll('{{CSS}}', css)
    .replaceAll('{{OFFER}}', OFFER_URL)
    .replaceAll('{{VERSION}}', VERSION)
    .replaceAll('{{DESCRIPTION}}', DESCRIPTION);

  const bottle = manifest.bottle.widths;
  const preload = (assets) =>
    `<link rel="preload" as="font" type="font/woff2" href="${assets}/fonts/geist.woff2" crossorigin>\n` +
    `<link rel="preload" as="font" type="font/woff2" href="${assets}/fonts/instrument-serif-italic.woff2" crossorigin>\n` +
    `<link rel="preload" as="image" type="image/avif" imagesrcset="${bottle.map((w) => `${assets}/img/bottle-${w}.avif ${w}w`).join(', ')}" imagesizes="(min-width: 980px) 250px, 130px" fetchpriority="high">`;

  // 1) Static preview (also what gets screenshotted and measured).
  const preview = page
    .replaceAll('{{HTML_ATTRS}}', 'lang="de-DE"')
    .replaceAll('{{HEAD_START}}', `<title>${TITLE}</title>\n<meta name="robots" content="noindex, nofollow">`)
    .replaceAll('{{PRELOAD}}', preload('assets'))
    .replaceAll('{{HEAD_END}}', '')
    .replaceAll('{{BODY_CLASS}}', 'class="lp"')
    .replaceAll('{{BODY_OPEN}}', '')
    .replaceAll('{{BODY_END}}', '')
    .replaceAll('{{ASSETS}}', 'assets');
  await writeFile(path.join(OUT, 'preview.html'), preview);

  // 2) WordPress template.
  const A = '<?php echo esc_url( $endunad_assets ); ?>';
  const php =
    `<?php\n/**\n * EnduNAD+ Performance – single landing page template.\n * Generated by landing/build.mjs. Edit landing/src/page.html and rebuild.\n *\n * @package EnduNAD_Performance\n */\n\nif ( ! defined( 'ABSPATH' ) ) {\n\texit;\n}\n\n$endunad_assets = get_template_directory_uri() . '/assets';\n?>` +
    page
      .replaceAll('{{HTML_ATTRS}}', 'lang="de-DE"')
      .replaceAll('{{HEAD_START}}', '')
      .replaceAll('{{PRELOAD}}', preload(A))
      .replaceAll('{{HEAD_END}}', '<?php wp_head(); ?>')
      .replaceAll('{{BODY_CLASS}}', "<?php body_class( 'lp' ); ?>")
      .replaceAll('{{BODY_OPEN}}', '<?php wp_body_open(); ?>')
      .replaceAll('{{BODY_END}}', '<?php wp_footer(); ?>')
      .replaceAll('{{ASSETS}}', A) +
    '\n';
  if ((php.match(/<\?(?!php)/g) || []).length) throw new Error('stray "<?" in template');
  await writeFile(path.join(OUT, 'index.php'), php);

  // Static extras: favicon, and the social share image when it has been generated.
  await copyFile(path.join(SRC, 'img', 'favicon.svg'), path.join(OUT, 'assets', 'img', 'favicon.svg'));
  for (const extra of ['og.jpg']) {
    await copyFile(path.join(SRC, 'img', extra), path.join(OUT, 'assets', 'img', extra)).catch(() => {});
  }
  await copyFile(path.join(SRC, 'wp', 'screenshot.png'), path.join(OUT, 'screenshot.png')).catch(() => {});

  for (const f of ['functions.php', 'style.css']) {
    const txt = (await readFile(path.join(SRC, 'wp', f), 'utf8')).replaceAll('{{VERSION}}', VERSION).replaceAll('{{TITLE}}', TITLE);
    await writeFile(path.join(OUT, f), txt);
  }

  const gz = (s) => gzipSync(Buffer.from(s)).length;
  console.log(`html  ${kb(preview.length)}  (gzip ${kb(gz(preview))})  — inline css ${kb(css.length)}`);
  console.log(`js    ${kb(js.length)}  (gzip ${kb(gz(js))})`);
  console.log(`img   ${kb(imgBytes)} total across all formats and widths`);
  console.log(`out   ${path.relative(ROOT, OUT)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
