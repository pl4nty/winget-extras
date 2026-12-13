export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'elbasan.families.Noto Sans Elbasan.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/elbasan/releases/download/NotoSansElbasan-v{version}/NotoSansElbasan-v{version}.zip',
	],
});
