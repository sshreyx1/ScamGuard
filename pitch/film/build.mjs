// Builds the self-contained film: src/film.html with audio/voice.wav inlined as base64
// -> the-longest-two-seconds.html (one file, no network, no external assets).
// Usage: node build.mjs [path/to/voice.wav]   (default: audio/voice.wav; swap in a human recording any time)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const voice = path.resolve(process.argv[2] || path.join(here, "audio", "voice.wav"));
const src = fs.readFileSync(path.join(here, "src", "film.html"), "utf8");
const b64 = fs.readFileSync(voice).toString("base64");
if (!src.includes("__VOICE_BASE64__")) throw new Error("placeholder missing in src/film.html");
const out = path.join(here, "the-longest-two-seconds.html");
fs.writeFileSync(out, src.replace("__VOICE_BASE64__", b64));
console.log(`built ${path.relative(here, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB, voice: ${path.basename(voice)})`);
