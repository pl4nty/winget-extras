export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'tai-viet.families.Noto Sans Tai Viet.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/tai-viet/releases/download/NotoSansTaiViet-v{version}/NotoSansTaiViet-v{version}.zip',
	],
});
