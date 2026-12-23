export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.stackhawk.com/hawkdocs/hawk.manifest.json',
		path: 'latest.version',
	},
	urls: [
		'https://download.stackhawk.com/hawk/{version}/windows-x64/hawk.msi',
		'https://download.stackhawk.com/hawk/{version}/windows-arm64/hawk.msi',
	],
});
