export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'saurashtra.families.Noto Sans Saurashtra.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/saurashtra/releases/download/NotoSansSaurashtra-v{version}/NotoSansSaurashtra-v{version}.zip',
	],
});
