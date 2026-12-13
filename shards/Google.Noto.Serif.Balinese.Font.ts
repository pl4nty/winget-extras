export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'balinese.families.Noto Serif Balinese.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/balinese/releases/download/NotoSerifBalinese-v{version}/NotoSerifBalinese-v{version}.zip',
	],
});
