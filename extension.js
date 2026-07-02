const vscode = require("vscode");
const { CodegotchiViewProvider } = require("./src/CodegotchiViewProvider");

function activate(context) {
  const provider = new CodegotchiViewProvider(context);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider("codegotchi.petView", provider),
    vscode.commands.registerCommand("codegotchi.resetPet", async () => {
      await provider.reset();
    })
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
