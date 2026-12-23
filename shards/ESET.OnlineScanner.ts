export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://download.eset.com/com/eset/tools/online_scanner/latest/esetonlinescanner.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.eset.com/com/eset/tools/online_scanner/latest/esetonlinescanner.exe',
		header: 'etag',
	},
	replace: true,
});
