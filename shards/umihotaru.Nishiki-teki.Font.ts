export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://umihotaru.work/',
		regex: /Nishiki-teki[\s\S]{0,200}?Version\s+(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://umihotaru.work/nishiki-teki.zip'],
	replace: true,
});
