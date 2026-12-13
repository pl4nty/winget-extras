export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [{ url: 'https://cdn.zwift.com/app/ZwiftSetup.exe', architecture: 'x64' }],
	state: {
		source: 'response-header',
		url: 'https://cdn.zwift.com/app/ZwiftSetup.exe',
		header: 'etag',
	},
	replace: true,
});
