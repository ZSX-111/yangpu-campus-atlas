/* Fast static checks: data integrity + bundle/asset consistency.
   Run with `npm run check` (after `npm run build`). */

import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SCHOOL,
  SCENERY,
  COLLEGES,
  FACILITY_INFO,
  SOURCES,
  METHOD,
  getBuildingStory,
} from "../js/data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};
const read = (relativePath) => readFile(path.join(root, relativePath), "utf8");
const exists = async (relativePath) => {
  try {
    await access(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
};

const campus = JSON.parse(await read("assets/campus.json"));
const html = await read("index.html");
const bundle = await read("js/app.bundle.js");

/* --- data integrity --- */
check(COLLEGES.length === 20, `expected 20 colleges, got ${COLLEGES.length}`);
check(new Set(COLLEGES.map((college) => college.id)).size === 20, "college ids are not unique");
for (const college of COLLEGES) {
  check(college.name && college.summary, `college ${college.id} lacks name/summary`);
  check(college.faculty?.lead, `college ${college.id} lacks faculty facts`);
  if (college.id === "jixu") {
    check(
      college.faculty?.stats?.length === 0,
      "continuing education must not invent faculty numbers",
    );
  } else {
    check(college.faculty?.stats?.length > 0, `college ${college.id} lacks faculty stats`);
  }
  check(college.history?.length > 0, `college ${college.id} lacks history`);
  check(
    SOURCES[college.source]?.url?.startsWith("https://"),
    `college ${college.id} lacks official source`,
  );
  if (college.buildingId) {
    check(
      campus.buildings.some((building) => building.id === college.buildingId),
      `college ${college.id} links to missing building ${college.buildingId}`,
    );
  }
}

const buildingIds = new Set(campus.buildings.map((building) => building.id));
check(buildingIds.size === campus.buildings.length, "duplicate building ids");
check(campus.buildings.length === 82, `expected 82 buildings, got ${campus.buildings.length}`);
check(campus.tracks.filter((track) => track.kind === "stadium").length === 2, "expected 2 stadiums");
check(campus.tracks.filter((track) => track.kind === "basket").length === 21, "expected 21 basketball courts");
check(campus.tracks.filter((track) => track.kind === "tennis").length === 6, "expected 6 tennis courts");
check(campus.volleyball.length === 4, "expected 4 schematic volleyball courts");
check(campus.lakes.length === 6, "expected 6 water bodies");
check(campus.roads.length === 55, "expected 55 road segments");
check(campus.greens.length === 50, "expected 50 green polygons");
check(campus.trees.length === 377, "expected 377 tree points");
check(campus.gates.length === 3, "expected 3 gates");
for (const id of Object.keys(FACILITY_INFO)) {
  check(
    campus.buildings.some((building) => building.id === id) ||
      campus.tracks.some((track) => track.id === id) ||
      campus.lakes.some((lake) => lake.id === id) ||
      campus.gates.some((gate) => gate.id === id) ||
      campus.landmarks.some((landmark) => landmark.id === id) ||
      id === "basketball-courts" ||
      id === "tennis-courts" ||
      id === "volleyball-courts",
    `facility ${id} has no underlying geometry`,
  );
}
for (const building of campus.buildings) {
  try {
    const story = getBuildingStory(building);
    check(
      story && story.st?.text && story.year?.label && story.fn?.text,
      `building ${building.id} story incomplete`,
    );
  } catch (error) {
    errors.push(`getBuildingStory(${building.id}) failed: ${error.message}`);
  }
}
check(SCENERY.length === 11, `expected 11 scenery photos, got ${SCENERY.length}`);
for (const scene of SCENERY) check(await exists(scene.src.replace(/^\.\//, "")), `missing scenery photo ${scene.src}`);
check(SCHOOL.name.includes("昆明学院"), "school name missing");
check(Object.keys(SOURCES).length >= 12, "source registry unexpectedly short");
check(METHOD.verified.length === 7 && METHOD.inferred.length === 8 && METHOD.todo.length === 6, "METHOD counts changed; update README/test");

/* --- build consistency --- */
const required = [
  "index.html",
  "styles.css",
  "styles-map.css",
  "styles-pages.css",
  "js/app.js",
  "js/app.bundle.js",
  "assets/campus.json",
  "fonts/fonts.css",
  "vendor/three.module.js",
  "vendor/controls/OrbitControls.js",
  "README.md",
  "SOURCES_AND_ASSUMPTIONS.md",
  "LICENSE",
];
for (const file of required) check(await exists(file), `missing required file ${file}`);
check(!/type=["']module["']/.test(html), "index.html still uses a module script");
check(!/importmap/.test(html), "index.html still uses an import map");
check(html.includes("./js/app.bundle.js"), "index.html does not load the classic bundle");
check(bundle.length > 500_000, `bundle unexpectedly small (${bundle.length} bytes)`);
check(bundle.includes("图书馆") && bundle.includes("博雅楼"), "bundle does not contain embedded campus data");
check(!/\bfetch\(/.test(bundle), "bundle still performs a runtime fetch()");
check(!/from\s*["']three["']/.test(bundle), "bundle left an unresolved three import");

const hashOf = async (relativePath) =>
  createHash("sha256").update(await readFile(path.join(root, relativePath))).digest("hex").slice(0, 10);
for (const [pattern, relativePath] of [
  [/fonts\/fonts\.css\?v=([a-f0-9]{10})/, "fonts/fonts.css"],
  [/styles\.css\?v=([a-f0-9]{10})/, "styles.css"],
  [/styles-map\.css\?v=([a-f0-9]{10})/, "styles-map.css"],
  [/styles-pages\.css\?v=([a-f0-9]{10})/, "styles-pages.css"],
  [/js\/app\.bundle\.js\?v=([a-f0-9]{10})/, "js/app.bundle.js"],
]) {
  const match = html.match(pattern);
  check(match, `index.html has no hashed reference for ${relativePath}`);
  if (match) {
    check(match[1] === (await hashOf(relativePath)), `${relativePath} is out of date — run npm run build`);
  }
}

/* --- local asset references from HTML --- */
for (const match of html.matchAll(/(?:src|href)=["'](\.\/[^"'#]+)["']/g)) {
  const target = match[1].split("?")[0].replace(/^\.\//, "");
  if (target.endsWith(".html")) continue;
  check(await exists(target), `index.html references missing file ${target}`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} check(s) failed:`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log("✓ data: 20 colleges · 82 buildings · 30 tracks + 4 schematic volleyball · 6 lakes · 55 roads · 377 trees");
console.log("✓ build: classic bundle embedded data, no module/importmap/runtime fetch, asset hashes current");
console.log("✓ files: all required files and scenery photos present");
