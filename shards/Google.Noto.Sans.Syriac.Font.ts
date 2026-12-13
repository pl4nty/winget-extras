export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'syriac.families.Noto Sans Syriac.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/syriac/releases/download/NotoSansSyriac-v{version}/NotoSansSyriac-v{version}.zip',
	],
});
