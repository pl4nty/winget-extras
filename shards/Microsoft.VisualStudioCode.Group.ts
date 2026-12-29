export default {
	'Microsoft.VisualStudioCode': defineShard({
		strategy: 'json',
		json: {
			url: 'https://update.code.visualstudio.com/api/update/win32-x64-user/stable/latest',
			path: 'productVersion',
		},
		urls: [
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/VSCodeUserSetup-x64-{version}.exe',
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/VSCodeSetup-x64-{version}.exe',
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/VSCode-win32-x64-{version}.zip',
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/VSCodeUserSetup-arm64-{version}.exe',
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/VSCodeSetup-arm64-{version}.exe',
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/VSCode-win32-arm64-{version}.zip',
		],
	}),
	'Microsoft.VisualStudioCode.CLI': defineShard({
		strategy: 'json',
		json: {
			url: 'https://update.code.visualstudio.com/api/update/cli-win32-x64/stable/latest',
			path: 'productVersion',
		},
		urls: [
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/vscode_cli_win32_x64_cli.zip',
			'https://vscode.download.prss.microsoft.com/dbazure/download/stable/{data.version}/vscode_cli_win32_arm64_cli.zip',
		],
	}),
	'Microsoft.VisualStudioCode.Insiders': defineShard({
		strategy: 'json',
		json: {
			url: 'https://update.code.visualstudio.com/api/update/win32-x64-user/insider/latest',
			path: 'productVersion',
		},
		versionRemove: '-insider',
		urls: [
			'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeUserSetup-x64-{version}-insider.exe',
			'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeSetup-x64-{version}-insider.exe',
			'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeUserSetup-arm64-{version}-insider.exe',
			'https://vscode.download.prss.microsoft.com/dbazure/download/insider/{data.version}/VSCodeSetup-arm64-{version}-insider.exe',
		],
	}),
	'Microsoft.VisualStudioCode.Insiders.CLI': defineShard({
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
	}),
};
