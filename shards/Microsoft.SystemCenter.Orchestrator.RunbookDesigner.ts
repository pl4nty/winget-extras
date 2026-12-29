export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		{
			url: 'https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCO_2025.zip',
			nestedInstallerMatches: ['Setup/Setup.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCO_2025.zip',
		header: 'etag',
	},
	replace: true,
});
