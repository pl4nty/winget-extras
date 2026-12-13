export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'balinese.families.Noto Sans Balinese.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/balinese/releases/download/NotoSansBalinese-v{version}/NotoSansBalinese-v{version}.zip',
	],
});
