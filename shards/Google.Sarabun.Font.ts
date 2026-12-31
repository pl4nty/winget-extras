export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'Sarabun', branch: 'master', path: 'fonts' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/Sarabun/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/Sarabun-'],
		},
	],
});
