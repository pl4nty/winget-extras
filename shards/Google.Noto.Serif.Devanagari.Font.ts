export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'devanagari.families.Noto Serif Devanagari.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/devanagari/releases/download/NotoSerifDevanagari-v{version}/NotoSerifDevanagari-v{version}.zip',
	],
});
