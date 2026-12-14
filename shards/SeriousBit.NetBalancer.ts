export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		{
			url: 'https://netbalancer.com/downloads/NetBalancerSetup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	state: {
		source: 'response-header',
		url: 'https://netbalancer.com/downloads/NetBalancerSetup.exe',
		header: 'last-modified',
	},
	replace: true,
});
