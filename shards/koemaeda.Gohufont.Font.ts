export default defineShard({
	strategy: 'github-commit',
	github: { owner: 'koemaeda', repo: 'gohufont-ttf', path: 'gohufont-11.ttf' },
	version: { source: 'fontVersion' },
	urls: [
		{
			url: 'https://github.com/koemaeda/gohufont-ttf/archive/{github.commit}.zip',
			nestedInstallerMatches: ['gohufont-'],
		},
	],
	state: { source: 'value', value: '{github.commit}' },
});
