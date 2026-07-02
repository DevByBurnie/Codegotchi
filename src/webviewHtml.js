const vscode = require("vscode");
const { getNonce } = require("./random");

function getHtml(webview, extensionUri) {
  const nonce = getNonce();
  const stylesheetUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "codegotchi.css")
  );
  const scriptUri = webview.asWebviewUri(
    vscode.Uri.joinPath(extensionUri, "media", "codegotchi.js")
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${webview.cspSource}; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';">
  <title>Codegotchi</title>
  <link rel="stylesheet" href="${stylesheetUri}">
</head>
<body>
  <main class="app">
    <section class="toy" aria-label="Codegotchi toy">
      <div class="brand">
        <span id="name">Codegotchi</span>
        <span class="stage" id="stage">Hatchling</span>
      </div>

      <div class="screen" id="screen">
        <div class="ground"></div>
        <div class="pet-wrap" id="petWrap">
          <div class="pet"></div>
          <div class="mouth"></div>
        </div>
        <div class="status-line">
          <span id="mood">curious</span>
          <span id="age">0m</span>
        </div>
      </div>

      <div class="toy-buttons">
        <button data-action="feed" title="Feed">Feed</button>
        <button data-action="play" title="Play">Play</button>
        <button data-action="nap" title="Nap">Nap</button>
        <button data-action="clean" title="Clean">Clean</button>
      </div>
    </section>

    <section class="message" id="message" aria-live="polite"></section>

    <section class="stats" aria-label="Pet stats">
      <div class="stat" data-stat="health"><span>Health</span><div class="bar"><span></span></div><strong>0</strong></div>
      <div class="stat" data-stat="hunger"><span>Hunger</span><div class="bar"><span></span></div><strong>0</strong></div>
      <div class="stat" data-stat="happiness"><span>Happy</span><div class="bar"><span></span></div><strong>0</strong></div>
      <div class="stat" data-stat="energy"><span>Energy</span><div class="bar"><span></span></div><strong>0</strong></div>
      <div class="stat" data-stat="hygiene"><span>Clean</span><div class="bar"><span></span></div><strong>0</strong></div>
    </section>

    <section class="identity" aria-label="Rename Codegotchi">
      <input id="renameInput" maxlength="18" placeholder="Name your pet" />
      <button id="renameButton">Save</button>
    </section>
  </main>

  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
}

module.exports = {
  getHtml
};
