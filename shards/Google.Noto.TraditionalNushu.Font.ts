export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'nushu.families.Noto Traditional Nushu.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/nushu/releases/download/NotoTraditionalNushu-v{version}/NotoTraditionalNushu-v{version}.zip',
	],
});
