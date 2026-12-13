export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'latin-greek-cyrillic.families.Noto Serif Display.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/latin-greek-cyrillic/releases/download/NotoSerifDisplay-v{version}/NotoSerifDisplay-v{version}.zip',
	],
});
