export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/wp/msix/',
		regex: /changelog-scroll-wrapper[\s\S]*?<b>(\d+(?:\.\d+)+)<\/b>/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/wp/files/MSIX.zip',
			overrides: { Architecture: 'x86' },
			nestedInstallerMatches: ['MSIX.exe'],
		},
		{
			url: 'https://www.mitec.cz/wp/files/MSIX.zip',
			overrides: { Architecture: 'x64' },
			nestedInstallerMatches: ['MSIX64.exe'],
		},
	],
});
