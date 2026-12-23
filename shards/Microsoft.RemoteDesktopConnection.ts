export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://go.microsoft.com/fwlink/?linkid=2247659',
			'https://go.microsoft.com/fwlink/?linkid=2247660',
			'https://go.microsoft.com/fwlink/?linkid=2247577',
		],
		regex: /mstsc_(?:amd64|x86|arm64)_[0-9a-f-]+\/(setup)\.exe$/i,
	},
	version: { source: 'product' },
	state: {
		source: 'response-header',
		url: 'https://go.microsoft.com/fwlink/?linkid=2247659',
		header: 'last-modified',
	},
	replace: true,
});
