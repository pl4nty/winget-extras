export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'khitan-small-script.families.Noto Serif Khitan Small Script.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/khitan-small-script/releases/download/NotoSerifKhitanSmallScript-v{version}/NotoSerifKhitanSmallScript-v{version}.zip',
	],
});
