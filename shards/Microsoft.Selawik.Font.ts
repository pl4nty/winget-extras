export default defineShard({
	strategy: 'github-release',
	github: { owner: 'microsoft', repo: 'Selawik' },
	urls: [
		'https://github.com/microsoft/Selawik/releases/download/{github.rawTag}/Selawik_Release.zip',
	],
});
