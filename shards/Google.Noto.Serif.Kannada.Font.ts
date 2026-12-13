export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'kannada.families.Noto Serif Kannada.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/kannada/releases/download/NotoSerifKannada-v{version}/NotoSerifKannada-v{version}.zip',
	],
});
