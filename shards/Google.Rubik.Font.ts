export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'rubik', path: 'fonts/variable' },
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://github.com/googlefonts/rubik/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/variable/Rubik'],
		},
	],
	state: { source: 'value', value: '{github.commit}' },
});
