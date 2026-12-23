export default defineShard({
	strategy: 'github-release',
	github: { owner: 'laoo', repo: 'Felix' },
	urls: [
		'https://github.com/laoo/Felix/releases/download/v{version}/Felix.exe',
		'https://github.com/laoo/Felix/releases/download/v{version}/Felix32.exe',
	],
});
