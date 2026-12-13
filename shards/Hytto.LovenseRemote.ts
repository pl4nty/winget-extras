export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://cdn.lovense.com/files/apps/remote/remote.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn.lovense.com/files/apps/remote/remote.exe',
		header: 'last-modified',
	},
	replace: true,
});
