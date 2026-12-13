export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'tamil.families.Noto Sans Tamil.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/tamil/releases/download/NotoSansTamil-v{version}/NotoSansTamil-v{version}.zip',
	],
});
