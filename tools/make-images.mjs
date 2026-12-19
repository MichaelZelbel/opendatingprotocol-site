// Makes favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png and og.png (1200x630).
//   node tools/make-images.mjs      (needs playwright-core or playwright, and Chrome)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const gRoot = execSync("npm root -g", { encoding: "utf8" }).trim();
const req = createRequire(path.join(gRoot, "x.js"));
let chromium;
for (const p of ["playwright-core", "playwright"]) { try { ({ chromium } = req(p)); break; } catch {} }
if (!chromium) throw new Error("playwright not found");
const chrome = ["C:/Program Files/Google/Chrome/Application/chrome.exe"].find((p) => fs.existsSync(p));

const fontUrl = (f) => pathToFileURL(path.join(root, "src/fonts", f)).href;
const fonts = `
@font-face{font-family:"Bricolage Grotesque";font-weight:200 800;src:url("${fontUrl("bricolage-grotesque-latin-opsz-normal.woff2")}") format("woff2-variations")}
@font-face{font-family:"Schibsted Grotesk";font-weight:400 900;src:url("${fontUrl("schibsted-grotesk-latin-wght-normal.woff2")}") format("woff2-variations")}`;

const tokens = `--deep:#0c3834;--deeper:#082b28;--on-deep:#eaf2ef;--on-deep-soft:#a9c7c0;--line-deep:#1f524c;--accent:#f2b04c;--surface:#f9fbfa;--ink:#0f2422;--ink-soft:#3f5755;--line:#c5d4ce;--canvas:#eef3f0;`;

const house = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 32 32"><path d="M4.5 15.2 16 5l11.5 10.2V27h-23z" fill="none" stroke="#eaf2ef" stroke-width="2.4" stroke-linejoin="round"/><rect x="12.6" y="15.6" width="6.8" height="7.4" rx="1" fill="#f2b04c"/></svg>`;

const icon = (size, pad) => `<!doctype html><html><body style="margin:0;background:#0c3834;width:${size}px;height:${size}px;display:grid;place-items:center">${house(Math.round(size * (1 - pad * 2)))}</body></html>`;

const og = `<!doctype html><html><head><style>${fonts}
:root{${tokens}}
*{box-sizing:border-box}
body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;font-family:"Schibsted Grotesk",sans-serif;color:var(--on-deep);
background:radial-gradient(760px 520px at 80% 40%,var(--line-deep),transparent 70%),linear-gradient(180deg,var(--deep),var(--deeper))}
.mk{position:absolute;left:72px;top:60px;display:flex;align-items:center;gap:14px;font:700 30px "Bricolage Grotesque";letter-spacing:-0.02em}
h1{position:absolute;left:72px;top:190px;margin:0;font:700 82px/1.02 "Bricolage Grotesque";letter-spacing:-0.035em;font-variation-settings:"opsz" 96;width:640px}
p{position:absolute;left:72px;bottom:64px;margin:0;font-size:28px;line-height:1.4;width:600px;color:var(--on-deep-soft)}
.win{position:absolute;border:1.5px solid rgb(234 242 239/.25);border-radius:16px;background:rgb(234 242 239/.07)}
.card{position:absolute;left:770px;top:88px;width:320px;background:var(--surface);color:var(--ink);border-radius:28px;padding:26px;transform:rotate(-2.5deg);box-shadow:0 40px 70px -30px rgba(2,20,18,.8);display:grid;gap:16px}
.top{display:flex;gap:14px;align-items:center;border-bottom:1px solid var(--line);padding-bottom:14px}
.av{width:50px;height:50px;border-radius:50%;background:var(--deep)}
.nm{font:700 24px "Bricolage Grotesque";letter-spacing:-0.02em;line-height:1.1}.sb{color:var(--ink-soft);font-size:16px}
.lb{color:var(--ink-soft);font:650 13px "Schibsted Grotesk";letter-spacing:.05em;text-transform:uppercase;margin-bottom:6px}
.ch{display:flex;gap:6px;flex-wrap:wrap}.ch b{font-weight:600;font-size:16px;padding:7px 12px;border-radius:999px;background:var(--canvas);border:1px solid var(--line)}
.bar{height:9px;border-radius:5px;background:var(--line);margin-bottom:7px}
.tt{position:absolute;left:929px;top:470px;height:42px;border-left:2px dashed var(--on-deep-soft)}
.hs{position:absolute;left:870px;top:508px}
</style></head><body>
<div class="win" style="left:700px;top:40px;width:200px;height:150px;opacity:.7"></div>
<div class="win" style="left:1040px;top:300px;width:200px;height:150px;opacity:.55"></div>
<div class="win" style="left:690px;top:380px;width:170px;height:130px;border-style:dashed;background:none;opacity:.5"></div>
<div class="mk">${house(46)}Open Dating Protocol</div>
<h1>Dating apps close. Your profile shouldn\u2019t.</h1>
<p>Shared rules for dating apps. Your profile lives in your own account.</p>
<div class="card"><div class="top"><div class="av"></div><div><div class="nm">Your profile</div><div class="sb">in your own account</div></div></div>
<div><div class="lb">About</div><div class="bar" style="width:92%"></div><div class="bar" style="width:66%"></div></div>
<div><div class="lb">Open to</div><div class="ch"><b>dating</b><b>friendship</b></div></div>
<div><div class="lb">Where</div><div class="ch"><b>in person</b><b>vrchat</b></div></div></div>
<div class="tt"></div>
<div class="hs"><svg width="120" height="108" viewBox="0 0 120 108"><path d="M12 54 60 12l48 42v48H12z" fill="#082b28" stroke="#eaf2ef" stroke-width="3" stroke-linejoin="round"/><rect x="48" y="58" width="24" height="26" rx="3" fill="#f2b04c"/></svg></div>
</body></html>`;

const browser = await chromium.launch({ executablePath: chrome, headless: true });
async function shoot(html, w, h, file) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const tmp = path.join(root, "tools", ".tmp.html");
  fs.writeFileSync(tmp, html);
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const buf = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
  fs.rmSync(path.join(root, "tools", ".tmp.html"), { force: true });
  if (file) fs.writeFileSync(path.join(root, file), buf);
  return buf;
}

await shoot(icon(180, 0.2), 180, 180, "apple-touch-icon.png");
await shoot(icon(192, 0.14), 192, 192, "icon-192.png");
await shoot(icon(512, 0.14), 512, 512, "icon-512.png");
await shoot(og, 1200, 630, "og.png");

// favicon.ico: three PNG images inside one ICO container (16, 32, 48).
const sizes = [16, 32, 48];
const pngs = [];
for (const s of sizes) pngs.push(await shoot(icon(s, s <= 16 ? 0.08 : 0.12), s, s));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = [];
sizes.forEach((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  dir.push(e);
});
fs.writeFileSync(path.join(root, "favicon.ico"), Buffer.concat([header, ...dir, ...pngs]));
await browser.close();
console.log("images done");
