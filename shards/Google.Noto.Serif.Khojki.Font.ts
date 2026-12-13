export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'khojki.families.Noto Serif Khojki.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/khojki/releases/download/NotoSerifKhojki-v{version}/NotoSerifKhojki-v{version}.zip',
	],
});
