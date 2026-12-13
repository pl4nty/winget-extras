export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'chakma.families.Noto Sans Chakma.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/chakma/releases/download/NotoSansChakma-v{version}/NotoSansChakma-v{version}.zip',
	],
});
