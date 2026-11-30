// Records a scene of the real ScamGuard web app (served by the real backend's edge, Cloud mode by default).
// Chrome streams a frame every time the screen changes (Page.startScreencast, up to 60 fps); each frame is saved with
// its timestamp and the video is rebuilt at a constant 60 fps from those timestamps, so the timing is exact.
// Taps show a soft touch indicator; typing appears letter by letter. It also writes <scene>.cues.json: when each moment
// happened and where on screen (the editor zooms there).
//
// Usage: node record.mjs <scene> [--base http://127.0.0.1:8088/]
//   scenes are in scenes.mjs. Output: out/raw/<scene>.mp4 (780x1688 portrait, the phone screen) + .cues.json
// Record one scene at a time: capture is real time, so a busy CPU drops frames.
import { spawnSync, exec } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launch, sleep } from "./cdp.mjs";
import { SCENES } from "./scenes.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const name = process.argv[2];
const scene = SCENES[name];
if (!scene) { console.log("scenes:", Object.keys(SCENES).join(", ")); process.exit(1); }
const BASE = arg("base", process.env.SG_BASE || "http://127.0.0.1:8088/");
const W = 390, H = 844, SCALE = 2, FPS = 60;
const out = path.join(here, "out", "raw", `${name}.mp4`);
const frameDir = path.join(here, "out", "capture", name);
fs.mkdirSync(frameDir, { recursive: true }); fs.mkdirSync(path.dirname(out), { recursive: true });
for (const f of fs.readdirSync(frameDir)) if (/^\d+\.jpg$/.test(f)) fs.unlinkSync(path.join(frameDir, f));   // old frames of this scene only

const b = await launch({ width: W, height: H, scale: SCALE, mobile: true });
await b.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
// the clips are silent: no read-aloud, no vibration
await b.send("Page.addScriptToEvaluateOnNewDocument", { source: "try { speechSynthesis.speak = () => {}; } catch {} navigator.vibrate = () => true;" });
await b.send("Page.navigate", { url: new URL(scene.url, BASE).href });
await sleep(scene.preload ?? 2200);

const INSTALL = `(() => {
  if (window.__sgTap) return;
  const css = document.createElement('style');
  css.textContent = ${JSON.stringify(`#sgTouchDot{position:fixed;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;pointer-events:none;z-index:2147483647;
    background:radial-gradient(circle,rgba(255,255,255,.6),rgba(255,255,255,.2) 60%,rgba(255,255,255,0) 72%);
    box-shadow:0 0 0 2px rgba(102,80,164,.55),0 6px 18px rgba(40,20,90,.25);opacity:0;transform:scale(.85);transition:opacity .12s,transform .18s}
    #sgTouchDot.on{opacity:1;transform:scale(1)}
    #sgTouchRing{position:fixed;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;pointer-events:none;z-index:2147483646;border:2px solid rgba(102,80,164,.5);opacity:0}
    #sgTouchRing.on{animation:sgRing .55s ease-out forwards}
    @keyframes sgRing{from{opacity:.85;transform:scale(1)}to{opacity:0;transform:scale(2.4)}}
    [data-id="speedTag"]{display:none!important}`)} + ${JSON.stringify(scene.css || "")};
  document.head.appendChild(css);
  const d = document.createElement('div'); d.id = 'sgTouchDot'; const r = document.createElement('div'); r.id = 'sgTouchRing';
  document.body.append(r, d);
  window.__sgTap = (x, y) => {
    for (const e of [d, r]) { e.style.left = x + 'px'; e.style.top = y + 'px'; }
    r.classList.remove('on'); void r.offsetWidth; r.classList.add('on'); d.classList.add('on');
    setTimeout(() => d.classList.remove('on'), 380);
  };
})()`;
await b.evaluate(INSTALL);

// ---- capture
const frames = []; let writing = Promise.resolve();
b.on("Page.screencastFrame", (p) => {
  b.send("Page.screencastFrameAck", { sessionId: p.sessionId }).catch(() => {});
  const i = frames.length, file = path.join(frameDir, `${String(i).padStart(5, "0")}.jpg`);
  frames.push({ file, ts: p.metadata.timestamp });
  writing = writing.then(() => fs.promises.writeFile(file, Buffer.from(p.data, "base64")));
});
await b.send("Page.startScreencast", { format: "jpeg", quality: 94, everyNthFrame: 1 });
const T0 = Date.now() / 1000;
const secs = () => Date.now() / 1000 - T0;
const cues = [];

const q = (sel) => `document.querySelector(${JSON.stringify(sel)})`;
const rectOf = (sel) => b.evaluate(`(() => { const e = ${q(sel)}; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()`);
const hold = (s) => sleep(s * 1000);
async function until(expr, timeout = 90) {
  const end = Date.now() + timeout * 1000;
  while (Date.now() < end) { if (await b.evaluate(`!!(${expr})`).catch(() => false)) return true; await sleep(60); }
  throw new Error(`timed out waiting for ${expr}`);
}
async function tap(sel, { lead = .2, after = .12 } = {}) {
  await until(q(sel), 20);
  await b.evaluate(`${q(sel)}.scrollIntoView({block:'nearest'})`);
  const r = await rectOf(sel), x = r.x + r.w / 2, y = r.y + r.h / 2;
  await b.evaluate(`window.__sgTap(${x.toFixed(1)}, ${y.toFixed(1)})`);
  cues.push({ name: "tap", sel, t: +secs().toFixed(3), x, y, rect: r });
  await hold(lead);
  await b.evaluate(`(() => { const e = ${q(sel)}; e.focus?.(); e.click(); })()`);
  await hold(after);
}
async function type(sel, text, cps = 9) {
  await b.evaluate(`${q(sel)}.focus()`);
  for (const ch of text) { await b.send("Input.insertText", { text: ch }); await hold(1 / cps); }
}
async function scroll(sel, by, s = 1.4) {
  // a smooth eased scroll inside the page, then wait for it to finish
  await b.evaluate(`(() => { const e = ${q(sel)}, a = e.scrollTop, t0 = performance.now(), D = ${s * 1000};
    const f = (now) => { const k = Math.min(1, (now - t0) / D), v = k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k + 2, 3) / 2; e.scrollTop = a + ${by} * v; if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f); })()`);
  await hold(s + .05);
}
async function cue(n, sel) { cues.push({ name: n, t: +secs().toFixed(3), rect: sel ? await rectOf(sel) : null }); }
/** run a shell command mid-scene (e.g. stop a container); logged as a cue with its output, for the terminal overlay */
function sh(cmd, { cwd = path.resolve(here, "../.."), show = cmd } = {}) {
  const t = +secs().toFixed(3);
  return new Promise((res) => exec(cmd, { cwd, timeout: 60000 }, (err, stdout, stderr) => {
    const outText = (stdout + stderr).trim();
    cues.push({ name: "sh", t, done: +secs().toFixed(3), cmd: show, out: outText.split(String.fromCharCode(10)).map((l) => l.trim()).slice(-6), ok: !err });
    res(outText);
  }));
}

const started = Date.now();
let failed = null;
try { await scene.run({ hold, until, tap, type, scroll, cue, sh, q, eval: (x) => b.evaluate(x) }); }
catch (e) { failed = e; console.error(`${name}: ${e.message}`); }
await hold(.3);
await b.send("Page.stopScreencast").catch(() => {});
const DUR = secs();
await writing;
b.close();

// ---- rebuild at a constant 60 fps from the frame timestamps (each frame lasts until the next one arrives)
if (!frames.length) throw new Error("no frames captured");
const list = [];
for (let i = 0; i < frames.length; i++) {
  const start = Math.max(frames[i].ts - T0, 0), end = i + 1 < frames.length ? Math.max(frames[i + 1].ts - T0, 0) : DUR;
  if (i === 0 && start > 0) list.push(`file '${frames[0].file.replace(/\\/g, "/")}'\nduration ${start.toFixed(4)}`);
  list.push(`file '${frames[i].file.replace(/\\/g, "/")}'\nduration ${Math.max(end - start, 0.001).toFixed(4)}`);
}
list.push(`file '${frames[frames.length - 1].file.replace(/\\/g, "/")}'`);
const listFile = path.join(frameDir, "frames.ffconcat");
fs.writeFileSync(listFile, "ffconcat version 1.0\n" + list.join("\n") + "\n");
// SG_NVENC=1 uses the NVIDIA encoder (needs a driver new enough for this ffmpeg build: 610+); default is x264 on the CPU
const enc = process.env.SG_NVENC ? ["-c:v", "h264_nvenc", "-preset", "p7", "-tune", "hq", "-rc", "vbr", "-cq", "16", "-b:v", "0"] : ["-c:v", "libx264", "-preset", "medium", "-crf", "16"];
const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", listFile, "-vf", `fps=${FPS}`, ...enc, "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], { stdio: "inherit" });
if (r.status !== 0) throw new Error("ffmpeg failed");
const gaps = frames.slice(1).map((f, i) => f.ts - frames[i].ts);
fs.writeFileSync(out.replace(/\.mp4$/, ".cues.json"), JSON.stringify({ scene: name, fps: FPS, size: [W * SCALE, H * SCALE], cssSize: [W, H], duration: +DUR.toFixed(3),
  frames: frames.length, longestGap: +Math.max(0, ...gaps).toFixed(3), failed: failed?.message || null, cues }, null, 1));
console.log(`${name}: ${DUR.toFixed(1)} s, ${frames.length} distinct frames in ${((Date.now() - started) / 1000).toFixed(0)} s${failed ? " (scene stopped early: " + failed.message + ")" : ""} -> ${path.relative(process.cwd(), out)}`);
