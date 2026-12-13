export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'nko.families.Noto Sans NKo.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/nko/releases/download/NotoSansNKo-v{version}/NotoSansNKo-v{version}.zip',
	],
});
