export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'karla', branch: 'main', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/karla/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/Karla-'],
		},
	],
});
