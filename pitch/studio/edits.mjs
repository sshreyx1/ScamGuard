// The edit list: how each deck clip is cut from a recorded scene.
//   segments: pieces of the recording, in order, with a playback speed (times are cue names ± seconds, or start/end)
//   camera:   moves that start at a cue and ease to a zoom + focus (a cue's rect, "phone", or [x, y] in screen CSS px)
//   poster:   output time for the still used as the video poster and the backup slide
export const CLIPS = {
  "d1-setup": {
    scene: "setup",
    segments: [{ from: "start+0.3", to: "family-0.2", speed: 1.25 }, { from: "family-0.2", to: "handover", speed: 1.5 }, { from: "handover", to: "end", speed: 1 }],
    camera: [
      { at: "start", zoom: 1.0, focus: "phone" },
      { at: "who+0.4", zoom: 1.32, focus: [195, 330], dur: 1.4 },
      { at: "family-0.1", zoom: 1.5, focus: [195, 300], dur: 1.2 },
      { at: "handover-0.2", zoom: 1.0, focus: "phone", dur: 1.2 },
    ],
    poster: 6,
  },
  "d2-genuine": {
    scene: "genuine",
    segments: [{ from: "ringing-1.2", to: "answered+3.5", speed: 1 }, { from: "answered+3.5", to: "summary-4", speed: 4.5 }, { from: "summary-4", to: "end", speed: 1 }],
    camera: [
      { at: "ringing-1.2", zoom: 1.0, focus: "phone" },
      { at: "answered+0.4", zoom: 1.5, focus: "answered", dur: 1.3 },
      { at: "summary-0.6", zoom: 1.35, focus: [195, 250], dur: 1.1 },
    ],
    poster: 7,
  },
  "d3-spot": {
    scene: "scam",
    segments: [{ from: "answered-0.6", to: "firstSign-1.6", speed: 1.6 }, { from: "firstSign-1.6", to: "careful+4", speed: 1 }, { from: "careful+4", to: "red-1.2", speed: 3 }],
    camera: [
      { at: "answered-0.6", zoom: 1.0, focus: "phone" },
      { at: "firstSign-1.2", zoom: 1.6, focus: "firstSign", dur: 1.2 },
      { at: "careful+0.2", zoom: 1.55, focus: "careful", dur: 1.1 },
      { at: "careful+4", zoom: 1.0, focus: "phone", dur: 1.4 },
    ],
    poster: 5,
  },
  "d4-warn": {
    scene: "scam",
    segments: [{ from: "red-1.6", to: "summary+0.2", speed: 1 }],
    camera: [
      { at: "red-1.6", zoom: 1.0, focus: "phone" },
      { at: "red+0.2", zoom: 1.28, focus: [195, 420], dur: 1.6 },
      { at: "summary-1.2", zoom: 1.0, focus: "phone", dur: 1.0 },
    ],
    poster: 3,
  },
  "d5-after": {
    scene: "scam",
    segments: [{ from: "summary-0.4", to: "end", speed: 1 }],
    camera: [
      { at: "summary-0.4", zoom: 1.0, focus: "phone" },
      { at: "whatToDo-0.4", zoom: 1.55, focus: "whatToDo:top", dur: 1.2 },
      { at: "triggered-1.4", zoom: 1.35, focus: [195, 560], dur: 1.2 },
      { at: "summaryEnd-1.4", zoom: 1.0, focus: "phone", dur: 1.0 },
    ],
    poster: 3,
  },
  "d6-family": {
    scene: "family",
    segments: [{ from: "start+0.4", to: "end", speed: 1.1 }],
    camera: [
      { at: "start", zoom: 1.0, focus: "phone" },
      { at: "dashboard-0.2", zoom: 1.3, focus: [195, 400], dur: 1.2 },
      { at: "privacy-0.6", zoom: 1.35, focus: [195, 380], dur: 1.2 },
    ],
    poster: 10,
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
