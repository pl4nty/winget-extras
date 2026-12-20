export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://derivative.ca/download/release-download/38',
		regex: /https:\/\/download\.derivative\.ca\/TouchDesigner\.(\d+\.\d+)\.exe/i,
	},
	urls: [
		{
			url: 'https://download.derivative.ca/TouchDesigner.{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
