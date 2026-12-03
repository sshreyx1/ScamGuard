// The edit list: how each deck clip is cut from a recorded scene.
//   segments: pieces of the recording, in order, with a playback speed (times are cue names ± seconds, or start/end)
//   callouts: the phone stays whole on the left; each callout magnifies rect [x, y, w, h] (screen CSS px) in a card
//             on the right, from `from` to `to` (recording times), with a title and a line
//   camera:   kept at rest (zoom 1) so the whole phone, transcript included, is always visible
//   poster:   output time for the still used as the video poster and the backup slide
const REST = [{ at: "start", zoom: 1.0, focus: "phone" }];
const LEFT = -330;

export const CLIPS = {
  "d1-setup": {
    scene: "setup", offsetX: LEFT, camera: REST, poster: 7,
    segments: [{ from: "start+0.2", to: "end", speed: 1.1 }],
    callouts: [
      { from: "who+0.2", to: "welcome-0.7", rect: [12, 140, 366, 212], title: "For you, or for someone you care about", sub: "Me · Me, but simpler · Someone else, with you as their contact" },
      { from: "privacy+0.3", to: "data-0.5", rect: [12, 178, 366, 214], title: "You choose where calls are checked", sub: "Cloud · Hybrid · On-device" },
      { from: "data+0.2", to: "end-0.3", rect: [12, 160, 366, 110], title: "Your history stays on your phone", sub: "Nothing is kept without your consent" },
    ],
  },
  "d2-safe": {
    scene: "genuine", offsetX: LEFT, camera: REST, poster: 6,
    segments: [{ from: "ringing-1.2", to: "answered+4", speed: 1 }, { from: "answered+4", to: "summary-4", speed: 4.5 }, { from: "summary-4", to: "end", speed: 1 }],
    callouts: [
      { from: "answered+0.8", to: "summary-1", rect: [20, 12, 350, 161], title: "Safe so far", sub: "“Immigration”, “passport”, “collection”: a genuine reminder stays green" },
    ],
  },
  "d3-detect": {
    scene: "scam", offsetX: LEFT, camera: REST, poster: 5,
    segments: [{ from: "answered-0.6", to: "careful+6", speed: 1 }, { from: "careful+6", to: "red-1.2", speed: 3 }],
    callouts: [
      { from: "firstSign-0.1", to: "red-1.6", rect: [20, 12, 350, 271], title: "Fake official, named on sentence one", sub: "Be careful: check by calling the official number yourself" },
    ],
  },
  "d4-warn": {
    scene: "scam", offsetX: LEFT, camera: REST, poster: 2.5,
    segments: [{ from: "red-1.4", to: "summary+0.3", speed: 1 }],
    callouts: [
      { from: "red+0.3", to: "red+2.3", rect: [10, 20, 370, 175], title: "This may be a scam", sub: "It says why: real officers never ask for money or codes" },
      { from: "red+2.4", to: "summary-0.3", rect: [10, 195, 370, 275], title: "One tap to act", sub: "Hang up · call family · call 1799" },
    ],
  },
  "d5-remediate": {
    scene: "scam", offsetX: LEFT, camera: REST, poster: 3,
    segments: [{ from: "summary-0.4", to: "end", speed: 1 }],
    callouts: [
      { from: "summary+0.1", to: "whatToDo-0.2", rect: [12, 40, 366, 240], title: "What happened, in plain words", sub: "Scam · they asked for money or codes" },
      { from: "whatToDo", to: "triggered-1.7", rect: [20, 296, 350, 330], title: "What to do now", sub: "Report to ScamShield · call 1799 · tell family" },
      { from: "triggered-1.4", to: "summaryEnd-1.3", rect: [12, 300, 366, 330], title: "The sentences that triggered it", sub: "So the report says exactly what was said" },
    ],
  },
  "d6-dashboard": {
    scene: "dashboard", offsetX: LEFT, camera: REST, poster: 4,
    segments: [{ from: "start+0.4", to: "end", speed: 1.1 }],
    callouts: [
      { from: "dashboard+0.2", to: "insights-1.9", rect: [12, 110, 366, 150], title: "The week at a glance", sub: "Safe · Be careful · Scam" },
      { from: "insights+0.1", to: "end-0.2", rect: [12, 300, 366, 110], title: "What scammers tried most", sub: "Most warnings asked for an OTP or money" },
    ],
  },
  "c1-chaos": {
    scene: "chaos",
    terminal: true,
    offsetX: -420,
    segments: [{ from: "answered-0.6", to: "restored+1", speed: 1 }, { from: "restored+1", to: "verdict-1.5", speed: 2.5 }, { from: "verdict-1.5", to: "end", speed: 1 }],
    camera: [{ at: "answered-0.6", zoom: 1.0, focus: "phone" }],
    poster: 9,
  },
};
