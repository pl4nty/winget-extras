export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'Merriweather4', branch: 'main', path: 'fonts/variable' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/Merriweather4/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/variable/Merriweather['],
		},
	],
});
