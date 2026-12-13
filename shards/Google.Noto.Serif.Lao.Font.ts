export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'lao.families.Noto Serif Lao.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/lao/releases/download/NotoSerifLao-v{version}/NotoSerifLao-v{version}.zip',
	],
});
