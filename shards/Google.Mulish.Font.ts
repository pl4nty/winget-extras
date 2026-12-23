export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'mulish', path: 'fonts/variable' },
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://github.com/googlefonts/mulish/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/variable/Mulish'],
		},
	],
	state: { source: 'value', value: '{github.commit}' },
});
