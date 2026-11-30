// Renders the film to MP4, frame by frame, with no dependencies beyond Chrome/Edge and ffmpeg.
// It drives a headless browser over the DevTools protocol (Node's built-in WebSocket): for every frame it calls
// window.__seek(t) and captures the stage, piping JPEG frames into ffmpeg. The soundtrack is rendered offline in the
// page (window.__renderAudio) and muxed in. Because the film is a pure function of t, the result is perfectly smooth.
//
// Usage: node build.mjs && node render.mjs [--from 0] [--to 30] [--fps 60] [--out out/the-longest-two-seconds.mp4]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const FROM = +arg("from", 0), TO = +arg("to", 30), FPS = +arg("fps", 60);
const OUT = path.resolve(here, arg("out", "out/the-longest-two-seconds.mp4"));
const HTML = path.join(here, "the-longest-two-seconds.html");
const BROWSERS = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"];
const browser = process.env.CHROME || BROWSERS.find((p) => fs.existsSync(p));
if (!browser) throw new Error("No Chrome/Edge found; set CHROME=/path/to/chrome");
if (!fs.existsSync(HTML)) throw new Error("Run `node build.mjs` first");
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const port = 9300 + Math.floor(Math.random() * 400);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "film-render-"));
const chrome = spawn(browser, [`--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--headless=new", "--hide-scrollbars",
  "--window-size=1920,1080", "--force-device-scale-factor=1", "--mute-audio", "--disable-gpu-vsync", "--run-all-compositor-stages-before-draw", "about:blank"],
  { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function json(p) { for (let i = 0; i < 100; i++) { try { return await (await fetch(`http://127.0.0.1:${port}${p}`)).json(); } catch { await sleep(150); } } throw new Error("browser did not start"); }

const targets = await json("/json/list");
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const wait = new Map(), events = [];
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { const { res, rej } = wait.get(d.id); wait.delete(d.id); d.error ? rej(new Error(d.error.message)) : res(d.result); } else events.push(d); };
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; wait.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " " + (r.exceptionDetails.exception?.description || "")); return r.result.value; };

await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send("Page.enable");
await send("Page.navigate", { url: pathToFileURL(HTML).href + "?render" });
for (let i = 0; i < 200 && !(await evaluate("window.__ready === true").catch(() => false)); i++) await sleep(100);

// --- video
const silent = OUT.replace(/\.mp4$/, ".video.mp4");
const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
  "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p", "-movflags", "+faststart", silent], { stdio: ["pipe", "inherit", "inherit"] });
const first = Math.round(FROM * FPS), last = Math.round(TO * FPS);
const t0 = Date.now();
for (let f = first; f < last; f++) {
  await evaluate(`window.__seek(${(f / FPS).toFixed(6)})`);
  const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 95, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 1 } });
  if (!ff.stdin.write(Buffer.from(data, "base64"))) await new Promise((r) => ff.stdin.once("drain", r));
  if ((f - first) % FPS === 0) process.stdout.write(`\rframe ${f - first + 1}/${last - first}  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
ff.stdin.end(); await new Promise((r) => ff.on("close", r));
console.log(`\nvideo done in ${((Date.now() - t0) / 1000).toFixed(0)} s`);

// --- sound
const wavPath = OUT.replace(/\.mp4$/, ".wav");
fs.writeFileSync(wavPath, Buffer.from(await evaluate("window.__renderAudio()"), "base64"));
ws.close(); chrome.kill();

// --- mux (trim the soundtrack to the rendered range)
await new Promise((res, rej) => spawn("ffmpeg", ["-v", "error", "-y", "-i", silent, "-ss", String(FROM), "-t", String(TO - FROM), "-i", wavPath,
  "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", OUT], { stdio: "inherit" })
  .on("close", (c) => c === 0 ? res() : rej(new Error("ffmpeg mux failed"))));
fs.rmSync(silent);
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
console.log(`wrote ${path.relative(process.cwd(), OUT)} and ${path.relative(process.cwd(), wavPath)}`);
