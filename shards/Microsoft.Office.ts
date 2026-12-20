export default defineShard({
	strategy: 'static',
	state: {
		source: 'response-header',
		url: 'https://officecdn.microsoft.com/DSDownloadAPI/Download.ashx/dscdn/officecapes/wsus/setup.exe',
		header: 'etag',
	},
	version: { source: 'product' },
	urls: ['https://officecdn.microsoft.com/pr/wsus/setup.exe'],
});
