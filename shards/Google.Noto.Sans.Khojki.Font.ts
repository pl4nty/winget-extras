export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'khojki.families.Noto Sans Khojki.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/khojki/releases/download/NotoSansKhojki-v{version}/NotoSansKhojki-v{version}.zip',
	],
});
