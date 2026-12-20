export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://www.reaconverter.com/download/reaConverterLite-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.reaconverter.com/download/reaConverterLite-Setup.exe',
		header: 'etag',
	},
	replace: true,
});
