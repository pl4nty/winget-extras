export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'arabic.families.Noto Sans Arabic UI.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/arabic/releases/download/NotoSansArabicUI-v{version}/NotoSansArabicUI-v{version}.zip',
	],
});
