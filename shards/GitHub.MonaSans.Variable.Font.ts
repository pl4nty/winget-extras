export default defineShard({
	strategy: 'github-release',
	github: { owner: 'github', repo: 'mona-sans' },
	urls: [
		'https://github.com/github/mona-sans/releases/download/v{version}/mona-sans-variable-v{version}.zip',
	],
});
