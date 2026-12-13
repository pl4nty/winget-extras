export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'soyombo.families.Noto Sans Soyombo.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/soyombo/releases/download/NotoSansSoyombo-v{version}/NotoSansSoyombo-v{version}.zip',
	],
});
