export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'symbols.families.Noto Sans Symbols.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/symbols/releases/download/NotoSansSymbols-v{version}/NotoSansSymbols-v{version}.zip',
	],
});
