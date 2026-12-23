export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://prod.api.toolbox.azure-test.net/api/tool/Microsoft/RemoteBannerApp',
		path: 'version',
	},
	urls: [
		'https://prod.api.toolbox.azure-test.net/api/tool/Microsoft/RemoteBannerApp/{version}/artifact/BannerAppSetup.msi',
	],
});
