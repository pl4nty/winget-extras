export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'atkinson-hyperlegible-next', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://github.com/googlefonts/atkinson-hyperlegible-next/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/AtkinsonHyperlegibleNext-'],
		},
	],
	state: { source: 'value', value: '{github.commit}' },
});
