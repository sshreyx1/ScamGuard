// The launch film's score, synthesised offline from the film's own timeline (window.__TL, window.__HITS), so every
// cut lands on a sound. 100 BPM; B minor / D major. window.__renderAudio() -> base64 16-bit WAV, 48 kHz stereo.
(() => {
  const BEAT = 0.6, SR = 48000;
  const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const CH = { Bm: [59, 62, 66, 69], G: [59, 62, 67, 71], D: [57, 62, 66, 69], A: [57, 61, 64, 69], Em: [55, 59, 64, 67], F$: [58, 61, 66, 70] };
  const ROOT = { Bm: 35, G: 31, D: 38, A: 33, Em: 40, F$: 42 };

  async function render() {
    const TL = window.__TL, HITS = window.__HITS, DUR = window.__duration;
    const ctx = new OfflineAudioContext(2, Math.ceil(SR * DUR), SR);
    const master = ctx.createGain(); master.gain.value = .8;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = .01; comp.release.value = .25;
    master.connect(comp).connect(ctx.destination);
    // reverb + delay sends
    const ir = ctx.createBuffer(2, SR * 3, SR);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
    const verb = ctx.createConvolver(); verb.buffer = ir; const vg = ctx.createGain(); vg.gain.value = .55; verb.connect(vg).connect(master);
    const dl = ctx.createDelay(2); dl.delayTime.value = BEAT * .75; const fb = ctx.createGain(); fb.gain.value = .32; const dlf = ctx.createBiquadFilter(); dlf.type = "lowpass"; dlf.frequency.value = 3200;
    dl.connect(dlf).connect(fb).connect(dl); dlf.connect(master); dlf.connect(verb);
    const noise = ctx.createBuffer(1, SR * 2, SR); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const bus = (g = 1, rv = 0, dly = 0) => { const n = ctx.createGain(); n.gain.value = g; n.connect(master);
      if (rv) { const s = ctx.createGain(); s.gain.value = rv; n.connect(s).connect(verb); } if (dly) { const s = ctx.createGain(); s.gain.value = dly; n.connect(s).connect(dl); } return n; };
    const env = (p, t, a, peak, d, end = .0001) => { p.setValueAtTime(.0001, t); p.exponentialRampToValueAtTime(peak, t + a); p.exponentialRampToValueAtTime(end, t + a + d); };
    const osc = (type, f, t, dur, out, g = .2, a = .005, filt) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); const v = ctx.createGain(); env(v.gain, t, a, g, dur);
      let n = o; if (filt) { const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(filt[0], t); fl.frequency.exponentialRampToValueAtTime(filt[1], t + dur); fl.Q.value = filt[2] || .7; o.connect(fl); n = fl; }
      n.connect(v).connect(out); o.start(t); o.stop(t + a + dur + .05); return o;
    };
    const nz = (t, dur, out, g, type = "highpass", f = 7000, q = .7, a = .001) => {
      const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      const v = ctx.createGain(); env(v.gain, t, a, g, dur); s.connect(fl).connect(v).connect(out); s.start(t, Math.random()); s.stop(t + a + dur + .05); return fl;
    };
    const drums = bus(1, .08), keys = bus(.9, .35, .25), padB = bus(.55, .6), fxB = bus(1, .5), bassB = bus(.9, .05);

    // instruments
    const kick = (t, g = .9) => { const o = ctx.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .14);
      const v = ctx.createGain(); env(v.gain, t, .002, g, .38); o.connect(v).connect(drums); o.start(t); o.stop(t + .45); };
    const snare = (t, g = .22) => { nz(t, .17, drums, g, "bandpass", 1900, .8); osc("triangle", 190, t, .09, drums, g * .5); };
    const hat = (t, g = .05) => nz(t, .035, drums, g, "highpass", 8000);
    const heart = (t, g = .8) => { for (const [dt, k] of [[0, 1], [.27, .62]]) { const o = ctx.createOscillator(); o.frequency.setValueAtTime(62, t + dt); o.frequency.exponentialRampToValueAtTime(38, t + dt + .16);
      const v = ctx.createGain(); env(v.gain, t + dt, .004, g * k, .22); const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 180; o.connect(f).connect(v).connect(drums); o.start(t + dt); o.stop(t + dt + .3); } };
    const boom = (t, g = .9) => { const o = ctx.createOscillator(); o.frequency.setValueAtTime(75, t); o.frequency.exponentialRampToValueAtTime(28, t + 1.2);
      const v = ctx.createGain(); env(v.gain, t, .004, g, 1.4); o.connect(v).connect(fxB); o.start(t); o.stop(t + 1.5); nz(t, .9, fxB, g * .35, "lowpass", 500); nz(t, .25, fxB, .08, "highpass", 3000); };
    const pad = (t, dur, notes, g = .05) => { for (const m of notes) for (const det of [-6, 6]) {
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = mf(m); o.detune.value = det;
      const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(700, t); fl.frequency.linearRampToValueAtTime(1500, t + dur / 2); fl.frequency.linearRampToValueAtTime(800, t + dur);
      const v = ctx.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + Math.min(1.2, dur / 3)); v.gain.setValueAtTime(g, t + dur - .6); v.gain.linearRampToValueAtTime(0, t + dur + .4);
      o.connect(fl).connect(v).connect(padB); o.start(t); o.stop(t + dur + .5); } };
    const pluck = (t, m, g = .09) => { osc("triangle", mf(m), t, .32, keys, g, .003); osc("sine", mf(m + 12), t, .18, keys, g * .35, .002); };
    const piano = (t, m, g = .12, d = 2.2) => { osc("triangle", mf(m), t, d, keys, g, .004, [3000, 500]); osc("sine", mf(m), t, d * 1.2, keys, g * .8, .003); osc("sine", mf(m + 12), t, d * .5, keys, g * .2, .002); };
    const bass = (t, m, dur, g = .2) => { osc("sawtooth", mf(m), t, dur, bassB, g, .01, [500, 160, 2]); osc("sine", mf(m), t, dur, bassB, g * .9, .01); };
    const blip = (t, m, g = .06) => osc("sine", mf(m), t, .12, fxB, g, .002);
    const riser = (t0, t1) => { const f = nz(t0, t1 - t0, fxB, .12, "bandpass", 300, 4, t1 - t0 - .05); f.frequency.setValueAtTime(300, t0); f.frequency.exponentialRampToValueAtTime(7000, t1);
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.setValueAtTime(mf(47), t0); o.frequency.exponentialRampToValueAtTime(mf(71), t1);
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(400, t0); lp.frequency.exponentialRampToValueAtTime(5000, t1);
      const v = ctx.createGain(); v.gain.setValueAtTime(.0001, t0); v.gain.exponentialRampToValueAtTime(.06, t1 - .02); v.gain.linearRampToValueAtTime(0, t1);
      o.connect(lp).connect(v).connect(fxB); o.start(t0); o.stop(t1 + .05); };
    const chime = (t, m, g = .1) => { osc("sine", mf(m), t, 2.5, keys, g, .002); osc("sine", mf(m + 19), t, 1.4, keys, g * .3, .002); };

    // ---- A · the story: drone + heartbeat + a hit on every line
    { const t0 = .1, t1 = TL.reveal + 1.6;
      for (const m of [38, 45, 50]) { const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = mf(m); o.detune.value = m === 45 ? 7 : -5;
        const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(180, t0); fl.frequency.linearRampToValueAtTime(900, TL.reveal);
        const v = ctx.createGain(); v.gain.setValueAtTime(0, t0); v.gain.linearRampToValueAtTime(.045, t0 + 2); v.gain.setValueAtTime(.05, TL.logo - .5); v.gain.linearRampToValueAtTime(0, TL.logo - .1);
        o.connect(fl).connect(v).connect(padB); o.start(t0); o.stop(t1); }
      for (let t = .5; t < TL.reveal + .8; t += .83 - Math.min(.25, t * .012)) heart(t, .55 + Math.min(.35, t * .02));
      for (const h of HITS) if (h < TL.logo) boom(h, .55);
      for (let i = 0; i < 28; i++) blip(7.7 + 1.6 * Math.pow(i / 28, .7), 74 + (i % 4) * 2, .025);   // the S$100,000 counter
      for (let i = 0; i < 20; i++) blip(12.7 + 1.3 * Math.pow(i / 20, .7), 76 + (i % 3) * 3, .022);   // S$913m
      for (let i = 0; i < 8; i++) blip(15.5 + i * .13, 81 + i, .04);                                   // 8 in 10 dots
      riser(TL.reveal - .2, TL.logo - .15);
    }
    // ---- reveal: silence, then a warm chord as the shield forms
    pad(TL.logo, TL.product - TL.logo + .3, [50, 57, 62, 66, 69, 76], .045);
    piano(TL.logo, 38, .2, 4); piano(TL.logo, 50, .14, 4);
    for (let i = 0; i < 18; i++) chime(TL.logo + .3 + i * .3, [74, 78, 81, 86, 85, 81][i % 6], .03 * (1 - i / 22));
    chime(TL.logo + 2.2, 86, .08);

    // ---- B · the product: the groove comes in
    const progB = ["Bm", "G", "D", "A"], progC = ["Bm", "G", "Em", "F$"];
    const groove = (a, b, prog, busy) => {
      const bar = BEAT * 4;
      for (let t = a, i = 0; t < b - .01; t += bar * 2, i++) {
        const c = prog[i % prog.length], dur = Math.min(bar * 2, b - t);
        pad(t, dur, CH[c], busy ? .03 : .035);
        for (let s = 0; s < dur / (BEAT / 4) - .5; s++) {
          const tt = t + s * BEAT / 4, beat = s % 4 === 0, bi = Math.floor(s / 4);
          if (tt > 43.3 && tt < 44.4) continue;                       // the room goes quiet at WARN
          if (beat) kick(tt, busy ? .85 : .7);
          if (beat && bi % 2 === 1) snare(tt, busy ? .2 : .14);
          if (s % 2 === 0 || busy) hat(tt, s % 2 ? .025 : .045);
          const arp = [0, 1, 2, 3, 2, 1, 2, 3];
          if (s % (busy ? 1 : 2) === 0) pluck(tt, CH[c][arp[s % 8 >> (busy ? 0 : 0)] % 4] + 12, busy ? .05 : .065);
          if (busy ? s % 2 === 0 : beat) bass(tt, ROOT[c] + (busy && s % 4 === 2 ? 12 : 0), busy ? BEAT / 2 - .02 : BEAT - .03, busy ? .16 : .18);
        }
      }
    };
    groove(TL.product, TL.hood, progB, false);
    boom(43.3, 1); nz(43.3, 2.2, fxB, .05, "lowpass", 900);
    for (const h of HITS) if (h >= TL.product && h < TL.hood) nz(h - .02, .5, fxB, .035, "highpass", 4000);

    // ---- C · under the hood: busier, with a blip on every node the sentence lights
    riser(TL.hood - 1.8, TL.hood);
    boom(TL.hood, .7);
    groove(TL.hood + BEAT * 4, TL.award, progC, true);
    pad(TL.hood, BEAT * 4, CH.Bm, .04);
    const J0 = TL.arch + .9;
    [[0, 71], [.55, 74], [1.05, 76], [1.5, 78], [1.55, 81], [1.6, 83], [2.2, 81], [2.25, 83], [2.9, 86], [3.4, 83], [3.95, 78], [4.95, 90]].forEach(([dt, m]) => blip(J0 + dt, m, .05));
    for (let i = 0; i < 5; i++) { const t = TL.kill + .2 + i * .18; nz(t, .09, fxB, .12, "bandpass", 900 + i * 300, 3); osc("square", 110 - i * 8, t, .08, fxB, .04); }
    for (const h of HITS) if (h >= TL.hood && h < TL.award) nz(h - .02, .4, fxB, .03, "highpass", 5000);

    // ---- D · award and close: the drums drop out; warm chords; the last chord rings
    boom(TL.award, .6);
    pad(TL.award, TL.close - TL.award + .4, [50, 57, 62, 66, 69], .04);
    [[TL.award, 38], [TL.award + 1.2, 45], [TL.award + 2.4, 47], [TL.award + 3.6, 43]].forEach(([t, m]) => { piano(t, m, .16, 2.6); piano(t, m + 12, .1, 2.2); });
    pad(TL.close, TL.logo2 - TL.close, CH.Bm.map((m) => m - 12), .035);
    piano(TL.close, 47, .16, 3); piano(TL.close + .05, 59, .1, 3); piano(TL.close + .1, 62, .08, 3);
    piano(TL.close + 2.9, 43, .16, 3); piano(TL.close + 2.95, 59, .1, 3); piano(TL.close + 3.0, 67, .08, 3);
    riser(TL.logo2 - 1.6, TL.logo2 - .05);
    pad(TL.logo2, DUR - TL.logo2 - .6, [38, 50, 57, 62, 66, 69, 76], .05);
    piano(TL.logo2, 38, .24, 5); piano(TL.logo2, 50, .16, 5); piano(TL.logo2, 57, .1, 5); piano(TL.logo2, 66, .08, 5);
    for (let i = 0; i < 16; i++) chime(TL.logo2 + .3 + i * .3, [74, 78, 81, 86, 85, 81][i % 6], .028 * (1 - i / 20));
    chime(TL.logo2 + 2.2, 86, .08); boom(TL.logo2, .5);
    master.gain.setValueAtTime(.8, DUR - 2.2); master.gain.linearRampToValueAtTime(0, DUR - .1);

    const buf = await ctx.startRendering();
    // normalise to -1 dBFS and encode a 16-bit WAV
    let peak = 0; for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i])); }
    const k = .89 / (peak || 1), n = buf.length, out = new DataView(new ArrayBuffer(44 + n * 4));
    const w = (o, s) => [...s].forEach((ch, i) => out.setUint8(o + i, ch.charCodeAt(0)));
    w(0, "RIFF"); out.setUint32(4, 36 + n * 4, true); w(8, "WAVEfmt "); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true);
    out.setUint32(24, SR, true); out.setUint32(28, SR * 4, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); w(36, "data"); out.setUint32(40, n * 4, true);
    const L = buf.getChannelData(0), R = buf.getChannelData(1);
    for (let i = 0; i < n; i++) { out.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i] * k)) * 32767, true); out.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i] * k)) * 32767, true); }
    const bytes = new Uint8Array(out.buffer); let s = ""; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    return btoa(s);
  }
  window.__renderAudio = render;
})();
