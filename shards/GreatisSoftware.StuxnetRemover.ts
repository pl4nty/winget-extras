export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.greatis.com/security/stuxnet_remover.html',
		regex: /Version (\d+(?:\.\d+)+) released/i,
	},
	urls: ['https://www.greatis.com/stuxnetremover.zip'],
});
