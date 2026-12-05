// Regenerates src/img/og.jpg (share image) and src/wp/screenshot.png (theme thumbnail).
// Needs the preview server running: `npm run serve`, then `node tools/og-image.cjs` from landing/.
const path = require('node:path');
const sharp = require('sharp');
const { chromium } = require('playwright');
const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(assets/fonts/geist.woff2) format("woff2");font-weight:100 900}
@font-face{font-family:"Instrument Serif";src:url(assets/fonts/instrument-serif-italic.woff2) format("woff2");font-style:italic}
@font-face{font-family:"Geist Mono";src:url(assets/fonts/geist-mono.woff2) format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;font-family:Geist,sans-serif;color:#EEF4FB;background:radial-gradient(52% 70% at 78% 50%,rgba(10,162,218,.42),transparent 70%),radial-gradient(40% 50% at 0% 100%,rgba(5,103,159,.3),transparent 70%),#04080F;position:relative}
body::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(148,190,235,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(148,190,235,.12) 1px,transparent 1px);background-size:60px 60px;-webkit-mask-image:radial-gradient(60% 80% at 76% 50%,#000,transparent 80%)}
.l{position:absolute;left:72px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center}
.e{font:500 20px "Geist Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#3CC3F4}
h1{margin-top:22px;font-size:76px;font-weight:600;line-height:.98;letter-spacing:-.045em}
h1 em{display:block;font-family:"Instrument Serif",serif;font-style:italic;font-weight:400;font-size:1.12em;letter-spacing:-.015em;color:#3CC3F4}
p{margin-top:26px;font-size:25px;line-height:1.4;color:#A9B8CC}
.logo{position:absolute;left:72px;top:54px;font-size:30px;font-weight:700;letter-spacing:-.045em;color:#fff}
.logo i{font-style:normal;color:#3CC3F4;font-size:.72em;vertical-align:.52em}
img{position:absolute}
.box{right:44px;top:108px;height:430px;filter:brightness(.82)}
.bot{right:196px;top:72px;height:486px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5))}
</style></head><body>
<div class="logo">EnduNAD<i>+</i></div>
<div class="l"><div class="e">Executive Performance Protokoll</div><h1>Höchstleistung.<em>Ohne Burnout.</em></h1><p>Das 3-Säulen-Protokoll für Führungskräfte und Gründer.</p></div>
<img class="box" src="assets/img/boxside-524.webp"><img class="bot" src="assets/img/bottle-422.webp">
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
  await p.goto('http://127.0.0.1:8765/preview.html'); await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await sharp(await p.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(__dirname, '..', 'src', 'img', 'og.jpg'));
  const q = await (await b.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 })).newPage();
  await q.goto('http://127.0.0.1:8765/preview.html', { waitUntil: 'networkidle' }); await q.waitForTimeout(1500);
  await sharp(await q.screenshot()).png({ palette: true, quality: 85, effort: 8 }).toFile(path.join(__dirname, '..', 'src', 'wp', 'screenshot.png'));
  await b.close();
})();
