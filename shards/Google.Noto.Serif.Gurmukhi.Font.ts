export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'gurmukhi.families.Noto Serif Gurmukhi.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/gurmukhi/releases/download/NotoSerifGurmukhi-v{version}/NotoSerifGurmukhi-v{version}.zip',
	],
});
