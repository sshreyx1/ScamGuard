// Renders deck clips from recorded scenes: extracts the recording's frames, then draws editor.html frame by frame
// (60 fps, 1920x1080) into an MP4 + a poster JPG. Needs the pitch folder served over HTTP (editor.html imports modules):
//   python -m http.server 8770 --directory pitch
// Usage: node edit.mjs [clip ...]   (default: all clips in edits.mjs)   --base http://127.0.0.1:8770/studio/
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launch, encoder } from "./cdp.mjs";
import { CLIPS } from "./edits.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "http://127.0.0.1:8770/studio/");
const names = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !(all[i - 1] || "").startsWith("--"));
const FPS = 60;

for (const name of names.length ? names : Object.keys(CLIPS)) {
  const clip = CLIPS[name];
  const raw = path.join(here, "out", "raw", `${clip.scene}.mp4`), dir = path.join(here, "out", "frames", clip.scene);
  if (!fs.existsSync(raw)) { console.log(`${name}: no recording of ${clip.scene} yet, skipped`); continue; }
  if (!fs.existsSync(dir) || fs.statSync(dir).mtimeMs < fs.statSync(raw).mtimeMs) {
    fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    spawnSync("ffmpeg", ["-v", "error", "-i", raw, "-q:v", "2", path.join(dir, "%05d.jpg")], { stdio: "inherit" });
  }
  const b = await launch({ width: 1920, height: 1080, scale: 1 });
  await b.send("Page.navigate", { url: `${BASE}editor.html?clip=${encodeURIComponent(name)}&render` });
  for (let i = 0; i < 300 && !(await b.evaluate("window.__ready === true").catch(() => false)); i++) await new Promise((r) => setTimeout(r, 100));
  const dur = await b.evaluate("window.__duration");
  const out = path.join(here, "out", "clips", `${name}.mp4`);
  const enc = encoder(out, FPS, ["-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an"]);
  const n = Math.round(dur * FPS), t0 = Date.now();
  for (let f = 0; f < n; f++) {
    await b.evaluate(`window.__seek(${(f / FPS).toFixed(5)})`);
    const { data } = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 94 });
    await enc.write(Buffer.from(data, "base64"));
  }
  await enc.end();
  await b.evaluate(`window.__seek(${Math.min(dur - .05, clip.poster ?? dur / 2)})`);
  const { data } = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 90 });
  fs.writeFileSync(out.replace(/\.mp4$/, ".jpg"), Buffer.from(data, "base64"));
  b.close();
  console.log(`${name}: ${dur.toFixed(1)} s, ${n} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s -> ${path.relative(process.cwd(), out)}`);
}
