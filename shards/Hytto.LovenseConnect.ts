export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://cdn.lovense.com/files/apps/connect/Lovense_Connect.exe?v=5000'],
	state: {
		source: 'response-header',
		url: 'https://cdn.lovense.com/files/apps/connect/Lovense_Connect.exe?v=5000',
		header: 'last-modified',
	},
	replace: true,
});
