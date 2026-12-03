// ScamGuard animated logo (from scamguard-logo-final.html), rebuilt for a clear background.
// A noisy "caller's voice" waveform of particles locks into the shield, three calm audio lines run inside it,
// radar pings and a scan band pass over it. Deterministic: draw(t) depends only on t and a fixed seed, so the same
// frames come out live in the deck and in the frame-by-frame film render.
//
//   const logo = SGLogo.create(canvas, { theme: "light" });   // canvas is square; size it with CSS or width/height
//   logo.draw(t)                                                // t in seconds since the animation started
//   SGLogo.MARK_SVG                                              // static mark (shield + three lines) as an SVG string
(function (root) {
  "use strict";
  const ease = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const mix = (a, b, m) => a + (b - a) * m;
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }

  const THEMES = {
    // light: for the deck's white/lavender background
    light: { grid: "rgba(102,80,164,.07)", ping: [102, 80, 164], shield: [79, 55, 139], voice: [214, 134, 22], hot: [124, 77, 255],
      lines: [[124, 77, 255], [167, 139, 250], [79, 55, 139]], scanA: "rgba(124,77,255,0)", scanB: "rgba(124,77,255,.16)", scanEdge: "rgba(124,77,255,.55)" },
    dark: { grid: "rgba(139,92,255,.05)", ping: [139, 92, 255], shield: [255, 255, 255], voice: [255, 181, 71], hot: [255, 255, 255],
      lines: [[139, 92, 255], [201, 184, 255], [255, 255, 255]], scanA: "rgba(201,184,255,0)", scanB: "rgba(201,184,255,.22)", scanEdge: "rgba(255,255,255,.6)" },
  };
  const LINES = [{ k: 2.2, sp: 2.4, ph: 0, am: 1 }, { k: 3.1, sp: -1.8, ph: 1.7, am: .7 }, { k: 1.6, sp: 3.1, ph: 3.1, am: .5 }];

  function create(canvas, opts = {}) {
    const T = THEMES[opts.theme || "light"], ctx = canvas.getContext("2d");
    const grid = opts.grid !== false, counts = opts.counts || [2000, 1300];
    let W = 0, dpr = 1, P = [], gridC = null;
    const geo = () => ({ cx: W * .5, cy: W * .37, R: W * .2 });
    function shPath(c, k = 1) {
      const { cx, cy, R } = geo(), X = (u) => cx + u * R * k, Y = (v) => cy + v * R * k;
      c.beginPath(); c.moveTo(X(0), Y(-1.04)); c.lineTo(X(.9), Y(-.6)); c.lineTo(X(.9), Y(.12));
      c.bezierCurveTo(X(.9), Y(.6), X(.5), Y(.9), X(0), Y(1.06)); c.bezierCurveTo(X(-.5), Y(.9), X(-.9), Y(.6), X(-.9), Y(.12));
      c.lineTo(X(-.9), Y(-.6)); c.closePath();
    }
    function build() {
      dpr = opts.dpr || Math.min(root.devicePixelRatio || 1, 2);
      W = opts.size || canvas.clientWidth || canvas.width;
      canvas.width = canvas.height = Math.round(W * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (grid) {
        gridC = document.createElement("canvas"); gridC.width = gridC.height = Math.round(W * dpr);
        const g = gridC.getContext("2d"); g.scale(dpr, dpr); g.strokeStyle = T.grid; g.lineWidth = 1;
        const r = W * .035, h = r * Math.sqrt(3);
        for (let y = -h, row = 0; y < W + h; y += h / 2, row++) for (let x = -r * 3; x < W + r * 3; x += r * 3) {
          const ox = x + (row % 2 ? r * 1.5 : 0); g.beginPath();
          for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.lineTo(ox + r * Math.cos(a), y + r * Math.sin(a)); }
          g.closePath(); g.stroke();
        }
      }
      // sample the shield outline
      const S = Math.round(W), off = document.createElement("canvas"); off.width = off.height = S;
      const o = off.getContext("2d"); o.lineJoin = "round"; o.strokeStyle = "#f00"; o.lineWidth = S * .026; shPath(o); o.stroke();
      const d = o.getImageData(0, 0, S, S).data, hex = [], step = Math.max(2, Math.round(S / 300));
      for (let y = 0; y < S; y += step) for (let x = 0; x < S; x += step) if (d[(y * S + x) * 4] > 140) hex.push([x, y]);
      const R = rng(opts.seed || 7), rnd = (a, b) => a + R() * (b - a);
      P = [];
      for (let i = 0; i < counts[0]; i++) { const q = hex[R() * hex.length | 0]; P.push({ tx: q[0], ty: q[1], line: -1 }); }
      for (let i = 0; i < counts[1]; i++) P.push({ line: i % 3, sv: R() * 2 - 1, jit: (R() - .5) * 2.2 });
      for (const p of P) Object.assign(p, { u: R(), ph: rnd(0, 6.28), sp: rnd(.8, 2.4), dl: rnd(0, .6),
        s: (p.line < 0 ? rnd(.9, 2.2) : rnd(.9, 1.9)) * (W / 640) * (opts.dotScale || 1.25), side: R() < .5 ? -1 : 1, off: rnd(-1, 1) });
    }
    function linePos(p, t) {
      const { cx, cy, R } = geo(), L = LINES[p.line], env = Math.pow(Math.cos(p.sv * Math.PI / 2), 2), amp = R * (.36 + .07 * Math.sin(t * 1.3));
      return [cx + p.sv * R * .7, cy + Math.sin(p.sv * Math.PI * L.k + t * L.sp + L.ph) * amp * L.am * env + p.jit];
    }
    function wave(p, t) {
      const x = W * (.1 + .8 * p.u), cx = W * .5, cy = W * .38, env = Math.exp(-Math.pow((x - cx) / (W * .28), 2));
      const n = Math.sin(p.u * 38 + t * 9) * .55 + Math.sin(p.u * 91 - t * 13) * .3 + Math.sin(p.u * 17 + t * 4) * .4;
      return [x, cy + env * W * .13 * n * p.side * Math.abs(p.off) + p.off * 2];
    }
    // timings (seconds): t0 lock start, settle: skip the intro and show the finished mark
    const LOCK = opts.lock ?? 1.7;
    function draw(t) {
      const cx = W * .5, cy = W * .38, { R } = geo();
      ctx.clearRect(0, 0, W, W);
      if (gridC) { ctx.globalAlpha = Math.min(1, t / 1.2); ctx.drawImage(gridC, 0, 0, W, W); ctx.globalAlpha = 1; }
      const pings = [LOCK]; for (let k = LOCK + 2.5; k < t; k += 3.2) pings.push(k);
      for (const pt of pings) {
        const a = t - pt; if (a < 0 || a > 2.2) continue;
        const r = W * (.05 + .5 * ease(a / 2.2));
        ctx.strokeStyle = `rgba(${T.ping.join(",")},${.5 * (1 - a / 2.2)})`; ctx.lineWidth = 2 * (W / 640);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      }
      const sw = (t - (LOCK + 1.7) + 32) % 3.2, scanning = t > LOCK + 1.7 && sw < 1.4, scanY = cy - R * 1.15 + R * 2.35 * (sw / 1.4);
      const appear = Math.min(1, t / .6);
      for (const p of P) {
        const m = ease((t - LOCK - p.dl) / 1.3);
        const [wx, wy] = wave(p, t);
        let sx, sy;
        if (p.line < 0) { sx = p.tx + Math.cos(t * p.sp + p.ph) * 1.1; sy = p.ty + Math.sin(t * p.sp * 1.3 + p.ph) * 1.1; }
        else [sx, sy] = linePos(p, t);
        const x = mix(wx, sx, m), y = mix(wy, sy, m);
        const tw = .6 + .4 * Math.sin(t * p.sp * 2 + p.ph) ** 2;
        const hot = scanning ? Math.max(0, 1 - Math.abs(y - scanY) / (W * .02)) : 0;
        const c = p.line < 0 ? T.shield : T.lines[p.line];
        const r = mix(mix(T.voice[0], c[0], m), T.hot[0], hot), g = mix(mix(T.voice[1], c[1], m), T.hot[1], hot), b = mix(mix(T.voice[2], c[2], m), T.hot[2], hot);
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${Math.min(1, tw * appear + hot)})`;
        const sz = p.s * (1 + hot * .9);
        ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
      }
      if (scanning) {
        ctx.save(); shPath(ctx, .97); ctx.clip();
        const gr = ctx.createLinearGradient(0, scanY - R * .35, 0, scanY); gr.addColorStop(0, T.scanA); gr.addColorStop(1, T.scanB);
        ctx.fillStyle = gr; ctx.fillRect(cx - R, scanY - R * .35, R * 2, R * .35);
        ctx.fillStyle = T.scanEdge; ctx.fillRect(cx - R, scanY - 1, R * 2, 1.5); ctx.restore();
      }
    }
    build();
    return { draw, build, get size() { return W; } };
  }

  // static mark: the shield-hexagon and three audio lines (matches the animated logo's settled state)
  const MARK_SVG = `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<path d="M50 4 L93 28 L93 62 C93 86 74 100 50 108 C26 100 7 86 7 62 L7 28 Z" fill="none" stroke="#4F378B" stroke-width="6" stroke-linejoin="round"/>
<path d="M18 56 C26 56 28 38 36 38 S46 74 54 74 S64 40 72 44 S80 56 84 56" fill="none" stroke="#7C4DFF" stroke-width="4.5" stroke-linecap="round"/>
<path d="M22 56 C30 56 32 66 40 64 S50 44 58 48 S70 64 78 56" fill="none" stroke="#A78BFA" stroke-width="3.5" stroke-linecap="round"/></svg>`;

  root.SGLogo = { create, MARK_SVG, THEMES };
})(typeof window !== "undefined" ? window : globalThis);
