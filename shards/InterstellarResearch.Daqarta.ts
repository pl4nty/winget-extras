export default defineShard({
	strategy: 'page-match',
	pageMatch: { url: 'https://www.daqarta.com/', regex: /Daqarta v(\d+(?:\.\d+)+)/i },
	urls: ['https://www.daqarta.com/DHsetup.exe'],
	replace: true,
});
