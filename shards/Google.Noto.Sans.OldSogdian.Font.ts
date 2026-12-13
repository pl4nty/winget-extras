export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'old-sogdian.families.Noto Sans Old Sogdian.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/old-sogdian/releases/download/NotoSansOldSogdian-v{version}/NotoSansOldSogdian-v{version}.zip',
	],
});
