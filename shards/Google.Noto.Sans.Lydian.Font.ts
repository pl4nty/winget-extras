export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'lydian.families.Noto Sans Lydian.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/lydian/releases/download/NotoSansLydian-v{version}/NotoSansLydian-v{version}.zip',
	],
});
