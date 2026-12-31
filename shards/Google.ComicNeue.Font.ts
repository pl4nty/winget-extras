export default defineShard({
	strategy: 'github-commit',
	github: {
		owner: 'googlefonts',
		repo: 'comicneue',
		branch: 'master',
		path: 'Fonts/OTF/ComicNeue',
	},
	version: { source: 'fontVersion' },
	state: { source: 'value', value: '{github.commit}' },
	urls: [
		{
			url: 'https://github.com/googlefonts/comicneue/archive/{github.commit}.zip',
			nestedInstallerMatches: ['Fonts/OTF/ComicNeue/ComicNeue-'],
		},
	],
});
