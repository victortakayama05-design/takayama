// Layout guard for the built page. Needs the preview server: `npm run serve`, then `node tools/check.cjs`.
// Fails on: horizontal overflow at common widths, console errors, failed requests,
// and <sup> elements that are direct children of a flex/grid container (they become separate items).
const { chromium } = require('playwright');
const URL = process.argv[2] || 'http://127.0.0.1:8765/preview.html';
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const width of [320, 360, 390, 414, 768, 1024, 1440]) {
    const mobile = width < 768;
    const ctx = await b.newContext({ viewport: { width, height: 800 }, isMobile: mobile, hasTouch: mobile });
    const p = await ctx.newPage();
    const errors = [];
    p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('requestfailed', (r) => errors.push('failed ' + r.url()));
    p.on('response', (r) => r.status() >= 400 && errors.push(r.status() + ' ' + r.url()));
    await p.goto(URL, { waitUntil: 'networkidle' });
    // open every <details> so collapsed content is measured too
    const res = await p.evaluate(() => {
      document.querySelectorAll('details').forEach((d) => (d.open = true));
      const de = document.documentElement, cw = de.clientWidth;
      const over = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (!r.width || r.right <= cw + 1) continue;
        let a = el.parentElement, clipped = false;
        while (a && a !== document.body) { if (getComputedStyle(a).overflowX !== 'visible') { clipped = true; break; } a = a.parentElement; }
        if (!clipped) over.push(`${el.tagName.toLowerCase()}.${el.getAttribute('class') || ''} right=${Math.round(r.right)}`);
      }
      const sup = [...document.querySelectorAll('sup')].filter((s) => /flex|grid/.test(getComputedStyle(s.parentElement).display)).map((s) => s.parentElement.tagName.toLowerCase() + '.' + (s.parentElement.getAttribute('class') || ''));
      return { overflow: de.scrollWidth - cw, over: over.slice(0, 4), sup: [...new Set(sup)] };
    });
    const ok = res.overflow === 0 && !res.sup.length && !errors.length;
    if (!ok) bad++;
    console.log(`${String(width).padStart(5)}px  overflow=${res.overflow}  sup-in-flex=${res.sup.length}  errors=${errors.length}  ${ok ? 'ok' : 'FAIL ' + JSON.stringify({ ...res, errors: errors.slice(0, 3) })}`);
    await ctx.close();
  }
  await b.close();
  process.exit(bad ? 1 : 0);
})();
