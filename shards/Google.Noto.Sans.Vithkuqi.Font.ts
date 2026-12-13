export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'vithkuqi.families.Noto Sans Vithkuqi.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/vithkuqi/releases/download/NotoSansVithkuqi-v{version}/NotoSansVithkuqi-v{version}.zip',
	],
});
