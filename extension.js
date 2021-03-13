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

		const activeEditor = vscode.window.activeTextEditor;
		if (activeEditor != null) {
			const gitExtension = vscode.extensions.getExtension('vscode.git').exports;
			const api = gitExtension.getAPI(1);
			console.debug(api);

			const repo = api.repositories[0];
			console.debug(repo);
			const remoteUrl = repo.state.remotes[0].fetchUrl;
			console.debug('Remote URL: ' + remoteUrl);

			let branch = repo.state.HEAD.name;
			let relativefileName = vscode.workspace.asRelativePath(activeEditor.document.fileName);
			let vcsUrl = "https://" + remoteUrl.replace(/^.*@(.*):(.*).git/, "$1/$2") + '/-/blob/' + branch + '/' + relativefileName;
			console.debug('Branch: ' + branch + '\n' + 'VCS URL: ' + vcsUrl);
			let lineno = activeEditor.selection.active.line + 1;
			let vcsUrlWithLineno = vcsUrl + '#L' + lineno;
			vscode.env.openExternal(vscode.Uri.parse(vcsUrlWithLineno));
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
