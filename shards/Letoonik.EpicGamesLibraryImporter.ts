export default defineShard({
	strategy: 'github-release',
	github: { owner: 'Letoonik', repo: 'EpicGamesLibraryImporter' },
	urls: [
		'https://github.com/Letoonik/EpicGamesLibraryImporter/releases/download/{version}/EpicGamesImportTool-{version}-win-x64.zip',
	],
});
