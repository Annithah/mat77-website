import { writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { northSeedRows, southSupport, southSupportSeedRows } from "../dist/db/serviceCopy.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const out = join(root, "frontend-mat77", "src", "lib", "serviceSeed.json");
const bodies = new Map(southSupportSeedRows().map((row) => [row[1], row[2]]));

const north = northSeedRows().map((row) => ({
  name: row[0],
  description: row[1],
  icon: row[2],
  headline: row[3],
  highlights: row[5],
  body: row[4],
}));

const south = southSupport.map((item) => ({
  title: item.title,
  icon: item.icon,
  highlights: (item.highlights || []).join("|"),
  description: bodies.get(item.title) || item.description,
}));

writeFileSync(out, `${JSON.stringify({ north, south }, null, 2)}\n`);
console.log(`Wrote ${out}`);
