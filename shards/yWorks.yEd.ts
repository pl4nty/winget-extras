export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yworks.com/products/yed/download',
		regex:
			/\/resources\/yed\/demo\/yEd-(?<version>\d+(?:\.\d+)+)_with-JRE(?<jre>\d+)_64-bit_setup\.exe/i,
	},
	urls: [
		'https://www.yworks.com/resources/yed/demo/yEd-{version}_with-JRE{captures.jre}_64-bit_setup.exe',
	],
});
