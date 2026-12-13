export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IBM',
		repo: 'plex',
		method: 'api-list',
		perPage: 100,
		tagRegex: /@ibm\/plex-serif-variable@/,
	},
	urls: ['https://github.com/IBM/plex/releases/download/{github.rawTag}/plex-serif-variable.zip'],
});
