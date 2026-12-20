export default defineShard({
	strategy: 'github-release',
	github: { owner: 'githubnext', repo: 'monaspace' },
	urls: [
		'https://github.com/githubnext/monaspace/releases/download/v{version}/monaspace-nerdfonts-v{version}.zip',
	],
});
