export default defineShard({
	strategy: 'static',
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://pub-92ff429125d34d988ce72b08f2357c79.r2.dev/Lato2OFL.zip',
			nestedInstallerMatches: ['Lato2OFL/Lato-'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://pub-92ff429125d34d988ce72b08f2357c79.r2.dev/Lato2OFL.zip',
		header: 'etag',
	},
	replace: true,
});
