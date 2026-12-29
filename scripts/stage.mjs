/* Stage the public site in dist/ for GitHub Pages.
   Only site files are copied: no node_modules, .git, tests or tooling. */

import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
if (!dist.startsWith(root + path.sep)) throw new Error("unexpected dist path");
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const entries = [
  "index.html",
  "styles.css",
  "styles-map.css",
  "styles-pages.css",
  "server.js",
  "start.bat",
  "README.md",
  "SOURCES_AND_ASSUMPTIONS.md",
  "CONTRIBUTING.md",
  "CHANGELOG.md",
  "LICENSE",
  "package.json",
  "package-lock.json",
  "scripts",
  "js",
  "assets",
  "fonts",
  "vendor",
  "preview",
];

for (const entry of entries) {
  await cp(path.join(root, entry), path.join(dist, entry), { recursive: true });
}
await writeFile(path.join(dist, ".nojekyll"), "", "utf8");
console.log(`staged the public site in dist/ (${entries.length} top-level entries + .nojekyll)`);
