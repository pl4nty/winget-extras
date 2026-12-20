export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dit-dit-dit.com/gemini-amplifier',
		regex:
			/current kit is version (?<version>\d+(?:\.\d+)+)[^[<]{0,60}\[<a [^>]{0,400}href="(?<url>https:\/\/www\.dropbox\.com\/s\/[^"?]+\.exe)\?dl=0"/i,
	},
	urls: ['{captures.url}?dl=1'],
});
