export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'batak.families.Noto Sans Batak.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/batak/releases/download/NotoSansBatak-v{version}/NotoSansBatak-v{version}.zip',
	],
});
