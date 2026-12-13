export default defineShard({
	strategy: 'github-release',
	github: { owner: 'githubnext', repo: 'monaspace' },
	urls: [
		'https://github.com/githubnext/monaspace/releases/download/v{version}/monaspace-static-v{version}.zip',
	],
});
