export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://octowatchdlp.com/OWServerSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://octowatchdlp.com/OWServerSetup.exe',
		header: 'etag',
	},
	replace: true,
});
