export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'nunito', branch: 'main', path: 'fonts/variable' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/nunito/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/variable/Nunito'],
		},
	],
});
