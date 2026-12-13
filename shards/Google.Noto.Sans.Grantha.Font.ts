export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'grantha.families.Noto Sans Grantha.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/grantha/releases/download/NotoSansGrantha-v{version}/NotoSansGrantha-v{version}.zip',
	],
});
