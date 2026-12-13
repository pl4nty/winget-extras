export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'latin-greek-cyrillic.families.Noto Sans Mono.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/latin-greek-cyrillic/releases/download/NotoSansMono-v{version}/NotoSansMono-v{version}.zip',
	],
});
