export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'googlefonts', repo: 'Vollkorn-Typeface', branch: 'master', path: 'fonts/ttf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/Vollkorn-Typeface/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/ttf/Vollkorn-'],
		},
	],
});
