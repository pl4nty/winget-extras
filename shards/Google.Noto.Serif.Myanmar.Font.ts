export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'myanmar.families.Noto Serif Myanmar.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/myanmar/releases/download/NotoSerifMyanmar-v{version}/NotoSerifMyanmar-v{version}.zip',
	],
});
