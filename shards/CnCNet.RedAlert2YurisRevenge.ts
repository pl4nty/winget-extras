export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://downloads.cncnet.org/CnCNet5_YR_Installer.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.cncnet.org/CnCNet5_YR_Installer.exe',
		header: 'etag',
	},
	replace: true,
});
