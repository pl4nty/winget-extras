export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://prod.api.toolbox.azure-test.net/api/tool/Microsoft/AIPLogViewer',
		path: 'version',
	},
	urls: [
		'https://prod.api.toolbox.azure-test.net/api/tool/Microsoft/AIPLogViewer/{version}/artifact/AzIPLogViewer.msi',
	],
});
