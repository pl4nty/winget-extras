export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'mongolian.families.Noto Sans Mongolian.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/mongolian/releases/download/NotoSansMongolian-v{version}/NotoSansMongolian-v{version}.zip',
	],
});
