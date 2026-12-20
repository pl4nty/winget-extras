export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://na.finalfantasyxiv.com/lodestone/special/patchnote_log/',
		regex: /Patch (\d+\.\d+) Notes<\/a><\/d[dt]><\/dl>/i,
	},
	urls: ['https://download.finalfantasyxiv.com/inst/ffxivsetup.exe'],
});
