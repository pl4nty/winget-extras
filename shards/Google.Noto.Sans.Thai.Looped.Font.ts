export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'thai.families.Noto Sans Thai Looped.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/thai/releases/download/NotoSansThaiLooped-v{version}/NotoSansThaiLooped-v{version}.zip',
	],
});
