export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.greatis.com/security/',
		regex: /Version\s*<span[^>]*><a[^>]*><strong>(\d+\.\d+\.\d{4}\.\d+)<\/strong>/i,
	},
	urls: ['https://www.greatissoftware.com/regrunp.zip'],
});
