export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'dm-mono', branch: 'main', path: 'exports' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/dm-mono/archive/{github.commit}.zip',
			nestedInstallerMatches: ['exports/DMMono-'],
		},
	],
});
