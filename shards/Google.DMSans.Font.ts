export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'dm-fonts', branch: 'main', path: 'Sans/fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/dm-fonts/archive/{github.commit}.zip',
			nestedInstallerMatches: ['Sans/fonts/otf/DMSans-'],
		},
	],
});
