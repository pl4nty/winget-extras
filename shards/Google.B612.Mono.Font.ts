export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'b612', branch: 'master', path: 'fonts/ttf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/b612/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/ttf/B612Mono-'],
		},
	],
});
