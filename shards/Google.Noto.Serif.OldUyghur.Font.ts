export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'old-uyghur.families.Noto Serif Old Uyghur.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/old-uyghur/releases/download/NotoSerifOldUyghur-v{version}/NotoSerifOldUyghur-v{version}.zip',
	],
});
