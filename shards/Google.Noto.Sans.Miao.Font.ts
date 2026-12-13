export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'miao.families.Noto Sans Miao.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/miao/releases/download/NotoSansMiao-v{version}/NotoSansMiao-v{version}.zip',
	],
});
