export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'Azeret', branch: 'main', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/Azeret/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/AzeretMono-'],
		},
	],
});
