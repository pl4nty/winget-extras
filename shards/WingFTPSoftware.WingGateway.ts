export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [{ url: 'https://www.wftpserver.com/download/WingGateway_Setup.exe', architecture: 'x64' }],
	state: {
		source: 'response-header',
		url: 'https://www.wftpserver.com/download/WingGateway_Setup.exe',
		header: 'etag',
	},
	replace: true,
});
