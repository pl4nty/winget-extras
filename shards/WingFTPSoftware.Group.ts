function wing(file: string) {
	return defineShard({
		strategy: 'static',
		version: { source: 'product' },
		urls: [
			{
				url: `https://www.wftpserver.com/download/${file}.exe`,
				overrides: { Architecture: 'x64' },
			},
		],
		state: {
			source: 'response-header',
			url: `https://www.wftpserver.com/download/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'WingFTPSoftware.WingFTPServer': wing('WingFtpServer'),
	'WingFTPSoftware.WingGateway': wing('WingGateway_Setup'),
};
