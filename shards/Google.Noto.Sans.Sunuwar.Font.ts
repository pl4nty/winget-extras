export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'sunuwar.families.Noto Sans Sunuwar.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/sunuwar/releases/download/NotoSansSunuwar-v{version}/NotoSansSunuwar-v{version}.zip',
	],
});
