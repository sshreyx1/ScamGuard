// The demo scenes, written as steps against the real web app (web/). URLs use the app's ?demo… launch options
// (web/js/main.js). Each scene is recorded by record.mjs and cut into deck clips by edit.mjs.
// Editing a scene = editing a few lines here and re-running `node record.mjs <scene>`.
const FAMILY = "demoFamily=" + encodeURIComponent("Mei Ling|91234567");

export const SCENES = {
  // D1 · set it up for yourself (the first screen also offers "simpler" and "for someone else")
  setup: {
    url: "./?demoReset=1",
    async run({ hold, tap, until, cue, q }) {
      await hold(1.0); await cue("who", ".scroller, .content, main");
      await hold(1.6);
      await tap('[data-id="who_me"]'); await hold(.5);
      await tap('[data-id="setupNext"]');
      await until(q('[data-screen="setup-welcome"]')); await hold(1.6); await cue("welcome");
      await tap('[data-id="setupNext"]');
      await until(q('[data-screen="setup-privacy"]')); await hold(.8); await cue("privacy");
      await tap('[data-id="privacy_hybrid"]'); await hold(.8);
      await tap('[data-id="privacy_cloud"]').catch(() => {}); await hold(1.4);
      await tap('[data-id="setupNext"]');
      await until(q('[data-screen="setup-data"]')); await hold(1.4); await cue("data");
      await tap('[data-id="setupNext"]');
      await until(q('[data-screen="setup-done"]')); await cue("done"); await hold(2.2);
    },
  },

  // D2 · a genuine ICA call with the same kind of words (passport, NRIC) stays calm
  genuine: {
    url: `./?demoReset=1&demoSkipSetup=1&demoSimple=0&demoLevel=cloud&${FAMILY}&demoScript=normal_en_20_ica_passport_collection.json&demoRingOnly=1`,
    async run({ hold, tap, until, cue, q }) {
      await hold(1.6); await cue("ringing");
      await tap('[data-id="answer"]');
      await until(q(".incall")); await cue("answered", ".incall-panel");
      await until(q('[data-screen="summary"]'), 150); await cue("summary", '[data-screen="summary"]'); await hold(2.2);
    },
  },

  // D3–D5 · the scam call: signs light up, red warning, hang up, what to do now
  scam: {
    url: `./?demoReset=1&demoSkipSetup=1&demoSimple=0&demoLevel=cloud&${FAMILY}&demoScript=scam_en_20_ica_to_china_police.json&demoRingOnly=1`,
    async run({ hold, tap, until, cue, scroll, q }) {
      await hold(1.6); await cue("ringing");
      await tap('[data-id="answer"]');
      await until(q(".incall")); await cue("answered", ".incall-panel");
      await until(q(".chip.on"), 90); await cue("firstSign", ".chips");
      await until(q(".careful-banner"), 90, 3).catch(() => {}); await cue("careful", ".incall-panel");
      await until(q(".warning"), 150, 3); await cue("red", ".warning"); await hold(3.2);
      await tap('[data-id="warnHangUp"]', { lead: .25 });
      await until(q('[data-screen="summary"]'), 30); await hold(.4); await cue("summary", '[data-screen="summary"]'); await hold(1.6);
      await cue("whatToDo", '[data-id="afterCallCard"]'); await hold(1.2);
      await scroll(".scroller", 300, 1.4); await hold(1.2); await cue("triggered", ".scroller");
      await scroll(".scroller", -300, 1.1); await hold(1.6); await cue("summaryEnd");
      // (the simulated outgoing call is a dark screen; the clips stay in light mode, so the scene ends on the summary)
    },
  },

  // D6 · the dashboard: the week's calls at a glance (standard mode, sample history)
  dashboard: {
    url: `./?demoReset=1&demoSkipSetup=1&demoSimple=0&demoLoadSample=1&demoPin=off`,
    async run({ hold, tap, cue, scroll }) {
      await hold(1.2); await cue("home");
      await tap('[data-id="tab.dashboard"]'); await hold(1.6); await cue("dashboard");
      await hold(1.4);
      await scroll(".scroller", 320, 1.6); await hold(1.6); await cue("insights");
      await scroll(".scroller", 320, 1.6); await hold(2.0); await cue("end");
    },
  },

  // Resilience on the real backend: mid-call we kill a detector, restart the aggregator, kill BERT, then bring them back.
  // The phone keeps getting verdicts the whole time (record with `docker compose up` running).
  chaos: {
    url: `./?demoReset=1&demoSkipSetup=1&demoSimple=0&demoLevel=cloud&${FAMILY}&demoScript=scam_en_20_ica_to_china_police.json&demoRingOnly=1`,
    async run({ hold, tap, until, cue, sh, q }) {
      await sh("docker compose ps --format '{{.Service}}: {{.State}}' impersonation_en aggregator bert", { show: "docker compose ps impersonation_en aggregator bert" });
      await hold(1.2); await cue("ringing");
      await tap('[data-id="answer"]');
      await until(q(".incall")); await cue("answered", ".incall-panel");
      await until(q(".chip.on"), 60); await cue("firstSign", ".chips"); await hold(1.2);
      await sh("docker compose kill impersonation_en"); await cue("killedDetector", ".incall-panel"); await hold(3.5);
      await sh("docker compose restart aggregator"); await cue("restartedAggregator", ".incall-panel"); await hold(3.5);
      await sh("docker compose kill bert"); await cue("killedBert", ".incall-panel"); await hold(5);
      await sh("docker compose start impersonation_en bert"); await cue("restored", ".incall-panel");
      await until(q('.warning, [data-screen="summary"]'), 90); await cue("verdict", ".warning"); await hold(3);
    },
  },
};
