import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ffmpeg = require("ffmpeg-static");
const here = path.dirname(fileURLToPath(import.meta.url));
const library = path.resolve(here, "../../frontend-mat77/public/library");

const clips = [
  ["mat77-boardroom.png", "mat77-boardroom.mp4"],
  ["mat77-campus.png", "mat77-campus.mp4"],
  ["mat77-airport.png", "mat77-airport.mp4"],
  ["mat77-collaboration.png", "mat77-collaboration.mp4"],
  ["mat77-kigali.png", "mat77-kigali.mp4"],
  ["mat77-departure.png", "mat77-departure.mp4"],
];

if (!ffmpeg || !fs.existsSync(ffmpeg)) {
  console.error("ffmpeg-static binary not found");
  process.exit(1);
}

for (const [sourceName, destName] of clips) {
  const input = path.join(library, sourceName);
  const output = path.join(library, destName);
  if (!fs.existsSync(input)) {
    console.error(`missing ${sourceName}`);
    process.exit(1);
  }
  const result = spawnSync(
    ffmpeg,
    [
      "-y",
      "-loop",
      "1",
      "-i",
      input,
      "-vf",
      "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,zoompan=z='min(zoom+0.0009,1.12)':d=150:s=1280x720:fps=25",
      "-t",
      "6",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-an",
      output,
    ],
    { stdio: "inherit" },
  );
  if (result.status !== 0) {
    console.error(`failed ${destName}`);
    process.exit(result.status || 1);
  }
}

console.log("sample videos ready");
