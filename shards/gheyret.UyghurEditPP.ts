export default defineShard({
	strategy: 'github-release',
	github: { owner: 'gheyret', repo: 'UyghurEditPP' },
	urls: ['https://github.com/gheyret/UyghurEditPP/releases/download/{version}/UyghurEditPP.zip'],
});
