export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'malayalam.families.Noto Sans Malayalam.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/malayalam/releases/download/NotoSansMalayalam-v{version}/NotoSansMalayalam-v{version}.zip',
	],
});
