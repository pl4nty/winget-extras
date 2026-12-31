export default defineShard({
	strategy: 'github-release',
	github: { owner: 'JulietaUla', repo: 'Montserrat' },
	urls: ['https://github.com/JulietaUla/Montserrat/archive/refs/tags/{github.rawTag}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/JulietaUla/Montserrat/releases/tag/{github.rawTag}',
	},
});
