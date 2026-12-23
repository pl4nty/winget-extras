export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.marksimonson.com/fonts/view/anonymous/',
		regex: /\/fonts\/AnonymousPro-(\d+_\d+)\.zip/i,
	},
	version: '{version|_|.}',
	urls: ['https://www.marksimonson.com/assets/content/fonts/AnonymousPro-{version}.zip'],
});
