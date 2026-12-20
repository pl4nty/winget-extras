export default defineShard({
	strategy: 'github-release',
	github: { owner: 'notofonts', repo: 'todhri', method: 'api-list', tagRegex: /NotoSerifTodhri-v/ },
	urls: [
		'https://github.com/notofonts/todhri/releases/download/{github.rawTag}/{github.rawTag}.zip',
	],
});
