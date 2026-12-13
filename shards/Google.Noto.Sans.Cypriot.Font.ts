export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'cypriot.families.Noto Sans Cypriot.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/cypriot/releases/download/NotoSansCypriot-v{version}/NotoSansCypriot-v{version}.zip',
	],
});
