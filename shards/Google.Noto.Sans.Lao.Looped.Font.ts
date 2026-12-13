export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'lao.families.Noto Sans Lao Looped.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/lao/releases/download/NotoSansLaoLooped-v{version}/NotoSansLaoLooped-v{version}.zip',
	],
});
