export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'sinhala.families.Noto Serif Sinhala.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/sinhala/releases/download/NotoSerifSinhala-v{version}/NotoSerifSinhala-v{version}.zip',
	],
});
