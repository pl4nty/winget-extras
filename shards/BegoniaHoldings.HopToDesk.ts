export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hoptodesk.com/changelog.txt',
		regex: /^\d{1,2}\/\d{1,2}\/\d{4}\s+(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://dl.hoptodesk.com/hoptodesk.msix',
		'https://dl.hoptodesk.com/releases/{version}/HopToDesk.exe',
		'https://dl.hoptodesk.com/releases/{version}/HopToDesk64.exe',
		'https://dl.hoptodesk.com/hoptodesk-arm64.exe',
	],
	releaseNotes: { source: 'plain-text', sourceUrl: 'https://www.hoptodesk.com/changelog.txt' },
	replace: true,
});
