export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'tangut.families.Noto Serif Tangut.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/tangut/releases/download/NotoSerifTangut-v{version}/NotoSerifTangut-v{version}.zip',
	],
});
