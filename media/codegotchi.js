(() => {
  const vscode = acquireVsCodeApi();
  const stats = ["health", "hunger", "happiness", "energy", "hygiene"];
  const nameEl = document.getElementById("name");
  const stageEl = document.getElementById("stage");
  const moodEl = document.getElementById("mood");
  const ageEl = document.getElementById("age");
  const screenEl = document.getElementById("screen");
  const petWrapEl = document.getElementById("petWrap");
  const messageEl = document.getElementById("message");
  const renameInput = document.getElementById("renameInput");
  const renameButton = document.getElementById("renameButton");

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      vscode.postMessage({ type: "act", action: button.dataset.action });
    });
  });

  renameButton.addEventListener("click", rename);
  renameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      rename();
    }
  });

  window.addEventListener("message", (event) => {
    if (event.data && event.data.type === "state") {
      render(event.data.state);
    }
  });

  vscode.postMessage({ type: "ready" });

  function rename() {
    vscode.postMessage({ type: "rename", name: renameInput.value });
  }

  function render(state) {
    nameEl.textContent = state.name || "Codegotchi";
    stageEl.textContent = state.stage || "Hatchling";
    moodEl.textContent = state.mood || "curious";
    ageEl.textContent = formatAge(state.ageMinutes || 0);
    messageEl.textContent = state.message || "";
    renameInput.value = state.name || "";
    screenEl.className = "screen mood-" + (state.mood || "curious");
    petWrapEl.title = (state.name || "Codegotchi") + " is " + (state.mood || "curious");

    stats.forEach((key) => {
      const row = document.querySelector('[data-stat="' + key + '"]');
      const value = Math.max(0, Math.min(100, Number(state[key] || 0)));
      row.querySelector(".bar span").style.width = value + "%";
      row.querySelector("strong").textContent = Math.round(value);
      row.classList.toggle("bad", key === "hunger" ? value > 70 : value < 35);
    });
  }

  function formatAge(minutes) {
    if (minutes < 60) {
      return Math.floor(minutes) + "m";
    }

    return Math.floor(minutes / 60) + "h " + Math.floor(minutes % 60) + "m";
  }
})();
