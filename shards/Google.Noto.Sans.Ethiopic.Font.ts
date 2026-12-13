export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'ethiopic.families.Noto Sans Ethiopic.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/ethiopic/releases/download/NotoSansEthiopic-v{version}/NotoSansEthiopic-v{version}.zip',
	],
});
