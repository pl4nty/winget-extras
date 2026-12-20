export default defineShard({
	strategy: 'static',
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://www.supermanhomepage.com/multimedia/Fonts/krypton-font.zip',
			nestedInstallerMatches: ['kryptonian.'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.supermanhomepage.com/multimedia/Fonts/krypton-font.zip',
		header: 'etag',
	},
	replace: true,
});
