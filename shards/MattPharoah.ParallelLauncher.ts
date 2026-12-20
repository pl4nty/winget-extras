export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://parallel-launcher.ca/',
		regex: /windows-releases\/parallel-launcher-v(?<version>\d+(?:\.\d+)+)-windows64\.zip/i,
	},
	urls: [
		'https://parallel-launcher.ca/windows-releases/parallel-launcher-v{version}-windows64.zip',
	],
});
