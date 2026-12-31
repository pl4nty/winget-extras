export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'impallari', repo: 'Libre-Baskerville', branch: 'master', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/impallari/Libre-Baskerville/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/LibreBaskerville-'],
		},
	],
});
