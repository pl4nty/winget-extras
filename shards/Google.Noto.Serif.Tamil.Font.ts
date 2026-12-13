export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'tamil.families.Noto Serif Tamil.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/tamil/releases/download/NotoSerifTamil-v{version}/NotoSerifTamil-v{version}.zip',
	],
});
