export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'telugu.families.Noto Sans Telugu.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/telugu/releases/download/NotoSansTelugu-v{version}/NotoSansTelugu-v{version}.zip',
	],
});
