export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.swisslogforwindows.com/download.html',
		regex: /SwisslogSetupv(?<version>\d)(?<minor>\d+)\.exe/i,
	},
	version: '{version}.{captures.minor}',
	urls: [
		'https://www.swisslogforwindows.com/Download/SwisslogSetupv{captures.version}{captures.minor}.exe',
	],
});
