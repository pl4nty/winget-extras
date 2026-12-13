export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'arabic.families.Noto Sans Arabic.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/arabic/releases/download/NotoSansArabic-v{version}/NotoSansArabic-v{version}.zip',
	],
});
