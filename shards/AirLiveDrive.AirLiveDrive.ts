export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.airlivedrive.com/en/download/',
		regex: /<h3[^>]*>Air Live Drive version (\d+(?:\.\d+)+)<\/h3>/i,
	},
	urls: ['https://www.airlivedrive.com/downloads/AirLiveDrive-OfflineInstaller.exe'],
	replace: true,
});
