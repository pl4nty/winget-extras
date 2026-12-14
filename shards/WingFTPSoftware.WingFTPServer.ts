export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		{
			url: 'https://www.wftpserver.com/download/WingFtpServer.exe',
			overrides: { Architecture: 'x64' },
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.wftpserver.com/download/WingFtpServer.exe',
		header: 'etag',
	},
	replace: true,
});
