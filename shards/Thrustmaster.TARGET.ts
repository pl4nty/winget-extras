export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.thrustmaster.com/en/product/t16000m-en/',
		regex:
			/(?<url>https:\/\/ts\.thrustmaster\.com\/download\/accessories\/pc\/hotas\/software\/TARGET\/TARGET_v(?<version>\d+(?:\.\d+)+)(?:_rev\d+)?\.exe)/i,
	},
	urls: ['{captures.url}'],
});
