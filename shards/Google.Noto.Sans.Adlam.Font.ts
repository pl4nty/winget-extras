export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'adlam.families.Noto Sans Adlam.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/adlam/releases/download/NotoSansAdlam-v{version}/NotoSansAdlam-v{version}.zip',
	],
});
