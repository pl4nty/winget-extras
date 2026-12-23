export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://update.code.visualstudio.com/api/update/cli-win32-x64/insider/latest',
		path: 'productVersion',
	},
	versionRemove: '-insider',
	urls: [
		'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/vscode_cli_win32_x64_cli.zip',
		'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/vscode_cli_win32_arm64_cli.zip',
	],
});
