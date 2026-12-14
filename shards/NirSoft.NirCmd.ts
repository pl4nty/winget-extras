export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nirsoft.net/utils/nircmd.html',
		regex: /<a name="verhistory"><\/a>[\s\S]+?<tr><td>[^<]+<td>(\d+(?:\.\d+)+)<td>/i,
	},
	urls: [
		{ url: 'https://www.nirsoft.net/utils/nircmd.zip', overrides: { Architecture: 'x86' } },
		'https://www.nirsoft.net/utils/nircmd-x64.zip',
	],
	replace: true,
});
