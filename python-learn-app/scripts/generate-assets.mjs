// Exports crisp brand assets from vector sources (scripts/logo-svg.mjs).
// Usage: node scripts/generate-assets.mjs [--android]
import { chromium } from "@playwright/test";
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as art from "./logo-svg.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const fontPath = resolve(root, "src/assets/fonts/manrope-var.woff2");
const fontUrl = `file://${fontPath}`;
const androidArg = process.argv.includes("--android");
const resDir = resolve(root, "android/app/src/main/res");

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function render(svg, width, height, outPath, transparent = true) {
  const html = `<!doctype html><html><head><style>
    @font-face { font-family: "Manrope"; src: url("${fontUrl}") format("woff2"); font-weight: 200 800; }
    html, body { margin: 0; padding: 0; background: transparent; }
    svg { display: block; }
  </style></head><body>${svg}</body></html>`;
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  mkdirSync(dirname(outPath), { recursive: true });
  await page.screenshot({
    path: outPath,
    omitBackground: transparent,
    clip: { x: 0, y: 0, width, height },
  });
}

function svgFile(body, width, height, viewBox = `0 0 ${width} ${height}`) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}">${body}</svg>`;
}

if (!androidArg) {
  // Web / PWA / favicon assets.
  await render(
    art.iconSvg({ size: 1024 }),
    1024,
    1024,
    resolve(root, "public/logo-1024.png"),
  );
  await render(
    art.iconSvg({ size: 512 }),
    512,
    512,
    resolve(root, "public/icons/icon-512.png"),
  );
  await render(
    art.iconSvg({ size: 192 }),
    192,
    192,
    resolve(root, "public/icons/icon-192.png"),
  );
  await render(
    art.maskableSvg(512),
    512,
    512,
    resolve(root, "public/icons/icon-maskable-512.png"),
  );
  await render(
    art.iconSvg({ size: 180, rounded: false }),
    180,
    180,
    resolve(root, "public/icons/apple-touch-icon.png"),
  );
  await render(
    art.iconSvg({ size: 32, wordmark: false }),
    32,
    32,
    resolve(root, "public/icons/favicon-32.png"),
  );
  writeFileSync(
    resolve(root, "public/icons/favicon.svg"),
    art.iconSvg({ size: 64, wordmark: false }),
  );
  await render(
    art.brandMarkSvg(64),
    64,
    64,
    resolve(root, "public/icons/brand-mark.png"),
  );
  console.log("Generated web icons in public/icons/");
} else {
  if (!existsSync(resDir))
    throw new Error(
      "android/ project not found — run npx cap add android first",
    );
  const densities = [
    ["mdpi", 1],
    ["hdpi", 1.5],
    ["xhdpi", 2],
    ["xxhdpi", 3],
    ["xxxhdpi", 4],
  ];
  for (const [name, scale] of densities) {
    const dir = resolve(resDir, `mipmap-${name}`);
    mkdirSync(dir, { recursive: true });
    const legacy = Math.round(48 * scale);
    const adaptive = Math.round(108 * scale);
    await render(
      art.iconSvg({ size: legacy }),
      legacy,
      legacy,
      resolve(dir, "ic_launcher.png"),
    );
    await render(
      art.roundIconSvg(legacy),
      legacy,
      legacy,
      resolve(dir, "ic_launcher_round.png"),
    );
    await render(
      art.adaptiveForegroundSvg(adaptive),
      adaptive,
      adaptive,
      resolve(dir, "ic_launcher_foreground.png"),
    );
    await render(
      art.monochromeSvg(adaptive),
      adaptive,
      adaptive,
      resolve(dir, "ic_launcher_monochrome.png"),
    );
  }

  // Android 12+ splash icon (drawable-nodpi keeps one crisp bitmap for all densities).
  await render(
    art.splashIconSvg(288),
    288,
    288,
    resolve(resDir, "drawable/splash_icon.png"),
  );

  // Legacy splash bitmaps: match whatever sizes the Capacitor template shipped.
  const splashDirs = readdirSync(resDir).filter(
    (d) =>
      d.startsWith("drawable") && existsSync(resolve(resDir, d, "splash.png")),
  );
  for (const dirName of splashDirs) {
    const file = resolve(resDir, dirName, "splash.png");
    const buf = readFileSync(file);
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    const svg = art.splashArtSvg({ width, height });
    await render(svg, width, height, file);
    console.log(`splash ${dirName}/splash.png ${width}x${height}`);
  }
  console.log(
    "Generated Android launcher, monochrome, adaptive and splash assets.",
  );
}

await browser.close();
