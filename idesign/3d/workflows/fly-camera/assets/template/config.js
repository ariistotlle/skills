// Edit this file only. index.html reads it.
// One beat = one camera stop. The camera flies from beat to beat in order.
export default {
  // Text drawn over the film (HTML overlay, recorded with the frame). "" for none.
  caption: "",

  // Seconds. hold = time parked on a beat, travel = flight to the next one.
  hold: 1.5,
  travel: 0.8,
  fadeOut: 0.6,          // fade to black at the end

  // Camera move while parked on a beat (override per beat with pan: ...).
  //   "auto"  rows alternate right/left, hero words push in
  //   "left" | "right" | "up" | "down"  truck across the bay
  //   "read"  tight on the words, pans along one long row; each word lights as it passes
  //   "push"  straight push-in      "none"  locked off
  panAmount: 0.3,        // share of the bay crossed during a left/right/up/down pan
  readWidth: 4.2,        // "read" pan: how much of the row is in frame (bigger = more words visible)

  shake: 1,              // handheld camera shake: 0 = tripod, 0.5 = steady hands, 1 = handheld, 2 = restless

  texture: 1,            // surface detail: scratches, grain, perforated bays, worn edges. 0 = clean, 2 = heavy
  antialias: 8,          // MSAA samples (0 to 8). Lower only if the render is too slow

  // Colours of the world.
  panel: "#1a1e24",      // panel metal
  plate: "#23272e",      // word plate face
  ink: "#e9e4d8",        // unlit text
  background: "#06080b",

  beats: [
    // style: "row" (words side by side) or "hero" (one big word)
    // light: "warm" | "cyan" | "red" | "white"  (glow colour when the camera arrives)
    // tag:   optional small switch-plate under the words, e.g. "OFF"
    // pan:   optional camera move for this beat (see above); hold: optional seconds for this beat
    { words: ["NO", "STUDIO"], light: "white", tag: "OFF" },
    { words: ["NO", "RENDER", "FARM"], light: "white", tag: "OFF" },
    { words: ["JUST", "CODE", "AND", "A", "CAMERA"], light: "warm", pan: "read" },
    { words: ["MOVE"], style: "hero", light: "cyan" },
    { words: ["FOLLOW", "FOR", "MORE"], light: "warm" },
  ],
};
