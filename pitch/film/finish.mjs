// Builds the deck's opening film from the team's film (source/longest-two-seconds-v2.mp4):
// keeps the footage up to the black after "ScamGuard uses them." (CUT), renders ending.html (light bloom + logo)
// frame by frame, and joins them, keeping the original soundtrack for the whole length.
// Usage: node finish.mjs [--cut 28.6] -> out/opening-light.mp4 (and copies it to ../deck/assets/clips/opening.mp4 with --deck)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launch, encoder, sleep } from "../studio/cdp.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const CUT = +arg("cut", 28.6), FPS = 30;
const SRC = path.join(here, "source", "longest-two-seconds-v2.mp4");
const OUT = path.join(here, "out", "opening-light.mp4");
const END = path.join(here, "out", "ending.mp4");
fs.mkdirSync(path.join(here, "out"), { recursive: true });

// 1. render the ending
const b = await launch({ width: 1920, height: 1080 });
await b.send("Page.navigate", { url: pathToFileURL(path.join(here, "ending.html")).href });
for (let i = 0; i < 100 && !(await b.evaluate("window.__ready === true").catch(() => false)); i++) await sleep(100);
const dur = await b.evaluate("window.__duration");
const enc = encoder(END, FPS, ["-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p"]);
for (let f = 0; f < Math.round(dur * FPS); f++) {
  await b.evaluate(`window.__seek(${(f / FPS).toFixed(4)})`);
  const { data } = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 95 });
  await enc.write(Buffer.from(data, "base64"));
}
await enc.end(); b.close();

// 2. join: footage [0, CUT) + ending, with the original audio
const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", SRC, "-i", END, "-filter_complex",
  `[0:v]trim=0:${CUT},setpts=PTS-STARTPTS,fps=${FPS},format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,fps=${FPS},format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v]`,
  "-map", "[v]", "-map", "0:a", "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", OUT], { stdio: "inherit" });
if (r.status !== 0) throw new Error("ffmpeg join failed");
if (process.argv.includes("--deck")) fs.copyFileSync(OUT, path.join(here, "..", "deck", "assets", "clips", "opening.mp4"));
console.log("wrote", path.relative(process.cwd(), OUT));
