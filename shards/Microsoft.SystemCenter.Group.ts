function systemCenter(file: string, name: string) {
	return defineShard({
		strategy: 'static',
		version: { source: 'product' },
		urls: [
			{
				url: `https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/${file}_2025.zip`,
				nestedInstallerMatches: [`${name}.exe`],
			},
		],
		state: {
			source: 'response-header',
			url: `https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/${file}_2025.zip`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Microsoft.SystemCenter.OperationsManager.MOMADAdmin': defineShard({
		strategy: 'static',
		version: { source: 'product' },
		urls: [
			{
				url: 'https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCOM_2025.zip',
				overrides: { Architecture: 'x64' },
				nestedInstallerMatches: ['SupportTools/amd64/MomADAdmin.exe'],
			},
		],
		state: {
			source: 'response-header',
			url: 'https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCOM_2025.zip',
			header: 'etag',
		},
		replace: true,
	}),
	'Microsoft.SystemCenter.Orchestrator.RunbookDesigner': systemCenter('SCO', 'Setup/Setup'),
	'Microsoft.SystemCenter.VirtualMachineManager.Client': systemCenter('SCVMM', '[s]etup'),
};
