export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'marchen.families.Noto Sans Marchen.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/marchen/releases/download/NotoSansMarchen-v{version}/NotoSansMarchen-v{version}.zip',
	],
});
