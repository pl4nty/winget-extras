export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://style64.org/c64-truetype',
		regex: /\/release\/c64-truetype-v(\d+(?:\.\d+)+)-style/i,
	},
	urls: ['https://style64.org/file/C64_TrueType_v{version}-STYLE.zip'],
});
