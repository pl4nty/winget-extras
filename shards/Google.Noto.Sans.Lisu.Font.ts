export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'lisu.families.Noto Sans Lisu.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/lisu/releases/download/NotoSansLisu-v{version}/NotoSansLisu-v{version}.zip',
	],
});
