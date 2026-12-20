export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.keil.com/demo/eval/arm.htm',
		regex: /Version (?<version>(?<major>\d+)\.(?<minor>\d+)(?<suffix>[a-z]?)) Evaluation Software/i,
	},
	urls: [
		'https://www.keil.com/files/eval/mdk{captures.major}{captures.minor}{captures.suffix}.exe',
	],
});
