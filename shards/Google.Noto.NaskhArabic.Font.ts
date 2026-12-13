export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'arabic.families.Noto Naskh Arabic.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/arabic/releases/download/NotoNaskhArabic-v{version}/NotoNaskhArabic-v{version}.zip',
	],
});
