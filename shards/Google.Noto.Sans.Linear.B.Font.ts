export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'linear-b.families.Noto Sans Linear B.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/linear-b/releases/download/NotoSansLinearB-v{version}/NotoSansLinearB-v{version}.zip',
	],
});
