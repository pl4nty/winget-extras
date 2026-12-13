export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'grantha.families.Noto Serif Grantha.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/grantha/releases/download/NotoSerifGrantha-v{version}/NotoSerifGrantha-v{version}.zip',
	],
});
