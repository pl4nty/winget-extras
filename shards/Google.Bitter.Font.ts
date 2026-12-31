export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'BitterPro', branch: 'master', path: 'fonts/variable' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/BitterPro/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/variable/Bitter'],
		},
	],
});
