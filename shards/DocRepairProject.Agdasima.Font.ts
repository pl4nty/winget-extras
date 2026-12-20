export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'docrepair-fonts', repo: 'agdasima-fonts', path: 'fonts/ttf' },
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://github.com/docrepair-fonts/agdasima-fonts/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/ttf/Agdasima-'],
		},
	],
	state: { source: 'value', value: '{github.commit}' },
});
