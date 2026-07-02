function applyPetAction(state, action) {
  if (action === "feed") {
    state.hunger = clamp(state.hunger - 24);
    state.happiness = clamp(state.happiness + 4);
    state.energy = clamp(state.energy - 3);
  } else if (action === "play") {
    state.happiness = clamp(state.happiness + 18);
    state.energy = clamp(state.energy - 14);
    state.hunger = clamp(state.hunger + 8);
    state.hygiene = clamp(state.hygiene - 8);
  } else if (action === "nap") {
    state.energy = clamp(state.energy + 24);
    state.hunger = clamp(state.hunger + 5);
    state.happiness = clamp(state.happiness - 2);
  } else if (action === "clean") {
    state.hygiene = clamp(state.hygiene + 28);
    state.happiness = clamp(state.happiness + 3);
  } else {
    return false;
  }

  updateDerivedState(state);
  return true;
}

function applyTimeDecay(state) {
  const now = Date.now();
  const elapsedMs = Math.max(0, now - Number(state.lastUpdated || now));
  const elapsedMinutes = Math.floor(elapsedMs / 60000);

  if (elapsedMinutes <= 0) {
    updateDerivedState(state);
    return;
  }

  state.ageMinutes = Math.max(0, Number(state.ageMinutes || 0) + elapsedMinutes);
  state.hunger = clamp(Number(state.hunger) + elapsedMinutes * 2);
  state.happiness = clamp(Number(state.happiness) - elapsedMinutes * 1.4);
  state.energy = clamp(Number(state.energy) - elapsedMinutes * 0.9);
  state.hygiene = clamp(Number(state.hygiene) - elapsedMinutes * 1.1);
  state.lastUpdated = now;
  updateDerivedState(state);
}

function updateDerivedState(state) {
  const wellness = getWellness(state);
  state.health = wellness;

  if (state.ageMinutes >= 240) {
    state.stage = "Maintainer";
  } else if (state.ageMinutes >= 90) {
    state.stage = "Intern";
  } else {
    state.stage = "Hatchling";
  }

  if (wellness < 35) {
    state.mood = "dramatic";
  } else if (state.hunger > 70) {
    state.mood = "hungry";
  } else if (state.energy < 30) {
    state.mood = "sleepy";
  } else if (state.hygiene < 35) {
    state.mood = "crusty";
  } else if (state.happiness > 76) {
    state.mood = "smug";
  } else {
    state.mood = "curious";
  }
}

function getWellness(state) {
  return clamp(
    (100 - state.hunger) * 0.35 +
      state.happiness * 0.25 +
      state.energy * 0.2 +
      state.hygiene * 0.2
  );
}

function clamp(value) {
  const number = Number.isFinite(Number(value)) ? Number(value) : 0;
  return Math.max(0, Math.min(100, Math.round(number)));
}

module.exports = {
  applyPetAction,
  applyTimeDecay,
  updateDerivedState,
  getWellness,
  clamp
};
