// Screenshots every deck slide in its final state (all steps shown), for review: out/deck-snaps/NN.jpg
// Usage: node snap-deck.mjs [--base http://127.0.0.1:8771/] [--only 3,7,22]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launch, sleep } from "./cdp.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const BASE = arg("base", "http://127.0.0.1:8771/");
const only = arg("only", "").split(",").filter(Boolean).map(Number);
const out = path.join(here, "out", "deck-snaps"); fs.mkdirSync(out, { recursive: true });
const b = await launch({ width: 1920, height: 1080 });
await b.send("Page.navigate", { url: BASE + "index.html" });
await sleep(2500);
const n = await b.evaluate("deck.slides.length");
for (let i = 0; i < n; i++) {
  if (only.length && !only.includes(i + 1)) continue;
  await b.evaluate(`deck.go(${i}, 99)`);
  await sleep(i === 0 ? 1200 : 3200);
  const { data } = await b.send("Page.captureScreenshot", { format: "jpeg", quality: 80 });
  fs.writeFileSync(path.join(out, String(i + 1).padStart(2, "0") + ".jpg"), Buffer.from(data, "base64"));
}
b.close();
console.log(`${n} slides -> ${path.relative(process.cwd(), out)}`);
