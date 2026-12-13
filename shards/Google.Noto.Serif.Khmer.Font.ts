export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'khmer.families.Noto Serif Khmer.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/khmer/releases/download/NotoSerifKhmer-v{version}/NotoSerifKhmer-v{version}.zip',
	],
});
