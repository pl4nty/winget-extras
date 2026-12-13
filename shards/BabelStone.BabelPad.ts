export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.babelstone.co.uk/Software/BabelPad.html',
		regex: />BabelPad<\/td>\s*<td class="sl">Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.babelstone.co.uk/Software/Download/BabelPad.zip'],
	replace: true,
});
