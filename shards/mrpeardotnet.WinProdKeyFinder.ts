export default defineShard({
	strategy: 'github-release',
	github: { owner: 'mrpeardotnet', repo: 'WinProdKeyFinder' },
	urls: [
		'https://github.com/mrpeardotnet/WinProdKeyFinder/releases/download/V{version}/WinProdKeyFind.zip',
	],
	versionRemove: 'V',
});
