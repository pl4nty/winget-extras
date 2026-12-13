export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'ol-chiki.families.Noto Sans Ol Chiki.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/ol-chiki/releases/download/NotoSansOlChiki-v{version}/NotoSansOlChiki-v{version}.zip',
	],
});
