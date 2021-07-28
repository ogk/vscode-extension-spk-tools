# SPK-TOOLS README

Simple extension for Visual Studio Code offering small SPK specific tools.

One is for acessing Bitbucket, where you can copy or open the URL of the current line
in current file of current local branch in SPK's Bitbucket server.
Useful for sharing reference to code with others.

Another lets you open selected text as a search in Hound.

## Usage

### Features

The following commands will be available in the command palette (CTRL-SHIFT-p):

* SPK: Copy Bitbucket URL to clipboard
* SPK: Open current line in Bitbucket
* SPK: Open selection in Hound
* SPK: Open selection in Fiskeoye (deprecated)

They should be pretty self explanatory.

All can easily be found by searching for "SPK".

### Settings

None so far.

If you want a keyboard shortcut, you should configure one yourself.

## Installation

### Requirements

Nothing special. Only tested on a newer (2021) version of VSCode.

### Download/install

    wget http://yum.spk.no/pub/install/vscode/extensions/spk-tools-0.2.0.vsix

Installing, either after downloading or building locally:

    code --install-extension ./spk-tools-0.2.0.vsix

## Development

`npm install -g yo generator-code` for boilerplate (Maybe not needed after initial commit? Is `npm install` sufficient?)

`npm install -g vsce` for packaging extension

"Run extension" under debugging for starting another VScode window were you can run it, see the log etc.

`vsce package` for creating the vsix file. Remember to update:

* package.json with version
* CHANGELOG.md

## Known issues

* If you are on a local branch that does not exist on the remote, the URL will not work properly (but can easily be corrected manually).

## Release Notes

See CHANGELOG.md
