export default defineShard({
	strategy: 'github-commit',
	github: {
		owner: 'vernnobile',
		repo: 'oxygenFont',
		branch: 'master',
		path: 'Oxygen-GoogleWebFont',
	},
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/vernnobile/oxygenFont/archive/{github.commit}.zip',
			nestedInstallerMatches: ['Oxygen-GoogleWebFont/Oxygen-Regular.ttf'],
		},
	],
});
