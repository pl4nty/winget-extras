export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		{
			url: 'https://links.fortinet.com/forticlient/win/vpnagent',
			overrides: { Architecture: 'x86' },
		},
		{
			url: 'https://links.fortinet.com/forticlient/winarm/vpnagent',
			overrides: { Architecture: 'arm64' },
		},
	],
	state: {
		source: 'response-header',
		url: 'https://links.fortinet.com/forticlient/win/vpnagent',
		header: 'etag',
	},
	replace: true,
});
