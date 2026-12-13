export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'bengali.families.Noto Serif Bengali.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/bengali/releases/download/NotoSerifBengali-v{version}/NotoSerifBengali-v{version}.zip',
	],
});
