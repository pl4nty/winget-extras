export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'psalter-pahlavi.families.Noto Sans Psalter Pahlavi.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/psalter-pahlavi/releases/download/NotoSansPsalterPahlavi-v{version}/NotoSansPsalterPahlavi-v{version}.zip',
	],
});
