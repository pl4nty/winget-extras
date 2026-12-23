export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://prod.api.toolbox.azure-test.net/api/tool/Microsoft/MissionAppsCLI',
		path: 'version',
	},
	urls: [
		'https://prod.api.toolbox.azure-test.net/api/tool/Microsoft/MissionAppsCLI/{version}/artifact/MAppsSetup-x64.msi',
	],
});
