export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'tangsa.families.Noto Sans Tangsa.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/tangsa/releases/download/NotoSansTangsa-v{version}/NotoSansTangsa-v{version}.zip',
	],
});
