export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'CrimsonPro', branch: 'master', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/CrimsonPro/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/CrimsonPro-'],
		},
	],
});
