export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mitec.cz/app_six_old.html',
		regex: /"softwareVersion"\s*:\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://www.mitec.cz/files/MSIX.zip',
			overrides: { Architecture: 'x86' },
			nestedInstallerMatches: ['MSIX.exe'],
		},
		{
			url: 'https://www.mitec.cz/files/MSIX.zip',
			overrides: { Architecture: 'x64' },
			nestedInstallerMatches: ['MSIX64.exe'],
		},
	],
});
