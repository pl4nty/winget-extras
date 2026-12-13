export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'gujarati.families.Noto Serif Gujarati.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/gujarati/releases/download/NotoSerifGujarati-v{version}/NotoSerifGujarati-v{version}.zip',
	],
});
