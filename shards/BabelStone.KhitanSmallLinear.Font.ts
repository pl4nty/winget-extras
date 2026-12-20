export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://babelstone.co.uk/Fonts/KhitanLinear.html',
		regex: /BabelStone Khitan Small Linear<\/b> v\. (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://babelstone.co.uk/Fonts/Download/BabelStoneKhitanSmallLinear.ttf'],
	replace: true,
});
