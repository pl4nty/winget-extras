export default defineShard({
	strategy: 'github-release',
	github: { owner: 'belluzj', repo: 'fantasque-sans' },
	urls: [
		'https://github.com/belluzj/fantasque-sans/releases/download/v{version}/FantasqueSansMono-Normal.zip',
	],
});
