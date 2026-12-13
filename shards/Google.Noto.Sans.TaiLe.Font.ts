export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'tai-le.families.Noto Sans Tai Le.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/tai-le/releases/download/NotoSansTaiLe-v{version}/NotoSansTaiLe-v{version}.zip',
	],
});
