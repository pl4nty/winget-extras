export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sapphiretech.com/en/software',
		regex:
			/https:\/\/cdn\.sapphiretech\.co\/assets\/software\/(?<file>TRIXX_(?<version>\d+(?:\.\d+)+)[^/'"]*\.zip)'\s+class='button'/i,
	},
	urls: ['https://cdn.sapphiretech.co/assets/software/{captures.file}'],
});
