export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'hebrew.families.Noto Rashi Hebrew.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/hebrew/releases/download/NotoRashiHebrew-v{version}/NotoRashiHebrew-v{version}.zip',
	],
});
