export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tarma.com/support/im11/whatsnew.htm',
		regex:
			/<th\b[^>]*>Build<\/th>[\s\S]*?<\/tr>\s*<tr\b[^>]*>\s*<td\b[^>]*>\s*(?<version>(?<series>\d+\.\d+)\.\d+)\s*<\/td>\s*<td\b[^>]*>\s*(?<build>\d+)\s*<\/td>/i,
	},
	version: '{version}.{captures.build}',
	urls: ['https://tarma.com/download/tin{captures.series}.exe'],
	replace: true,
});
