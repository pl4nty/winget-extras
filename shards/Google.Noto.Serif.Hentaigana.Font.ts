export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'notofonts',
		repo: 'hentaigana',
		method: 'api-list',
		tagRegex: /NotoSerifHentaigana-v/,
	},
	urls: [
		'https://github.com/notofonts/hentaigana/releases/download/{github.rawTag}/{github.rawTag}.zip',
	],
});
