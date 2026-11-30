// A tiny Chrome DevTools Protocol client on Node's built-in WebSocket: launch a headless Chrome/Edge, get a page,
// send commands, wait for events. Shared by the recorder and the editor. No npm dependencies.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BROWSERS = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"];
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch({ width = 1920, height = 1080, scale = 1, mobile = false, headless = true, gpu = !!process.env.SG_GPU } = {}) {
  const exe = process.env.CHROME || BROWSERS.find((p) => fs.existsSync(p));
  if (!exe) throw new Error("No Chrome/Edge found; set CHROME=/path/to/chrome");
  const port = 9300 + Math.floor(Math.random() * 600);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "sg-studio-"));
  const proc = spawn(exe, [`--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, ...(headless ? ["--headless=new"] : []),
    "--hide-scrollbars", `--window-size=${width},${height}`,
    ...(gpu ? ["--enable-gpu", "--use-angle=d3d11", "--enable-gpu-rasterization", "--ignore-gpu-blocklist", "--force_high_performance_gpu"] : []), "--mute-audio", "--no-first-run", "--disable-features=Translate", "about:blank"], { stdio: "ignore" });
  let list;
  for (let i = 0; i < 100 && !list; i++) { try { list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch { await sleep(150); } }
  if (!list) throw new Error("browser did not start");
  const ws = new WebSocket(list.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const wait = new Map(), listeners = new Set();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && wait.has(d.id)) { const { res, rej } = wait.get(d.id); wait.delete(d.id); d.error ? rej(new Error(`${d.error.message} ${d.error.data || ""}`)) : res(d.result); }
    else for (const l of listeners) l(d);
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; wait.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  const once = (method, pred = () => true) => new Promise((res) => { const l = (d) => { if (d.method === method && pred(d.params)) { listeners.delete(l); res(d.params); } }; listeners.add(l); });
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text) + "\n in: " + expression.slice(0, 120));
    return r.result.value;
  };
  await send("Page.enable"); await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile });
  const close = () => { try { ws.close(); } catch {} proc.kill(); setTimeout(() => { try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} }, 800); };
  const on = (method, fn) => listeners.add((d) => { if (d.method === method) fn(d.params); });
  return { send, once, on, evaluate, close, width, height, scale };
}

/** ffmpeg reading JPEG frames from stdin. */
export function encoder(out, fps, extra = ["-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart"]) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-", ...extra, out], { stdio: ["pipe", "inherit", "inherit"] });
  return {
    async write(buf) { if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r)); },
    end() { ff.stdin.end(); return new Promise((r) => ff.on("close", r)); },
  };
}
