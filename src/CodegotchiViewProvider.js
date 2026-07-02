const vscode = require("vscode");
const { STATE_KEY, TICK_MS, LINES, createStartingState } = require("./constants");
const { applyPetAction, applyTimeDecay } = require("./petState");
const { pick } = require("./random");
const { getHtml } = require("./webviewHtml");

class CodegotchiViewProvider {
  constructor(context) {
    this.context = context;
    this.view = undefined;
    this.tickHandle = setInterval(() => this.tick(), TICK_MS);

    context.subscriptions.push({
      dispose: () => clearInterval(this.tickHandle)
    });
  }

  resolveWebviewView(webviewView) {
    this.view = webviewView;
    const webview = webviewView.webview;

    webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(this.context.extensionUri, "media")]
    };
    webview.html = getHtml(webview, this.context.extensionUri);
    webview.onDidReceiveMessage((message) => this.handleMessage(message));
    this.publish("init");
  }

  async handleMessage(message) {
    if (!message || typeof message.type !== "string") {
      return;
    }

    if (message.type === "ready") {
      this.publish("ready");
      return;
    }

    if (message.type === "act") {
      await this.applyAction(message.action);
      return;
    }

    if (message.type === "rename") {
      await this.rename(message.name);
    }
  }

  async applyAction(action) {
    const state = this.getState();

    if (!applyPetAction(state, action)) {
      return;
    }

    state.message = pick(LINES[action]);
    await this.saveState(state);
    this.publish(action);
  }

  async rename(rawName) {
    const name = String(rawName || "").trim().slice(0, 18);

    if (!name) {
      return;
    }

    const state = this.getState();
    state.name = name;
    state.message = `${name}. Bold choice. I will permit it.`;
    await this.saveState(state);
    this.publish("rename");
  }

  async reset() {
    const freshState = createStartingState({
      message: pick(LINES.reset)
    });

    await this.saveState(freshState);
    this.publish("reset");
  }

  async tick() {
    const state = this.getStoredState();
    const before = JSON.stringify(state);
    applyTimeDecay(state);

    if (Math.random() < 0.25) {
      state.message = pick(LINES.idle);
    }

    if (JSON.stringify(state) !== before) {
      await this.saveState(state);
      this.publish("tick");
    }
  }

  getState() {
    const state = this.getStoredState();
    applyTimeDecay(state);
    return state;
  }

  getStoredState() {
    const stored = this.context.globalState.get(STATE_KEY);

    return stored && typeof stored === "object"
      ? { ...createStartingState(), ...stored }
      : createStartingState();
  }

  async saveState(state) {
    await this.context.globalState.update(STATE_KEY, {
      ...state,
      lastUpdated: Date.now()
    });
  }

  publish(event) {
    if (!this.view) {
      return;
    }

    this.view.webview.postMessage({
      type: "state",
      event,
      state: this.getState()
    });
  }
}

module.exports = {
  CodegotchiViewProvider
};
