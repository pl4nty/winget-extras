export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'mende-kikakui.families.Noto Sans Mende Kikakui.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/mende-kikakui/releases/download/NotoSansMendeKikakui-v{version}/NotoSansMendeKikakui-v{version}.zip',
	],
});
