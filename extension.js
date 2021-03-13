// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = require('vscode');

// this method is called when your extension is activated
// your extension is activated the very first time the command is executed

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "spk-bitbucket-open" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with  registerCommand
	// The commandId parameter must match the command field in package.json
	let disposable = vscode.commands.registerCommand('spk-bitbucket-open.open', function () {
		// The code you place here will be executed every time your command is executed

		// Display a message box to the user
		vscode.window.showInformationMessage('Hello World from spk-bitbucket-open!');
		const activeEditor = vscode.window.activeTextEditor;
		if (activeEditor != null) {
			console.log('We have an active editor');
			vscode.window.showInformationMessage('we have an active editor');
			const gitExtension = vscode.extensions.getExtension('vscode.git').exports;
			const api = gitExtension.getAPI(1);

			const repo = api.repositories[0];
			console.log(repo);
			vscode.window.showInformationMessage(repo);
			// const head = repo.state.HEAD;

			// Get the branch and commit
			// const {commit,name: branch} = head;



			let lineno = activeEditor.selection.active.line + 1;
			let url = 'https://gitlab.com/olavk/minecraftctl/-/blob/master/bin/mcs.sh#L' + lineno;
			vscode.env.openExternal(vscode.Uri.parse(url));
		} else {
			vscode.window.showInformationMessage('No active editor');
		}
	});

	context.subscriptions.push(disposable);
}

// this method is called when your extension is deactivated
function deactivate() {}

module.exports = {
	activate,
	deactivate
}
