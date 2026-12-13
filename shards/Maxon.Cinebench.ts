export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		{
			url: 'https://mx-app-blob-prod.maxon.net/mx-package-production/website/windows/maxon/cinebench/Cinebench2026_win_x86_64.zip',
			nestedInstallerMatches: ['Cinebench.exe'],
		},
		{
			url: 'https://mx-app-blob-prod.maxon.net/mx-package-production/website/windows/maxon/cinebench/Cinebench2026_win_arm64.zip',
			nestedInstallerMatches: ['Cinebench.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://mx-app-blob-prod.maxon.net/mx-package-production/website/windows/maxon/cinebench/Cinebench2026_win_x86_64.zip',
		header: 'etag',
	},
	replace: true,
});
