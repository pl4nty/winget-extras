export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nchsoftware.com/imageconverter/versions.html',
		regex: /<h2>Version (\d+(?:\.\d+)+)<\/h2>\s*Windows Release/i,
	},
	urls: ['https://www.nchsoftware.com/imageconverter/pixpsetup.exe'],
	replace: true,
});
