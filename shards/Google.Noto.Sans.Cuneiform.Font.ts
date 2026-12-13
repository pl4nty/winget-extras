export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'cuneiform.families.Noto Sans Cuneiform.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/cuneiform/releases/download/NotoSansCuneiform-v{version}/NotoSansCuneiform-v{version}.zip',
	],
});
