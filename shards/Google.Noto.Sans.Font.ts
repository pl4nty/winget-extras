export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'latin-greek-cyrillic.families.Noto Sans.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/latin-greek-cyrillic/releases/download/NotoSans-v{version}/NotoSans-v{version}.zip',
	],
});
