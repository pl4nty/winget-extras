export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'elymaic.families.Noto Sans Elymaic.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/elymaic/releases/download/NotoSansElymaic-v{version}/NotoSansElymaic-v{version}.zip',
	],
});
