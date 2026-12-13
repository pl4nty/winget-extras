export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://downloads.cloudflareclient.com/v1/download/windows/beta'],
		regex: /\/windows\/version\/(\d+(?:\.\d+)+)/i,
	},
});
