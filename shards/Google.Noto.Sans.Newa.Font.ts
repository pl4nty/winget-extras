export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'newa.families.Noto Sans Newa.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/newa/releases/download/NotoSansNewa-v{version}/NotoSansNewa-v{version}.zip',
	],
});
