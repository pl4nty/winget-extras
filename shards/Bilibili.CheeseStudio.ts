export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://dl.hdslb.com/mobile/fixed/edu_win/bilibili%E5%BC%80%E8%AF%BE-windows.exe'],
	state: {
		source: 'response-header',
		url: 'https://dl.hdslb.com/mobile/fixed/edu_win/bilibili%E5%BC%80%E8%AF%BE-windows.exe',
		header: 'etag',
	},
	replace: true,
});
