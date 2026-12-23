export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=EHS&latest=true',
		path: 'EHS.0.version',
	},
	urls: ['EHS.0.downloads.windows64.link', 'EHS.0.downloads.windowsARM64.link'],
});
