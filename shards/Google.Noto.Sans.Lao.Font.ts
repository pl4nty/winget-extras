export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'lao.families.Noto Sans Lao.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/lao/releases/download/NotoSansLao-v{version}/NotoSansLao-v{version}.zip',
	],
});
