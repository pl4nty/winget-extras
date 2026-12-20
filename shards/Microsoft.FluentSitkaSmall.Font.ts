export default defineShard({
	strategy: 'static',
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://download.microsoft.com/download/1/6/9/1698b73e-f6c5-44ad-b2cf-88d21d610897/Microsoft%20Fluent%20Fonts%20for%20non-Windows%20OS.zip',
			nestedInstallerMatches: ['Fluent_SitkaSmall-'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.microsoft.com/download/1/6/9/1698b73e-f6c5-44ad-b2cf-88d21d610897/Microsoft%20Fluent%20Fonts%20for%20non-Windows%20OS.zip',
		header: 'etag',
	},
	replace: true,
});
