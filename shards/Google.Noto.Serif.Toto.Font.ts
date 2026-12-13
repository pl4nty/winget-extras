export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'toto.families.Noto Serif Toto.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/toto/releases/download/NotoSerifToto-v{version}/NotoSerifToto-v{version}.zip',
	],
});
