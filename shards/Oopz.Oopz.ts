export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.oopz.cn/download/xx'],
		regex: /\/release\/(?<release>\d+)\/oopz_setup_v(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://downloadcdn.oopz.cn/release/{captures.release}/oopz_setup_v{version}.exe'],
});
