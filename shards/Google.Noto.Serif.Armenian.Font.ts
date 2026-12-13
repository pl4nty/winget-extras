export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'armenian.families.Noto Serif Armenian.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/armenian/releases/download/NotoSerifArmenian-v{version}/NotoSerifArmenian-v{version}.zip',
	],
});
