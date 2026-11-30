// The demo scenes, written as steps against the real web app (web/). URLs use the app's ?demo… launch options
// (web/js/main.js). Each scene is recorded by record.mjs and cut into deck clips by edit.mjs.
// Editing a scene = editing a few lines here and re-running `node record.mjs <scene>`.
const FAMILY = "demoFamily=" + encodeURIComponent("Mei Ling|91234567");

export const SCENES = {
  // D1 · a family member sets the phone up for an older parent
  setup: {
    url: "./?demoReset=1",
    async run({ hold, tap, type, until, cue, q }) {
      await hold(1.4); await cue("who", '[data-screen="setup-who"]');
      await tap('[data-id="who_family"]'); await hold(.6);
      await tap('[data-id="setupNext"]');
      await until(q('[data-screen="setup-helper"]')); await hold(.8);
      await tap('[data-id="text_xlarge"]'); await hold(.6);
      await tap('[data-id="setupNext"]');
      await until(q('[data-screen="setup-family"]')); await hold(.6); await cue("family", '[data-screen="setup-family"]');
      await tap('[data-id="familyName"]'); await type('[data-id="familyName"]', "Mei Ling");
      await tap('[data-id="familyPhone"]'); await type('[data-id="familyPhone"]', "9123 4567"); await hold(.4);
      await tap('[data-id="setupFamilyNext"]');
      await until(q('[data-screen="setup-pin"]')); await hold(.5);
      await tap('[data-id="pinNew"]'); await type('[data-id="pinNew"]', "2468", 6);
      await tap('[data-id="pinAgain"]'); await type('[data-id="pinAgain"]', "2468", 6); await hold(.3);
      await tap('[data-id="setupNext"]');
      await until(q('[data-screen="setup-handover"]')); await cue("handover", '[data-screen="setup-handover"]'); await hold(2.4);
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

  // D6 · the family's view (simple mode, sample week) and the privacy choice
  family: {
    url: `./?demoReset=1&demoSkipSetup=1&demoSimple=1&demoLoadSample=1&${FAMILY}&demoPin=off`,
    async run({ hold, tap, until, cue, scroll, q }) {
      await hold(1.2); await cue("home", '[data-screen="simpleHome"]');
      await tap('[data-id="tab.dashboard"]'); await hold(1.4); await cue("dashboard");
      await scroll(".scroller", 260, 1.4); await hold(1.2);
      await tap('[data-id="tab.settings"]'); await hold(.9);
      await tap('[data-id="rowAdvanced"]'); await hold(.9);          // simple mode keeps privacy under Advanced
      await tap('[data-id="rowPrivacy"]'); await hold(.4); await cue("privacy"); await hold(2.6);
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
