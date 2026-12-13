export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'syriac.families.Noto Sans Syriac Eastern.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/syriac/releases/download/NotoSansSyriacEastern-v{version}/NotoSansSyriacEastern-v{version}.zip',
	],
});
