export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://topazlabs.com/d/videostudio/latest/win/full'],
		regex: /\/TopazVideo-(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://downloads.topazlabs.com/deploy/TopazVideoStudio/{version}/TopazVideo-{version}.msi',
	],
});
