export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://officecdn.microsoft.com/pr/wsus/setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://officecdn.microsoft.com/pr/wsus/setup.exe',
		header: 'etag',
	},
	replace: true,
});
