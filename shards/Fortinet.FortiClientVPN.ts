export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		{ url: 'https://links.fortinet.com/forticlient/win/vpnagent', architecture: 'x86' },
		{ url: 'https://links.fortinet.com/forticlient/winarm/vpnagent', architecture: 'arm64' },
	],
	state: {
		source: 'response-header',
		url: 'https://links.fortinet.com/forticlient/win/vpnagent',
		header: 'etag',
	},
	replace: true,
});
