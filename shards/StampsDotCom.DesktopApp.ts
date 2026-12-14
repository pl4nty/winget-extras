export default defineShard({
	strategy: 'static',
	version: { source: 'file' },
	urls: [
		'https://resources.stamps.com/site/resources/thinclient/InstallStamps.exe',
		{
			url: 'https://resources.stamps.com/site/resources/thinclient/InstallStamps64.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	state: {
		source: 'response-header',
		url: 'https://resources.stamps.com/site/resources/thinclient/InstallStamps64.exe',
		header: 'etag',
	},
	replace: true,
});
