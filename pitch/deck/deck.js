// ScamGuard pitch deck: navigation, steps, media, presenter window, overview, print.
// Keys: → / Space / PgDn / click next · ← / PgUp back · S presenter · N notes · O overview · F full screen
//       number + Enter jump · B / W blank · Home / End · ? help.  URL: #12 opens slide 12 · ?print = every slide, final state
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const stage = $("#stage"), body = document.body;
  const slides = $$(".slide", stage);
  const live = slides.filter((s) => !s.hasAttribute("data-hidden"));
  const PRINT = /[?&]print/.test(location.search);
  let cur = 0, step = 0;

  // ---------------------------------------------------------------- fit the 1920 x 1080 stage to the window
  function fit() {
    if (PRINT) return;
    // content stays 1920 x 1080; the stage (background + glow) grows to fill the whole window, so no bars
    const k = Math.min(innerWidth / 1920, innerHeight / 1080), W = innerWidth / k, H = innerHeight / k;
    Object.assign(stage.style, { width: W + "px", height: H + "px", margin: `${-H / 2}px 0 0 ${-W / 2}px`, transform: `scale(${k})` });
  }
  addEventListener("resize", fit); fit();

  // ---------------------------------------------------------------- build bits from data attributes
  for (const d of $$("[data-dots]")) {
    const n = +d.dataset.dots, on = +(d.dataset.on || 0);
    d.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < on ? "on" : ""}" style="--k:${i}"></i>`).join("");
  }
  for (const r of $$(".matrix .row[data-c]")) {
    r.insertAdjacentHTML("beforeend", [...r.dataset.c].map((c) => `<span class="c"><i class="${c === "y" ? "y" : c === "p" ? "p" : ""}"></i></span>`).join(""));
  }
  for (const s of slides) {
    const max = Math.max(0, ...$$("[data-step]", s).map((e) => +e.dataset.step), ...$$("[data-cur-step]", s).map((e) => +e.dataset.curStep));
    s.dataset.steps = s.dataset.steps || String(max);
  }

  // ---------------------------------------------------------------- the demo rail: Set up · Safe call · Scam call (Detect, Warn, Remediate) · Dashboard
  const RAIL = [["Set up"], ["Safe call"], ["Scam call", "grp"], ["Detect", "sub"], ["Warn", "sub"], ["Remediate", "sub"], ["Dashboard"]];
  const RAIL_ON = [0, 1, 3, 4, 5, 6];                  // demo 1..6 -> rail item
  for (const r of $$("[data-rail]")) {
    const on = RAIL_ON[+r.dataset.rail - 1];
    r.innerHTML = RAIL.map(([n, k], i) => `<div class="st ${k || ""} ${i === on ? "on" : i < on && k !== "grp" ? "done" : ""} ${k === "grp" && on >= 3 && on <= 5 ? "on-grp" : ""} ${i === RAIL.length - 1 ? "last" : ""}"><i></i>${n}</div>`).join("");
  }

  // ---------------------------------------------------------------- the animated logo (assets/logo/sglogo.js), live while its slide shows
  const logos = $$("canvas.logo-c").map((c) => ({ c, slide: c.closest(".slide"), logo: null, t0: 0 }));
  function logoLoop(now) {
    for (const L of logos) {
      if (!L.slide.classList.contains("active")) { L.t0 = 0; continue; }
      if (!L.logo && window.SGLogo) L.logo = SGLogo.create(L.c, { theme: "light", size: L.c.clientWidth || +L.c.getAttribute("width"), seed: 11 });
      if (!L.logo) continue;
      if (!L.t0) L.t0 = now - (+L.c.dataset.skip || 0) * 1000;
      if (L.c.closest("[data-step]:not(.show)")) { L.t0 = now; continue; }   // wait until its step shows
      L.logo.draw((now - L.t0) / 1000);
    }
    requestAnimationFrame(logoLoop);
  }
  requestAnimationFrame(logoLoop);

  // ---------------------------------------------------------------- the architecture walk: one sentence, hop by hop, on each click
  const ARCH = {
    caps: ["Follow one caller sentence through the system",
      "The phone sends one caller sentence over HTTPS to the Ingress",
      "The gateway fans it out over gRPC, through Envoy, to three detectors at once",
      "Each detector scores its own warning sign in a few milliseconds",
      "The scores go to the aggregator, which adds this call's history",
      "Only if it's unsure or alarmed, the aggregator asks BERT about the last five sentences",
      "The verdict goes back through the gateway to the phone: 42–91 ms end to end"],
    paths: [null,
      [[95, 160], [250, 152], [330, 144], [420, 144]],
      [[420, 144], [405, 178], [405, 295], [540, 295], [640, 295], [780, 295], [992, 300]],
      [[992, 300], [860, 280], [992, 280], [1127, 280], [1127, 324], [992, 324], [860, 324], [992, 300]],
      [[992, 300], [780, 295], [740, 300], [640, 345], [640, 440]],
      [[640, 440], [740, 440], [885, 440], [885, 440], [740, 450], [640, 440]],
      [[640, 440], [640, 345], [495, 300], [405, 245], [405, 178], [330, 150], [170, 158], [95, 160]]],
    lit: [[], ["phones", "ingress"], ["gateway", "envoy", "detectors"], ["detectors"], ["aggregator", "redis"], ["aggregator", "bert"], ["gateway", "ingress", "phones"]],
  };
  let archRaf = 0;
  function archStep(s, n, instant) {
    const dot = $(".adot", s), cap = $(".archcap", s); if (!dot) return;
    n = Math.min(n, ARCH.caps.length - 1); cap.querySelector("b").textContent = n || "→"; cap.querySelector("span").textContent = ARCH.caps[n];
    for (const b of $$(".bx", s)) b.classList.toggle("lit", (ARCH.lit[n] || []).includes(b.dataset.k));
    cancelAnimationFrame(archRaf);
    const P = ARCH.paths[n];
    if (!P) { dot.setAttribute("opacity", 0); return; }
    const seg = [], lens = []; let total = 0;
    for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push([P[i - 1], P[i]]); lens.push(l); total += l; }
    const D = instant ? 1 : Math.max(1600, total * 3.2), t0 = performance.now();
    const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    dot.setAttribute("opacity", 1);
    const f = (now) => {
      let d = ease(Math.min(1, (now - t0) / D)) * total, i = 0;
      while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
      const k = lens[i] ? Math.min(1, d / lens[i]) : 1, [a, b] = seg[i] || [P[0], P[0]];
      dot.setAttribute("cx", a[0] + (b[0] - a[0]) * k); dot.setAttribute("cy", a[1] + (b[1] - a[1]) * k);
      if (now - t0 < D) archRaf = requestAnimationFrame(f);
    };
    archRaf = requestAnimationFrame(f);
  }
  function HOOK(s, n, instant) { if (s.classList.contains("s-arch2")) archStep(s, n, instant); }

  // ---------------------------------------------------------------- the living glow: where the three lights sit per slide
  const GLOW = {
    hero: [[260, 160, 1.1, .7], [1700, 980, 1.0, .55], [1650, 120, .8, .45]],
    left: [[120, 300, 1.0, .7], [700, 1150, .8, .35], [1500, -80, .7, .4]],
    right: [[1800, 260, 1.0, .65], [1200, 1150, .8, .4], [300, -60, .7, .4]],
    calm: [[1880, 60, .8, .5], [60, 1080, .8, .4], [960, -200, .6, .25]],
    center: [[960, 540, 1.2, .55], [300, 1000, .7, .35], [1600, 60, .7, .35]],
    low: [[200, 1060, 1.0, .6], [1700, 1060, 1.0, .5], [960, -160, .7, .3]],
  };
  const glows = $$(".glow i", stage);
  function setGlow(name) {
    (GLOW[name] || GLOW.calm).forEach(([x, y, s, o], i) => { const g = glows[i]; if (!g) return; g.style.setProperty("--x", x + "px"); g.style.setProperty("--y", y + "px"); g.style.setProperty("--s", s); g.style.setProperty("--o", o); });
  }

  // ---------------------------------------------------------------- section rail
  const rail = $(".rail", stage), secs = [];
  for (const s of live) if (s.dataset.sec && !secs.includes(s.dataset.sec)) secs.push(s.dataset.sec);
  rail.innerHTML = secs.map((n) => `<span class="sec" data-n="${n}">${n}<b></b></span>`).join("");
  function updateChrome(s) {
    const li = live.indexOf(s), sec = s.dataset.sec, si = secs.indexOf(sec);
    $$(".sec", rail).forEach((e, i) => {
      e.classList.toggle("on", i === si); e.classList.toggle("done", si > -1 && i < si);
      if (i === si) { const inSec = live.filter((x) => x.dataset.sec === sec); e.querySelector("b").style.width = ((inSec.indexOf(s) + 1) / inSec.length * 100) + "%"; }
      else e.querySelector("b").style.width = "";
    });
    $(".slideno", stage).textContent = li > -1 ? `${String(li + 1).padStart(2, "0")} / ${live.length}` : "backup";
    stage.classList.toggle("chrome-none", s.dataset.chrome === "none");
    stage.classList.toggle("no-brand", s.hasAttribute("data-nobrand"));
    body.classList.toggle("dark", s.hasAttribute("data-dark"));
    setGlow(s.dataset.glow);
  }

  // ---------------------------------------------------------------- count-ups
  const fmt = (v, d) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  function countUp(el, instant) {
    const to = +el.dataset.count, d = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    if (instant) { el.textContent = pre + fmt(to, d) + suf; return; }
    const t0 = performance.now(), D = +(el.dataset.dur || 1400);
    const tick = (now) => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = pre + fmt(to * e, d) + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------- steps
  function applyStep(s, n, instant = false) {
    for (const e of $$("[data-cur-step]", s)) e.classList.toggle("cur", n === +e.dataset.curStep);
    HOOK(s, n, instant);
    for (const e of $$("[data-step]", s)) {
      const on = n >= +e.dataset.step;
      if (e.dataset.addclass) e.classList.toggle(e.dataset.addclass, on);
      else e.classList.toggle("show", on);
      if (on) for (const c of [e, ...$$("[data-count]", e)]) if (c.dataset.count && !c.dataset.done) { c.dataset.done = 1; countUp(c, instant); }
    }
  }
  function enterSlide(s, instant = false) {
    // .a elements rise in on arrival, unless a click (data-step) reveals them; data-addclass steps only add a class later
    for (const e of $$(".a", s)) { const gate = e.closest("[data-step]:not([data-addclass])"); if (!gate) e.classList.add("show"); }
    for (const c of $$("[data-count]", s)) if (!c.closest("[data-step]") && !c.dataset.done) { c.dataset.done = 1; setTimeout(() => countUp(c, instant), instant ? 0 : 450 + (parseFloat(getComputedStyle(c.closest(".a") || c).getPropertyValue("--d")) || 0) * 1000); }
  }
  function resetSlide(s) {
    for (const e of $$(".a", s)) e.classList.remove("show");
    for (const e of $$("[data-addclass]", s)) e.classList.remove(e.dataset.addclass);
    for (const c of $$("[data-count]", s)) { delete c.dataset.done; c.textContent = (c.dataset.pre || "") + fmt(0, +(c.dataset.dec || 0)) + (c.dataset.suf || ""); }
  }

  // ---------------------------------------------------------------- media
  let raf = 0;
  function media(s) {
    for (const v of $$("video", stage)) if (!s.contains(v)) { v.pause(); }
    cancelAnimationFrame(raf);
    const clip = $("video.clip", s);
    if (clip) {
      clip.muted = true; clip.loop = true; try { clip.currentTime = 0; } catch {} clip.play().catch(() => {});
      const dot = $(".steps .st.on i, .rail2 .st.on i", s);
      const loop = () => { if (dot && clip.duration) dot.parentElement.style.setProperty("--p", Math.min(1, clip.currentTime / clip.duration).toFixed(3)); if (dot) dot.style.setProperty("--p", Math.min(1, (clip.currentTime / (clip.duration || 1))).toFixed(3)); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const film = $("video[data-film]", s);
    if (film) { film.pause(); try { film.currentTime = 0; } catch {} s.classList.remove("playing"); }
  }
  function playFilm(s) {
    const film = $("video[data-film]", s); if (!film) return;
    film.muted = false; film.currentTime = 0; s.classList.add("playing");
    film.play().catch(() => { film.muted = true; film.play(); });
    film.onended = () => { if (live[cur] === s) setTimeout(() => go(cur + 1), 250); };
  }

  // ---------------------------------------------------------------- navigation
  const glint = $(".glint", stage);
  function go(i, st = 0, { instant = false } = {}) {
    const list = slides;                               // index into all slides (backups included)
    i = Math.max(0, Math.min(list.length - 1, i));
    const prev = list[cur], next = list[i];
    if (prev !== next) {
      prev.classList.remove("active"); prev.classList.add("leaving");
      setTimeout(() => { prev.classList.remove("leaving"); if (!prev.classList.contains("active")) resetSlide(prev); }, 950);
      if (!instant) { glint.classList.remove("run"); void glint.offsetWidth; if (!next.hasAttribute("data-dark") && !prev.hasAttribute("data-dark")) glint.classList.add("run"); }
    }
    cur = i; step = st;
    next.classList.add("active");
    updateChrome(next);
    enterSlide(next, instant);
    applyStep(next, step, instant);
    media(next);
    if (next.querySelector("video[data-film]") && step >= 1) playFilm(next);
    history.replaceState(null, "", "#" + (i + 1));
    renderNotes(); presenter();
  }
  function nextStep() {
    const s = slides[cur];
    if (step < +s.dataset.steps) { step++; applyStep(s, step); if (s.querySelector("video[data-film]") && step === 1) playFilm(s); presenter(); return; }
    const li = live.indexOf(s);
    if (li === -1) return;                             // on a backup: stay (jump back by number)
    if (li < live.length - 1) go(slides.indexOf(live[li + 1]));
  }
  function prevStep() {
    const s = slides[cur];
    if (step > 0) { step--; applyStep(s, step); presenter(); return; }
    const li = live.indexOf(s);
    if (li > 0) { const p = live[li - 1]; go(slides.indexOf(p), +p.dataset.steps, { instant: true }); }
  }

  // ---------------------------------------------------------------- notes, help, blank, jump
  const notesBox = $("#notesBox"), help = $("#help"), blank = $("#blank"), jumpBox = $("#jump");
  const notesOf = (s) => ($(".notes", s)?.textContent || "").trim();
  function renderNotes() { if (notesBox.classList.contains("on")) notesBox.textContent = notesOf(slides[cur]); }
  let jumpBuf = "", jumpT = 0;

  // ---------------------------------------------------------------- presenter window
  let pw = null, t0 = 0;
  function openPresenter() {
    pw = window.open("", "sgPresenter", "width=1280,height=800");
    if (!pw) return;
    t0 = t0 || Date.now();
    pw.document.title = "ScamGuard · presenter";
    pw.document.body.innerHTML = `<style>
      body{margin:0;font:16px Inter,Segoe UI,sans-serif;background:#16131D;color:#EDE9F5;display:grid;grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr;height:100vh}
      header{grid-column:1/3;display:flex;gap:28px;align-items:center;padding:14px 22px;border-bottom:1px solid #2E2939;font-weight:600}
      #clk{font:600 34px ui-monospace,Consolas,monospace} #pace{padding:4px 10px;border-radius:8px;background:#2E2939} .ahead{color:#7BD88F} .behind{color:#FF8A80}
      #notes{padding:22px 26px;font-size:24px;line-height:1.55;white-space:pre-wrap;overflow:auto}
      aside{padding:22px;border-left:1px solid #2E2939;overflow:auto} aside h3{margin:0 0 6px;font-size:13px;letter-spacing:.2em;color:#9A90B5}
      aside .t{font:22px Georgia,serif;margin-bottom:22px} button{font:inherit;color:#fff;background:#6650A4;border:0;border-radius:10px;padding:8px 16px;cursor:pointer}</style>
      <header><span id="clk">00:00</span><span id="pace"></span><span id="pos"></span><span style="margin-left:auto"><button id="pv">◀</button> <button id="nx">Next ▶</button> <button id="rs">Reset timer</button></span></header>
      <div id="notes"></div><aside><h3>NOW</h3><div class="t" id="nowT"></div><h3>STEP</h3><div class="t" id="stepT"></div><h3>NEXT</h3><div class="t" id="nextT"></div></aside>`;
    pw.document.getElementById("nx").onclick = () => nextStep();
    pw.document.getElementById("pv").onclick = () => prevStep();
    pw.document.getElementById("rs").onclick = () => { t0 = Date.now(); };
    pw.addEventListener("keydown", (e) => keys(e));
    presenter();
  }
  const titleOf = (s) => s ? ($(".title", s) || $(".line1", s) || $(".kicker", s))?.textContent.trim().replace(/\s+/g, " ") || s.className : "(end)";
  function presenter() {
    if (!pw || pw.closed) return;
    const d = pw.document, s = slides[cur], li = live.indexOf(s);
    d.getElementById("notes").textContent = notesOf(s);
    d.getElementById("nowT").textContent = titleOf(s);
    d.getElementById("stepT").textContent = `${step} of ${s.dataset.steps}`;
    d.getElementById("nextT").textContent = step < +s.dataset.steps ? "(more on this slide)" : titleOf(live[li + 1]);
    d.getElementById("pos").textContent = li > -1 ? `Slide ${li + 1} / ${live.length}` : "Backup";
  }
  setInterval(() => {
    if (!pw || pw.closed || !t0) return;
    const e = (Date.now() - t0) / 1000, d = pw.document, s = slides[cur];
    d.getElementById("clk").textContent = `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(Math.floor(e % 60)).padStart(2, "0")}`;
    const at = +(s.dataset.at || 0);                    // planned start time of this slide, in seconds
    if (at) { const diff = e - at; const p = d.getElementById("pace"); p.textContent = `${diff > 0 ? "+" : "−"}${Math.abs(Math.round(diff))} s vs plan`; p.className = diff > 20 ? "behind" : "ahead"; }
  }, 500);

  // ---------------------------------------------------------------- overview
  const ov = $("#ov");
  function buildOverview() {
    if (ov.dataset.built) return; ov.dataset.built = 1;
    live.forEach((s, i) => {
      const th = document.createElement("div"); th.className = "th"; th.dataset.i = slides.indexOf(s);
      const c = s.cloneNode(true); c.classList.add("active", "show-all"); c.style.cssText = "transition:none;opacity:1;visibility:visible;transform:none;filter:none";
      for (const v of $$("video", c)) { const im = document.createElement("img"); im.src = v.getAttribute("poster") || ""; im.className = v.className; im.style.cssText = "width:100%;height:100%;object-fit:cover;position:absolute;inset:0"; v.replaceWith(im); }
      for (const e of $$("[data-step]", c)) e.dataset.addclass ? e.classList.add(e.dataset.addclass) : e.classList.add("show");
      for (const n of $$("[data-count]", c)) n.textContent = (n.dataset.pre || "") + fmt(+n.dataset.count, +(n.dataset.dec || 0)) + (n.dataset.suf || "");
      const sc = document.createElement("div"); sc.className = "sc"; sc.style.background = s.hasAttribute("data-dark") ? "#0F0D13" : "var(--paper)"; sc.appendChild(c);
      th.innerHTML = `<span class="no">${i + 1}</span>`; th.appendChild(sc); ov.appendChild(th);
      th.onclick = () => { toggleOverview(false); go(+th.dataset.i); };
    });
    const fitTh = () => $$(".th .sc", ov).forEach((sc) => { sc.style.transform = `scale(${sc.parentElement.clientWidth / 1920})`; });
    addEventListener("resize", fitTh); requestAnimationFrame(fitTh);
  }
  function toggleOverview(force) {
    const on = force ?? !body.classList.contains("overview");
    if (on) { buildOverview(); $$(".th", ov).forEach((t) => t.classList.toggle("cur", +t.dataset.i === cur)); }
    body.classList.toggle("overview", on);
    if (on) for (const v of $$("video", stage)) v.pause(); else media(slides[cur]);
  }

  // ---------------------------------------------------------------- keys and clicks
  function keys(e) {
    if (e.target?.tagName === "INPUT") return;
    if (/^[0-9]$/.test(e.key)) { jumpBuf += e.key; jumpBox.textContent = "Go to " + jumpBuf; jumpBox.classList.add("on"); clearTimeout(jumpT); jumpT = setTimeout(() => { jumpBuf = ""; jumpBox.classList.remove("on"); }, 2500); return; }
    if (e.key === "Enter" && jumpBuf) { const n = +jumpBuf; jumpBuf = ""; jumpBox.classList.remove("on"); go(n - 1); e.preventDefault(); return; }
    switch (e.key) {
      case "ArrowRight": case "ArrowDown": case "PageDown": case " ": case "Enter": e.preventDefault(); if (!body.classList.contains("overview")) nextStep(); break;
      case "ArrowLeft": case "ArrowUp": case "PageUp": case "Backspace": e.preventDefault(); if (!body.classList.contains("overview")) prevStep(); break;
      case "Home": go(0); break;
      case "End": go(slides.indexOf(live[live.length - 1])); break;
      case "o": case "O": toggleOverview(); break;
      case "Escape": toggleOverview(false); help.classList.remove("on"); break;
      case "s": case "S": openPresenter(); break;
      case "n": case "N": notesBox.classList.toggle("on"); renderNotes(); break;
      case "f": case "F": document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); break;
      case "b": case "B": case ".": blank.classList.toggle("on"); blank.classList.remove("white"); break;
      case "w": case "W": blank.classList.toggle("on"); blank.classList.toggle("white", blank.classList.contains("on")); break;
      case "?": help.classList.toggle("on"); break;
    }
  }
  addEventListener("keydown", keys);
  stage.addEventListener("click", (e) => { if (!e.target.closest("a,button")) nextStep(); });
  let idle = 0; addEventListener("mousemove", () => { body.classList.remove("hide-cursor"); clearTimeout(idle); idle = setTimeout(() => body.classList.add("hide-cursor"), 2500); });

  // ---------------------------------------------------------------- print mode: every slide, final state, posters for videos
  if (PRINT) {
    body.classList.add("print");
    for (const s of slides) {
      s.classList.add("active", "show-all");
      for (const v of $$("video", s)) { const im = document.createElement("img"); im.src = v.getAttribute("poster") || ""; im.className = v.className; im.style.cssText = "width:100%;height:100%;object-fit:cover"; v.replaceWith(im); }
      applyStep(s, 99, true); enterSlide(s, true);
      const g = $(".glow", stage).cloneNode(true); s.prepend(g);
    }
    return;
  }

  // ---------------------------------------------------------------- start
  slides.forEach((s) => s !== slides[0] && resetSlide(s));
  const h = parseInt(location.hash.slice(1), 10);
  cur = 0; go(Number.isFinite(h) ? h - 1 : 0, 0, { instant: true });
  window.deck = { go, next: nextStep, prev: prevStep, get cur() { return cur; }, slides, live };
})();
