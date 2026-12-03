// Renders the ScamGuard launch film.
//   node render.mjs                 -> out/scamguard-launch-16x9.mp4
//   node render.mjs --ar 45         -> out/scamguard-launch-4x5.mp4 (LinkedIn feed)
//   node render.mjs --stills 3,9,30 -> out/stills/*.jpg (quick look, no video)
//   --from 20 --to 30               -> render only part of film.html (for checking)
// The team's film (../film/source/longest-two-seconds-v2.mp4) plays first, up to CUT; film.html carries on from there.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launch, encoder, sleep } from "../studio/cdp.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const AR = arg("ar", "169"), A45 = AR === "45", FPS = 30, CUT = 28.6;
const [W, H] = A45 ? [1080, 1350] : [1920, 1080];
const SRC = path.join(here, "..", "film", "source", "longest-two-seconds-v2.mp4");
const OUT = path.join(here, "out"); fs.mkdirSync(OUT, { recursive: true });
const tag = A45 ? "4x5" : "16x9";

const b = await launch({ width: W, height: H });
await b.send("Page.navigate", { url: pathToFileURL(path.join(here, "film.html")).href + (A45 ? "?ar=45" : "") });
for (let i = 0; i < 400 && !(await b.evaluate("window.__ready === true").catch(() => false)); i++) await sleep(100);
const DUR = await b.evaluate("window.__duration");
const shot = async () => Buffer.from((await b.send("Page.captureScreenshot", { format: "jpeg", quality: 93 })).data, "base64");

const stills = arg("stills", "");
if (stills) {
  fs.mkdirSync(path.join(OUT, "stills"), { recursive: true });
  for (const t of stills.split(",").map(Number)) { await b.evaluate(`window.__seek(${t})`); fs.writeFileSync(path.join(OUT, "stills", `${tag}-${String(t).padStart(5, "0")}.jpg`), await shot()); }
  b.close(); console.log("stills written"); process.exit(0);
}

const from = +arg("from", 0), to = +arg("to", DUR);
const part = path.join(OUT, `part-${tag}.mp4`);
const JOIN = process.argv.includes("--join") && fs.existsSync(part);   // reuse frames already rendered
const enc = JOIN ? null : encoder(part, FPS, ["-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p"]);
const n0 = Math.round(from * FPS), n1 = Math.round(to * FPS), t0 = Date.now();
for (let f = n0; !JOIN && f < n1; f++) {
  await b.evaluate(`window.__seek(${(f / FPS).toFixed(4)})`);
  await enc.write(await shot());
  if (f % 150 === 0) process.stdout.write(`\r${tag}: ${(f / FPS).toFixed(0)} / ${DUR} s  (${((Date.now() - t0) / 1000).toFixed(0)} s)   `);
}
if (enc) await enc.end();
if (from > 0 || to < DUR) { b.close(); console.log("\npartial render:", part); process.exit(0); }

// music, rendered by the page from the same timeline
const wav = path.join(OUT, "music.wav");
fs.writeFileSync(wav, Buffer.from(await b.evaluate("window.__renderAudio()"), "base64"));
// captions: the film's lines + every on-screen line of film.html
const items = await b.evaluate("window.__items()");
b.close();
const ts = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
const cues = [[6.0, 9.6, "“Read me the code the bank just sent you.”"], [24.3, 26.2, "Two seconds is all you have."], [26.4, 28.4, "ScamGuard uses them."],
  ...items.filter((x) => x.text.trim()).map((x) => [x.a + CUT, x.b + CUT, x.text.trim()])].sort((a, c) => a[0] - c[0]);
fs.writeFileSync(path.join(OUT, "captions.srt"), cues.map(([a, c, s], i) => `${i + 1}\n${ts(a)} --> ${ts(c)}\n${s}\n`).join("\n"));

// join: the team's film [0, CUT) + film.html; sound: the film's own track, then the score
const crop = A45 ? "crop=864:1080:528:0,scale=1080:1350:flags=lanczos," : "";
const final = path.join(OUT, `scamguard-launch-${tag}.mp4`);
const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", SRC, "-i", part, "-i", wav, "-filter_complex",
  `[0:v]trim=0:${CUT},setpts=PTS-STARTPTS,fps=${FPS},${crop}format=yuv420p[a];[1:v]setpts=PTS-STARTPTS,fps=${FPS},format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v];` +
  `[0:a]atrim=0:${CUT + .4},afade=t=out:st=${(CUT - .3).toFixed(2)}:d=0.7,aresample=48000[fa];[2:a]adelay=${Math.round(CUT * 1000)}|${Math.round(CUT * 1000)},aresample=48000[mu];` +
  `[fa][mu]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[au]`,
  "-map", "[v]", "-map", "[au]", "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-profile:v", "high", "-pix_fmt", "yuv420p",
  "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", final], { stdio: "inherit" });
if (r.status !== 0) throw new Error("ffmpeg join failed");
console.log(`\nwrote ${path.relative(process.cwd(), final)} (+ captions.srt, music.wav)`);
