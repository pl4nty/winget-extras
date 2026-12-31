export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'SorkinType', repo: 'Merriweather-Sans', branch: 'master', path: 'fonts/otf' },
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/SorkinType/Merriweather-Sans/archive/{github.commit}.zip',
			nestedInstallerMatches: ['fonts/otf/MerriweatherSans-'],
		},
	],
});
