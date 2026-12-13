export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'georgian.families.Noto Serif Georgian.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/georgian/releases/download/NotoSerifGeorgian-v{version}/NotoSerifGeorgian-v{version}.zip',
	],
});
