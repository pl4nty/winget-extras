export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'ArchivoNarrow', branch: 'master', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/ArchivoNarrow/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/ArchivoNarrow-'],
		},
	],
});
