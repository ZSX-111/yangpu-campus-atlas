/* =========================================================
   Build the browser-ready, classic-script bundle.
   - esbuild bundles Three.js + app.js + campus.json into one file
   - no runtime fetch / import map / ES module requirement
   - refreshes the content-hash query string in index.html
   ========================================================= */

import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(root, "js", "app.bundle.js");

const result = await build({
  absWorkingDir: root,
  entryPoints: ["js/app.js"],
  outfile: outFile,
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2018"],
  platform: "browser",
  charset: "utf8",
  legalComments: "eof",
  loader: { ".json": "json" },
  alias: {
    three: path.join(root, "vendor", "three.module.js"),
  },
  logLevel: "info",
  banner: {
    js: "/*! 一园洋浦 · 昆明学院校园交互志 — built from js/app.js; see README.md and SOURCES_AND_ASSUMPTIONS.md */",
  },
});

if (result.errors.length) {
  process.exitCode = 1;
  throw new Error("esbuild reported errors");
}

const hashOf = async (relativePath) => {
  const contents = await readFile(path.join(root, relativePath));
  return createHash("sha256").update(contents).digest("hex").slice(0, 10);
};

let html = await readFile(path.join(root, "index.html"), "utf8");
const assets = [
  "./fonts/fonts.css",
  "./styles.css",
  "./styles-map.css",
  "./styles-pages.css",
  "./js/app.bundle.js",
];

for (const asset of assets) {
  const rel = asset.replace(/^\.\//, "").split("?")[0];
  const hash = await hashOf(rel);
  const escaped = asset.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(${escaped})(?:\\?v=[^"'\\s>]+)?`, "g");
  html = html.replace(pattern, `$1?v=${hash}`);
}

await writeFile(path.join(root, "index.html"), html, "utf8");
console.log(`built js/app.bundle.js (${(await readFile(outFile)).length} bytes) and refreshed asset hashes`);
