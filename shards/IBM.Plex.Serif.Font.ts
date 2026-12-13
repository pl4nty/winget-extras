export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IBM',
		repo: 'plex',
		method: 'api-list',
		perPage: 100,
		tagRegex: /@ibm\/plex-serif@/,
	},
	urls: ['https://github.com/IBM/plex/releases/download/{github.rawTag}/ibm-plex-serif.zip'],
});
