export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://content.overwolf.com/downloads/setup/latest/regular.html',
		regex: /https:\/\/setup\.overwolf\.com\/(\d+(?:\.\d+)+)\/OverwolfSetup\.zip/i,
	},
	urls: ['https://setup.overwolf.com/{version}/OverwolfSetup.zip'],
});
