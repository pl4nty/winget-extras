export default defineShard({
	strategy: 'github-release',
	github: { owner: 'arrowtype', repo: 'recursive' },
	urls: [
		'https://github.com/arrowtype/recursive/releases/download/v{version}/ArrowType-Recursive-{version}.zip',
	],
});
