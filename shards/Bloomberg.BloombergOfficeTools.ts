export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://professional.bloomberg.com/support/customer-support/software-updates/',
		regex: /https:\/\/bdn-ak-ssl\.bloomberg\.com\/software\/trv\/bxla(?<version>\d+_\d+_\d+)\.exe/i,
	},
	version: '{version|_|.}',
	urls: ['https://bdn-ak-ssl.bloomberg.com/software/trv/bxla{version}.exe'],
	replace: true,
});
