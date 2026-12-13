export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'hebrew.families.Noto Serif Hebrew.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/hebrew/releases/download/NotoSerifHebrew-v{version}/NotoSerifHebrew-v{version}.zip',
	],
});
