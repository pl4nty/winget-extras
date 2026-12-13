export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DualSenseClient',
		repo: 'DualSenseClient',
		method: 'api-list',
		kind: 'prerelease',
		tagRegex: /\.[0-9a-f]{7,}$/,
	},
	urls: [
		'https://github.com/DualSenseClient/DualSenseClient/releases/download/{github.rawTag}/DualSenseClient.zip',
	],
});
