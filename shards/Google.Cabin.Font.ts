export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'Cabin', branch: 'master', path: 'fonts/OTF' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/Cabin/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/OTF/Cabin-'],
		},
	],
});
