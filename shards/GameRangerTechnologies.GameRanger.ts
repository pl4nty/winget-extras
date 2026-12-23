export default defineShard({
	strategy: 'static',
	version: '1.0.0.0',
	urls: ['http://www.gameranger.com/download/GameRangerSetup.exe'],
	state: {
		source: 'response-header',
		url: 'http://www.gameranger.com/download/GameRangerSetup.exe',
		header: 'etag',
	},
	replace: true,
});
