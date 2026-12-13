export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://notofonts.github.io/noto.json',
		path: 'osage.families.Noto Sans Osage.latest_release.version',
	},
	urls: [
		'https://github.com/notofonts/osage/releases/download/NotoSansOsage-v{version}/NotoSansOsage-v{version}.zip',
	],
});
