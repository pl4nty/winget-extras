export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'vai.families.Noto Sans Vai.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/vai/releases/download/NotoSansVai-v{version}/NotoSansVai-v{version}.zip',
	],
});
