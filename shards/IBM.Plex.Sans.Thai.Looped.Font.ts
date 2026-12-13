export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IBM',
		repo: 'plex',
		method: 'api-list',
		perPage: 100,
		tagRegex: /@ibm\/plex-sans-thai-looped@/,
	},
	urls: [
		'https://github.com/IBM/plex/releases/download/{github.rawTag}/ibm-plex-sans-thai-looped.zip',
	],
});
