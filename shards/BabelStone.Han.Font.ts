export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.babelstone.co.uk/Fonts/Han.html',
		regex: /BabelStone Han<\/b> v\. (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.babelstone.co.uk/Fonts/Download/BabelStoneHan.ttf'],
	replace: true,
});
