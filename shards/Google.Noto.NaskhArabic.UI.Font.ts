export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'arabic.families.Noto Naskh Arabic UI.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/arabic/releases/download/NotoNaskhArabicUI-v{version}/NotoNaskhArabicUI-v{version}.zip',
	],
});
