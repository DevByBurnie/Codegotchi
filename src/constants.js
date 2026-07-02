const STATE_KEY = "codegotchi.state";
const TICK_MS = 30 * 1000;

const DEFAULT_STATE = {
  name: "Byte",
  stage: "Hatchling",
  health: 86,
  hunger: 28,
  happiness: 72,
  energy: 68,
  hygiene: 74,
  ageMinutes: 0,
  mood: "curious",
  message: "I have arrived. Lower your expectations accordingly."
};

const LINES = {
  idle: [
    "I am monitoring your productivity with one pixelated eyebrow raised.",
    "A quiet workspace. Suspicious.",
    "You type. I judge. We all have roles.",
    "I have no bugs. I merely express myself unpredictably.",
    "Your sidebar has gained sentience. Try to act normal."
  ],
  feed: [
    "Crunchy syntax. Acceptable.",
    "You fed me. I will remember this for almost four minutes.",
    "Tastes like semicolons and ambition.",
    "Nutrition detected. Morale temporarily inflated."
  ],
  play: [
    "A recreational compile. How quaint.",
    "Fine, that was almost fun.",
    "I chased a cursor and won.",
    "Dopamine allocated."
  ],
  nap: [
    "Wake me when the architecture stops changing.",
    "Tiny nap. Enormous dreams of green builds.",
    "I am conserving battery and emotional range.",
    "Do not perceive me for eight seconds."
  ],
  clean: [
    "The code smell has been reduced to a code whiff.",
    "Sparkling. Against all odds.",
    "You cleaned me. Now try the backlog.",
    "Hygiene restored. Confidence remains pending."
  ],
  reset: [
    "Fresh install. Same attitude.",
    "I remember nothing, which is convenient for both of us.",
    "A new lifecycle begins. Please clap internally."
  ]
};

function createStartingState(overrides = {}) {
  return {
    ...DEFAULT_STATE,
    lastUpdated: Date.now(),
    ...overrides
  };
}

module.exports = {
  STATE_KEY,
  TICK_MS,
  LINES,
  createStartingState
};
