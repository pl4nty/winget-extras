export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.qt.io/design/clate',
		regex:
			/https:\/\/www\.qt\.io\/hubfs\/Clate\/clate-(?<version>\d+(?:\.\d+)+)-windows-x86_64\.exe/i,
	},
	urls: ['https://www.qt.io/hubfs/Clate/clate-{version}-windows-x86_64.exe'],
});
