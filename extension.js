// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = require('vscode');

// this method is called when your extension is activated
// your extension is activated the very first time the command is executed

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
	// The command has been defined in the package.json file
	// Now provide the implementation of the command with  registerCommand
	// The commandId parameter must match the command field in package.json
	let openUrl = vscode.commands.registerCommand('spk-bitbucket.open', function () {
		let url = getVcsUrlOfCurrentFile();
		vscode.env.openExternal(vscode.Uri.parse(url));
	});

	let copyUrl = vscode.commands.registerCommand('spk-bitbucket.copy', function () {
		let url = getVcsUrlOfCurrentFile();
		vscode.env.clipboard.writeText(url);
	});

	context.subscriptions.push(openUrl);
	context.subscriptions.push(copyUrl);
}

// this method is called when your extension is deactivated
function deactivate() {}

// Helper function for getting URL of current line in file
function getVcsUrlOfCurrentFile() {
	const activeEditor = vscode.window.activeTextEditor;
	if (activeEditor == null) {
		vscode.window.showInformationMessage('No active editor');
		return null;
	}
	const gitExtension = vscode.extensions.getExtension('vscode.git').exports;
	const api = gitExtension.getAPI(1);
	console.debug(api);

	const repo = api.repositories[0];
	if (repo == null) {
		vscode.window.showInformationMessage('No git repo');
		return null;
	}
	console.debug(repo);
	const remoteUrl = repo.state.remotes[0].fetchUrl;
	if (repo == null) {
		vscode.window.showInformationMessage('No remote URL found');
		return null;
	}
	console.debug('Remote URL: ' + remoteUrl);

	let branch = repo.state.HEAD.name;
	let relativefileName = vscode.workspace.asRelativePath(activeEditor.document.fileName);
	let vcsUrl = 'https://' + remoteUrl.replace(/^.*@(.*):(.*).git/, "$1/$2") + '/-/blob/' + branch + '/' + relativefileName;
	console.debug('Branch: ' + branch + '\n' + 'VCS URL: ' + vcsUrl);
	let lineno = activeEditor.selection.active.line + 1;
	let vcsUrlWithLineno = vcsUrl + '#L' + lineno;
	return vcsUrlWithLineno;
}

module.exports = {
	activate,
	deactivate
}
