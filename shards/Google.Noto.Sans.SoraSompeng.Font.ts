export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'sora-sompeng.families.Noto Sans Sora Sompeng.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/sora-sompeng/releases/download/NotoSansSoraSompeng-v{version}/NotoSansSoraSompeng-v{version}.zip',
	],
});
