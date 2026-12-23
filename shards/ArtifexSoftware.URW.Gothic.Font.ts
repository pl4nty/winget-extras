export default defineShard({
	strategy: 'github-release',
	github: { owner: 'ArtifexSoftware', repo: 'urw-base35-fonts' },
	urls: [
		'https://github.com/ArtifexSoftware/urw-base35-fonts/archive/refs/tags/{github.rawTag}.zip',
	],
});
