// Copies the offline Python runtime and UI fonts out of node_modules so the
// build stays self-contained (no CDN and no Google Fonts at runtime).
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const from = (p) => resolve(root, "node_modules", p);
const to = (p) => resolve(root, p);

const pyodideFiles = [
  "pyodide.js",
  "pyodide.asm.js",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];
mkdirSync(to("public/pyodide"), { recursive: true });
for (const file of pyodideFiles) {
  copyFileSync(from(`pyodide/${file}`), to(`public/pyodide/${file}`));
}
// sqlite3 is a separate Pyodide package; keep its zip committed under vendor/
// so offline builds work without network access.
const sqliteSrc = to("vendor/sqlite3-1.0.0.zip");
if (!existsSync(sqliteSrc)) {
  throw new Error("Missing vendor/sqlite3-1.0.0.zip");
}
copyFileSync(sqliteSrc, to("public/pyodide/sqlite3-1.0.0.zip"));

const fonts = [
  [
    "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
    "manrope-var.woff2",
  ],
  [
    "@fontsource-variable/manrope/files/manrope-latin-ext-wght-normal.woff2",
    "manrope-ext.woff2",
  ],
  [
    "@fontsource/fira-code/files/fira-code-latin-400-normal.woff2",
    "fira-code-400.woff2",
  ],
  [
    "@fontsource/fira-code/files/fira-code-latin-500-normal.woff2",
    "fira-code-500.woff2",
  ],
  [
    "@fontsource/fira-code/files/fira-code-latin-600-normal.woff2",
    "fira-code-600.woff2",
  ],
];
mkdirSync(to("src/assets/fonts"), { recursive: true });
for (const [src, dest] of fonts) {
  if (!existsSync(from(src))) throw new Error(`Missing font file: ${src}`);
  copyFileSync(from(src), to(`src/assets/fonts/${dest}`));
}

const manifestPkg = JSON.parse(
  (await import("node:fs")).readFileSync(from("pyodide/package.json"), "utf8"),
);
if (manifestPkg.version !== "0.26.2") {
  throw new Error(`Expected pyodide 0.26.2, found ${manifestPkg.version}`);
}
console.log("Vendored Pyodide 0.26.2 (5 files + sqlite3) and 5 font files.");
