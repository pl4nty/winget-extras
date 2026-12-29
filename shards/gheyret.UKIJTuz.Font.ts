export default defineShard({
	strategy: 'github-release',
	github: { owner: 'gheyret', repo: 'UyghurEditPP' },
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://github.com/gheyret/UyghurEditPP/releases/download/{github.rawTag}/UyghurEditPP.zip',
			nestedInstallerMatches: ['UKIJTuz.ttf'],
		},
	],
	state: { source: 'value', value: '{github.rawTag}' },
});
