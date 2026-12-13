export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'thai.families.Noto Serif Thai.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/thai/releases/download/NotoSerifThai-v{version}/NotoSerifThai-v{version}.zip',
	],
});
