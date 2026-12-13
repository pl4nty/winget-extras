export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'thaana.families.Noto Sans Thaana.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/thaana/releases/download/NotoSansThaana-v{version}/NotoSansThaana-v{version}.zip',
	],
});
