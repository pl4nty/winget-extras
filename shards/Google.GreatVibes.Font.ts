export default defineShard({
	strategy: 'github-release',
	github: { owner: 'googlefonts', repo: 'great-vibes' },
	urls: [
		'https://github.com/googlefonts/great-vibes/releases/download/{github.rawTag}/great-vibes-v{version}.zip',
	],
});
