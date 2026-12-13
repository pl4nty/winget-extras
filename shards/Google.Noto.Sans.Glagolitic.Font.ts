export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'glagolitic.families.Noto Sans Glagolitic.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/glagolitic/releases/download/NotoSansGlagolitic-v{version}/NotoSansGlagolitic-v{version}.zip',
	],
});
