export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'oriya.families.Noto Sans Oriya.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/oriya/releases/download/NotoSansOriya-v{version}/NotoSansOriya-v{version}.zip',
	],
});
