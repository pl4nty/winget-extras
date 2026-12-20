export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://legacy.borderlessgam.ing/',
		regex: /BorderlessGaming(\d+(?:\.\d+)+)_admin_setup\.exe/i,
	},
	urls: ['https://legacy.borderlessgam.ing/BorderlessGaming{version}_admin_setup.exe'],
});
