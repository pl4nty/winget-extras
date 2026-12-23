export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: ['https://imeswdc-afd-primary.manage.microsoft.com/IntuneWindowsAgent.msi'],
	state: {
		source: 'response-header',
		url: 'https://imeswdc-afd-primary.manage.microsoft.com/IntuneWindowsAgent.msi',
		header: 'etag',
	},
	replace: true,
});
